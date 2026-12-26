import{test as base , expect , Page} from  '@playwright/test';
import { LoginUtility } from '../Utils/LoginUtility';
import { Navigationutility } from '../Utils/NavigationUtility';

type CustomFixtures ={

     loggedInPage :Page;
     navigation :Navigationutility;
};

 export let test =base.extend<CustomFixtures>({

  loggedInPage : async ({page}, use)=>{
 // await LoginUtility.login(page); day 5 approcch
 await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
  await expect(page).toHaveURL(/\/dashboard\/index/, {timeout: 5000});

  await use(page);


  },

  navigation: async({loggedInPage}, use)=>{

    let navutils= new Navigationutility(loggedInPage);
    await use(navutils);
  }



 });
 export{expect};