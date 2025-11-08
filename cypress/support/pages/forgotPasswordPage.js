class ForgotPassPage {
  usernameReset = () => cy.get('input[name="username"]');
  resetButton = () => cy.get('button[type="submit"]');
  cancelButton = () => cy.get('.orangehrm-forgot-password-button--cancel');
  requiredMessage = () => cy.get('.oxd-text.oxd-text--span.oxd-input-field-error-message.oxd-input-group__message')

  resetPass(username){
    this.usernameReset().type(username);
    this.resetButton().click();
  }
}
export default ForgotPassPage