export class RegistrationPage {
  constructor(page) {
    this.page = page;
  }

  field(label) {
    return this.page
      .getByRole('row')
      .filter({ has: this.page.getByText(label, { exact: true }) })
      .locator('input');
  }

  async open() {
    await this.page.goto('/parabank/index.htm');
    await this.page.getByRole('link', { name: 'Register', exact: true }).click();
  }

  async register(customer) {
    await this.field('First Name:').fill(customer.firstName);
    await this.field('Last Name:').fill(customer.lastName);
    await this.field('Address:').fill(customer.street);
    await this.field('City:').fill(customer.city);
    await this.field('State:').fill(customer.state);
    await this.field('Zip Code:').fill(customer.zipCode);
    await this.field('Phone #:').fill(customer.phone);
    await this.field('SSN:').fill(customer.ssn);
    await this.field('Username:').fill(customer.username);
    await this.field('Password:').fill(customer.password);
    await this.field('Confirm:').fill(customer.password);
    await this.page.getByRole('button', { name: 'Register', exact: true }).click();
  }
}