
import { Locator, Page, expect } from "@playwright/test";

export class Editpersonaldetail {
    page: Page;
    editicon:Locator
    edit_Firstname: Locator;
    savebtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.editicon=page.locator('div.oxd-table-cell-actions').locator('button').nth(0)
        this.edit_Firstname = page.getByRole('textbox', { name: 'First Name' });
        this.savebtn = page.locator('button').filter({ hasText: 'Save' }).first();
    }

    async editbtn(){
      await this.editicon.click()
    }

    async editusername(firstname_edited: string) {
        await this.edit_Firstname.fill(firstname_edited);
    }

    async verifyEditedName(firstname_edited: string) {
        await expect(this.edit_Firstname).toHaveValue(firstname_edited);
    }

    async verifypersonaldetailpage(){
      await expect(this.page).toHaveURL(/viewPersonalDetails/)
    }
    async savebtnclick(){
      await this.savebtn.click()
    }
    
}
