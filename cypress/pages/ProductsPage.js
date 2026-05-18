const { BasePage } = require('./BasePage');
const { routes } = require('../utils/routes');

class ProductsPage extends BasePage {
  elements = {
    title: () => cy.contains('.title', 'All Products'),
    productCards: () => cy.get('.features_items .product-image-wrapper'),
    firstProductCard: () => this.elements.productCards().first(),
    firstProductAddToCartButton: () => this.elements.firstProductCard().find('.productinfo .add-to-cart'),
    cartModal: () => cy.get('#cartModal'),
    cartModalTitle: () => cy.get('#cartModal .modal-title'),
    cartModalBody: () => cy.get('#cartModal .modal-body'),
    continueShoppingButton: () => cy.get('#cartModal .btn-success')
  };

  visit() {
    super.visit(routes.products);
  }

  assertLoaded() {
    this.assertPath(routes.products);
    this.elements.title().should('be.visible');
    this.elements.productCards().should('have.length.greaterThan', 0);
  }

  addFirstProductToCart() {
    this.elements.firstProductCard().scrollIntoView();
    this.elements.firstProductAddToCartButton()
      .should('be.visible')
      .click();
  }

  assertProductAddedPopupVisible() {
    this.elements.cartModal().should('be.visible');
    this.elements.cartModalTitle()
      .should('be.visible')
      .and('contain.text', 'Added!');
    this.elements.cartModalBody()
      .should('be.visible')
      .and('contain.text', 'Your product has been added to cart.');
  }

  continueShopping() {
    this.elements.continueShoppingButton().click();
    this.elements.cartModal().should('not.be.visible');
  }
}

module.exports = { ProductsPage };
