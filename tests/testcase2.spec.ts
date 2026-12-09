//testcase2:Test Case Name: login, Add, search, edit and delete an employee in PIM


import { test } from "@playwright/test";
import { LoginPage } from "../page/loginpage";
import { DashboardPage } from "../page/Dashboardpage";
import { EmployeList } from "../page/Employepage";
import { Personaldetail } from "../page/personaldetailpage";
import { Searchdeatil } from "../page/Searchpage";
import { Logout } from "../page/logoutpage";
import {Editpersonaldetail} from "../page/Editpage.ts"

import data from "../testdata/Addemp.json";

test("testcase2", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const employeList = new EmployeList(page);
    const personaldetail = new Personaldetail(page);
    const searchdeatil = new Searchdeatil(page);
    const logoutpage = new Logout(page);
    const editname=new Editpersonaldetail(page)

    const user = data.find(u => u.id === 2);

    if (!user) {
        throw new Error("User not found");
    }
    const empID = `${user.EmpID}${Date.now().toString().slice(-6)}`;

    await loginPage.openURL();
    await loginPage.login();
    await dashboardPage.verifyDashboard();
    await dashboardPage.PIM();
    await employeList.VerifyEmployListpage();
    await employeList.clickaddbtn();
    await employeList.addemp(user.FristName, user.LastName, empID);
    await personaldetail.verifypersonaldetailpage();
    await dashboardPage.PIM();
    await employeList.VerifyEmployListpage()
    await searchdeatil.searchemp(user.LastName)
    await searchdeatil.verifyemp(user.FristName,user.LastName)
    await editname.editbtn()
    await editname.verifypersonaldetailpage()
    await editname.editusername(user.EditedFirstName!)
    await editname.savebtnclick()
    await dashboardPage.PIM();
    await employeList.VerifyEmployListpage()
    await searchdeatil.searchemp(user.LastName)
    await searchdeatil.verifyUpdatedEmployee(user.EditedFirstName!, user.LastName, empID)
    await searchdeatil.trashbtn()
    await logoutpage.usericon()


});
