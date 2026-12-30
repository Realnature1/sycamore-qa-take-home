import { expect } from '@playwright/test';

export class AccountsPage {
  constructor(page) {
    this.page = page;
  }

  async openSavings(customer) {
    await this.page.getByRole('link', { name: 'Open New Account', exact: true }).click();

    await expect(
      this.page.getByText(`Welcome ${customer.firstName} ${customer.lastName}`, {
        exact: true,
      }),
    ).toBeVisible();

    await this.page.locator('#type').selectOption({ label: 'SAVINGS' });
    await expect(this.page.locator('#fromAccountId')).toHaveValue(/^\d+$/);
    await this.page.getByRole('button', { name: 'Open New Account', exact: true }).click();

    await expect(
      this.page.getByRole('heading', { name: 'Account Opened!', exact: true }),
    ).toBeVisible();

    const newAccountLink = this.page.getByRole('link', { name: /^\d+$/ });
    await expect(newAccountLink).toBeVisible();
    return (await newAccountLink.innerText()).trim();
  }
}