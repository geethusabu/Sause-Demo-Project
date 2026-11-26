export class SauseDemoCartPage{

    constructor(page){
        this.yourcart           =  page.getByText('Your Cart');
        this.continueShoppping  =  page.locator('#continue-shopping');
        this.checkoutButton     =  page.locator('#checkout');
        this.checkoutInfo       =  page.getByText('Checkout: Your Information');
        this.continueButton     =  page.locator('#continue');
        
    }

    async contiinueShoppingButtonClick(){

       await this.continueShoppping.click();
    }

    async checkoutClick(){
       await this.checkoutButton.click();

    }

}