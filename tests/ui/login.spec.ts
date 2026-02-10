import { test } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { SignupPage } from '../../pages/SignupPage';
import { LoginPage } from '../../pages/LoginPage';
import { createUser } from '../../test-data/users';

test('User can register and login successfully', async ({ page }) => {
  const homePage = new HomePage(page);
  const signupPage = new SignupPage(page);
  const loginPage = new LoginPage(page);

  const user = createUser();

  await homePage.open();
  await homePage.goToAuthPage();

  await signupPage.submitBasicInfo(user.username, user.email);
  await signupPage.completeRegistration(user.password);
  await signupPage.assertAccountCreated();

  await loginPage.logout();

  await homePage.goToAuthPage();
  await loginPage.login(user.email, user.password);
  await loginPage.assertUserLoggedIn(user.username);
});
