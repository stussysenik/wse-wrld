/** Navigate to a hash route */
Cypress.Commands.add('visitRoute', (route) => {
  cy.visit(`/#${route}`);
  cy.get('main').should('be.visible');
});
