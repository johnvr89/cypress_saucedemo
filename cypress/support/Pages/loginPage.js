/// <reference types="Cypress"/>
class login
{

    txtUser         = '#user-name';
    txtPass         = '#password';
    btnLogin        = '#login-button';

    getTxtUser()
    {
        return cy.get(this.txtUser);
    }

    setTxtUser(user)
    {
        cy.get(this.txtUser)
            .should('be.visible')      
            .clear()                   
            .type(user, { delay: 100 })  
            .should('have.value', user);
    }

    getTxtPass()
    {
        return cy.get(this.txtPass);
    }

    setTxtPass(pass)
    {
        cy.get(this.txtPass).should('be.visible').clear().type(pass, { delay: 100 }).should("have.value", pass)

    }

    getBtnLogin()
    {
        return cy.get(this.btnLogin);
    }


    doLogin(user, pass)
    {
        this.setTxtUser(user);
        this.setTxtPass(pass);
        this.getBtnLogin().click();
    }

}
export default login