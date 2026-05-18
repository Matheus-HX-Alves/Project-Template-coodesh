const { BasePage } = require('./BasePage');
const { routes } = require('../utils/routes');

class SignUpPage extends BasePage {
  elements = {
    signupUserInput: () => this.getByData('signup-name'),
    signupEmailInput: () => this.getByData('signup-email'),
    signupButton: () => this.getByData('signup-button'),
    accountInfoTitle: () => cy.contains('b', 'Enter Account Information'),
    titleMrRadio: () => cy.get('#id_gender1'),
    titleMrsRadio: () => cy.get('#id_gender2'),
    passwordInput: () => this.getByData('password'),
    birthDaySelect: () => this.getByData('days'),
    birthMonthSelect: () => this.getByData('months'),
    birthYearSelect: () => this.getByData('years'),
    newsletterCheckbox: () => cy.get('#newsletter'),
    specialOffersCheckbox: () => cy.get('#optin'),
    firstNameInput: () => this.getByData('first_name'),
    lastNameInput: () => this.getByData('last_name'),
    companyInput: () => this.getByData('company'),
    addressInput: () => this.getByData('address'),
    address2Input: () => this.getByData('address2'),
    countrySelect: () => this.getByData('country'),
    stateInput: () => this.getByData('state'),
    cityInput: () => this.getByData('city'),
    zipcodeInput: () => this.getByData('zipcode'),
    mobileNumberInput: () => this.getByData('mobile_number'),
    createAccountButton: () => this.getByData('create-account'),
    accountCreatedTitle: () => this.getByData('account-created')
  };

  visit() {
    super.visit(routes.signup);
  }

  startSignup(username, email) {
    this.elements.signupUserInput().clear().type(username);
    this.elements.signupEmailInput().clear().type(email);
    this.elements.signupButton().click();
  }

  selectTitle(title = '1') {
    const titleElement = title === '2'
      ? this.elements.titleMrsRadio()
      : this.elements.titleMrRadio();

    titleElement.check();
  }

  fillAccountInformation(user) {
    this.selectTitle(user.title);
    this.elements.passwordInput().clear().type(user.password, { log: false });
    this.elements.birthDaySelect().select(user.dayBirth);
    this.elements.birthMonthSelect().select(user.monthBirth);
    this.elements.birthYearSelect().select(user.yearBirth);
  }

  acceptMarketingPreferences() {
    this.elements.newsletterCheckbox().check();
    this.elements.specialOffersCheckbox().check();
  }

  fillAddressInformation(user) {
    this.elements.firstNameInput().clear().type(user.firstName);
    this.elements.lastNameInput().clear().type(user.lastName);
    this.elements.companyInput().clear().type(user.company);
    this.elements.addressInput().clear().type(user.address);
    this.elements.address2Input().clear().type(user.address2);
    this.elements.countrySelect().select(user.country);
    this.elements.stateInput().clear().type(user.state);
    this.elements.cityInput().clear().type(user.city);
    this.elements.zipcodeInput().clear().type(user.zipCode);
    this.elements.mobileNumberInput().clear().type(user.mobilePhone);
  }

  submitCreateAccount() {
    this.elements.createAccountButton().click();
  }

  assertAccountInformationVisible() {
    this.elements.accountInfoTitle().should('be.visible');
  }

  assertAccountCreated() {
    this.elements.accountCreatedTitle()
      .should('be.visible')
      .and('contain.text', 'Account Created!');
  }
}

module.exports = { SignUpPage };
