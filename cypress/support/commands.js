// =============================================================
//  Custom Cypress Commands – AlphaPay QA Assessment
//
//  Navigation rule:
//    Always start from cy.visit('/') and click through the UI.
//    Never navigate directly to /login, /register, etc.
//    The confirmed auth routes are:
//      Login  → https://alphapay.netlify.app/auth/login
//      Signup → reached by clicking "Sign Up" from the home page
// =============================================================

/**
 * cy.goToLoginPage()
 * Visits the home page and clicks the Login button to reach /auth/login.
 */
Cypress.Commands.add('goToLoginPage', () => {
  cy.visit('/');
  cy.contains('a, button', /log in|login|sign in/i, { timeout: 10000 })
    .first()
    .click();
  cy.url({ timeout: 10000 }).should('include', '/auth/login');
});

/**
 * cy.goToSignupPage()
 * Visits the home page and clicks the Sign Up button to reach the registration page.
 */
Cypress.Commands.add('goToSignupPage', () => {
  cy.visit('/');
  cy.contains('a, button', /sign up|register|create account|get started/i, { timeout: 10000 })
    .first()
    .click();
  cy.url({ timeout: 10000 }).should('include', '/auth');
});

/**
 * cy.login(email, password)
 * Navigates to the login page via the home page button, then authenticates.
 *
 * @param {string} email
 * @param {string} password
 */
Cypress.Commands.add('login', (email, password) => {
  cy.goToLoginPage();

  cy.get('input[name="email"], input[type="email"], input[placeholder*="Email"]', { timeout: 10000 })
    .first()
    .clear()
    .type(email);

  cy.get('input[name="password"], input[type="password"]')
    .first()
    .clear()
    .type(password);

  cy.get('button[type="submit"], button').contains(/log in|sign in|login/i).click();

  // Confirm we navigated away from the login page
  cy.url({ timeout: 15000 }).should('not.include', '/auth/login');
});

/**
 * cy.signup(userData)
 * Navigates to the signup page via the home page button, then completes the form.
 *
 * @param {object} userData - { full_name, email, username, phone_number, password }
 */
Cypress.Commands.add('signup', (userData) => {
  cy.goToSignupPage();

  cy.get('input[name="full_name"], input[placeholder*="Full Name"], input[placeholder*="full name"]', { timeout: 10000 })
    .first()
    .clear()
    .type(userData.full_name);

  cy.get('input[name="email"], input[type="email"], input[placeholder*="Email"]')
    .first()
    .clear()
    .type(userData.email);

  cy.get('input[name="username"], input[placeholder*="Username"], input[placeholder*="username"]')
    .first()
    .clear()
    .type(userData.username);

  cy.get('input[name="phone_number"], input[placeholder*="Phone"], input[type="tel"]')
    .first()
    .clear()
    .type(userData.phone_number);

  cy.get('input[name="password"], input[type="password"]')
    .first()
    .clear()
    .type(userData.password);

  cy.get('button[type="submit"], button').contains(/sign up|register|create account/i).click();

  // Confirm we left the signup page
  cy.url({ timeout: 15000 }).should('not.include', '/auth/register');
});

/**
 * cy.navigateToProfile()
 * After login, navigates to the profile/edit page by clicking through the dashboard UI.
 */
Cypress.Commands.add('navigateToProfile', () => {
  // Try clicking a visible profile / account link in the nav first
  cy.get('body').then(($body) => {
    const hasProfileLink = $body.find('a, button').toArray()
      .some((el) => /profile|account|edit profile/i.test(el.innerText));

    if (hasProfileLink) {
      cy.contains('a, button', /profile|account|edit profile/i).first().click();
    } else {
      // Many dashboards hide profile under an avatar/user-menu dropdown
      cy.get('[data-testid="user-menu"], .avatar, .user-avatar, .profile-icon, img[alt*="avatar"], img[alt*="profile"]')
        .first()
        .click();
      cy.contains('a, button', /profile|account|edit profile/i, { timeout: 8000 })
        .first()
        .click();
    }
  });
});

/**
 * cy.navigateToSettings()
 * After login, navigates to the settings / security page by clicking through the dashboard UI.
 */
Cypress.Commands.add('navigateToSettings', () => {
  cy.get('body').then(($body) => {
    const hasSettingsLink = $body.find('a, button').toArray()
      .some((el) => /settings|security|change password/i.test(el.innerText));

    if (hasSettingsLink) {
      cy.contains('a, button', /settings|security|change password/i).first().click();
    } else {
      cy.get('[data-testid="user-menu"], .avatar, .user-avatar, .profile-icon, img[alt*="avatar"], img[alt*="profile"]')
        .first()
        .click();
      cy.contains('a, button', /settings|security|change password/i, { timeout: 8000 })
        .first()
        .click();
    }
  });
});

/**
 * cy.updateProfile(fullName, username)
 * After login, navigates to the profile page via the dashboard and updates fields.
 *
 * @param {string} fullName
 * @param {string} username
 */
Cypress.Commands.add('updateProfile', (fullName, username) => {
  cy.navigateToProfile();

  cy.get('input[name="full_name"], input[placeholder*="Full Name"], input[placeholder*="full name"]', { timeout: 10000 })
    .first()
    .clear()
    .type(fullName);

  cy.get('input[name="username"], input[placeholder*="Username"]')
    .first()
    .clear()
    .type(username);

  cy.get('button[type="submit"], button').contains(/save|update|submit/i).click();

  cy.contains(/profile updated|update successful|saved/i, { timeout: 10000 }).should('be.visible');
});

/**
 * cy.changePassword(currentPassword, newPassword)
 * After login, navigates to the settings page via the dashboard and changes the password.
 *
 * @param {string} currentPassword
 * @param {string} newPassword
 */
Cypress.Commands.add('changePassword', (currentPassword, newPassword) => {
  cy.navigateToSettings();

  cy.get(
    'input[name="current_password"], input[name="old_password"], input[placeholder*="Current Password"], input[placeholder*="Old Password"]',
    { timeout: 10000 }
  )
    .first()
    .clear()
    .type(currentPassword);

  cy.get('input[name="new_password"], input[placeholder*="New Password"]')
    .first()
    .clear()
    .type(newPassword);

  cy.get('body').then(($body) => {
    const confirmField = $body.find('input[name="confirm_password"], input[placeholder*="Confirm"]');
    if (confirmField.length) {
      cy.wrap(confirmField).first().clear().type(newPassword);
    }
  });

  cy.get('button[type="submit"], button').contains(/change|update|save/i).click();

  cy.contains(/password updated|update successful|changed/i, { timeout: 10000 }).should('be.visible');
});

/**
 * cy.logout()
 * Logs the user out via the navigation menu and asserts redirect to auth/home.
 */
Cypress.Commands.add('logout', () => {
  cy.get('body').then(($body) => {
    if ($body.find('[data-testid="logout"], [data-cy="logout"]').length) {
      cy.get('[data-testid="logout"], [data-cy="logout"]').first().click();
    } else if (
      $body.find('a, button').toArray().some((el) => /logout|sign out|log out/i.test(el.innerText))
    ) {
      cy.contains('a, button', /logout|sign out|log out/i).first().click();
    } else {
      // Logout hidden inside a user-menu dropdown
      cy.get('[data-testid="user-menu"], .avatar, .user-avatar, .profile-icon, img[alt*="avatar"], img[alt*="profile"]')
        .first()
        .click();
      cy.contains('a, button', /logout|sign out|log out/i, { timeout: 8000 })
        .first()
        .click();
    }
  });

  // After logout the app redirects to /auth/login or the home page
  cy.url({ timeout: 10000 }).should('satisfy', (url) => {
    return (
      url.includes('/auth/login') ||
      url === Cypress.config('baseUrl') + '/'
    );
  });
});

/**
 * cy.assertToast(message)
 * Asserts a visible toast/snackbar notification.
 *
 * @param {string|RegExp} message
 */
Cypress.Commands.add('assertToast', (message) => {
  cy.contains(message, { timeout: 8000 }).should('be.visible');
});

/**
 * cy.waitForPageLoad()
 * Waits for the document readyState to be complete.
 */
Cypress.Commands.add('waitForPageLoad', () => {
  cy.get('body').should('be.visible');
  cy.document().its('readyState').should('eq', 'complete');
});
