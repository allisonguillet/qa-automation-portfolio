import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login válido en SauceDemo', async ({ page }) => {
  
  //Crear nuevo objeto
  const loginPage = new LoginPage(page);

  //Ir a la página de prueba
  await page.goto('https://www.saucedemo.com');

  //Validar que estámos en la página de login
  await expect(page).toHaveURL(/.*saucedemo/);
  await expect(page).toHaveTitle('Swag Labs');

  //Ejecutar Login -- Enviar los datos al mátodo login del archivo loginPage
  await loginPage.login('standard_user', 'secret_sauce');

  //Esperar a que el login termine
  await page.waitForURL(/.*inventory/, { timeout: 10000 });

  //Verificar que llegamos a la página de productos
  await expect(page).toHaveURL(/.*inventory/);
});



/*
// GENERADO CON CODEGEN
test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
});
*/