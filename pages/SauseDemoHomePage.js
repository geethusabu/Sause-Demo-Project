export class SauseDemoHomepage
{
    constructor(page){
        this.page = page;
        this.homehead         =  page.getByText('Products');
        this.sortDropdown     =  page.locator('.product_sort_container');
        this.addTocartbutton  =  page.locator("//button[@id='add-to-cart-sauce-labs-backpack']");
        this.removeButton     =  page.locator('#remove-sauce-labs-backpack');
        this.cartIcon         =  page.locator('.shopping_cart_link');
    }
    
    async addTocartClick(){
       await this.addTocartbutton.click();
    }

    async cartIconClick(){
     await this.cartIcon.click();
    }
    
}