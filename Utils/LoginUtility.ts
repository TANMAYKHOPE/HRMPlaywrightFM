import{Page} from "@playwright/test";
import{LoginPage} from '../Pages/LoginPage';
import{testConfig} from '../Config/testconfig';
import test from "node:test";

export class LoginUtility{


   static async login(page:Page): Promise<void>{

    let loginPage= new LoginPage(page);

    await page.goto(testConfig.baseUrl);

    console.log(`Before login:- `, page.url());

    await loginPage.login(testConfig.credentials.username,testConfig.credentials.password);

    console.log(`After login:- `, page.url());


    }
}