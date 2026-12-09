import{expect, Locator, Page}from "@playwright/test"
import data from "../testdata/jobtitle.json"

export class Addjob{
  page:Page
  jobtitle_box:Locator
  savebtn:Locator
  recordbox:Locator
  trashbtn:Locator
  confirmdeletebtn:Locator


  constructor(page:Page){
    this.page=page
    this.jobtitle_box=page.locator("//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@class='oxd-input oxd-input--active']")
    this.savebtn=page.getByRole('button', { name: 'Save' })
    this.recordbox=page.locator('div.orangehrm-container')
    this.trashbtn=page.locator('div0.oxd-table-cell-actions').locator('button').nth(0)
    this.confirmdeletebtn=page.getByRole('button', { name: 'Yes, Delete' })


  }

  async addjobtitle(){
    await this.jobtitle_box.fill(data.jobtitle)
  }

  async clicksavebtn(){
    await this.savebtn.click()
  }

  async verifynewrecord(){
    await expect(this.recordbox).toContainText(data.jobtitle)
  }

 async deleterecord() {
    const newjob = this.page
        .locator('.oxd-table-row')
        .filter({ hasText: data.jobtitle });
    await newjob.locator('.oxd-table-cell-actions button').first().click();
    await this.confirmdeletebtn.click();
    await expect(newjob).not.toBeVisible();
}


}