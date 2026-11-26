import {test,expect} from '../Fixtures/test.fixtures';

test.beforeEach("Verify home URL", async({page}) =>
{
    await page.goto("https://www.saucedemo.com/inventory.html");
    await expect(page).toHaveURL(process.env.homeurl);

})

test("Verify Products text", async({home}) =>
{
    await expect(home.homehead).toHaveText("Products")
})

test("Select Dropdown Prize low to high", async({page,home}) =>
{
    await home.sortDropdown.selectOption({index:2});
    await page.waitForTimeout(2000);
})

test("Verify Add to Cart button", async({page,home}) =>
{
    await home.addTocartClick();
    await expect (home.removeButton).toBeVisible();
})

test ("Click on Cart Icon and verify", async({page,home}) =>
{
    await home.cartIconClick();
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
})