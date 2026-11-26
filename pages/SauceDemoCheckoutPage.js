export class SauceDemoCheckoutPage{

    constructor(page){

        this.firstName     =  page.locator("//input[@id='first-name']")
        this.lastName      =  page.locator("//input[@id='last-name']");
        this.zipCode       =  page.locator("//input[@id='postal-code']");
        this.continue      =  page.locator("//input[@id='continue']");
        this.finishButton  =  page.locator('#finish');
        this.thankyouText  =  page.getByText('Thank you for your order!');
    }

    async informationFill(fname,lname,zip){
       await this.firstName.fill(fname);
       await this.lastName.fill(lname);
       await this.zipCode.fill(zip);
       await this.continue.click(); 
    }

    async finishButtonClick(){
        await this.finishButton.click();
    }
}