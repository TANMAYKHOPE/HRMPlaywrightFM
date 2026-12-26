# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: HRM_Navigation.spec.ts >> ---*OrangeHRM_Module_Navigations*--- >> Verify the navigation of HRM to Leave 
- Location: tests\HRM_Navigation.spec.ts:24:9

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByPlaceholder('Username')
  - operation was aborted: Test timeout of 30000ms exceeded.

```

# Page snapshot

```yaml
- generic [ref=f2e3]:
  - generic:
    - complementary [ref=f2e4]:
      - navigation "Sidepanel" [ref=f2e5]:
        - generic [ref=f2e6]:
          - link [ref=f2e7] [cursor=pointer]:
            - /url: https://www.orangehrm.com/
            - img "client brand banner" [ref=f2e9]
          - text: 
        - generic [ref=f2e10]:
          - generic [ref=f2e11]:
            - generic [ref=f2e12]:
              - textbox "Search" [ref=f2e15]
              - button "" [ref=f2e16] [cursor=pointer]
            - separator [ref=f2e18]
          - list [ref=f2e19]:
            - listitem [ref=f2e20]:
              - link "Admin" [ref=f2e21] [cursor=pointer]:
                - /url: /web/index.php/admin/viewAdminModule
            - listitem [ref=f2e25]:
              - link "PIM" [ref=f2e26] [cursor=pointer]:
                - /url: /web/index.php/pim/viewPimModule
            - listitem [ref=f2e41]:
              - link "Leave" [ref=f2e42] [cursor=pointer]:
                - /url: /web/index.php/leave/viewLeaveModule
            - listitem [ref=f2e46]:
              - link "Time" [ref=f2e47] [cursor=pointer]:
                - /url: /web/index.php/time/viewTimeModule
            - listitem [ref=f2e54]:
              - link "Recruitment" [ref=f2e55] [cursor=pointer]:
                - /url: /web/index.php/recruitment/viewRecruitmentModule
            - listitem [ref=f2e62]:
              - link "My Info" [ref=f2e63] [cursor=pointer]:
                - /url: /web/index.php/pim/viewMyDetails
            - listitem [ref=f2e70]:
              - link "Performance" [ref=f2e71] [cursor=pointer]:
                - /url: /web/index.php/performance/viewPerformanceModule
            - listitem [ref=f2e80]:
              - link "Dashboard" [ref=f2e81] [cursor=pointer]:
                - /url: ""
            - listitem [ref=f2e85]:
              - link "Directory" [ref=f2e86] [cursor=pointer]:
                - /url: /web/index.php/directory/viewDirectory
            - listitem [ref=f2e90]:
              - link "Maintenance" [ref=f2e91] [cursor=pointer]:
                - /url: /web/index.php/maintenance/viewMaintenanceModule
            - listitem [ref=f2e96]:
              - link "Claim" [ref=f2e97] [cursor=pointer]:
                - /url: /web/index.php/claim/viewClaimModule
            - listitem [ref=f2e105]:
              - link "Buzz" [ref=f2e106] [cursor=pointer]:
                - /url: /web/index.php/buzz/viewBuzz
    - banner [ref=f2e110]:
      - generic [ref=f2e111]:
        - generic [ref=f2e112]:
          - text: 
          - heading "Dashboard" [level=6] [ref=f2e114]
        - link [ref=f2e116]:
          - /url: https://orangehrm.com/open-source/upgrade-to-advanced
          - button "Upgrade" [ref=f2e117] [cursor=pointer]
        - list [ref=f2e123]:
          - listitem [ref=f2e124]:
            - generic [ref=f2e125] [cursor=pointer]:
              - img "profile picture" [ref=f2e126]
              - paragraph [ref=f2e127]: John DoeMaheshMaheshMahesh
              - generic [ref=f2e128]: 
      - navigation "Topbar Menu" [ref=f2e130]:
        - list [ref=f2e131]:
          - button "" [ref=f2e133] [cursor=pointer]
  - generic [ref=f2e135]:
    - generic [ref=f2e137]:
      - generic [ref=f2e139]:
        - generic [ref=f2e141]:
          - generic [ref=f2e142]: 
          - paragraph [ref=f2e143]: Time at Work
        - separator [ref=f2e144]
        - generic [ref=f2e146]:
          - generic [ref=f2e147]:
            - img "profile picture" [ref=f2e149]
            - generic [ref=f2e150]:
              - paragraph [ref=f2e151]: Punched In
              - paragraph [ref=f2e152]: "Punched In: Today at 08:54 PM (GMT 0)"
          - generic [ref=f2e153]:
            - generic [ref=f2e154]: 11h 47m Today
            - button "" [ref=f2e155] [cursor=pointer]
          - separator [ref=f2e157]
          - generic [ref=f2e158]:
            - generic [ref=f2e159]:
              - paragraph [ref=f2e160]: This Week
              - paragraph [ref=f2e161]: Dec 21 - Dec 27
            - generic [ref=f2e162]:
              - generic [ref=f2e163]: 
              - paragraph [ref=f2e164]: 0h 0m
      - generic [ref=f2e168]:
        - generic [ref=f2e170]:
          - generic [ref=f2e171]: 
          - paragraph [ref=f2e172]: My Actions
        - separator [ref=f2e173]
        - generic [ref=f2e176]:
          - button [ref=f2e177] [cursor=pointer]
          - paragraph [ref=f2e183] [cursor=pointer]: (1) Pending Self Review
      - generic [ref=f2e185]:
        - generic [ref=f2e187]:
          - generic [ref=f2e188]: 
          - paragraph [ref=f2e189]: Quick Launch
        - separator [ref=f2e190]
        - generic [ref=f2e192]:
          - generic [ref=f2e193]:
            - button "Assign Leave" [ref=f2e194] [cursor=pointer]
            - generic "Assign Leave" [ref=f2e197]:
              - paragraph [ref=f2e198]: Assign Leave
          - generic [ref=f2e199]:
            - button "Leave List" [ref=f2e200] [cursor=pointer]
            - generic "Leave List" [ref=f2e207]:
              - paragraph [ref=f2e208]: Leave List
          - generic [ref=f2e209]:
            - button "Timesheets" [ref=f2e210] [cursor=pointer]
            - generic "Timesheets" [ref=f2e216]:
              - paragraph [ref=f2e217]: Timesheets
          - generic [ref=f2e218]:
            - button "Apply Leave" [ref=f2e219] [cursor=pointer]
            - generic "Apply Leave" [ref=f2e222]:
              - paragraph [ref=f2e223]: Apply Leave
          - generic [ref=f2e224]:
            - button "My Leave" [ref=f2e225] [cursor=pointer]
            - generic "My Leave" [ref=f2e230]:
              - paragraph [ref=f2e231]: My Leave
          - generic [ref=f2e232]:
            - button "My Timesheet" [ref=f2e233] [cursor=pointer]
            - generic "My Timesheet" [ref=f2e236]:
              - paragraph [ref=f2e237]: My Timesheet
      - generic [ref=f2e239]:
        - generic [ref=f2e241]:
          - generic [ref=f2e242]: 
          - paragraph [ref=f2e243]: Buzz Latest Posts
        - separator [ref=f2e244]
        - generic [ref=f2e246]:
          - generic [ref=f2e247]:
            - generic [ref=f2e248] [cursor=pointer]:
              - img "profile picture" [ref=f2e250]
              - generic [ref=f2e251]:
                - paragraph [ref=f2e252]: John Mike DoeMaheshMaheshMahesh
                - paragraph [ref=f2e253]: 2026-12-26 02:30 PM
            - separator [ref=f2e254]
            - paragraph [ref=f2e255]: e
          - generic [ref=f2e256]:
            - generic [ref=f2e257] [cursor=pointer]:
              - img "profile picture" [ref=f2e259]
              - generic [ref=f2e260]:
                - paragraph [ref=f2e261]: John Mike DoeMaheshMaheshMahesh
                - paragraph [ref=f2e262]: 2026-12-26 02:29 PM
            - separator [ref=f2e263]
            - paragraph [ref=f2e264]: e
          - generic [ref=f2e265]:
            - generic [ref=f2e266] [cursor=pointer]:
              - img "profile picture" [ref=f2e268]
              - generic [ref=f2e269]:
                - paragraph [ref=f2e270]: John Mike DoeMaheshMaheshMahesh
                - paragraph [ref=f2e271]: 2026-12-26 02:28 PM
            - separator [ref=f2e272]
            - paragraph [ref=f2e273]: e
          - generic [ref=f2e274]:
            - generic [ref=f2e275] [cursor=pointer]:
              - img "profile picture" [ref=f2e277]
              - generic [ref=f2e278]:
                - paragraph [ref=f2e279]: John Mike DoeMaheshMaheshMahesh
                - paragraph [ref=f2e280]: 2026-12-26 02:28 PM
            - separator [ref=f2e281]
            - paragraph [ref=f2e282]: e
          - generic [ref=f2e283]:
            - generic [ref=f2e284] [cursor=pointer]:
              - img "profile picture" [ref=f2e286]
              - generic [ref=f2e287]:
                - paragraph [ref=f2e288]: John Mike DoeMaheshMaheshMahesh
                - paragraph [ref=f2e289]: 2026-12-26 02:28 PM
            - separator [ref=f2e290]
            - paragraph [ref=f2e291]: e
      - generic [ref=f2e293]:
        - generic [ref=f2e294]:
          - paragraph [ref=f2e299]: Employees on Leave Today
          - generic [ref=f2e300] [cursor=pointer]: 
        - separator [ref=f2e301]
        - generic [ref=f2e303]:
          - img "No Content" [ref=f2e304]
          - paragraph [ref=f2e305]: No Employees are on Leave Today
      - generic [ref=f2e307]:
        - generic [ref=f2e309]:
          - generic [ref=f2e310]: 
          - paragraph [ref=f2e311]: Employee Distribution by Sub Unit
        - separator [ref=f2e312]
        - list [ref=f2e317]:
          - listitem [ref=f2e318] [cursor=pointer]:
            - generic "Human Resources" [ref=f2e320]
          - listitem [ref=f2e321] [cursor=pointer]:
            - generic "Unassigned" [ref=f2e323]
      - generic [ref=f2e325]:
        - generic [ref=f2e327]:
          - generic [ref=f2e328]: 
          - paragraph [ref=f2e329]: Employee Distribution by Location
        - separator [ref=f2e330]
        - list [ref=f2e335]:
          - listitem [ref=f2e336] [cursor=pointer]:
            - generic "Texas R&D" [ref=f2e338]
          - listitem [ref=f2e339] [cursor=pointer]:
            - generic "Unassigned" [ref=f2e341]
    - generic [ref=f2e342]:
      - paragraph [ref=f2e343]: OrangeHRM OS 5.9.1
      - paragraph [ref=f2e344]:
        - text: © 2005 - 2026
        - link "OrangeHRM, Inc" [ref=f2e345] [cursor=pointer]:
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