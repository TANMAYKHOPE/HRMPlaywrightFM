import { Page , Locator, expect } from "@playwright/test";
import { LocatorFactory, LocatorConfig } from '../Utils/LocatorFactory';
import Locators from '../Locators/locators.json';


export class LoginPage{

private LocatorFactory: LocatorFactory;

constructor(private page: Page) {
    this.LocatorFactory = new LocatorFactory(page);
}

async login(username: string, password: string){

await this.LocatorFactory.getLocator(Locators.login.Username as LocatorConfig).fill(username);
await this.LocatorFactory.getLocator(Locators.login.Password as LocatorConfig).fill(password);
await this.LocatorFactory.getLocator(Locators.login.LoginButton as LocatorConfig).click();

} 

}




