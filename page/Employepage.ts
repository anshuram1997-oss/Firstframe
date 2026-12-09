
import { expect, Locator, Page } from "@playwright/test";

export class EmployeList {
    page: Page;
    addbtn: Locator;
    fristname: Locator;
    lastname: Locator;
    employeeId: Locator;
    savebtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addbtn = page.getByRole('button', { name: 'Add' });
        this.fristname = page.getByPlaceholder('First Name', { exact: true });
        this.lastname = page.getByPlaceholder('Last Name', { exact: true });
        this.employeeId = page.locator('.oxd-input-group')
            .filter({ hasText: 'Employee Id' }).locator('input');
        this.savebtn = page.getByRole('button', { name: 'Save' });
    }

    async VerifyEmployListpage() {
        await expect(this.page).toHaveURL(/\/pim\/viewEmployeeList(?:\?.*)?$/);
    }

    async clickaddbtn() {
        await this.addbtn.click();
    }

    async addemp(firstName: string, lastName: string, empID: string) {
        await this.fristname.fill(firstName);
        await this.lastname.fill(lastName);
        await this.employeeId.fill(empID);
        await this.page.locator(".oxd-form-loader").waitFor({ state: "hidden" });
        await this.savebtn.click();
    }
}
