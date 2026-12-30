import { test, expect } from '@playwright/test';
import { createCustomer } from '../fixtures/customer.js';
import { RegistrationPage } from '../pages/registration-page.js';
import { LoginPage } from '../pages/login-page.js';

test('rejects a valid username with a wrong password', async ({ page }) => {
  const customer = createCustomer();
  const registrationPage = new RegistrationPage(page);
  const loginPage = new LoginPage(page);

  await registrationPage.open();
  await registrationPage.register(customer);
  await expect(
    page.getByText(/Your account was created successfully/i),
  ).toBeVisible();

  await page.getByRole('link', { name: 'Log Out', exact: true }).click();
  await loginPage.login(customer.username, 'WrongPassword!123');

  await expect(
    page.getByText('The username and password could not be verified.', { exact: true }),
  ).toBeVisible();
});