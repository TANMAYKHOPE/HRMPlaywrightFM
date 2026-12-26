# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: HRM_Navigation.spec.ts >> ---*OrangeHRM_Module_Navigations*--- >> Verify the navigation of HRM to Maintenance 
- Location: tests\HRM_Navigation.spec.ts:20:9

# Error details

```
Error: page.goto: Test ended.
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", waiting until "load"
  - operation was aborted: Test ended.

```

# Test source

```ts
  1  | import{Page} from "@playwright/test";
  2  | import{LoginPage} from '../Pages/LoginPage';
  3  | import{testConfig} from '../Config/testconfig';
  4  | import test from "node:test";
  5  | 
  6  | export class LoginUtility{
  7  | 
  8  | 
  9  |    static async login(page:Page): Promise<void>{
  10 | 
  11 |     let loginPage= new LoginPage(page);
  12 | 
> 13 |     await page.goto(testConfig.baseUrl);
     |                ^ Error: page.goto: Test ended.
  14 | 
  15 |     await loginPage.login(testConfig.credentials.username,testConfig.credentials.password);
  16 | 
  17 | 
  18 |     }
  19 | }
```