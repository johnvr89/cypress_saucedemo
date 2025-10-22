/// <reference types="Cypress"/>
class productPage
{

    backpackItem    = '[data-test="add-to-cart-sauce-labs-backpack"]';
    bikeLightItem   = '[data-test="add-to-cart-sauce-labs-bike-light"]';
    btnCart         = '[data-test="shopping-cart-link"]';

    selectProducts(products, idx)
    {
        cy.get(this.backpackItem).click();
        cy.get(this.bikeLightItem).click();
    }

    goToCart()
    {
        cy.get(this.btnCart).click();
    }

}
export default productPage
