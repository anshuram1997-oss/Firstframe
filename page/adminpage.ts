import{expect, Locator, Page}from "@playwright/test"
import data from "../testdata/jobtitle.json"

export class Adminpage{
  page:Page
  adminbtn:Locator
  jobdropdown:Locator
  jobtitle_option:Locator
  jobtitle_container:Locator
  addbtn:Locator


  constructor(page:Page){
    this.page=page
    this.adminbtn=page.getByRole('link', {name:'Admin' })
    this.jobdropdown=page.getByText('Job', {exact: true})
    this.jobtitle_option=page.getByText('Job Titles', {exact: true})
    this.addbtn=page.getByRole('button', {name: 'Add'})
    this.jobtitle_container=page.locator('div.orangehrm-paper-container')

  }

  async  adminpageaction(){
    await this.adminbtn.click()
    await this.jobdropdown.click()
    await this.jobtitle_option.click()
    
  }
  async addbutton_click(){
    await this.addbtn.click()
  }



  async Verifyjobtitlepage(){
  await expect(this.jobtitle_container).toBeVisible()

    }


  }


