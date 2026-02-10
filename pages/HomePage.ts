import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  async open() {
    await this.navigateTo('https://www.automationexercise.com');
  }

  async goToAuthPage() {
    await this.clickByText('Signup / Login');
  }
}
