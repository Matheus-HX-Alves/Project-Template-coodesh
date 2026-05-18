const { BasePage } = require('./BasePage');
const { routes } = require('../utils/routes');

class InventoryPage extends BasePage {
  elements = {
    title: () => cy.get('.title'),
    cartBadge: () => cy.get('.shopping_cart_badge'),
    cartLink: () => cy.get('.shopping_cart_link'),
    inventoryItem: () => cy.get('.inventory_item'),
    addToCartButton: (productSlug) => this.getByData(`add-to-cart-${productSlug}`)
  };

  assertLoaded() {
    this.assertPath(routes.products);
    this.elements.title().should('have.text', 'Products');
    this.elements.inventoryItem().should('have.length.greaterThan', 0);
  }

  addProductToCart(productSlug) {
    this.elements.addToCartButton(productSlug).click();
  }

  openCart() {
    this.elements.cartLink().click();
  }

  assertCartQuantity(quantity) {
    this.elements.cartBadge().should('have.text', String(quantity));
  }
}

module.exports = { InventoryPage };
