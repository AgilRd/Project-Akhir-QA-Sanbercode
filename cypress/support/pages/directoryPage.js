class DirectoryPage{
  usernameInput = () => cy.get('input[name="username"]', {timeout: 10000});
  passwordInput = () => cy.get('input[name="password"]');
  buttonLogin = () => cy.get('button[type="submit"]');

  //Directory employee
  employeeInput = () => cy.get('input[placeholder="Type for hints..."]');
  employeeDropdown = () => cy.get('.oxd-autocomplete-dropdown');
  employeeOption = () => cy.get('.oxd-autocomplete-option')
  
  //Directory Job Title
  // job = () => cy.contains('Job Title').closest('.oxd-input-group').find('.oxd-select-text-input');
  job = () => cy.get('.oxd-select-text-input').eq(0);
  jobDropdown = () => cy.get('.oxd-select-dropdown');
  jobOption = () => cy.get('.oxd-select-option');

  //Directory Location
  loc = () => cy.get('.oxd-select-text-input').eq(1);
  locDropdown = () => cy.get('.oxd-select-dropdown');
  locOption = () => cy.get('.oxd-select-option');

  //Reset and Search Button
  buttonSearch = () => cy.get('button[type="submit"]');
  buttonReset = () => cy.get('button[type="reset"]')


  login(username, password){
    this.usernameInput().type(username);
    this.passwordInput().type(password);
    this.buttonLogin().click();
  }

  //pengujian fitur employee name dengan button search
  employeeName(nameStartWith, index){
    this.employeeInput().type(nameStartWith);
    cy.wait(3000);
    this.employeeDropdown().should('be.visible');
    this.employeeOption('mouseover').eq(index).click();
    this.buttonSearch().click();
    cy.wait(3000);
  }

  //pengujian fitur employee name dengan reset button
  employeeNameReset(nameStartWith, index){
    this.employeeInput().type(nameStartWith);
    cy.wait(3000);
    this.employeeDropdown().should('be.visible');
    this.employeeOption('mouseover').eq(index).click();
    this.buttonReset().click();
    cy.wait(3000);
  }

  //pengujian fitur job title dengan button search
  jobTitle(namaPekerjaan){
    this.job().click();
    this.jobDropdown().should('be.visible')
    this.jobOption().contains(namaPekerjaan).click();
    cy.wait(3000);
    this.buttonSearch().click();
    cy.wait(3000);
  }

  //pengujian fitur job title dengan button reset
  jobTitleReset(namaPekerjaan){
    this.job().click();
    this.jobDropdown().should('be.visible')
    this.jobOption().contains(namaPekerjaan).click();
    cy.wait(3000);
    this.buttonReset().click();
    cy.wait(3000);
  }

  //pengujian fitur location dengan button Search
  location(namaLokasi){
    this.loc().click();
    this.locDropdown().should('be.visible')
    this.locOption().contains(namaLokasi).click();
    cy.wait(3000);
    this.buttonSearch().click();
    cy.wait(3000)
  }

  //pengujian fitur location dengan button reset
  locationReset(namaLokasi){
    this.loc().click();
    this.locDropdown().should('be.visible')
    this.locOption().contains(namaLokasi).click();
    cy.wait(3000);
    this.buttonReset().click();
    cy.wait(3000)
  }


  //pengujian gabungan employee name, job title, location
  employeeNameJobLoc(nameStartWith, index, namaPekerjaan, namaLokasi){
    this.employeeInput().type(nameStartWith);
    cy.wait(3000);
    this.employeeDropdown().should('be.visible');
    this.employeeOption('mouseover').eq(index).click();

    this.job().click();
    this.jobDropdown().should('be.visible')
    this.jobOption().contains(namaPekerjaan).click();
    cy.wait(3000);
    
    this.loc().click();
    this.locDropdown().should('be.visible')
    this.locOption().contains(namaLokasi).click();
    cy.wait(3000);
    this.buttonSearch().click();
  }

}
export default DirectoryPage