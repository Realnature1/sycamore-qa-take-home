import { expect } from '@playwright/test';

export class TransferPage {
  constructor(page) {
    this.page = page;
  }

  async openOverview() {
    await this.page.getByRole('link', { name: 'Accounts Overview', exact: true }).click();
  }

  accountLinks() {
    return this.page.getByRole('table').getByRole('link', { name: /^\d+$/ });
  }

  async balanceInCents(accountNumber) {
    const accountLink = this.page.getByRole('link', {
      name: accountNumber,
      exact: true,
    });
    const row = this.page.getByRole('row').filter({ has: accountLink });
    const balanceCell = row.getByRole('cell').nth(1);

    await expect(balanceCell).toHaveText(/^-?\$[\d,]+\.\d{2}$/);
    const amount = (await balanceCell.innerText()).replace(/[$,]/g, '');
    return Math.round(Number(amount) * 100);
  }

  async transfer(customer, fromAccount, toAccount, amountInCents) {
    await this.page.getByRole('link', { name: 'Transfer Funds', exact: true }).click();

    await expect(
      this.page.getByText(`Welcome ${customer.firstName} ${customer.lastName}`, {
        exact: true,
      }),
    ).toBeVisible();

    await this.page.locator('#amount').fill((amountInCents / 100).toFixed(2));
    await this.page.locator('#fromAccountId').selectOption(fromAccount);
    await this.page.locator('#toAccountId').selectOption(toAccount);
    await this.page.getByRole('button', { name: 'Transfer', exact: true }).click();
  }
}