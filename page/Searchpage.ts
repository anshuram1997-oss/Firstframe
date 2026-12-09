
import { expect, Locator, Page } from "@playwright/test";

export class Searchdeatil {
    page: Page;
    searchfiled: Locator;
    searchbtn: Locator;
    resultsection: Locator;
    trashpopup_yes: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchfiled = page.getByPlaceholder('Type for hints...').first();
        this.searchbtn = page.getByRole('button', { name: 'Search' });
        this.resultsection = page.locator('.orangehrm-container');
        this.trashpopup_yes = page.getByRole('button', { name: 'Yes, Delete' });
    }

    async searchemp(lastName: string) {
        await this.searchfiled.fill(lastName);
        await this.searchbtn.click();
    }

    async verifyemp(firstName: string, lastName: string) {
        const row = this.page.locator('.oxd-table-row')
            .filter({ hasText: lastName });

        await expect(row).toContainText(firstName);
        await expect(row).toContainText(lastName);
    }

   

    async verifyUpdatedEmployee(firstName: string, lastName: string) {
        const row = this.page.locator('.oxd-table-row')
            .filter({ hasText: lastName });

        await expect(row).toContainText(firstName);
    }

    async trashbtn() {
        await this.page.locator('div.oxd-table-cell-actions button').nth(1).click();
        await this.trashpopup_yes.click()
    }
}
