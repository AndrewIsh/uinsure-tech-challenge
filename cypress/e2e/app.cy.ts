describe('Insurance Application E2E Tests', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit('/');
  });

  describe('Household Policy Flow', () => {
    it('should complete the entire household policy application flow', () => {
      cy.contains(
        'h1',
        'To start, please choose the policy type you require:'
      ).should('be.visible');
      cy.contains('button', 'Household').click();

      cy.url().should('include', '/your-details?policy-type=household');
      cy.contains('h2', 'Your Details').should('be.visible');

      cy.get('input[name="firstName"]').type('John');
      cy.get('input[name="lastName"]').type('Doe');

      cy.contains('button', 'Next').click();

      cy.url().should('include', '/property-details?policy-type=household');
      cy.contains('h1', 'Household Policy').should('be.visible');

      cy.get('input[name="address1"]').type('16 Snooze Road');
      cy.get('input[name="address2"]').type('Little Sleepville');
      cy.get('input[name="address3"]').type('Snoozetown');
      cy.get('input[name="postcode"]').type('SW1A 1AA');

      cy.wait(500);

      cy.get('input[name="propertyType"]').click().type('Semi');
      cy.get('[data-test="SemiDetachedHouse"]').eq(0).click();

      cy.get('input[name="numberOfBedrooms"]').click().type('1');
      cy.get('[data-test="1"]').eq(0).click();

      cy.get('input[name="yearOfConstruction"]').click().type('2');
      cy.get('[data-test="2000"]').eq(0).click();

      cy.contains('button', 'Submit').click();

      cy.url().should('include', '/summary?policy-type=household');
      cy.contains('h1', 'Summary').should('be.visible');

      cy.contains('h2', 'Your Details').should('be.visible');
      cy.contains('First name: John').should('be.visible');
      cy.contains('Last name: Doe').should('be.visible');
      cy.contains('Date of birth:').should('be.visible');

      cy.contains('h2', 'Property Details').should('be.visible');
      cy.contains('Address line 1: 123 Main Street').should('be.visible');
      cy.contains('Address line 2: Apartment 4B').should('be.visible');
      cy.contains('Address line 3: Springfield').should('be.visible');
      cy.contains('Postcode: SW1A 1AA').should('be.visible');

      cy.contains('h2', 'Household policy').should('be.visible');

      cy.contains('button', 'Start again').click();
      cy.url().should('eq', Cypress.config().baseUrl + '/');
    });
  });
});
