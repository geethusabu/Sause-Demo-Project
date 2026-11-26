import {test as base,expect} from '@playwright/test';
import { SauseDemoLoginPage } from '../pages/SauseDemoLoginPage';
import {SauseDemoHomepage} from '../pages/SauseDemoHomePage';
import {SauseDemoCartPage} from '../pages/SauseDemoCartPage';
import {SauceDemoCheckoutPage} from '../pages/SauceDemoCheckoutPage';

export const test= base.extend({

    login:async({page},use) =>{
    
        await use(new SauseDemoLoginPage(page));
    },

    home:async({page}, use) =>{
       await use(new SauseDemoHomepage(page));
    },

    cart:async({page}, use) =>{
        await use(new SauseDemoCartPage(page));
    },

    checkout : async({page}, use) =>{
        await use(new SauceDemoCheckoutPage(page));
    }

})
export {expect};