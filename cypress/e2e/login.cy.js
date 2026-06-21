///<reference types="cypress"/>
import user from "../fixtures/user.json"

describe('Funcionalidade: Login', () => {

    beforeEach(() => {
        cy.visit('login.html')
    });

    it('Deve fazer login com sucesso', () => {
        cy.get('#email').type('usuario@teste.com')
        cy.get('#password').type('user123')
        cy.get('#login-btn').click()
        cy.url().should('include', 'dashboard')
    });

    it('Deve fazer o login com sucesso - Usando o comando customizado', () => {
        cy.login('usuario@teste.com', 'user123')
        cy.url().should('include', 'dashboard')
    })

    it('Deve fazer o login com sucesso com a conta Admin - Usando o comando customizado', () => {
        cy.login('admin@biblioteca.com', 'admin123')
        cy.url().should('include', 'admin-dashboard')
    })

    it('Deve fazer o login com sucesso - Usando importação da massa de dados', () => {
        cy.login(user.email, user.password)
        cy.url().should('include', 'dashboard')
    })
});