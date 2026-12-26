# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: HRM_Login.spec.ts >> OrangeHRM Login Tests using LocatorFactory and POM pattern >> Login to OrangeHRM Application
- Location: tests\HRM_Login.spec.ts:28:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByPlaceholder('Username')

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