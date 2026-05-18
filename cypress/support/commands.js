const { LoginPage } = require('../pages/LoginPage');

Cypress.Commands.add('login', (username, password) => {
  const loginPage = new LoginPage();

  loginPage.visit();
  loginPage.login(username, password);
});

Cypress.Commands.add('getByData', (selector, ...args) => {
  return cy.get(`[data-test="${selector}"]`, ...args);
});
