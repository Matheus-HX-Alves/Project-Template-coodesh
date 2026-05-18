class BasePage {
  visit(path = '/') {
    cy.visit(path);
  }

  getByData(selector, options) {
    return cy.get(`[data-qa="${selector}"]`, options);
  }

  assertPath(path) {
    cy.location('pathname').should('eq', path);
  }
}

module.exports = { BasePage };
