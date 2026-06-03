import { uiTest as setup } from "../fixtures";


setup("setup", {tag: ["@setup"]}, async ({ authFlow, page, baseURL }) => {
    await page.goto(`${baseURL}/login`);
    const email = "cap.america@avg.com";
    const password = "Pa$$w0rd";
    const sessionStorigFilePath = ".auth/login.json";
    await authFlow.signinAsync(email, password);

    await page.context().storageState({ path: sessionStorigFilePath });
});