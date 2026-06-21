///<reference types="cypress"/>
import catalog from "../fixtures/book.json"

describe('Funcionalidade: Busca no catálogo', () => {

    beforeEach(() => {
        cy.visit('catalog.html')
    })

    it('Deve fazer a busca do livro 1984 com sucesso', () => {
        cy.get('#search-input').type('1984')
        cy.get('.card-title').should('contain', '1984')
    })

    it('Deve fazer a busca de um livro do arquivo de massa de dados', () => {
        cy.get('#search-input').type(catalog[2].book)
        cy.get('.card-title').should('contain', catalog[0].book)
    })

    it('Deve fazer a busca de um livro usando Fixture', () => {
        cy.fixture('book').then((catalogFixture) => {
            cy.get('#search-input').type(catalogFixture[2].book)
            cy.get('.card-title').should('contain', catalogFixture[2].book)
        })
    })

    it.only('Deve validar todos os livros da lista', () => {
        cy.fixture('book').then((catalogFixture) => {
            catalogFixture.forEach(item => {
                cy.get('#search-input').clear().type(item.book)
                cy.get('.card-title').should('contain', item.book)
            })
        })
    })
})