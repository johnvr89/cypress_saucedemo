/// <reference types="Cypress"/>
class purchasePage
{
    txtFirstName   = '[data-test="firstName"]';
    txtLastName    = '[data-test="lastName"]';
    txtPostalCode  = '[data-test="postalCode"]';
    btnContinue    = '[data-test="continue"]';
    btnFinish      = '[data-test="finish"]';

    goToCheckout()
    {
        cy.get('[data-test="checkout"]').click();
    }

    fillPurchaseForm(firstName, lastName, postalCode)
    {
        cy.get(this.txtFirstName).should('be.visible').clear().type(firstName, { delay: 100 }).should("have.value", firstName);
        cy.get(this.txtLastName).should('be.visible').clear().type(lastName, { delay: 100 }).should("have.value", lastName);
        cy.get(this.txtPostalCode).should('be.visible').clear().type(postalCode, { delay: 100 }).should("have.value", postalCode);
        cy.get(this.btnContinue).click();
    }

    finishPurchase()
    {
        cy.get(this.btnFinish).click();
    } 

}
export default purchasePage