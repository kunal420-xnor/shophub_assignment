

class DashboardPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    
    this.logoutButton    = page.locator('a:has-text("Logout"), button:has-text("Logout"), a:has-text("Sign Out")');
    this.userGreeting    = page.locator('[class*="welcome"], [class*="user"], nav .user, .navbar .user');
    this.navBar          = page.locator('nav, .navbar, header');
    this.adminPanel      = page.locator('a:has-text("Admin"), a[href*="admin"]');
  }

  async logout() {
    await this.logoutButton.click();
  }

  async isAdminPanelVisible() {
    return this.adminPanel.isVisible();
  }

  async getCurrentUrl() {
    return this.page.url();
  }
}

module.exports = { DashboardPage };
