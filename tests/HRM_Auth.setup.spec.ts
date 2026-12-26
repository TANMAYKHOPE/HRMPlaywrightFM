import{test as setup , expect} from '@playwright/test';
import { LoginUtility } from '../Utils/LoginUtility';

const authfile= 'auth/user.json';

setup(`Authenticate Orange HRM User`, async({page})=>{

//step 1:- Perform login

await LoginUtility.login(page);

//step 2:- Verify succesfully authetications

await expect(page).toHaveURL(/\/dashboard\/index/);


//step 3:- save authetication browser state

await page.context().storageState({path:authfile});




});