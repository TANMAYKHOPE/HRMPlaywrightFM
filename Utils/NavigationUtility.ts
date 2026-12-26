import {Page, expect} from "@playwright/test";
import { promises } from "node:readline";
export type ModuleName =
|'Admin'|'Leave'|'Recruitment'|'Performance'|'Maintenance'|'Claim';

export class Navigationutility{
    constructor(private readonly page:Page){}
    async navigateTo(moduleName : ModuleName):Promise<void>{

   let HRMModulelink = this.page.getByRole('link',{name:moduleName, exact:true});

    await HRMModulelink.click();

    //await this.page.waitForLoadState();

    await expect(this.page).toHaveURL(/\/web\/index\.php\/(admin|leave|recruitment|performance|maintenance|claim)\//);



    }
}