// rahulshettyacademy.com/client/auth/login
// anontest123@gmail.com
// Test1234
const { test, expect } = require('@playwright/test');
import { PageObjectManager } from '../tests/pageObjects/PageObjectManager';

const testData = JSON.parse(JSON.stringify(require("../tests/utils/placeOrderTestData.json")));

// test.beforeAll(async function () {
//     await page.route('https://rahulshettyacademy.com/client/', async route => {
//         await route.fulfill({
//             status: 200,
//             contentType: 'text/html',
//             body: `
//         <html>
//           <body>
//             <h1>Practice Automation Page</h1>
//             <input type="text" id="username" placeholder="Enter username">
//             <button id="submit-btn">Submit</button>
//           </body>
//         </html>
//       `
//         })
//     })
// });

for (const data of testData) {
    test(`E2E Scenario Test - ${data.countryText}`, async function ({ page }) {

        const pageObjectManager = new PageObjectManager(page);

        const loginPage = pageObjectManager.getLoginPage();
        const dashboardPage = pageObjectManager.getDashboardPage();
        const checkoutPage = pageObjectManager.getCheckoutPage();
        const cartPage = pageObjectManager.getCartPage();
        const myOrdersPage = pageObjectManager.getMyOrdersPage();
        const orderDetailsPage = pageObjectManager.getOrderDetailsPage();
        const thankyouPage = pageObjectManager.getThankyouPage();


        await loginPage.goTo();
        await loginPage.validLogin(data.username, data.password);

        await dashboardPage.addProductToCart(data.productName);
        await dashboardPage.navigateToCart();

        const flag = await cartPage.verifyProductVisible();
        await expect(flag).toBeTruthy();
        await cartPage.goToCheckoutPage();

        await checkoutPage.selectCountry(data.countryText, data.expectedCountry);
        await expect(checkoutPage.checkoutEmail).toHaveText(data.username);
        await checkoutPage.placeOrder();

        await expect(thankyouPage.getThankyouLocator()).toHaveText(data.thankyouText);
        const orderId = await thankyouPage.getOrderId();

        await thankyouPage.goToMyOrdersPage();

        await myOrdersPage.goToMyOrder(orderId);

        const orderDetailId = await orderDetailsPage.getOrderDetailId();
        await expect(orderId.includes(orderDetailId)).toBeTruthy();



    });
}