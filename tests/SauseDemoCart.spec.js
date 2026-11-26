import {test,expect} from '../Fixtures/test.fixtures'

test.beforeEach("Verify cart page URL", async({page}) =>
{
    await page.goto("https://www.saucedemo.com/cart.html");
    await expect(page).toHaveURL(process.env.carturl);

})

test("Verify Your cart text ", async({page,cart}) =>
{
    await expect(cart.yourcart).toHaveText("Your Cart");
})

test("Verify Continue shopping Button", async({page,cart})=>
{
    await expect(cart.continueShoppping).toBeEnabled();
    
})
test("Verify checkout button click", async({page,cart}) =>
{

    await cart.checkoutClick();
    await expect(cart.checkoutInfo).toHaveText("Checkout: Your Information");
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
    await page.waitForTimeout(2000);

})

