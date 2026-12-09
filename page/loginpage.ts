import { Page, Locator } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config({ override: true });

export class LoginPage {
    page: Page;
    username: Locator;
    password: Locator;
    loginbtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.username = page.locator("input[name='username']");
        this.password = page.locator("input[name='password']");
        this.loginbtn = page.locator("button[type='submit']");
    }

    async openURL() {
        await this.page.goto(process.env.URL!, {
            waitUntil: "domcontentloaded",
            timeout: 180000,
        });
    }

    

    async login() {
        await this.username.fill(process.env.USERNAME!);
        await this.password.fill(process.env.PASSWORD!);
        await this.loginbtn.click();
    }
}
