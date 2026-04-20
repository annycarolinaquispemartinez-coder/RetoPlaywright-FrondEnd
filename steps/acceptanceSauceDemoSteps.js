const { Given, When, Then, BeforeAll, Before, AfterAll } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { loginPage } = require('../Test/CredencialesPOM.js');
const { chromium } = require('playwright');

let browser;

BeforeAll({ timeout: 10000 }, async () => {
  browser = await chromium.launch({ headless: !process.env.HEADED });
});

Before(function () {
  this.browser = browser;
});

AfterAll(async () => {
  await browser.close();
});

let page;
let login;

Given('el usuario está en la página de login', async function () {
  page = await this.browser.newPage();
  login = new loginPage(page);
  await login.goToLoginPage();
});

When('el usuario ingresa el nombre de usuario {string} y la contraseña {string}', async function (username, password) {
  // Mapear nombres de usuario en español a los reales de Sauce Demo
  const userMap = {
    'usuario_estándar': 'standard_user',
    'usuario_bloqueado': 'locked_out_user',
    'usuario_problema': 'problem_user',
    'usuario_fallo_rendimiento': 'performance_glitch_user',
    'usuario_error': 'error_user',
    'usuario_visual': 'visual_user',
  };
  const passMap = {
    'salsa secreta': 'secret_sauce'
  };
  const realUsername = userMap[username] || username;
  const realPassword = passMap[password] || password;
  await login.login(realUsername, realPassword);
});

Then('el usuario debería ver la página de productos', async function () {
  await expect(page).toHaveURL(/.*inventory/);
  await expect(page.locator('.title')).toHaveText('Products');
});

Then('el usuario debería ver un mensaje de error de login', async function () {
  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

Given('el usuario ha iniciado sesión como {string} con contraseña {string}', async function (username, password) {
  page = await this.browser.newPage();
  login = new loginPage(page);
  // Mapear nombres de usuario y contraseña
  const userMap = {
    'usuario_estándar': 'standard_user',
    'usuario_bloqueado': 'locked_out_user',
    'usuario_problema': 'problem_user',
    'usuario_fallo_rendimiento': 'performance_glitch_user',
    'usuario_error': 'error_user',
    'usuario_visual': 'visual_user',
  };
  const passMap = {
    'salsa secreta': 'secret_sauce'
  };
  const realUsername = userMap[username] || username;
  const realPassword = passMap[password] || password;
  await login.goToLoginPage();
  await login.login(realUsername, realPassword);
  await expect(page).toHaveURL(/.*inventory/);
});

When('el usuario agrega el producto {string} al carrito', async function (productName) {
  await page.click(`text=${productName}`);
  await page.click('button[data-test^="add-to-cart"]');
});

Then('el producto {string} debería aparecer en el carrito', async function (productName) {
  await page.click('.shopping_cart_link');
  await expect(page.locator('.cart_item')).toContainText(productName);
});

Given('el usuario ha agregado productos al carrito', async function () {
  page = await this.browser.newPage();
  login = new loginPage(page);
  await login.goToLoginPage();
  await login.login('standard_user', 'secret_sauce');
  await page.click('button[data-test^="add-to-cart"]');
});

When('el usuario navega al carrito de compras', async function () {
  await page.click('.shopping_cart_link');
});

Then('el usuario debería ver los productos agregados en el carrito', async function () {
  await expect(page.locator('.cart_item')).toBeVisible();
});

Given('el usuario tiene productos en el carrito', async function () {
  page = await this.browser.newPage();
  login = new loginPage(page);
  await login.goToLoginPage();
  await login.login('standard_user', 'secret_sauce');
  await page.click('button[data-test^="add-to-cart"]');
});

When('el usuario completa el proceso de compra', async function () {
  await page.click('.shopping_cart_link');
  await page.click('button[data-test="checkout"]');
  await page.fill('[data-test="firstName"]', 'Juan');
  await page.fill('[data-test="lastName"]', 'Pérez');
  await page.fill('[data-test="postalCode"]', '12345');
  await page.click('input[data-test="continue"]');
  await page.click('button[data-test="finish"]');
});

Then('el usuario debería ver un mensaje de confirmación de compra exitosa', async function () {
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
});
