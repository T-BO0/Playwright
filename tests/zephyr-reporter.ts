import axios from "axios";
import { v4 as uuidv4 } from "uuid";
import type {
    Reporter, TestCase, TestResult
} from "@playwright/test/reporter";
import fs from "node:fs/promises";


export interface Option {
    token: string,
    projectkey: string
}

interface CreateCycleResponse {
    id: number,
    self: string,
    key: string,
}

export default class ZephyrEssentialReporter implements Reporter {
    private _token: string;
    private _projectKey: string;
    private _cycleFilePath = ".testCyclekey";
     

    constructor(options: Option) {
        this._token = options.token;
        this._projectKey = options.projectkey;
    }

    async onBegin() {
        const name = `${Date.now()} - ${uuidv4()}`;

        const response = await axios.post(
            `${process.env.ZEPHYR_API_BASE_URL}/testcycles`,
            {
                projectKey: this._projectKey,
                name,
            },
            {
                headers: {
                    Authorization: this._token,
                    "Content-Type": "application/json",
                },
            }
        );

        const cycleKey = (await response.data as CreateCycleResponse).key;

        await writeTextFile(this._cycleFilePath, cycleKey);
    }

    // add test to cycle
    async onTestBegin(test: TestCase): Promise<void> {
        if (test.tags.includes("@setup")) {
            return;
        }
        const testCaseKey = `${this._projectKey}-${test.tags[0].replace("@","")}`;
        const testCycleKey = (await readTextFile(this._cycleFilePath)).trim();
        const statusName = "In Progress";

        try {
            
            await axios.post(
                `${process.env.ZEPHYR_API_BASE_URL}/testexecutions`,
                {
                    projectKey: this._projectKey,
                    testCaseKey,
                    testCycleKey,
                    statusName: statusName,
                    testScriptResults: [
                        {
                            statusName: statusName
                        }
                    ]
                },
                {
                    headers: {
                        Authorization: this._token,
                        "Content-Type": "application/json",
                    },
                }
            );
        } catch (err) {
            console.log(err);
            
        }
    }

    // record result of test
    async onTestEnd(test: TestCase, result: TestResult) {
        if (test.tags.includes("@setup")) {
            return;
        }
        const testCycleKey = (await readTextFile(this._cycleFilePath)).trim();
        const testCaseKey = `${this._projectKey}-${test.tags[0].replace("@","")}`;
        try {
            
            await axios.post(
                `${process.env.ZEPHYR_API_BASE_URL}/testexecutions`,
                {
                    projectKey: this._projectKey,
                    testCycleKey,
                    statusName: result.status === "passed" ? "PASS" :
                    result.status === "failed" ? "FAIL" :
                    "SKIP",
                    testCaseKey
                },
                {
                    headers: {
                        Authorization: this._token,
                        "Content-Type": "application/json",
                    },
                }
            );
        } catch (err) {
            console.log(err);
            
        }
    }
}

export async function writeTextFile(filePath:string, content: string): Promise<void> {
  await fs.writeFile(filePath, content, "utf-8");
}

export async function readTextFile(filePath:string): Promise<string> {
  try {
    const content = await fs.readFile(filePath, "utf-8");
    return content;
  } catch (err: any) {
    if (err.code === "ENOENT") {
      return ""; // file doesn't exist
    }
    throw err;
  }
}