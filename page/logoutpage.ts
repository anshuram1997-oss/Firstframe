import{Locator, Page}from "@playwright/test"

export class Logout{
  page:Page
  logout_btn:Locator
  userbtn:Locator

  constructor(page:Page){
    this.page=page
    this.userbtn=page.getByRole('img', { name: 'profile picture' })
    this.logout_btn=page.getByRole('menuitem', { name: 'Logout' })
  }

  async usericon(){
    await this.userbtn.click()
    await this.logout_btn.click()
  }
}