import { test, expect } from '@playwright/test';
import { createCustomer } from '../fixtures/customer.js';
import { AccountsPage } from '../pages/accounts-page.js';
import { RegistrationPage } from '../pages/registration-page.js';

test('opens a Savings account and lists it in Accounts Overview', async ({ page }) => {
  const customer = createCustomer();
  const registrationPage = new RegistrationPage(page);
  const accountsPage = new AccountsPage(page);

  await registrationPage.open();
  await registrationPage.register(customer);

  await expect(
    page.getByRole('heading', { name: `Welcome ${customer.username}`, exact: true }),
  ).toBeVisible();

  const accountNumber = await accountsPage.openSavings(customer);

  await page.getByRole('link', { name: 'Accounts Overview', exact: true }).click();
  await expect(
    page.getByRole('link', { name: accountNumber, exact: true }),
  ).toBeVisible();
});