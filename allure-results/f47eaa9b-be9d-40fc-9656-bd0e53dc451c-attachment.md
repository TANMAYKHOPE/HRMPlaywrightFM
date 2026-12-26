# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: HRM_Navigation.spec.ts >> ---*OrangeHRM_Module_Navigations*--- >> Verify the navigation of HRM to Recruitment 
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
- generic [ref=f4e3]:
  - generic:
    - complementary [ref=f4e4]:
      - navigation "Sidepanel" [ref=f4e5]:
        - generic [ref=f4e6]:
          - link [ref=f4e7] [cursor=pointer]:
            - /url: https://www.orangehrm.com/
            - img "client brand banner" [ref=f4e9]
          - text: 
        - generic [ref=f4e10]:
          - generic [ref=f4e11]:
            - generic [ref=f4e12]:
              - textbox "Search" [ref=f4e15]
              - button "" [ref=f4e16] [cursor=pointer]
            - separator [ref=f4e18]
          - list [ref=f4e19]:
            - listitem [ref=f4e20]:
              - link "Admin" [ref=f4e21] [cursor=pointer]:
                - /url: /web/index.php/admin/viewAdminModule
            - listitem [ref=f4e25]:
              - link "PIM" [ref=f4e26] [cursor=pointer]:
                - /url: /web/index.php/pim/viewPimModule
            - listitem [ref=f4e41]:
              - link "Leave" [ref=f4e42] [cursor=pointer]:
                - /url: /web/index.php/leave/viewLeaveModule
            - listitem [ref=f4e46]:
              - link "Time" [ref=f4e47] [cursor=pointer]:
                - /url: /web/index.php/time/viewTimeModule
            - listitem [ref=f4e54]:
              - link "Recruitment" [ref=f4e55] [cursor=pointer]:
                - /url: /web/index.php/recruitment/viewRecruitmentModule
            - listitem [ref=f4e62]:
              - link "My Info" [ref=f4e63] [cursor=pointer]:
                - /url: /web/index.php/pim/viewMyDetails
            - listitem [ref=f4e70]:
              - link "Performance" [ref=f4e71] [cursor=pointer]:
                - /url: /web/index.php/performance/viewPerformanceModule
            - listitem [ref=f4e80]:
              - link "Dashboard" [ref=f4e81] [cursor=pointer]:
                - /url: ""
            - listitem [ref=f4e85]:
              - link "Directory" [ref=f4e86] [cursor=pointer]:
                - /url: /web/index.php/directory/viewDirectory
            - listitem [ref=f4e90]:
              - link "Maintenance" [ref=f4e91] [cursor=pointer]:
                - /url: /web/index.php/maintenance/viewMaintenanceModule
            - listitem [ref=f4e96]:
              - link "Claim" [ref=f4e97] [cursor=pointer]:
                - /url: /web/index.php/claim/viewClaimModule
            - listitem [ref=f4e105]:
              - link "Buzz" [ref=f4e106] [cursor=pointer]:
                - /url: /web/index.php/buzz/viewBuzz
    - banner [ref=f4e110]:
      - generic [ref=f4e111]:
        - generic [ref=f4e112]:
          - text: 
          - heading "Dashboard" [level=6] [ref=f4e114]
        - link [ref=f4e116]:
          - /url: https://orangehrm.com/open-source/upgrade-to-advanced
          - button "Upgrade" [ref=f4e117] [cursor=pointer]
        - list [ref=f4e123]:
          - listitem [ref=f4e124]:
            - generic [ref=f4e125] [cursor=pointer]:
              - img "profile picture" [ref=f4e126]
              - paragraph [ref=f4e127]: John DoeMaheshMaheshMahesh
              - generic [ref=f4e128]: 
      - navigation "Topbar Menu" [ref=f4e130]:
        - list [ref=f4e131]:
          - button "" [ref=f4e133] [cursor=pointer]
  - generic [ref=f4e135]:
    - generic [ref=f4e137]:
      - generic [ref=f4e139]:
        - generic [ref=f4e141]:
          - generic [ref=f4e142]: 
          - paragraph [ref=f4e143]: Time at Work
        - separator [ref=f4e144]
        - generic [ref=f4e146]:
          - generic [ref=f4e147]:
            - img "profile picture" [ref=f4e149]
            - generic [ref=f4e150]:
              - paragraph [ref=f4e151]: Punched In
              - paragraph [ref=f4e152]: "Punched In: Today at 08:54 PM (GMT 0)"
          - generic [ref=f4e153]:
            - generic [ref=f4e154]: 11h 46m Today
            - button "" [ref=f4e155] [cursor=pointer]
          - separator [ref=f4e157]
          - generic [ref=f4e158]:
            - generic [ref=f4e159]:
              - paragraph [ref=f4e160]: This Week
              - paragraph [ref=f4e161]: Dec 21 - Dec 27
            - generic [ref=f4e162]:
              - generic [ref=f4e163]: 
              - paragraph [ref=f4e164]: 0h 0m
      - generic [ref=f4e168]:
        - generic [ref=f4e170]:
          - generic [ref=f4e171]: 
          - paragraph [ref=f4e172]: My Actions
        - separator [ref=f4e173]
        - generic [ref=f4e176]:
          - button [ref=f4e177] [cursor=pointer]
          - paragraph [ref=f4e183] [cursor=pointer]: (1) Pending Self Review
      - generic [ref=f4e185]:
        - generic [ref=f4e187]:
          - generic [ref=f4e188]: 
          - paragraph [ref=f4e189]: Quick Launch
        - separator [ref=f4e190]
        - generic [ref=f4e192]:
          - generic [ref=f4e193]:
            - button "Assign Leave" [ref=f4e194] [cursor=pointer]
            - generic "Assign Leave" [ref=f4e197]:
              - paragraph [ref=f4e198]: Assign Leave
          - generic [ref=f4e199]:
            - button "Leave List" [ref=f4e200] [cursor=pointer]
            - generic "Leave List" [ref=f4e207]:
              - paragraph [ref=f4e208]: Leave List
          - generic [ref=f4e209]:
            - button "Timesheets" [ref=f4e210] [cursor=pointer]
            - generic "Timesheets" [ref=f4e216]:
              - paragraph [ref=f4e217]: Timesheets
          - generic [ref=f4e218]:
            - button "Apply Leave" [ref=f4e219] [cursor=pointer]
            - generic "Apply Leave" [ref=f4e222]:
              - paragraph [ref=f4e223]: Apply Leave
          - generic [ref=f4e224]:
            - button "My Leave" [ref=f4e225] [cursor=pointer]
            - generic "My Leave" [ref=f4e230]:
              - paragraph [ref=f4e231]: My Leave
          - generic [ref=f4e232]:
            - button "My Timesheet" [ref=f4e233] [cursor=pointer]
            - generic "My Timesheet" [ref=f4e236]:
              - paragraph [ref=f4e237]: My Timesheet
      - generic [ref=f4e239]:
        - generic [ref=f4e241]:
          - generic [ref=f4e242]: 
          - paragraph [ref=f4e243]: Buzz Latest Posts
        - separator [ref=f4e244]
        - generic [ref=f4e246]:
          - generic [ref=f4e247]:
            - generic [ref=f4e248] [cursor=pointer]:
              - img "profile picture" [ref=f4e250]
              - generic [ref=f4e251]:
                - paragraph [ref=f4e252]: John Mike DoeMaheshMaheshMahesh
                - paragraph [ref=f4e253]: 2026-12-26 02:30 PM
            - separator [ref=f4e254]
            - paragraph [ref=f4e255]: e
          - generic [ref=f4e256]:
            - generic [ref=f4e257] [cursor=pointer]:
              - img "profile picture" [ref=f4e259]
              - generic [ref=f4e260]:
                - paragraph [ref=f4e261]: John Mike DoeMaheshMaheshMahesh
                - paragraph [ref=f4e262]: 2026-12-26 02:29 PM
            - separator [ref=f4e263]
            - paragraph [ref=f4e264]: e
          - generic [ref=f4e265]:
            - generic [ref=f4e266] [cursor=pointer]:
              - img "profile picture" [ref=f4e268]
              - generic [ref=f4e269]:
                - paragraph [ref=f4e270]: John Mike DoeMaheshMaheshMahesh
                - paragraph [ref=f4e271]: 2026-12-26 02:28 PM
            - separator [ref=f4e272]
            - paragraph [ref=f4e273]: e
          - generic [ref=f4e274]:
            - generic [ref=f4e275] [cursor=pointer]:
              - img "profile picture" [ref=f4e277]
              - generic [ref=f4e278]:
                - paragraph [ref=f4e279]: John Mike DoeMaheshMaheshMahesh
                - paragraph [ref=f4e280]: 2026-12-26 02:28 PM
            - separator [ref=f4e281]
            - paragraph [ref=f4e282]: e
          - generic [ref=f4e283]:
            - generic [ref=f4e284] [cursor=pointer]:
              - img "profile picture" [ref=f4e286]
              - generic [ref=f4e287]:
                - paragraph [ref=f4e288]: John Mike DoeMaheshMaheshMahesh
                - paragraph [ref=f4e289]: 2026-12-26 02:28 PM
            - separator [ref=f4e290]
            - paragraph [ref=f4e291]: e
      - generic [ref=f4e293]:
        - generic [ref=f4e294]:
          - paragraph [ref=f4e299]: Employees on Leave Today
          - generic [ref=f4e300] [cursor=pointer]: 
        - separator [ref=f4e301]
        - generic [ref=f4e303]:
          - img "No Content" [ref=f4e304]
          - paragraph [ref=f4e305]: No Employees are on Leave Today
      - generic [ref=f4e307]:
        - generic [ref=f4e309]:
          - generic [ref=f4e310]: 
          - paragraph [ref=f4e311]: Employee Distribution by Sub Unit
        - separator [ref=f4e312]
        - list [ref=f4e317]:
          - listitem [ref=f4e318] [cursor=pointer]:
            - generic "Human Resources" [ref=f4e320]
          - listitem [ref=f4e321] [cursor=pointer]:
            - generic "Unassigned" [ref=f4e323]
      - generic [ref=f4e325]:
        - generic [ref=f4e327]:
          - generic [ref=f4e328]: 
          - paragraph [ref=f4e329]: Employee Distribution by Location
        - separator [ref=f4e330]
        - list [ref=f4e335]:
          - listitem [ref=f4e336] [cursor=pointer]:
            - generic "Texas R&D" [ref=f4e338]
          - listitem [ref=f4e339] [cursor=pointer]:
            - generic "Unassigned" [ref=f4e341]
    - generic [ref=f4e342]:
      - paragraph [ref=f4e343]: OrangeHRM OS 5.9.1
      - paragraph [ref=f4e344]:
        - text: © 2005 - 2026
        - link "OrangeHRM, Inc" [ref=f4e345] [cursor=pointer]:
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