import{test, expect} from '@playwright/test';
import{testConfig} from '../Config/testconfig';
import { LoginPage } from '../Pages/LoginPage';
import { defineConfig, devices } from '@playwright/test';

/*Day  1 and Day 2 code*/
/*test.describe('OrangeHRM Login Tests', () => {
test(`Login to OrangeHRM Application`, async ({ page }) => {

    let loginPage = new LoginPage(page);

  await page.goto(testConfig.baseUrl);

  await loginPage.login(testConfig.credentials.username, testConfig.credentials.password);




});

});*/

//Day 3 code using LocatorFactory and POM pattern


test.describe('OrangeHRM Login Tests using LocatorFactory and POM pattern', () => {

test(`Login to OrangeHRM Application`, async ({ page }) => {

    let loginPage= new LoginPage(page);

  await page.goto(testConfig.baseUrl, {waitUntil: 'domcontentloaded'});
  await loginPage.login(testConfig.credentials.username, testConfig.credentials.password);
  await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
});

});