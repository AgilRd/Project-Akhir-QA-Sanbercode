import ForgotPassPage from "../support/pages/forgotPasswordPage";

describe('Pengujian Forgot Your Password', () => {

  const forgotPassword = new ForgotPassPage();

  // 1. Pengujian Forgot Password dengan Username
  it('Pengujian Forgot Your Password dengan Username', () => {
    cy.intercept('POST', 'web/index.php/auth/requestResetPassword').as('submitResetPass');

    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    cy.get('.oxd-text.oxd-text--p.orangehrm-login-forgot-header', {timeout: 10000}).click();

    forgotPassword.resetPass('Admin');

    cy.wait('@submitResetPass');
    cy.url().should('include', 'sendPasswordReset');
  })

  // 2. Pengujian cancel Forgot Password
  it('Pengujian Cancel Forgot Password', () => {
    cy.intercept('GET', '/web/index.php/auth/login').as('backToLogin');
    
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    cy.get('.oxd-text.oxd-text--p.orangehrm-login-forgot-header', {timeout: 10000}).click();

    forgotPassword.cancelButton().click();
  
    cy.wait('@backToLogin');
    cy.url().should('include', 'login');
  })

  // 3. Pengujian Reset Password dengan Username kosong
  it('Pengujian Reset Password dengan Username kosong', () => {
    cy.intercept('GET', '/web/index.php/auth/requestPasswordResetCode').as('emptyUname');

    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    cy.get('.oxd-text.oxd-text--p.orangehrm-login-forgot-header', {timeout: 10000}).click();

    forgotPassword.resetPass('{enter}');
    forgotPassword.requiredMessage().should('be.visible');

    cy.wait('@emptyUname');
    cy.url().should('include', 'requestPasswordResetCode');
  })

  // 4. Pengujian Reset Password dengan Username tidak valid gabungan karakter dan angka
  it('Pengujian Reset Password dengan Username tidak valid gabungan karakter dan angka', () => {
    cy.intercept('POST', 'web/index.php/auth/requestResetPassword').as('unknownChar');

    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    cy.get('.oxd-text.oxd-text--p.orangehrm-login-forgot-header', {timeout: 10000}).click();
    forgotPassword.resetPass('!@#$1234');

    cy.wait('@unknownChar');
    cy.url().should('include', 'sendPasswordReset')
  })
})