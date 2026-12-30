import { test, expect } from '@playwright/test';
import { createCustomer } from '../fixtures/customer.js';
import { RegistrationPage } from '../pages/registration-page.js';

test('registers a new ParaBank customer', async ({ page }) => {
  const customer = createCustomer();

  const registrationPage = new RegistrationPage(page);
  await registrationPage.open();
  await registrationPage.register(customer);

  await expect(
    page.getByRole('heading', {
      name: `Welcome ${customer.username}`,
      exact: true,
    }),
  ).toBeVisible();

  await expect(
    page.getByText(/Your account was created successfully/i),
  ).toBeVisible();
});