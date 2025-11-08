class LoginPage {

  //membuat properti di dalam class dengan arrow function
  usernameInput = () => cy.get('input[name="username"]', {timeout: 10000});
  passwordInput = () => cy.get('input[name="password"]');
  submitButton = () => cy.get('button[type="submit"]');
  errorMessasge = () => cy.get('.oxd-alert-content.oxd-alert-content--error');
  requiredMessage = () => cy.get('.oxd-text.oxd-text--span.oxd-input-field-error-message.oxd-input-group__message');

  //method
  login (username, password) {
    this.usernameInput().type(username);
    this.passwordInput().type(password);
    this.submitButton().click();
  }
}

export default LoginPage;