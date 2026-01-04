class LoginPage {
  constructor() {
    // Updated selectors
    this.usernameField = "//input[@id='user-name']";  // adjust selectors accordingly
    this.passwordField = "//input[@id='password']";  // adjust selectors accordingly
    this.loginButton = "#login-button";             // adjust selectors accordingly
   }

  async navigateToLoginScreen() {
    const url = process.env.URL; // Ensure the URL is correctly loaded from the .env file
    if (!url) {
        throw new Error("URL is not defined in the environment variables!");
    }
    console.log(`Navigating to: ${url}`);
    await page.goto(url);
  }

  async isPageLoaded() {
    await page.waitForLoadState('networkidle');
  }

  async isUserNameFieldTypeable(username) {
    const checkUsername = await page.locator(this.usernameField);
    await checkUsername.fill(username);
  }

  async isPasswordFieldTypeable(password) {
    const checkPassword = await page.locator(this.passwordField);
    await checkPassword.fill(password);
  }

  async loginClickability() {
    const loginButtonLocator = page.locator(this.loginButton);
    await loginButtonLocator.click();
    await page.waitForTimeout(5000);
  }

  // Simplified login success check method


  async pause() {
    await page.waitForTimeout(3000);
  }
}

module.exports = { LoginPage };
