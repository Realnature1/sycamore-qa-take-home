# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: savings.spec.js >> opens a Savings account and lists it in Accounts Overview
- Location: tests/savings.spec.js:6:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Account Opened!', exact: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Account Opened!', exact: true }) with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Account Opened!', exact: true })

```

```yaml
- link:
  - /url: admin.htm
  - img
- link "ParaBank":
  - /url: index.htm
  - img "ParaBank"
- paragraph: Experience the difference
- list:
  - listitem: Solutions
  - listitem:
    - link "About Us":
      - /url: about.htm
  - listitem:
    - link "Services":
      - /url: services.htm
  - listitem:
    - link "Products":
      - /url: http://www.parasoft.com/jsp/products.jsp
  - listitem:
    - link "Locations":
      - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
  - listitem:
    - link "Admin Page":
      - /url: admin.htm
- list:
  - listitem:
    - link "home":
      - /url: index.htm
  - listitem:
    - link "about":
      - /url: about.htm
  - listitem:
    - link "contact":
      - /url: contact.htm
- paragraph: Welcome Felicity Green
- heading "Account Services" [level=2]
- list:
  - listitem:
    - link "Open New Account":
      - /url: openaccount.htm
  - listitem:
    - link "Accounts Overview":
      - /url: overview.htm
  - listitem:
    - link "Transfer Funds":
      - /url: transfer.htm
  - listitem:
    - link "Bill Pay":
      - /url: billpay.htm
  - listitem:
    - link "Find Transactions":
      - /url: findtrans.htm
  - listitem:
    - link "Update Contact Info":
      - /url: updateprofile.htm
  - listitem:
    - link "Request Loan":
      - /url: requestloan.htm
  - listitem:
    - link "Log Out":
      - /url: logout.htm
- heading "Error!" [level=1]
- paragraph: An internal error has occurred and has been logged.
- list:
  - listitem:
    - link "Home":
      - /url: index.htm
    - text: "|"
  - listitem:
    - link "About Us":
      - /url: about.htm
    - text: "|"
  - listitem:
    - link "Services":
      - /url: services.htm
    - text: "|"
  - listitem:
    - link "Products":
      - /url: http://www.parasoft.com/jsp/products.jsp
    - text: "|"
  - listitem:
    - link "Locations":
      - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
    - text: "|"
  - listitem:
    - link "Site Map":
      - /url: sitemap.htm
    - text: "|"
  - listitem:
    - link "Contact Us":
      - /url: contact.htm
- paragraph: © Parasoft. All rights reserved.
- list:
  - listitem: "Visit us at:"
  - listitem:
    - link "www.parasoft.com":
      - /url: http://www.parasoft.com/
```

# Test source

```ts
  1  | import { expect } from '@playwright/test';
  2  | 
  3  | export class AccountsPage {
  4  |   constructor(page) {
  5  |     this.page = page;
  6  |   }
  7  | 
  8  |   async openSavings(customer) {
  9  |     await this.page.getByRole('link', { name: 'Open New Account', exact: true }).click();
  10 | 
  11 |     await expect(
  12 |       this.page.getByText(`Welcome ${customer.firstName} ${customer.lastName}`, {
  13 |         exact: true,
  14 |       }),
  15 |     ).toBeVisible();
  16 | 
  17 |     await this.page.locator('#type').selectOption({ label: 'SAVINGS' });
  18 |     await expect(this.page.locator('#fromAccountId')).toHaveValue(/^\d+$/);
  19 |     await this.page.getByRole('button', { name: 'Open New Account', exact: true }).click();
  20 | 
  21 |     await expect(
  22 |       this.page.getByRole('heading', { name: 'Account Opened!', exact: true }),
> 23 |     ).toBeVisible();
     |       ^ Error: expect(locator).toBeVisible() failed
  24 | 
  25 |     const newAccountLink = this.page.getByRole('link', { name: /^\d+$/ });
  26 |     await expect(newAccountLink).toBeVisible();
  27 |     return (await newAccountLink.innerText()).trim();
  28 |   }
  29 | }
```