const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');

describe('Checkout', () => {
  const cartPage = new CartPage();
  const checkoutPage = new CheckoutPage();
  const loginPage = new LoginPage();
  const productsPage = new ProductsPage();

  beforeEach(() => {
    loginPage.visit();

    cy.fixture('users').then((users) => {
      loginPage.login(users.standard.email, users.standard.password);
    });
  });

  it('deve validar que o total do pedido bate com preco x quantidade dos produtos', () => {
    productsPage.visit();
    productsPage.assertLoaded();

    for (let i = 0; i < 5; i++) {
      productsPage.addFirstProductToCart();
      productsPage.assertProductAddedPopupVisible();
      productsPage.continueShopping();
    }

    cartPage.visit();
    cartPage.assertLoaded();
    cartPage.proceedToCheckout();

    checkoutPage.assertLoaded();
    checkoutPage.assertOrderHasProducts();
    checkoutPage.assertDisplayedTotalMatchesProductsSum();
  });
});
