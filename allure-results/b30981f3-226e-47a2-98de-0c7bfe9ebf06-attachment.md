# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: HRM_Navigation.spec.ts >> ---*OrangeHRM_Module_Navigations*--- >> Verify the navigation of HRM to Admin 
- Location: tests\HRM_Navigation.spec.ts:24:9

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByPlaceholder('Username')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic:
    - complementary [ref=e4]:
      - navigation "Sidepanel" [ref=e5]:
        - generic [ref=e6]:
          - link [ref=e7] [cursor=pointer]:
            - /url: https://www.orangehrm.com/
            - img "client brand banner" [ref=e9]
          - text: 
        - generic [ref=e10]:
          - generic [ref=e11]:
            - generic [ref=e12]:
              - textbox "Search" [ref=e15]
              - button "" [ref=e16] [cursor=pointer]
            - separator [ref=e18]
          - list [ref=e19]:
            - listitem [ref=e20]:
              - link "Admin" [ref=e21] [cursor=pointer]:
                - /url: /web/index.php/admin/viewAdminModule
            - listitem [ref=e25]:
              - link "PIM" [ref=e26] [cursor=pointer]:
                - /url: /web/index.php/pim/viewPimModule
            - listitem [ref=e41]:
              - link "Leave" [ref=e42] [cursor=pointer]:
                - /url: /web/index.php/leave/viewLeaveModule
            - listitem [ref=e46]:
              - link "Time" [ref=e47] [cursor=pointer]:
                - /url: /web/index.php/time/viewTimeModule
            - listitem [ref=e54]:
              - link "Recruitment" [ref=e55] [cursor=pointer]:
                - /url: /web/index.php/recruitment/viewRecruitmentModule
            - listitem [ref=e62]:
              - link "My Info" [ref=e63] [cursor=pointer]:
                - /url: /web/index.php/pim/viewMyDetails
            - listitem [ref=e70]:
              - link "Performance" [ref=e71] [cursor=pointer]:
                - /url: /web/index.php/performance/viewPerformanceModule
            - listitem [ref=e80]:
              - link "Dashboard" [ref=e81] [cursor=pointer]:
                - /url: ""
            - listitem [ref=e85]:
              - link "Directory" [ref=e86] [cursor=pointer]:
                - /url: /web/index.php/directory/viewDirectory
            - listitem [ref=e90]:
              - link "Maintenance" [ref=e91] [cursor=pointer]:
                - /url: /web/index.php/maintenance/viewMaintenanceModule
            - listitem [ref=e96]:
              - link "Claim" [ref=e97] [cursor=pointer]:
                - /url: /web/index.php/claim/viewClaimModule
            - listitem [ref=e105]:
              - link "Buzz" [ref=e106] [cursor=pointer]:
                - /url: /web/index.php/buzz/viewBuzz
    - banner [ref=e110]:
      - generic [ref=e111]:
        - generic [ref=e112]:
          - text: 
          - heading "Dashboard" [level=6] [ref=e114]
        - link [ref=e116]:
          - /url: https://orangehrm.com/open-source/upgrade-to-advanced
          - button "Upgrade" [ref=e117] [cursor=pointer]
        - list [ref=e123]:
          - listitem [ref=e124]:
            - generic [ref=e125] [cursor=pointer]:
              - img "profile picture" [ref=e126]
              - paragraph [ref=e127]: John DoeMaheshMahesh
              - generic [ref=e128]: 
      - navigation "Topbar Menu" [ref=e130]:
        - list [ref=e131]:
          - button "" [ref=e133] [cursor=pointer]
  - generic [ref=e135]:
    - generic [ref=e137]:
      - generic [ref=e139]:
        - generic [ref=e141]:
          - generic [ref=e142]: 
          - paragraph [ref=e143]: Time at Work
        - separator [ref=e144]
        - generic [ref=e146]:
          - generic [ref=e147]:
            - img "profile picture" [ref=e149]
            - generic [ref=e150]:
              - paragraph [ref=e151]: Punched In
              - paragraph [ref=e152]: "Punched In: Today at 08:54 PM (GMT 0)"
          - generic [ref=e153]:
            - generic [ref=e154]: 11h 55m Today
            - button "" [ref=e155] [cursor=pointer]
          - separator [ref=e157]
          - generic [ref=e158]:
            - generic [ref=e159]:
              - paragraph [ref=e160]: This Week
              - paragraph [ref=e161]: Dec 21 - Dec 27
            - generic [ref=e162]:
              - generic [ref=e163]: 
              - paragraph [ref=e164]: 0h 0m
      - generic [ref=e168]:
        - generic [ref=e170]:
          - generic [ref=e171]: 
          - paragraph [ref=e172]: My Actions
        - separator [ref=e173]
        - generic [ref=e176]:
          - button [ref=e177] [cursor=pointer]
          - paragraph [ref=e183] [cursor=pointer]: (1) Pending Self Review
      - generic [ref=e185]:
        - generic [ref=e187]:
          - generic [ref=e188]: 
          - paragraph [ref=e189]: Quick Launch
        - separator [ref=e190]
        - generic [ref=e192]:
          - generic [ref=e193]:
            - button "Assign Leave" [ref=e194] [cursor=pointer]
            - generic "Assign Leave" [ref=e197]:
              - paragraph [ref=e198]: Assign Leave
          - generic [ref=e199]:
            - button "Leave List" [ref=e200] [cursor=pointer]
            - generic "Leave List" [ref=e207]:
              - paragraph [ref=e208]: Leave List
          - generic [ref=e209]:
            - button "Timesheets" [ref=e210] [cursor=pointer]
            - generic "Timesheets" [ref=e216]:
              - paragraph [ref=e217]: Timesheets
          - generic [ref=e218]:
            - button "Apply Leave" [ref=e219] [cursor=pointer]
            - generic "Apply Leave" [ref=e222]:
              - paragraph [ref=e223]: Apply Leave
          - generic [ref=e224]:
            - button "My Leave" [ref=e225] [cursor=pointer]
            - generic "My Leave" [ref=e230]:
              - paragraph [ref=e231]: My Leave
          - generic [ref=e232]:
            - button "My Timesheet" [ref=e233] [cursor=pointer]
            - generic "My Timesheet" [ref=e236]:
              - paragraph [ref=e237]: My Timesheet
      - generic [ref=e239]:
        - generic [ref=e241]:
          - generic [ref=e242]: 
          - paragraph [ref=e243]: Buzz Latest Posts
        - separator [ref=e244]
        - generic [ref=e246]:
          - generic [ref=e247]:
            - generic [ref=e248] [cursor=pointer]:
              - img "profile picture" [ref=e250]
              - generic [ref=e251]:
                - paragraph [ref=e252]: John Mike DoeMaheshMahesh
                - paragraph [ref=e253]: 2026-12-26 02:28 PM
            - separator [ref=e254]
            - paragraph [ref=e255]: e
          - generic [ref=e256]:
            - generic [ref=e257] [cursor=pointer]:
              - img "profile picture" [ref=e259]
              - generic [ref=e260]:
                - paragraph [ref=e261]: John Mike DoeMaheshMahesh
                - paragraph [ref=e262]: 2026-12-26 02:28 PM
            - separator [ref=e263]
            - paragraph [ref=e264]: e
          - generic [ref=e265]:
            - generic [ref=e266] [cursor=pointer]:
              - img "profile picture" [ref=e268]
              - generic [ref=e269]:
                - paragraph [ref=e270]: John Mike DoeMaheshMahesh
                - paragraph [ref=e271]: 2026-12-26 02:28 PM
            - separator [ref=e272]
            - paragraph [ref=e273]: e
          - generic [ref=e274]:
            - generic [ref=e275] [cursor=pointer]:
              - img "profile picture" [ref=e277]
              - generic [ref=e278]:
                - paragraph [ref=e279]: John Mike DoeMaheshMahesh
                - paragraph [ref=e280]: 2026-12-26 02:28 PM
            - separator [ref=e281]
            - paragraph [ref=e282]: e
          - generic [ref=e283]:
            - generic [ref=e284] [cursor=pointer]:
              - img "profile picture" [ref=e286]
              - generic [ref=e287]:
                - paragraph [ref=e288]: John Mike DoeMaheshMahesh
                - paragraph [ref=e289]: 2026-12-26 02:27 PM
            - separator [ref=e290]
            - paragraph [ref=e291]: Gilma
      - generic [ref=e293]:
        - generic [ref=e294]:
          - paragraph [ref=e299]: Employees on Leave Today
          - generic [ref=e300] [cursor=pointer]: 
        - separator [ref=e301]
        - generic [ref=e303]:
          - img "No Content" [ref=e304]
          - paragraph [ref=e305]: No Employees are on Leave Today
      - generic [ref=e307]:
        - generic [ref=e309]:
          - generic [ref=e310]: 
          - paragraph [ref=e311]: Employee Distribution by Sub Unit
        - separator [ref=e312]
        - list [ref=e317]:
          - listitem [ref=e318] [cursor=pointer]:
            - generic "Engineering" [ref=e320]
          - listitem [ref=e321] [cursor=pointer]:
            - generic "Human Resources" [ref=e323]
          - listitem [ref=e324] [cursor=pointer]:
            - generic "Administration" [ref=e326]
          - listitem [ref=e327] [cursor=pointer]:
            - generic "Client Services" [ref=e329]
          - listitem [ref=e330] [cursor=pointer]:
            - generic "Unassigned" [ref=e332]
      - generic [ref=e334]:
        - generic [ref=e336]:
          - generic [ref=e337]: 
          - paragraph [ref=e338]: Employee Distribution by Location
        - separator [ref=e339]
        - list [ref=e344]:
          - listitem [ref=e345] [cursor=pointer]:
            - generic "Texas R&D" [ref=e347]
          - listitem [ref=e348] [cursor=pointer]:
            - generic "Unassigned" [ref=e350]
    - generic [ref=e351]:
      - paragraph [ref=e352]: OrangeHRM OS 5.9.1
      - paragraph [ref=e353]:
        - text: © 2005 - 2026
        - link "OrangeHRM, Inc" [ref=e354] [cursor=pointer]:
          - /url: http://www.orangehrm.com/
        - text: . All rights reserved.
```

# Test source

```ts
  1  | import { Page , Locator, expect } from "@playwright/test";
  2  | import { LocatorFactory, LocatorConfig } from '../Utils/LocatorFactory';
  3  | import Locators from '../Locators/locators.json';
  4  | 
  5  | 
  6  | export class LoginPage{
  7  | 
  8  | private LocatorFactory: LocatorFactory;
  9  | 
  10 | constructor(private page: Page) {
  11 |     this.LocatorFactory = new LocatorFactory(page);
  12 | }
  13 | 
  14 | async login(username: string, password: string){
  15 | 
> 16 | await this.LocatorFactory.getLocator(Locators.login.Username as LocatorConfig).fill(username);
     |                                                                                ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  17 | await this.LocatorFactory.getLocator(Locators.login.Password as LocatorConfig).fill(password);
  18 | await this.LocatorFactory.getLocator(Locators.login.LoginButton as LocatorConfig).click();
  19 | 
  20 | } 
  21 | 
  22 | }
  23 | 
  24 | 
  25 | 
  26 | 
  27 | 
```