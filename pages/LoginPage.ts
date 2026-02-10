import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

  async login(email: string, password: string) {
    await this.page.fill('[data-qa="login-email"]', email);
    await this.page.fill('[data-qa="login-password"]', password);
    await this.page.click('[data-qa="login-button"]');
  }

  async assertUserLoggedIn(username: string) {
    await expect(
      this.page.getByText(`Logged in as ${username}`)
    ).toBeVisible();
  }

  async logout() {
    await this.page.getByText('Logout').click();
  }
}
