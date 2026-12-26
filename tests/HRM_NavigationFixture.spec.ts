import { test, expect } from '../Fixtures/baseFixture';
import { LoginUtility } from '../Utils/LoginUtility';
import { Navigationutility, ModuleName } from '../Utils/NavigationUtility';
import { defineConfig, devices } from '@playwright/test';


let modules: ModuleName[] = [

        'Admin', 'Leave', 'Recruitment', 'Performance', 'Maintenance', 'Claim'
    ];

    test.describe('---*OrangeHRM_Module_Navigations_Fixtures*---', () => {

    for (let m of modules) {

        test(`Verify the navigation of HRM using Fixtures to ${m} `, async ({ navigation, loggedInPage }) => {

            
             await navigation.navigateTo(m);
             await expect(loggedInPage).toHaveURL(/\/web\/index\.php\//);

        });

    }

});