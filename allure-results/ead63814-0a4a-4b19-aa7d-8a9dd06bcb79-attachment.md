# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: HRM_Navigation.spec.ts >> ---*OrangeHRM_Module_Navigations*--- >> Verify the navigation of HRM to Recruitment 
- Location: tests\HRM_Navigation.spec.ts:20:9

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/web\/index\.php\/(admin'|'leave'|'recruitment'|'performance'|'maintenance'|'claim)\//
Received string:  "https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × locator resolved to <html>…</html>
       - unexpected value "https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates"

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
  - heading "Recruitment" [level=6]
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
      - listitem:
        - link "Candidates":
          - /url: "#"
      - listitem:
        - link "Vacancies":
          - /url: "#"
      - button ""
- heading "Candidates" [level=5]
- button ""
- separator
- text: Job Title -- Select --  Vacancy -- Select --  Hiring Manager -- Select --  Status -- Select --  Candidate Name
- textbox "Type for hints..."
- text: Keywords
- textbox "Enter comma seperated words..."
- text: Date of Application
- textbox "From"
- text: 
- textbox "To"
- text:  Method of Application -- Select -- 
- separator
- button "Reset"
- button "Search"
- button " Add"
- separator
- text: (12) Records Found
- table:
  - rowgroup:
    - row " Vacancy  Candidate  Hiring Manager  Date of Application  Status  Actions":
      - columnheader "":
        - checkbox ""
        - text: 
      - columnheader "Vacancy "
      - columnheader "Candidate "
      - columnheader "Hiring Manager "
      - columnheader "Date of Application "
      - columnheader "Status "
      - columnheader "Actions"
  - rowgroup:
    - row " Murali13s Krishna7d5 Veerfa3 (Deleted) 2024-06-02   ":
      - cell "":
        - checkbox ""
        - text: 
      - cell
      - cell "Murali13s Krishna7d5 Veerfa3"
      - cell "(Deleted)"
      - cell "2024-06-02"
      - cell
      - cell "  ":
        - button ""
        - button ""
        - button ""
    - row " Manoj Regmi (Deleted) 2024-05-02   ":
      - cell "":
        - checkbox ""
        - text: 
      - cell
      - cell "Manoj Regmi"
      - cell "(Deleted)"
      - cell "2024-05-02"
      - cell
      - cell "  ":
        - button ""
        - button ""
        - button ""
    - row " Manoj Regmi (Deleted) 2024-05-02   ":
      - cell "":
        - checkbox ""
        - text: 
      - cell
      - cell "Manoj Regmi"
      - cell "(Deleted)"
      - cell "2024-05-02"
      - cell
      - cell "  ":
        - button ""
        - button ""
        - button ""
    - row " Charles Haywire (Deleted) 2022-15-07   ":
      - cell "":
        - checkbox ""
        - text: 
      - cell
      - cell "Charles Haywire"
      - cell "(Deleted)"
      - cell "2022-15-07"
      - cell
      - cell "  ":
        - button ""
        - button ""
        - button ""
    - row " Jennifer Clinton (Deleted) 2022-12-07   ":
      - cell "":
        - checkbox ""
        - text: 
      - cell
      - cell "Jennifer Clinton"
      - cell "(Deleted)"
      - cell "2022-12-07"
      - cell
      - cell "  ":
        - button ""
        - button ""
        - button ""
    - row " Chris Harris (Deleted) 2022-11-07   ":
      - cell "":
        - checkbox ""
        - text: 
      - cell
      - cell "Chris Harris"
      - cell "(Deleted)"
      - cell "2022-11-07"
      - cell
      - cell "  ":
        - button ""
        - button ""
        - button ""
    - row " Peter Smith (Deleted) 2022-11-07   ":
      - cell "":
        - checkbox ""
        - text: 
      - cell
      - cell "Peter Smith"
      - cell "(Deleted)"
      - cell "2022-11-07"
      - cell
      - cell "  ":
        - button ""
        - button ""
        - button ""
    - row " Jo Denton (Deleted) 2022-08-07   ":
      - cell "":
        - checkbox ""
        - text: 
      - cell
      - cell "Jo Denton"
      - cell "(Deleted)"
      - cell "2022-08-07"
      - cell
      - cell "  ":
        - button ""
        - button ""
        - button ""
    - row " Joe Root (Deleted) 2022-05-07   ":
      - cell "":
        - checkbox ""
        - text: 
      - cell
      - cell "Joe Root"
      - cell "(Deleted)"
      - cell "2022-05-07"
      - cell
      - cell "  ":
        - button ""
        - button ""
        - button ""
    - row " Martine Tennat (Deleted) 2022-20-06   ":
      - cell "":
        - checkbox ""
        - text: 
      - cell
      - cell "Martine Tennat"
      - cell "(Deleted)"
      - cell "2022-20-06"
      - cell
      - cell "  ":
        - button ""
        - button ""
        - button ""
    - row " Phil Hughes (Deleted) 2022-08-06   ":
      - cell "":
        - checkbox ""
        - text: 
      - cell
      - cell "Phil Hughes"
      - cell "(Deleted)"
      - cell "2022-08-06"
      - cell
      - cell "  ":
        - button ""
        - button ""
        - button ""
    - row " Joshua Malfoy (Deleted) 2022-10-05   ":
      - cell "":
        - checkbox ""
        - text: 
      - cell
      - cell "Joshua Malfoy"
      - cell "(Deleted)"
      - cell "2022-10-05"
      - cell
      - cell "  ":
        - button ""
        - button ""
        - button ""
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
  14 |     await this.page.waitForLoadState();
  15 | 
> 16 |     await expect(this.page).toHaveURL(/\/web\/index\.php\/(admin'|'leave'|'recruitment'|'performance'|'maintenance'|'claim)\//);
     |                             ^ Error: expect(page).toHaveURL(expected) failed
  17 | 
  18 | 
  19 | 
  20 |     }
  21 | }
```