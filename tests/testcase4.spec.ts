import { test } from "@playwright/test";
import { LoginPage } from "../page/loginpage";
import { DashboardPage } from "../page/Dashboardpage";
import {Adminpage} from "../page/adminpage.ts"
import{Addjob}from "../page/addjobtitle.ts"
import{Logout}from "../page/logoutpage.ts"

test("testcase4",async({page})=>{
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const adminpage=new Adminpage(page)
  const addjob=new Addjob(page)
  const logoutpage=new Logout(page)

  await loginPage.openURL();
  await loginPage.login();
  await dashboardPage.verifyDashboard();
  await adminpage.adminpageaction()
  await adminpage.Verifyjobtitlepage()
  await adminpage.addbutton_click()
  await addjob. addjobtitle()
  await addjob.clicksavebtn()
  await addjob.verifynewrecord()
  await addjob.deleterecord()
  await logoutpage.usericon()


})