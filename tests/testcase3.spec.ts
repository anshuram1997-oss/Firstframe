import { test } from "@playwright/test";
import { LoginPage } from "../page/loginpage";
import { DashboardPage } from "../page/Dashboardpage";
import{LeaveType} from  "../page/Leavetype.ts"
import{Configurepage}from "../page/Confige.ts"
import{Logout}from "../page/logoutpage.ts"


test("testcase3",async({page})=>{
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const leavetypePge=new LeaveType(page)
  const addleave=new Configurepage(page)
  const logoutpage=new Logout(page)

    await loginPage.openURL();
    await loginPage.login();
    await dashboardPage.verifyDashboard();
    await dashboardPage.LeaveBTN()
    await addleave.click_configurebtn()
    await addleave.clcik_leavetypebtn()
    await leavetypePge.Verifyleavebox()
    await leavetypePge.addleavename()
    await leavetypePge.Verifytheleaveadded()
    await leavetypePge.deleteleave()
    await leavetypePge.Verifytheleavedeleted()
    await logoutpage.usericon()




})