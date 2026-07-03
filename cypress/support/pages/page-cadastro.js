class CadastroPage {

    //Seletores
    campoNome() {return cy.get('#name')}
    campoEmail() {return cy.get('#email')}
    campoPhone() {return cy.get('#phone')}
    campoPassword() {return cy.get('#password')}
    campoConfirmPassword() {return cy.get('#confirm-password')}
    checkTerms() {return cy.get('#terms-agreement')}
    btnRegister() {return cy.get('#register-btn')}

    //Metodos

    visitarPaginaCadastro () {
        cy.visit('register.html')
    }

    preencherCadastro(name, email, phone, password, confirmPassword) {
        if(name) this.campoNome().type(name)
        if(email) this.campoEmail().type(email)
        this.campoPhone().type(phone)
        this.campoPassword().type(password)
        this.campoConfirmPassword().type(confirmPassword)
        this.checkTerms().check()
        this.btnRegister().click()
    }
}

export default new CadastroPage()