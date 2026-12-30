export class LoginPage {
  constructor(page) {
    this.form = page.locator('#loginPanel');
  }

  async login(username, password) {
    await this.form.locator('input[name="username"]').fill(username);
    await this.form.locator('input[name="password"]').fill(password);
    await this.form.getByRole('button', { name: /^log in$/i }).click();
  }
}