import { test, expect } from '@playwright/test';
import { LoginUtility } from '../Utils/LoginUtility';
import { Navigationutility, ModuleName } from '../Utils/NavigationUtility';
import { defineConfig, devices } from '@playwright/test';
import { testConfig } from '../Config/testconfig';




test.describe('---*OrangeHRM_Module_Navigations*---', () => {

    test.beforeEach(async ({ page }) => {
        //await LoginUtility.login(page);//we are using storage session concept here

        await page.goto(testConfig.baseUrl);
       await expect(page).toHaveURL(/\/dashboard\/index/);

    });

    let modules: ModuleName[] = [

        'Admin', 'Leave', 'Recruitment', 'Performance', 'Maintenance', 'Claim'
    ];

    for (let m of modules) {

        test(`Verify the navigation of HRM to ${m} `, async ({ page }) => {

            let navigate = new Navigationutility(page);

            await navigate.navigateTo(m);

        });

    }

});