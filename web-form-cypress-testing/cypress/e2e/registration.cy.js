describe('Registration Form', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('should display the registration form', () => {
    cy.contains('Registration Form')
    cy.get('form#registrationForm').should('exist')
  })

  it('should show error if fields are empty', () => {
    cy.get('button[type="submit"]').click()
    cy.get('#errorMessages').should('exist')
  })

  it('should submit the form with valid data', () => {
    cy.get('#username').type('testuser')
    cy.get('#email').type('test@example.com')
    cy.get('button[type="submit"]').click()
    cy.get('#successMessage').should('be.visible')
  })
})
