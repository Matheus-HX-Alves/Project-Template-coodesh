const { BasePage } = require('./BasePage');
const { routes } = require('../utils/routes');

class LoginPage extends BasePage {
  elements = {
    loginEmailInput: () => this.getByData('login-email'),
    loginPasswordInput: () => this.getByData('login-password'),
    loginButton: () => this.getByData('login-button')
  };

  visit() {
    super.visit(routes.login);
  }

  login(email, password) {
    this.elements.loginEmailInput().clear().type(email);
    this.elements.loginPasswordInput().clear().type(password, { log: false });
    this.elements.loginButton().click();
  }
}

module.exports = { LoginPage };
