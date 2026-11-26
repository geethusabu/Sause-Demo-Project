export class SauseDemoLoginPage
{
    constructor(page){
        this.page = page;
        this.username =  page.locator('#user-name')
        this.password =  page.locator("#password");
        this.loginButton = page.locator("#login-button");
    }

    async setvalues(user,pass)
    {
       await this.username.fill(user);
        await this.password.fill(pass);
        
    }

    async loginClick()
    {
        await this.loginButton.click();
    }
}