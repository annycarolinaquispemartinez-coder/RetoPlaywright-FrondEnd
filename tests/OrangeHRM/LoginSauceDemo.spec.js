// @ts-check
const { test, expect } = require('@playwright/test');
const { loginPage } = require('../../Test/CredencialesPOM');

test.describe('Reto de Automatización QA – FrontEnd: Sauce Demo', () => {
    test('El usuario puede iniciar sesión con credenciales válidas', async ({ page }) => {
        const login = new loginPage(page);
        await login.goToLoginPage();
        await login.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL(/.*inventory/);
        await expect(page.locator('.title')).toHaveText('Products');
    });

    test('El usuario no puede iniciar sesión con credenciales inválidas', async ({ page }) => {
        const login = new loginPage(page);
        await login.goToLoginPage();
        await login.login('invalid_user', 'invalid_pass');
        await expect(page.locator('[data-test="error"]')).toBeVisible();
    });

    test('El usuario bloqueado no puede iniciar sesión', async ({ page }) => {
        const login = new loginPage(page);
        await login.goToLoginPage();
        await login.login('locked_out_user', 'secret_sauce');
        await expect(page.locator('[data-test="error"]')).toBeVisible();
    });

    test('El usuario puede agregar un producto al carrito desde la página de productos', async ({ page }) => {
        const login = new loginPage(page);
        await login.goToLoginPage();
        await login.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL(/.*inventory/);
        await page.click('text=Sauce Labs Backpack');
        await page.click('button[data-test^="add-to-cart"]');
        await page.click('.shopping_cart_link');
        await expect(page.locator('.cart_item')).toContainText('Sauce Labs Backpack');
    });

    test('El usuario puede ver los productos agregados en el carrito de compras', async ({ page }) => {
        const login = new loginPage(page);
        await login.goToLoginPage();
        await login.login('standard_user', 'secret_sauce');
        await page.click('button[data-test^="add-to-cart"]');
        await page.click('.shopping_cart_link');
        await expect(page.locator('.cart_item')).toBeVisible();
    });

    test('El usuario puede completar el proceso de compra hasta la confirmación', async ({ page }) => {
        const login = new loginPage(page);
        await login.goToLoginPage();
        await login.login('standard_user', 'secret_sauce');
        await page.click('button[data-test^="add-to-cart"]');
        await page.click('.shopping_cart_link');
        await page.click('button[data-test="checkout"]');
        await page.fill('[data-test="firstName"]', 'Juan');
        await page.fill('[data-test="lastName"]', 'Pérez');
        await page.fill('[data-test="postalCode"]', '12345');
        await page.click('input[data-test="continue"]');
        await page.click('button[data-test="finish"]');
        await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
    });
});
