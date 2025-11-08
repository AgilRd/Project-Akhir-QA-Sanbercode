import LoginPage from "../support/pages/loginPage"

describe('Pengujian Fitur Login', () => {

  //membuat objek 
  const loginPage = new LoginPage();

  // 1. Login dengan Username dan Password valid 
  it('Pengujian Login dengan Username dan Password valid', () => {
    cy.intercept('POST', '/web/index.php/auth/validate').as('sigin');
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    loginPage.login('Admin', 'admin123');
    cy.url().should('include', '/dashboard')
    cy.wait('@sigin');
  })

  // 2. Login dengan Username dan Password tidak valid
  it('Pengujian Login dengan Username dan Password tidak valid', () => {
    cy.intercept('POST', '/web/index.php/auth/validate').as('invalidUnamePass');
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    loginPage.login('Adminn', 'admin12345');
    loginPage.errorMessasge().should('be.visible');
    cy.wait('@invalidUnamePass');
  })

  // 3. Login dengan Username valid dan Password tidak valid
  it('Pengujian Login dengan Username valid dan Password tidak valid', () => {
    cy.intercept('POST', 'web/index.php/auth/validate').as('invalidPass');
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    loginPage.login('Admin', 'admin111');
    loginPage.errorMessasge().should('be.visible');
    cy.wait('@invalidPass');
  })

  // 4. Login dengan Username tidak valid dan Password valid
  it('Pengujian Login dengan Username tidak valid dan Password valid', () => {
    cy.intercept('POST', 'web/index.php/auth/validate').as('invalidUname');
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    loginPage.login('New Admin', 'admin123');
    loginPage.errorMessasge().should('be.visible');
    cy.wait('@invalidUname');
  })

  // 5. Login dengan Username kosong dan Password valid
  it('Pengujian Login dengan Username kosong dan Password valid', () => {
    cy.intercept('GET', '/web/index.php/auth/login').as('emptyUname');
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    loginPage.login('{enter}', 'admin123');
    loginPage.requiredMessage().should('be.visible');
    cy.wait('@emptyUname');
  })

  // 6. Login dengan Username valid dan Password kosong
  it('Pengujian Login dengan Username valid dan Password kosong', () => {
    cy.intercept('GET', '/web/index.php/auth/login').as('emptyPass');
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    loginPage.login('Admin', '{enter}');
    loginPage.requiredMessage().should('be.visible');
    cy.wait('@emptyPass');
  })

  //7. Login dengan Username kosong dan Password kosong
  it('Pengujian Login dengan Username kosong dan Password kosong', () => {
    cy.intercept('GET', '/web/index.php/auth/login').as('bothEmpty');
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    loginPage.login('{enter}', '{enter}');
    loginPage.requiredMessage().should('be.visible');
    cy.wait('@bothEmpty');
  })

  //8. Pengujian Login dengan Username teks + karakter khusus dan Password valid
  it('Pengujian Login dengan Username teks + karakter khusus dan Password valid', () => {
    cy.intercept('POST', '/web/index.php/auth/validate').as('specialCharUname');
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    loginPage.login('Admi!@#$', 'admin123')
    loginPage.errorMessasge().should('be.visible');
    cy.wait('@specialCharUname');
  })

  // 9. Pengujian Login dengan Username valid dan Password gabungan teks, angka, dan karakter khusus
  it('Pengujian Login dengan Username valid dan Password gabungan teks, angka, dan karakter khusus', () => {
    cy.intercept('POST', 'web/index.php/auth/validate').as('specialCharPass');
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    loginPage.login('Admin', 'admin123!@#');
    loginPage.errorMessasge().should('be.visible');
    cy.wait('@specialCharPass');
  })

  // 10. Pengujian Login dengan Username karakter khusus dan Password angka
  it('Pengujian Login dengan Username karakter khusus dan Password angka', () => {
    cy.intercept('POST', 'web/index.php/auth/validate').as('specialUnamePass');
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    loginPage.login('!@#$%', '12345');
    loginPage.errorMessasge().should('be.visible');
    cy.wait('@specialUnamePass');
  })
})