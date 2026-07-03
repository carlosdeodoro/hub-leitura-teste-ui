///<reference types="cypress"/>
import { faker } from '@faker-js/faker';
import cadastroPage from '../support/pages/page-cadastro';

describe('Funcionalidade: Cadastro no Hub de Leitura', () => {

    beforeEach(() => {
        cadastroPage.visitarPaginaCadastro()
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

    it('Deve fazer cadastro com sucesso - Usando Page Objects', () => {
        let email = faker.internet.email()
        cadastroPage.preencherCadastro('Carlos Deodoro', email, '33998885544', 'senha123', 'senha123')
        cy.url().should('include', 'dashboard')
    })

    it.only('Deve validar mensagem ao tentar cadastrar sem preencher nome', () => {
        let email = faker.internet.email()
        cadastroPage.preencherCadastro('', email, '33998885544', 'senha123', 'senha123')
        cy.get(':nth-child(1) > .invalid-feedback').should('contain', 'Nome deve ter pelo menos 2 caracteres')
    })
});