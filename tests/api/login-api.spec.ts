import { test, expect, APIRequestContext } from '@playwright/test';
import { createUser } from '../../test-data/users';

const BASE_URL = 'https://automationexercise.com/api';

test.describe('Login API Tests', () => {
  let user: ReturnType<typeof createUser>;

  test.beforeEach(() => {
    user = createUser();
    user.email = `user_${Date.now()}_${Math.floor(Math.random() * 1000)}@mail.com`;
  });

  test('Create, login, delete and verify invalid login', async ({ request }: { request: APIRequestContext }) => {
    const fullUser = {
      name: user.username,
      email: user.email,
      password: user.password,
      title: 'Mr',
      birth_date: '01',
      birth_month: '01',
      birth_year: '1990',
      firstname: user.username,
      lastname: 'Test',
      company: 'TestCompany',
      address1: 'Street 123',
      address2: 'Apt 456',
      country: 'United States',
      zipcode: '12345',
      state: 'TestState',
      city: 'TestCity',
      mobile_number: '1234567890',
    };

    const createResponse = await request.post(`${BASE_URL}/createAccount`, { form: fullUser });
    expect([200, 201]).toContain(createResponse.status());
    const createBody = await createResponse.json();
    expect(['User created!', 'Email already exists!']).toContain(createBody.message);

    const loginResponse = await request.post(`${BASE_URL}/verifyLogin`, {
      form: { email: user.email, password: user.password },
    });
    expect(loginResponse.status()).toBe(200);
    const loginBody = await loginResponse.json();
    expect(loginBody.message).toBe('User exists!');

    const deleteResponse = await request.delete(`${BASE_URL}/deleteAccount`, {
      form: { email: user.email, password: user.password },
    });
    expect(deleteResponse.status()).toBe(200);
    const deleteBody = await deleteResponse.json();
    expect(deleteBody.message).toBe('Account deleted!');

    const invalidLoginResponse = await request.post(`${BASE_URL}/verifyLogin`, {
      form: { email: user.email, password: user.password },
    });

    console.log('Invalid login response:', invalidLoginResponse.status(), await invalidLoginResponse.json());
    expect(invalidLoginResponse.status()).toBe(200); 
    const invalidBody = await invalidLoginResponse.json();
    expect(invalidBody.responseCode).toBe(404);
    expect(invalidBody.message).toBe('User not found!');
  });
});
