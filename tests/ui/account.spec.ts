import path from "path";
import { uiTest } from "../fixtures";
import { ContactUsData } from "../../logic/steps/account.flow";


uiTest.describe("account tets", () => {

    uiTest("@T6 Contact Us Page", {tag: ["@T6", "@ui", "@account"] }, async ({ accountFlow, baseURL, page }) => {
        const uploadFilePath = path.resolve(process.cwd(), "data/image.png");

        const data: ContactUsData = {
            name: "mister",
            email: "mister@gmail.com",
            subject: "contacting you",
            message: "hello!",
            filePath: uploadFilePath
        };

        await accountFlow.goToContactusPageAsync(baseURL!);

        page.once("dialog", (dialog) => {
            uiTest.step("handle success form submition listener", async () => {
                dialog.accept();
            });
        });
        await accountFlow.fillInContactUsFormAsync(data);

        await accountFlow.confirmContactUsFormSubmitedAsync();
    });
});