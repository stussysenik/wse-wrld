describe('Public Site', () => {
  it('loads home page with hero and nav', () => {
    cy.visitRoute('home');
    cy.get('nav').should('be.visible');
    cy.get('.hero h1').should('exist');
    cy.get('.marquee').should('be.visible');
    cy.get('footer').should('be.visible');
  });

  it('navigates to all pages', () => {
    const routes = ['about', 'market', 'roster', 'gallery', 'community', 'events', 'faq'];
    routes.forEach(route => {
      cy.visitRoute(route);
      cy.get('main h1').should('exist');
    });
  });

  it('market shows 27 products', () => {
    cy.visitRoute('market');
    cy.get('.card').should('have.length', 27);
  });

  it('market category filter works', () => {
    cy.visit('/#market?cat=prints');
    cy.get('main').should('be.visible');
    cy.get('.card').should('have.length.lessThan', 27);
    cy.get('.card').should('have.length.greaterThan', 0);
  });

  it('product detail loads', () => {
    cy.visit('/#product?id=from-hart-st');
    cy.get('.product-info h1').should('contain', 'From Hart St');
  });

  it('roster shows 8 artists', () => {
    cy.visitRoute('roster');
    cy.get('.card').should('have.length', 8);
  });

  it('events shows 7 timeline items', () => {
    cy.visitRoute('events');
    cy.get('.timeline-item').should('have.length', 7);
  });

  it('faq shows 7 items', () => {
    cy.visitRoute('faq');
    cy.get('.faq-item').should('have.length', 7);
  });

  it('all product images have valid src', () => {
    cy.visitRoute('market');
    cy.get('.card-img').each($img => {
      cy.wrap($img).should('have.attr', 'src').and('include', 'assets/');
    });
  });
});
