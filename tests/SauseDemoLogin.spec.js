
import {test,expect} from '../Fixtures/test.fixtures';

test.beforeEach("Base URL loading", async({page}) =>{
    await page.goto(process.env.baseurl);
    await page.waitForTimeout(2000);

})

test("Verify Valid Login", async({page, login}) =>
{
    await login.setvalues(process.env.userid,process.env.pswd);
    await login.loginClick();
    await page.waitForTimeout(2000);
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
})