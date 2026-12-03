import{test,expect}from'@playwright/test';
import{LoginPage}from'../pages/LoginPage';
import{InventoryPage}from'../pages/InventoryPage';
import{CartPage}from'../pages/CartPage';
import{CheckoutPage}from'../pages/CheckoutPage';
import * as testData from '../data/testData.json';


test.describe('E2E Test Suite for E-commerce Application',()=>{
    let loginPage: LoginPage;
    let inventoryPage:InventoryPage;
    let cartPage:CartPage;
    let checkoutPage:CheckoutPage;

    test.beforeEach(async({page})=>{
        loginPage=new LoginPage(page);
        inventoryPage=new InventoryPage(page);
        cartPage=new CartPage(page);
        checkoutPage=new CheckoutPage(page);

        await loginPage.navigate();
    });
    //Login Functionality Test Cases
    test.describe("Module 1: Login Functionality",()=>{
        test('TC01: Verify successful login with valid credentials',async({page})=>{
            await loginPage.login(testData.username,testData.password)
            await expect(page).toHaveURL(/.*inventory.html/);
        });
    test('TC02: Verify error message for invalid login',async({page})=>{
            await loginPage.login(testData.invalidUser,'wrong_pass');
            await expect(loginPage.errorMessage).toBeVisible();
            await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');

 });

 test('TC03: Verify Login Failure with Locked Out User Profile',async({page})=>{
            await loginPage.login('testData.lockedUser','testdata.validPassword');
            await expect(loginPage.errorMessage).toBeVisible();
            await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
     });

test('TC04: Login Validation Error Message when Password is Empty',async({page})=>{
           await loginPage.usernameInput.fill(testData.username);
           await loginPage.loginButton.click();
           await expect(loginPage.errorMessage).toBeVisible();
           await expect(loginPage.errorMessage).toHaveText('Epic sadface: Password is required');
 });

 test('TC05: Verification of Visual placeholder for Username and Password Fields',async({page})=>{
           await expect(loginPage.usernameInput).toHaveAttribute('placeholder','Username');
           await expect(loginPage.passwordInput).toHaveAttribute('placeholder','Password');
 });

     });
//Inventory page Functionality Test Cases
    test.describe("Module 2: Inventory Page Functionality",()=>{

        test.beforeEach(async({page})=>{
            await loginPage.login(testData.username,testData.password);
        });
        test('TC06: Verify Title Header exists on landing page',async({page})=>{
            await expect(inventoryPage.pageTitle).toBeVisible();
            await expect(inventoryPage.pageTitle).toHaveText('Products');

  });
  test('TC07: Adding Single Item increments Cart Badge',async({page})=>{
   await inventoryPage.addProductToCart(testData.products.backpack);
   await expect(inventoryPage.cartBadge).toHaveText('1');

});
test ('TC08: Removing item updates Cart Badge',async({page})=>{
    await inventoryPage.addProductToCart(testData.products.backpack);
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.removeProductFromCart(testData.products.backpack);
    await expect(inventoryPage.cartBadge).toHaveCount(0);

});
test('TC09:Multiple product selection stacks cart metrics counter',async({page})=>{ 
      await inventoryPage.addProductToCart(testData.products.backpack);
      await inventoryPage.addProductToCart(testData.products.backlight);
      await expect(inventoryPage.cartBadge).toHaveText('2'); 
});

test('TC10: Successful Logout from Inventory Page',async({page})=>{
    await inventoryPage.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');


});
});
// shopping cart page functionality test cases
test.describe("Module 3: Shopping Cart Page Functionality",()=>{
    test.beforeEach(async({page})=>{
        await loginPage.login(testData.username,testData.password);
   });
   test('TC11: Navigate to cart via cart icon click',async({page})=>{
    await inventoryPage.openCart();
    await expect(page).toHaveURL(/.*cart.html/);
   
   });
    test('TC12: Assert product information transfer cleanly to the cart inventory items array list',async({page})=>{
        await inventoryPage.addProductToCart(testData.products.backpack);
        await inventoryPage.openCart();
        const cartItemsCount=await cartPage.cartItems.count();
        expect(cartItemsCount).toBe(1);
    });
test('TC13: Ability to drop items directly from the cart component review section',async({page})=>{
    await inventoryPage.addProductToCart(testData.products.backpack);
    await inventoryPage.openCart();
    await cartPage.clickcheckout();
    await expect(page).toHaveURL(/.*checkout-step-one.html/);

    });
    test('TC14: Ability to continue shopping from the cart component review section',async({page})=>{
        await inventoryPage.addProductToCart(testData.products.backpack);
        await inventoryPage.openCart();
        await cartPage.clickContinueShopping();
        await expect(page).toHaveURL(/.*inventory.html/);
    });
    test('TC15: Checkout button redirection links directly onto client forms mapping wizard steps',async({page})=>{
        await inventoryPage.addProductToCart(testData.products.backpack);
        await inventoryPage.openCart();
        await cartPage.clickcheckout();
        await expect(page).toHaveURL(/.*checkout-step-one.html/);
    });
});


  

        });
        
        
