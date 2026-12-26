# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: HRM_Navigation.spec.ts >> ---*OrangeHRM_Module_Navigations*--- >> Verify the navigation of HRM to Maintenance 
- Location: tests\HRM_Navigation.spec.ts:20:9

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/web\/index\.php\/(Admin'|'Leave'|'Recruitment'|'Performance'|'Maintenance'|'Claim)\//
Received string:  "https://opensource-demo.orangehrmlive.com/web/index.php/maintenance/purgeEmployee"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × locator resolved to <html>…</html>
       - unexpected value "https://opensource-demo.orangehrmlive.com/web/index.php/maintenance/purgeEmployee"

```

```yaml
- heading "Administrator Access" [level=6]
- text: You have requested to access a critical Administrator function in OrangeHRM and are required to validate your credentials below  Username
- textbox [disabled]: Admin
- text:  Password
- textbox
- button "Cancel"
- button "Confirm"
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