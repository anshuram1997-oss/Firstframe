import { test as base } from "@playwright/test";
import dotenv from "dotenv";

import { LoginPage } from "../page/loginpage";
import { DashboardPage } from "../page/Dashboardpage.ts";

dotenv.config({override: true});

type MyFixtures = {
    login: LoginPage;
    dashboard: DashboardPage;
};

export const test = base.extend<MyFixtures>({

    login: [
        async ({ page }, use) => {
            const login = new LoginPage(page);
            await login.openURL();
            await login.login();
            await use(login);
        },
        { timeout: 180000 },
    ],

    dashboard: async ({ page, login: _login }, use) => {
        const dashboard = new DashboardPage(page);
        await dashboard.verifyDashboard();
        await use(dashboard);
    }

});

export { expect } from "@playwright/test";