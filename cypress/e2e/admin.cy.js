describe('Admin Panel', () => {
  it('loads admin page', () => {
    cy.visitRoute('admin');
    cy.get('.hero h1').should('contain', 'Content');
    cy.get('.admin-tabs .pill').should('have.length', 4);
  });

  it('shows new item form', () => {
    cy.visitRoute('admin');
    cy.get('button').contains('+ New').click();
    cy.get('.admin-form').should('be.visible');
    cy.get('.admin-form h3').should('contain', 'New');
  });

  it('cancel form hides it', () => {
    cy.visitRoute('admin');
    cy.get('button').contains('+ New').click();
    cy.get('.admin-form').should('be.visible');
    cy.get('button').contains('Cancel').click();
    cy.get('.admin-form').should('not.exist');
  });
});
