import{Page,Locator}from'@playwright/test';

export class CartPage{
    readonly page:Page;
    readonly removeButton:Locator;
    readonly continueShopingButton:Locator;
    readonly checkoutButton:Locator;
    readonly cartItems:Locator;

    constructor(page:Page){
        this.page=page;
        this.cartItems=page.locator('.cart_item');
        this.removeButton=page.locator('.cart_button');
        this.continueShopingButton=page.locator('#continue-shopping');
        this.checkoutButton=page.locator('#checkout');

    }
async clickcheckout(){
    await this.checkoutButton.click();          
}
async clickContinueShopping(){
    await this.continueShopingButton.click();   
}










}
