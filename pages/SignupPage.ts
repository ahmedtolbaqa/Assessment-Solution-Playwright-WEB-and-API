import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class SignupPage extends BasePage {

  async submitBasicInfo(name: string, email: string) {
    await this.page.fill('[data-qa="signup-name"]', name);
    await this.page.fill('[data-qa="signup-email"]', email);
    await this.page.click('[data-qa="signup-button"]');
  }

  async completeRegistration(password: string) {
    await this.page.check('#id_gender1');
    await this.page.fill('#password', password);

    await this.page.selectOption('#days', '10');
    await this.page.selectOption('#months', '5');
    await this.page.selectOption('#years', '1995');

    await this.page.fill('#first_name', 'Ahmed');
    await this.page.fill('#last_name', 'Tolba');
    await this.page.fill('#address1', 'Cairo');

    await this.page.selectOption('#country', 'Canada');
    await this.page.fill('#state', 'Ontario');
    await this.page.fill('#city', 'Toronto');
    await this.page.fill('#zipcode', '12345');
    await this.page.fill('#mobile_number', '01000000000');

    await this.page.click('[data-qa="create-account"]');
  }

  async assertAccountCreated() {
    await expect(this.page.getByText('Account Created!')).toBeVisible();
    await this.page.click('text=Continue');
  }
}
