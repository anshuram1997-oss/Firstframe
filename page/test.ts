
import { expect,Locator,Page } from "@playwright/test";




class git{
  page:Page
  logo:Locator

  constructor(page:Page){
    this.page=page
    this.logo=page.getByAltText("client brand banner")

  }

  async verifylogo(){
    await expect(this.logo).toBeVisible()
  }

}