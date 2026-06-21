///<reference types="cypress"/>
import { faker } from '@faker-js/faker';


describe('Funcionalidade: Cadastro no Hub de Leitura', () => {

    beforeEach(() => {
        cy.visit('register.html')
    });

    it('Deve fazer cadastro com sucesso, usando função JS', () => {
        let email = `teste${Date.now()}@ebac.com.br`
        cy.get('#name').type('Carlos Deodoro')
        cy.get('#email').type(email)
        cy.get('#phone').type('33999999999')
        cy.get('#password').type('Teste@123')
        cy.get('#confirm-password').type('Teste@123')
        cy.get('#terms-agreement').check()
        cy.get('#register-btn').click()
        cy.url().should('include', 'dashboard')
        cy.get('#user-name').should('contain', 'Carlos Deodoro')
    });

    it('Deve fazer cadastro com sucesso, usando o Faker', () => {
        let name = faker.person.fullName()
        let email = faker.internet.email()
        cy.get('#name').type(name)
        cy.get('#email').type(email)
        cy.get('#phone').type('33999999999')
        cy.get('#password').type('Teste@123')
        cy.get('#confirm-password').type('Teste@123')
        cy.get('#terms-agreement').check()
        cy.get('#register-btn').click()
        cy.url().should('include', 'dashboard')
        cy.get('#user-name').should('contain', name)
    });

    it('Deve preencher cadastro com sucesso - Usando comando customizado', () => {
        let name = faker.person.fullName()
        let email = faker.internet.email()
        cy.singin(
            name,
            email,
            '33999999999',
            'Teste*123',
            'Teste*123'
        )
        cy.url().should('include', 'dashboard')
        cy.get('#user-name').should('contain', name)
    })
});