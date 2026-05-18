const { BasePage } = require('./BasePage');
const { routes } = require('../utils/routes');
const { parseCurrencyValue } = require('../utils/currency');

class CheckoutPage extends BasePage {
  elements = {
    checkoutTitle: () => cy.contains('.breadcrumb .active', 'Checkout'),
    addressDetailsTitle: () => cy.contains('.heading', 'Address Details'),
    reviewOrderTitle: () => cy.contains('.heading', 'Review Your Order'),
    orderTable: () => cy.get('#cart_info table'),
    productRows: () => cy.get('#cart_info tbody tr').not(':last'),
    productDescription: () => cy.get('#cart_info .cart_description'),
    productPrice: () => cy.get('#cart_info .cart_price'),
    productQuantity: () => cy.get('#cart_info .cart_quantity'),
    productTotal: () => cy.get('#cart_info .cart_total'),
    cartTotalRow: () => cy.get('#cart_info tbody tr').last()
  };

  assertLoaded() {
    this.assertPath(routes.checkout);
    this.elements.checkoutTitle().should('be.visible');
    this.elements.addressDetailsTitle().should('be.visible');
    this.elements.reviewOrderTitle().should('be.visible');
    this.elements.orderTable().should('be.visible');
  }

  assertOrderHasProducts() {
    this.elements.productRows().should('have.length.greaterThan', 0);
    this.elements.productDescription().should('be.visible');
    this.elements.productPrice().should('be.visible');
    this.elements.productQuantity().should('be.visible');
    this.elements.productTotal().should('be.visible');
  }

  getCalculatedProductsTotal() {
    return this.elements.productRows().then(($rows) => {
      let total = 0;

      $rows.each((_, row) => {
        const $row = Cypress.$(row);
        const price = parseCurrencyValue($row.find('.cart_price p').text());
        const quantity = Number($row.find('.cart_quantity button').text().trim());

        total += price * quantity;
      });

      return total;
    });
  }

  getDisplayedOrderTotal() {
    return this.elements.cartTotalRow()
      .find('.cart_total_price')
      .invoke('text')
      .then(parseCurrencyValue);
  }

  assertDisplayedTotalMatchesProductsSum() {
    this.getCalculatedProductsTotal().then((calculatedTotal) => {
      this.getDisplayedOrderTotal().should('eq', calculatedTotal);
    });
  }
}

module.exports = { CheckoutPage };
