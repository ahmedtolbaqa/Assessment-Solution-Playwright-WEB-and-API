# Playwright Automation – Signup & Login Flow

## Project Overview
This project automates user signup and login flows on the website:
[https://www.automationexercise.com]
It verifies that a new account can be created, logs out, and logs in successfully using the same credentials.

---

## Project Structure
playwright-login/
  pages/
    BasePage.ts
    HomePage.ts
    SignupPage.ts
    LoginPage.ts
  tests/
    login.spec.ts
  playwright.config.ts
  README.mdcd /path/to/playwright-login
git init



- `pages/` – contains Page Object Model classes for each page 
    BasePage.ts
    HomePage.ts
    SignupPage.ts
    LoginPage.ts
- `tests/` – contains test files using Playwright Test.
- `playwright.config.ts` – configuration for Playwright (browsers, retries, screenshots, traces).
- `README.md` – this file.

---

## Test Flow

1. Open the website (`HomePage`)
2. Navigate to **Signup / Login**
3. Signup a new user (`SignupPage`)
4. Assert account creation
5. Logout
6. Login with the same credentials (`LoginPage`)
7. Assert that the username appears after login

---

## Running the Tests

Open a terminal in the project root and run:

# Run all tests headless
npx playwright test

# Run tests with browser visible
npx playwright test --headed

# Run a single test file
npx playwright test tests/login.spec.ts --headed

# Open HTML report
npx playwright show-report

-----
## Features 
- Page Object Model (POM) for maintainable code
- Dynamic test data generation for emails
- Assertions to verify success of signup and login
- Screenshots and video recording on test failure
- Cross-browser testing (Chrome, Firefox, Safari)
- Trace collection on retry for debugging

-------
## Flow Digram
    HomePage --> SignupPage
    SignupPage -->|Create Account| AccountCreated
    SignupPage --> LoginPage
    LoginPage -->|Login| LoggedInUser
    LoggedInUser --> Logout
------------------------------------------------------------------------------
## API Automation Details

### **API Test Flow:**
1. **Create Account** – **POST** request to `/createAccount` with user details.
2. **Login (Valid Credentials)** – **POST** request to `/verifyLogin` to verify login with valid credentials.
3. **Login (Invalid Credentials)** – **POST** request to `/verifyLogin` with invalid credentials to assert that the response returns a `404` error with the message `'User not found!'`.
4. **Delete Account** – **DELETE** request to `/deleteAccount` to remove the user.

### **Tasks Completed:**
- Automated the login API tests using Playwright.
- Valid login with correct credentials asserted with status code `200` and message `'User exists!'`.
- Invalid login attempted after deleting the user, returning a `404` error with message `'User not found!'`.
- All assertions on status code and response messages are in place.

---

### **API Flow Diagram:**
1. **Create Account**
   - **POST** `/createAccount`
   - Request body includes user details.
   - Response: `201` - User created.

2. **Login with Valid Credentials**
   - **POST** `/verifyLogin`
   - Request body includes email and password.
   - Response: `200` - User exists.

3. **Delete Account**
   - **DELETE** `/deleteAccount`
   - Request body includes email and password.
   - Response: `200` - Account deleted.

4. **Login with Invalid Credentials**
   - **POST** `/verifyLogin`
   - Attempt to login with the deleted account.
   - Response: `404` - User not found.


## For running the API Tests
 npx playwright test "api/login-api.spec.ts" 
