# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: HRM_Navigation.spec.ts >> ---*OrangeHRM_Module_Navigations*--- >> Verify the navigation of HRM to Admin 
- Location: tests\HRM_Navigation.spec.ts:20:9

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/web\/index\.php\/(Admin'|'Leave'|'Recruitment'|'Performance'|'Maintenance'|'Claim)\//
Received string:  "https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × locator resolved to <html>…</html>
       - unexpected value "https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers"

```

```yaml
- complementary:
  - navigation "Sidepanel":
    - link "client brand banner":
      - /url: https://www.orangehrm.com/
      - img "client brand banner"
    - textbox "Search"
    - button ""
    - separator
    - list:
      - listitem:
        - link "Admin":
          - /url: /web/index.php/admin/viewAdminModule
      - listitem:
        - link "PIM":
          - /url: /web/index.php/pim/viewPimModule
      - listitem:
        - link "Leave":
          - /url: /web/index.php/leave/viewLeaveModule
      - listitem:
        - link "Time":
          - /url: /web/index.php/time/viewTimeModule
      - listitem:
        - link "Recruitment":
          - /url: /web/index.php/recruitment/viewRecruitmentModule
      - listitem:
        - link "My Info":
          - /url: /web/index.php/pim/viewMyDetails
      - listitem:
        - link "Performance":
          - /url: /web/index.php/performance/viewPerformanceModule
      - listitem:
        - link "Dashboard":
          - /url: /web/index.php/dashboard/index
      - listitem:
        - link "Directory":
          - /url: /web/index.php/directory/viewDirectory
      - listitem:
        - link "Maintenance":
          - /url: /web/index.php/maintenance/viewMaintenanceModule
      - listitem:
        - link "Claim":
          - /url: /web/index.php/claim/viewClaimModule
          - img
          - text: Claim
      - listitem:
        - link "Buzz":
          - /url: /web/index.php/buzz/viewBuzz
- banner:
  - heading "Admin" [level=6]
  - heading "/ User Management" [level=6]
  - link "Upgrade":
    - /url: https://orangehrm.com/open-source/upgrade-to-advanced
    - button "Upgrade"
  - list:
    - listitem:
      - img "profile picture"
      - paragraph: John Doe
      - text: 
  - navigation "Topbar Menu":
    - list:
      - listitem: User Management 
      - listitem: Job 
      - listitem: Organization 
      - listitem: Qualifications 
      - listitem:
        - link "Nationalities":
          - /url: "#"
      - listitem:
        - link "Corporate Branding":
          - /url: "#"
      - listitem: Configuration 
      - button ""
- heading "System Users" [level=5]
- button ""
- separator
- text: Username
- textbox
- text: User Role -- Select --  Employee Name
- textbox "Type for hints..."
- text: Status -- Select -- 
- separator
- button "Reset"
- button "Search"
- button " Add"
- separator
- text: (16) Records Found
- table:
  - rowgroup:
    - row " Username  User Role  Employee Name  Status  Actions":
      - columnheader "":
        - checkbox ""
        - text: 
      - columnheader "Username "
      - columnheader "User Role "
      - columnheader "Employee Name "
      - columnheader "Status "
      - columnheader "Actions"
  - rowgroup:
    - row " Admin Admin John Doe Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "Admin"
      - cell "Admin"
      - cell "John Doe"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " admin_user_1798203218815_18 ESS John Doe Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "admin_user_1798203218815_18"
      - cell "ESS"
      - cell "John Doe"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " dup_usr_1798203173636 ESS Auto19595 Test Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "dup_usr_1798203173636"
      - cell "ESS"
      - cell "Auto19595 Test"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " edit_user_1798203138175_415 ESS John Doe Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "edit_user_1798203138175_415"
      - cell "ESS"
      - cell "John Doe"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " FMLName ESS Qwerty LName Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "FMLName"
      - cell "ESS"
      - cell "Qwerty LName"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " FMLName1 ESS FName LName Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "FMLName1"
      - cell "ESS"
      - cell "FName LName"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " James Butler Admin James Butler Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "James Butler"
      - cell "Admin"
      - cell "James Butler"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " Jobinsam@6742 ESS Jobin Sam Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "Jobinsam@6742"
      - cell "ESS"
      - cell "Jobin Sam"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " John David Doe Admin John Doe Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "John David Doe"
      - cell "Admin"
      - cell "John Doe"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " john.doe_1798200561736 Admin John Doe Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "john.doe_1798200561736"
      - cell "Admin"
      - cell "John Doe"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " john.doe_1798200881098 Admin John Doe Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "john.doe_1798200881098"
      - cell "Admin"
      - cell "John Doe"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " johndoe1796402167905 ESS John Doe Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "johndoe1796402167905"
      - cell "ESS"
      - cell "John Doe"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " johndoe1798200042754 ESS John Doe Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "johndoe1798200042754"
      - cell "ESS"
      - cell "John Doe"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " user19595 ESS Auto19595 Test Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "user19595"
      - cell "ESS"
      - cell "Auto19595 Test"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " user31867 ESS khaled sherif Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "user31867"
      - cell "ESS"
      - cell "khaled sherif"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " user63979 ESS Auto63979 Test Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "user63979"
      - cell "ESS"
      - cell "Auto63979 Test"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
- paragraph: OrangeHRM OS 5.9.1
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
```

# Test source

```ts
  1  | import {Page, expect} from "@playwright/test";
  2  | import { promises } from "node:readline";
  3  | export type ModuleName =
  4  | |'Admin'|'Leave'|'Recruitment'|'Performance'|'Maintenance'|'Claim';
  5  | 
  6  | export class Navigationutility{
  7  |     constructor(private readonly page:Page){}
  8  |     async navigateTo(moduleName : ModuleName):Promise<void>{
  9  | 
  10 |    let HRMModulelink = this.page.getByRole('link',{name:moduleName, exact:true});
  11 | 
  12 |     await HRMModulelink.click();
  13 | 
> 14 |     await expect(this.page).toHaveURL(/\/web\/index\.php\/(Admin'|'Leave'|'Recruitment'|'Performance'|'Maintenance'|'Claim)\//);
     |                             ^ Error: expect(page).toHaveURL(expected) failed
  15 | 
  16 | 
  17 | 
  18 |     }
  19 | }
```