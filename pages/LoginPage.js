// pages/LoginPage.js

class LoginPage {
  constructor(page) {
    this.page = page;

    this.emailInput     = page.locator('input[type="email"]').first();
    this.passwordInput  = page.locator('input[type="password"]').first();
    this.loginButton    = page.locator('button:has-text("Sign In")');
    this.forgotPassword = page.locator('a:has-text("Forgot your password")');

    // Error divs exist in DOM but are hidden until triggered
    this.emailError    = page.locator('#emailError');
    this.passwordError = page.locator('#passwordError');

    // Post-login
    this.logoutButton  = page.locator('button:has-text("Logout")');
    this.adminPanelNav = page.locator('text=Admin Panel');
  }

  async goto() {
    await this.page.goto('/');
  }

  async fillEmail(email) {
    await this.emailInput.fill(email);
  }

  async fillPassword(password) {
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async login(email, password) {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickLogin();
  }

  async isLoggedIn() {
    return this.logoutButton.isVisible();
  }

  async logout() {
    // Use JS click to avoid mobile overlay interception
    await this.logoutButton.dispatchEvent('click');
    await this.loginButton.waitFor({ state: 'visible', timeout: 5000 });
  }
}

module.exports = { LoginPage };
