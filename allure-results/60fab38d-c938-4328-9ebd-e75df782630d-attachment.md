# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: HRM_NavigationFixture.spec.ts >> ---*OrangeHRM_Module_Navigations_Fixtures*--- >> Verify the navigation of HRM using Fixtures to Admin 
- Location: tests\HRM_NavigationFixture.spec.ts:15:9

# Error details

```
Test timeout of 30000ms exceeded while setting up "loggedInPage".
```

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/dashboard\/index/
Received string:  "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"

Call log:
  - Expect "toHaveURL" with timeout 15000ms
    - locator resolved to <html>…</html>
    - unexpected value "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
    - waiting for "https://opensource-demo.orangehrmlive.com/web/index.php/auth/validate" navigation to finish...
  - operation was aborted: Test timeout of 30000ms exceeded.

```

```yaml
- img "company-branding"
- heading "Login" [level=5]
- paragraph: "Username : Admin"
- paragraph: "Password : admin123"
- text:  Username
- textbox "Username": Admin
- text:  Password
- textbox "Password": admin123
- button "Login"
- paragraph: Forgot your password?
- link:
  - /url: https://www.linkedin.com/company/orangehrm/mycompany/
- link:
  - /url: https://www.facebook.com/OrangeHRM/
- link:
  - /url: https://twitter.com/orangehrm?lang=en
- link:
  - /url: https://www.youtube.com/c/OrangeHRMInc
- paragraph: OrangeHRM OS 5.9.1
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
- img "orangehrm-logo"
```

# Test source

```ts
  1  | import{test as base , expect , Page} from  '@playwright/test';
  2  | import { LoginUtility } from '../Utils/LoginUtility';
  3  | import { Navigationutility } from '../Utils/NavigationUtility';
  4  | 
  5  | type CustomFixtures ={
  6  | 
  7  |      loggedInPage :Page;
  8  |      navigation :Navigationutility;
  9  | };
  10 | 
  11 |  export let test =base.extend<CustomFixtures>({
  12 | 
  13 |   loggedInPage : async ({page}, use)=>{
  14 |   await LoginUtility.login(page);
> 15 |   await expect(page).toHaveURL(/\/dashboard\/index/, {timeout: 15000});
     |                      ^ Error: expect(page).toHaveURL(expected) failed
  16 | 
  17 |   await use(page);
  18 | 
  19 | 
  20 |   },
  21 | 
  22 |   navigation: async({loggedInPage}, use)=>{
  23 | 
  24 |     let navutils= new Navigationutility(loggedInPage);
  25 |     await use(navutils);
  26 |   }
  27 | 
  28 | 
  29 | 
  30 |  });
  31 |  export{expect};
```