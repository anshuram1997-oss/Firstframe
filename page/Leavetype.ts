
import { Locator, Page, expect } from "@playwright/test";
import data from "../testdata/leave.json";

export class LeaveType {
    page: Page;
    leaveName: string;
    Leavebox: Locator;
    leave_addbtn: Locator;
    name_leave: Locator;
    save_leavebtn: Locator;
    confirm_deletebtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.leaveName = `${data.leave_type} ${Date.now().toString().slice(-6)}`;
        this.Leavebox = page.locator('.orangehrm-container');
        this.leave_addbtn = page.getByRole('button', { name: 'Add' });
        this.name_leave = page.getByRole('textbox').nth(1);
        this.save_leavebtn = page.getByRole('button', { name: 'Save' });
        this.confirm_deletebtn = page.getByRole('button', { name: 'Yes, Delete' });
    }

    async Verifyleavebox() {
        await expect(this.Leavebox).toBeVisible();
    }

    async addleavename() {
        await this.leave_addbtn.click();
        await this.name_leave.fill(this.leaveName);
        await this.save_leavebtn.click();
        await this.page.getByText('Successfully Saved').waitFor({
            state: 'visible',
            timeout: 10000
        });
        await this.page.getByRole('heading', { name: 'Add Leave Type' })
            .waitFor({ state: 'hidden', timeout: 10000 })
            .catch(async () => {
                await this.page.goto(
                    'https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewLeaveTypeList'
                );
            });
        await this.leave_addbtn.waitFor({ state: 'visible', timeout: 10000 });
    }

    async Verifytheleaveadded() {
        const row = this.page.locator('.oxd-table-row')
            .filter({ hasText: this.leaveName });

        await expect(row).toBeVisible();
    }

    async deleteleave() {
        const row = this.page.locator('.oxd-table-row')
            .filter({ hasText: this.leaveName });

        await row.locator('.oxd-table-cell-actions button').nth(0).click();
        await this.confirm_deletebtn.click();
    }

    async Verifytheleavedeleted() {
    const row = this.page.locator('.oxd-table-row')
    .filter({ hasText: this.leaveName });

        await expect(row).toHaveCount(0);
    }
}
