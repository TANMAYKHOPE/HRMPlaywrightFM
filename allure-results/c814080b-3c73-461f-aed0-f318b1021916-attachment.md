# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: HRM_Navigation.spec.ts >> ---*OrangeHRM_Module_Navigations*--- >> Verify the navigation of HRM to Admin 
- Location: tests\HRM_Navigation.spec.ts:24:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'Admin', exact: true })
  - operation was aborted: Test timeout of 30000ms exceeded.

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
> 12 |     await HRMModulelink.click();
     |                         ^ Error: locator.click: Test timeout of 30000ms exceeded.
  13 | 
  14 |     //await this.page.waitForLoadState();
  15 | 
  16 |     await expect(this.page).toHaveURL(/\/web\/index\.php\/(admin|leave|recruitment|performance|maintenance|claim)\//);
  17 | 
  18 | 
  19 | 
  20 |     }
  21 | }
```