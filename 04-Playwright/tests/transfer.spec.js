import { test, expect } from '@playwright/test';
import { createCustomer } from '../fixtures/customer.js';
import { AccountsPage } from '../pages/accounts-page.js';
import { RegistrationPage } from '../pages/registration-page.js';
import { TransferPage } from '../pages/transfer-page.js';

test('transfers funds and updates both account balances', async ({ page }) => {
  const customer = createCustomer();
  const registrationPage = new RegistrationPage(page);
  const accountsPage = new AccountsPage(page);
  const transferPage = new TransferPage(page);
  const amountInCents = 100;

  await registrationPage.open();
  await registrationPage.register(customer);
  await expect(
    page.getByRole('heading', { name: `Welcome ${customer.username}`, exact: true }),
  ).toBeVisible();

  await transferPage.openOverview();
  const originalAccount = transferPage.accountLinks().first();
  await expect(originalAccount).toBeVisible();
  const fromAccount = (await originalAccount.innerText()).trim();

  const toAccount = await accountsPage.openSavings(customer);
  expect(toAccount).not.toBe(fromAccount);

  // Read the starting balances after opening Savings, which can move funds.
  await transferPage.openOverview();
  const fromBefore = await transferPage.balanceInCents(fromAccount);
  const toBefore = await transferPage.balanceInCents(toAccount);
  expect(fromBefore, 'The source account must have at least $1.00').toBeGreaterThanOrEqual(
    amountInCents,
  );

  await transferPage.transfer(customer, fromAccount, toAccount, amountInCents);
  await expect(
    page.getByRole('heading', { name: 'Transfer Complete!', exact: true }),
  ).toBeVisible();

  await transferPage.openOverview();
  expect(await transferPage.balanceInCents(fromAccount)).toBe(fromBefore - amountInCents);
  expect(await transferPage.balanceInCents(toAccount)).toBe(toBefore + amountInCents);
});