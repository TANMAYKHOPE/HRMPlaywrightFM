# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: HRM_Navigation.spec.ts >> ---*OrangeHRM_Module_Navigations*--- >> Verify the navigation of HRM to Performance 
- Location: tests\HRM_Navigation.spec.ts:20:9

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/web\/index\.php\/(Admin'|'Leave'|'Recruitment'|'Performance'|'Maintenance'|'Claim)\//
Received string:  "https://opensource-demo.orangehrmlive.com/web/index.php/performance/searchEvaluatePerformanceReview"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × locator resolved to <html>…</html>
       - unexpected value "https://opensource-demo.orangehrmlive.com/web/index.php/performance/searchEvaluatePerformanceReview"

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
  - heading "Performance" [level=6]
  - heading "/ Manage Reviews" [level=6]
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
      - listitem: Configure 
      - listitem: Manage Reviews 
      - listitem:
        - link "My Trackers":
          - /url: "#"
      - listitem:
        - link "Employee Trackers":
          - /url: "#"
      - button ""
- heading "Employee Reviews" [level=5]
- button ""
- separator
- text: Employee Name
- textbox "Type for hints..."
- text: Job Title -- Select --  Sub Unit -- Select --  Include Current Employees Only  Review Status -- Select --  From Date
- textbox "yyyy-dd-mm": 2026-01-01
- text:  To Date
- textbox "yyyy-dd-mm": 2026-31-12
- text: 
- separator
- button "Reset"
- button "Search"
- separator
- text: No Records Found
- table:
  - rowgroup:
    - row "Employee  Job Title Sub Unit Review Period  Due Date  Review Status  Actions":
      - columnheader "Employee "
      - columnheader "Job Title"
      - columnheader "Sub Unit"
      - columnheader "Review Period "
      - columnheader "Due Date "
      - columnheader "Review Status "
      - columnheader "Actions"
  - rowgroup
- paragraph: OrangeHRM OS 5.9.1
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
- text: 
- paragraph: Info
- paragraph: No Records Found
- button "×"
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