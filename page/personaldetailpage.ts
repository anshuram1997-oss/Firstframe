import{Page,expect}from "@playwright/test"

export class Personaldetail{
  page:Page

  constructor(page:Page){
    this.page=page
  }

  async verifypersonaldetailpage(){
    await expect(this.page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+\/?(?:\?.*)?$/)
  }


}