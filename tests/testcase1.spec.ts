// testcase1: Login, add, search, verify and delete an employee in PIM, then logout
import {test} from "../fixtures/OpenURL&login"
import {EmployeList} from "../page/Employepage.ts"
import { Personaldetail } from "../page/personaldetailpage.ts"
import{Searchdeatil} from "../page/Searchpage.ts"
import{Logout}from "../page/logoutpage.ts" 
import data from "../testdata/Addemp.json"
import{DashboardPage}from "../page/Dashboardpage.ts"

test("testcase1", async({page, dashboard}) => {
  const employeList=new EmployeList(page)
  const personaldetail=new Personaldetail(page)
  const searchdeatil=new Searchdeatil(page)
  const logoutpage=new Logout(page)
  const dashboardPage = new DashboardPage(page);
  const user = data.find(u => u.id === 1);

if (!user) throw new Error("User not found");
  const empID = `${user.EmpID}${Date.now().toString().slice(-6)}`
  
  await dashboardPage.PIM()
  await employeList.VerifyEmployListpage()
  await employeList.clickaddbtn()
  await employeList.addemp(user.FristName,user.LastName,empID)
  await personaldetail.verifypersonaldetailpage()
  await dashboardPage.PIM()
  await employeList.VerifyEmployListpage()
  await searchdeatil.searchemp(user.LastName)
  await searchdeatil.verifyemp(user.FristName,user.LastName)
  await searchdeatil.trashbtn()
  await logoutpage.usericon()

})

// test.only("",async({page})=>{
//   await page.goto("https://opensource-demo.orangehrmlive.com/")
// })

