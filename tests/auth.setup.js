import {test as setup,expect} from '@playwright/test';

const authFile = "playwright/auth/auth.json";


setup("autheticator", async({page}) =>{

    await page.goto(process.env.baseurl);
    await page.locator('#user-name').fill(process.env.userid);
    await page.locator('#password').fill(process.env.pswd);
    await page.locator("#login-button").click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

    await page.context().storageState({path : authFile});
})