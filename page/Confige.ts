import {Locator, Page,expect}from "@playwright/test"

export class Configurepage{
  page:Page
  configure:Locator
  leave_type:Locator

  constructor(page:Page){
    this.page=page
    
    this.configure=page.getByText('Configure', {exact:true })
    this.leave_type=page.getByRole('menuitem', {name:'Leave Types'})
    

  }
  
  async click_configurebtn(){
    await this.configure.click()
  }
  async clcik_leavetypebtn(){
    await this.leave_type.click()
  }
}