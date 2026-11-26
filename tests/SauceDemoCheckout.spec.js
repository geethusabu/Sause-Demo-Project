import {test,expect} from '../Fixtures/test.fixtures'

test.beforeEach("Verify checkout page URL", async({page}) =>
{
    await page.goto("https://www.saucedemo.com/checkout-step-one.html");
    

})

test("Verify Continue with checkout", async({page,checkout}) =>
{

    await checkout.informationFill(process.env.firstname,process.env.lastname,process.env.zipvalue);
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html");
    await expect(page.getByText("Checkout: Overview")).toBeVisible();

})

test("Verify Finish Button click", async({page,checkout}) =>{
  await page.goto("https://www.saucedemo.com/checkout-step-two.html");
  await checkout.finishButtonClick();
  await expect(checkout.thankyouText).toHaveText("Thank you for your order!");
  await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html");

})