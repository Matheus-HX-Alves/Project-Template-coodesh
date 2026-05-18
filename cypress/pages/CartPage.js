const { BasePage } = require('./BasePage');
const { routes } = require('../utils/routes');

class CartPage extends BasePage {
  elements = {
    checkoutButton: () => cy.get('.col-sm-6 > .btn')
  };

  visit() {
    super.visit(routes.cart);
  }

  assertLoaded() {
    this.assertPath(routes.cart);
  }

  proceedToCheckout() {
    this.elements.checkoutButton().click();
  }
}

module.exports = { CartPage };
