# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: HRM_Login.spec.ts >> Login to OrangeHRM Application
- Location: tests\HRM_Login.spec.ts:4:1

# Error details

```
Error: page.goto: net::ERR_NAME_NOT_RESOLVED at https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e6]:
    - heading "This site can’t be reached" [level=1] [ref=e7]
    - paragraph [ref=e8]:
      - strong [ref=e9]: opensource-demo.orangehrmlive.com
      - text: ’s DNS address could not be found. Diagnosing the problem.
    - generic [ref=e10]:
      - paragraph
      - list [ref=e11]:
        - listitem [ref=e12]:
          - link "Try running Windows Network Diagnostics" [ref=e13] [cursor=pointer]:
            - /url: javascript:diagnoseErrors()
          - text: .
    - generic [ref=e14]: DNS_PROBE_STARTED
  - button "Reload" [ref=e17] [cursor=pointer]
```

# Test source

```ts
  1  | import{test, expect} from '@playwright/test';
  2  | import{testConfig} from '../Config/testconfig';
  3  | 
  4  | test(`Login to OrangeHRM Application`, async ({ page }) => {
  5  | 
> 6  | await page.goto(testConfig.baseUrl);
     |            ^ Error: page.goto: net::ERR_NAME_NOT_RESOLVED at https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
  7  | await page.getByRole('textbox', { name: 'Username' }).fill(testConfig.credentials.username);
  8  | await page.getByRole('textbox', { name: 'Password' }).fill(testConfig.credentials.password);
  9  | await page.getByRole('button', { name: 'Login' }).click();
  10 | 
  11 | await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
  12 | 
  13 | 
  14 | 
  15 | 
  16 | });
```