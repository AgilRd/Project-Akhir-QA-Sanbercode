import DirectoryPage from "../support/pages/directoryPage"

describe('Pengujian Halaman Directory', () => {

  const directoryPage = new DirectoryPage();

  beforeEach(() => {
    //intercept login
    cy.intercept('POST', '/web/index.php/auth/validate').as('signin');

    //intercept button search pada halaman directory
    cy.intercept('GET', '/web/index.php/api/v2/directory/employees?limit=14&offset=0').as('searchResult')
    
    //visit halaman login
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    //login
    directoryPage.login('Admin', 'admin123');
    cy.wait('@signin');

    
    //visit halaman directory
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory'); 
  })

  // PENGUJIAN EMPLOYEE NAME BUTTON SEARCH
  // Pengujian dengan awalan 'P' disini maksudnya mengetikan huruf 'P' pada input employee name lalu username yang dipilih berdasarkan index itu username yang memiliki huruf 'P' di dalamnya, begitu juga dengan pengujian yang lain.
  it('Pengujian Fitur Directory Employee Name dengan awalan P', () => {
    directoryPage.employeeName('P', 0);
    cy.wait('@searchResult');
  })
  it('Pengujian Fitur Directory Employee Name dengan awalan A', () => {
    directoryPage.employeeName('A', 0);
    cy.wait('@searchResult');
  })
  it('Pengujian Fitur Directory Employee Name dengan awalan Emma', () => {
    directoryPage.employeeName('Emma', 0);
    cy.wait('@searchResult');
  })
  it('Pengujian Fitur Directory Employee Name dengan awalan J', () => {
    directoryPage.employeeName('J', 2);
    cy.wait('@searchResult');
  })
  it('Pengujian Fitur Directory Employee Name dengan awalan R', () => {
    directoryPage.employeeName('R', 0);
    cy.wait('@searchResult');
  })
  it('Pengujian Fitur Directory Employee Name dengan awalan Rebecca', () => {
    directoryPage.employeeName('Rebecca', 0);
    cy.wait('@searchResult');
  })

  //PENGUJIAN EMPLOYEE NAME BUTTON RESET
  it('Pengujian Fitur Directory Employee Name dengan awalan P Button Reset', () => {
    directoryPage.employeeNameReset('P', 0);
    cy.wait('@searchResult');
  })
  it('Pengujian Fitur Directory Employee Name dengan awalan A Button Reset', () => {
    directoryPage.employeeNameReset('A', 0);
    cy.wait('@searchResult');
  })
  it('Pengujian Fitur Directory Employee Name dengan awalan Emma Button Reset', () => {
    directoryPage.employeeNameReset('Emma', 0);
    cy.wait('@searchResult');
  })
  

  //PENGUJIAN JOB TITLE BUTTON SEARCH 
  // 1. Account Assistant
  it('Pengujian Fitur Directory Job Title Account Assistant', () => {
    directoryPage.jobTitle('Account Assistant');
    cy.wait('@searchResult');
  })
  //2. Automaton Tester
  it('Pengujian Fitur Directory Job Title Automaton Tester', () => {
    directoryPage.jobTitle('Automaton Tester');
    cy.wait('@searchResult');
  })
  //3. Chief Executive Officer
  it('Pengujian Fitur Directory Job Title Chief Executive Officer', () => {
    directoryPage.jobTitle('Chief Executive Officer');
    cy.wait('@searchResult');
  })
  //4. QA Engineer
  it('Pengujian Fitur Directory Job Title QA Engineer', () => {
    directoryPage.jobTitle('QA Engineer');
    cy.wait('@searchResult');
  })
  //5. Software Engineer
  it('Pengujian Fitur Directory Job Title Software Engineer', () => {
    directoryPage.jobTitle('Software Engineer');
    cy.wait('@searchResult');
  })
  //6. QA Lead
  it('Pengujian Fitur Directory Job Title QA Lead', () => {
    directoryPage.jobTitle('QA Lead');
    cy.wait('@searchResult');
  })

  //PENGUJIAN JOB TITLE BUTTON RESET 
  // 1. Account Assistant
  it('Pengujian Fitur Directory Job Title Account Assistant Button Reset', () => {
    directoryPage.jobTitleReset('Account Assistant');
    cy.wait('@searchResult');
  })
  //2. Automaton Tester
  it('Pengujian Fitur Directory Job Title Automaton Tester Button Reset', () => {
    directoryPage.jobTitleReset('Automaton Tester');
    cy.wait('@searchResult');
  })
  //3. Chief Executive Officer
  it('Pengujian Fitur Directory Job Title Chief Executive Officer Button Reset', () => {
    directoryPage.jobTitleReset('Chief Executive Officer');
    cy.wait('@searchResult');
  })
  

  // PENGUJIAN LOCATION BUTTON SEARCH
  //1. Canadian Regional HQ
  it('Pengujian Fitur Directory Location Canadian Regional HQ', () => {
    directoryPage.location('Canadian Regional HQ');
    cy.wait('@searchResult');
  })
  //2. HQ - CA, USA
  it('Pengujian Fitur Directory Location HQ - CA, USA', () => {
    directoryPage.location('HQ - CA, USA');
    cy.wait('@searchResult');
  })
  //3. New York Sales Office
  it('Pengujian Fitur Directory Location New York Sales Office', () => {
    directoryPage.location('New York Sales Office');
    cy.wait('@searchResult');
  })
  //4. Texas R&D
  it('Pengujian Fitur Directory Location Texas R&D', () => {
    directoryPage.location('Texas R&D');
    cy.wait('@searchResult');
  })

  // PENGUJIAN LOCATION BUTTON RESET
  //1. Canadian Regional HQ
  it('Pengujian Fitur Directory Location Canadian Regional HQ Button Reset', () => {
    directoryPage.locationReset('Canadian Regional HQ');
    cy.wait('@searchResult');
  })
  //2. HQ - CA, USA
  it('Pengujian Fitur Directory Location HQ - CA, USA Button Reset', () => {
    directoryPage.locationReset('HQ - CA, USA');
    cy.wait('@searchResult');
  })
  //3. New York Sales Office
  it('Pengujian Fitur Directory Location New York Sales Office Button Reset', () => {
    directoryPage.locationReset('New York Sales Office');
    cy.wait('@searchResult');
  })
  //4. Texas R&D
  it('Pengujian Fitur Directory Location Texas R&D Button Reset', () => {
    directoryPage.locationReset('Texas R&D');
    cy.wait('@searchResult');
  })


  //PENGUJIAN GABUNGAN EMPLOYEE NAME, JOB TITLE, DAN LOCATION
  it('Pengujian Fitur Directory Employee Name start with Peter, Job Title Chief Financial Office, Location New York Sales Office', () => {
    directoryPage.employeeNameJobLoc('Peter', 0, 'Chief Financial Officer', 'New York Sales Office');
    cy.wait('@searchResult');
  })
})