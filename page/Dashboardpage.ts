import { Locator, Page, expect } from "@playwright/test";

export class DashboardPage {

    page: Page
    pimbtn:Locator
    leavebtn:Locator


    constructor(page: Page) {
        this.page = page
        this.pimbtn=page.getByRole('link', {name:'PIM'})
        this.leavebtn=page.getByText('Leave', {exact:true })
    }

    async verifyDashboard() {

        await expect(this.page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");

    }
    async PIM(){
      await this.pimbtn.click()
    }
    async LeaveBTN(){
        await this.leavebtn.click()
    }
}