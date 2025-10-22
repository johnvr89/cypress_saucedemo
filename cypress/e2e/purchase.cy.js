/// <reference types="Cypress" />

import login from '../support/Pages/loginPage'
import purchasePage from '../support/Pages/purchasePage'
import productPage from '../support/Pages/productPage'


const log = new login()
const purchase = new purchasePage()
const product = new productPage()


describe("Flujo de compra de producto", function(){

    context("", function(){


        before(function(){

            cy.fixture("data_auth").as("data_auth")
            cy.fixture("data_purchase").as("data_purchase")
                        
        })


            it("Process", function() {

                cy.visit(this.data_auth.url);
                log.doLogin(this.data_auth.user, this.data_auth.pass)
                product.selectProducts();
                product.goToCart();
                purchase.goToCheckout();
                purchase.fillPurchaseForm(this.data_purchase.firstName, this.data_purchase.lastName, this.data_purchase.postalCode);
                purchase.finishPurchase();

                cy.contains('h2', 'Thank you for your order!').should('be.visible');

            })
    })
})