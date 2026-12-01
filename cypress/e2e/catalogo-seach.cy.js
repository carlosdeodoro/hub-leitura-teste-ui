///<reference types="cypress"/>
import catalog from "../fixtures/book.json"

describe('Funcionalidade: Busca no catálogo', () => {

    beforeEach(() => {
        cy.visit('catalog.html')
    })

    it('Deve fazer a busca do livro Dom Casmurro com sucesso', () => {
        cy.get('#search-input').type('Dom Casmurro')
        cy.get('.card-title').should('contain', 'Dom Casmurro')
    })

    it('Deve fazer a busca de um livro do arquivo de massa de dados', () => {
        cy.get('#search-input').type(catalog[2].book)
        cy.get('.card-title').should('contain', catalog[2].book)
    })

    it('Deve fazer a busca de um livro usando Fixture', () => {
        cy.fixture('book').then((catalogFixture) => {
            cy.get('#search-input').type(catalogFixture[2].book)
            cy.get('.card-title').should('contain', catalogFixture[2].book)
        })
    })

    it('Deve validar todos os livros da lista', () => {
        cy.fixture('book').then((catalogFixture) => {
            catalogFixture.forEach(item => {
                cy.get('#search-input').clear().type(item.book)
                cy.get('.card-title').should('contain', item.book)
            })
        })
    })
})