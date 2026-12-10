import { Locator, Page } from "@playwright/test";

class git{
  page:Page
  logo:Locator

  constructor(page:Page){
    this.page=page
    this.logo=page.locator("//img[@alt='client brand banner']")
    


  }

}