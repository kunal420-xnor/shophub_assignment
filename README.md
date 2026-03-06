# ShopHub Pro – Playwright Automation Framework

End-to-end UI automation for the ShopHub Pro login functionality, built with **Playwright + JavaScript** using the **Page Object Model (POM)** pattern.

---

## Project Structure

```
shophub-playwright/
├── pages/
│   ├── LoginPage.js         # POM: Login page locators & actions
│   └── DashboardPage.js     # POM: Post-login dashboard actions
├── tests/
│   └── login.spec.js        # All login test cases (5 suites)
├── test-data/
│   └── loginData.js         # Data-driven inputs (valid, invalid, edge cases)
├── config/
│   └── playwright.config.js # Browser/project config reference
├── playwright.config.js     # Root config (used by Playwright)
├── package.json
└── README.md
```

---

## Setup

### Prerequisites
- Node.js v16+
- npm

### Install Dependencies

```bash
npm install
npx playwright install
```

---

## Running Tests

| Command | Description |
|---|---|
| `npm test` | Run all tests (headless, all browsers) |
| `npm run test:headed` | Run with visible browser |
| `npm run test:chromium` | Chromium only |
| `npm run test:firefox` | Firefox only |
| `npm run test:webkit` | WebKit/Safari only |
| `npm run test:parallel` | Run with 4 parallel workers |
| `npm run test:report` | Open HTML report |
| `npm run test:ui` | Open Playwright UI mode |

---

## Test Coverage

### Suite 1 – UI & Accessibility
- Page loads successfully
- Email/password fields visible and interactable
- Password field masks input (`type="password"`)
- Login button visible and enabled
- Page title is present

### Suite 2 – Positive Login Flows
- Successful login as Admin, User, and Guest (data-driven)
- Admin panel visibility after admin login
- Redirect after successful login
- Logged-in user accessing `/login` is redirected

### Suite 3 – Negative Login Flows (Data-Driven)
- Wrong password
- Wrong email
- Both fields wrong
- Empty email
- Empty password
- Both fields empty
- Generic error message validation
- Security: error messages don't reveal email existence

### Suite 4 – Edge Cases & Security
- SQL injection in email/password fields
- XSS attempt in email field
- Extremely long email (256+ chars)
- Extremely long password (256+ chars)
- Email with leading/trailing spaces
- Uppercase email (case sensitivity)
- Invalid email format (no @)
- Special characters in password
- Rapid repeated login attempts (brute-force resilience)
- Session invalidation after logout

### Suite 5 – Cross-Browser Smoke
- Login page renders correctly on all browsers
- Successful login works across Chromium, Firefox, WebKit

---

## Reporting

After a test run, HTML reports are saved to `playwright-report/`. Open with:

```bash
npm run test:report
```

Screenshots and videos are captured automatically on test failure.

---

## Test Accounts

| Role  | Email | Password |
|-------|-------|----------|
| Admin | admin@shophub.com | admin123 |
| User  | user@example.com  | user123  |
| Guest | guest@demo.com    | guest123 |

---

## Design Principles

- **Page Object Model** – All locators and actions are encapsulated in page classes
- **Data-driven testing** – Test inputs are separated into `test-data/loginData.js`
- **Auto-waiting** – No `page.waitForTimeout()` in flow-critical steps; Playwright auto-waits on all assertions and actions
- **No hard waits** – Only minimal waits used post-click for observational assertions
- **Parallel execution** – Tests are fully independent and run in parallel by default
- **Cross-browser** – Configured for Chromium, Firefox, WebKit, Mobile Chrome, Mobile Safari
# shophub_assignment
