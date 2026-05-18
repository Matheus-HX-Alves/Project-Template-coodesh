const { SignUpPage } = require('../pages/SignUpPage');
const { createSignupUser } = require('../utils/testDataFactory');

describe('Signup', () => {
  const signUpPage = new SignUpPage();

  beforeEach(() => {
    cy.fixture('users').as('users');
    signUpPage.visit();
  });

  it('deve iniciar cadastro com usuario gerado dinamicamente', function () {
    const user = createSignupUser(this.users.signup.default);

    signUpPage.startSignup(user.username, user.email);
    signUpPage.assertAccountInformationVisible();

    signUpPage.fillAccountInformation(user);
    signUpPage.acceptMarketingPreferences();
    signUpPage.fillAddressInformation(user);
    signUpPage.submitCreateAccount();
    
    signUpPage.assertAccountCreated();
  });
});
