// Import custom commands
import './commands';

// Suppress uncaught exception noise from the app under test.
// This prevents Cypress from failing on 3rd-party script errors that are
// outside our control (e.g. analytics, chat widgets).
Cypress.on('uncaught:exception', (err) => {
  if (
    err.message.includes('ResizeObserver loop limit exceeded') ||
    err.message.includes('Non-Error promise rejection') ||
    err.message.includes('Script error')
  ) {
    return false;
  }
});

// Global before-each: clear cookies and local storage to start each test clean
beforeEach(() => {
  cy.clearCookies();
  cy.clearLocalStorage();
});
