import { getCartProductFromLS } from "./getCartProductFromLS";

export const updateCartProductTotal = () => {

    let productSubTotal = document.querySelector(".productSubTotal");
    let productFinalTotal = document.querySelector(".productFinalTotal");

    let localCartProducts = getCartProductFromLS();

    let totalPriceProduct = localCartProducts.reduce((accum, curElem) => {

        let productPrice = Number(curElem.price) || 0;
        let quantity = Number(curElem.quantity) || 1;

        return accum + productPrice * quantity;

    }, 0);
    
    productSubTotal.textContent = `₹${totalPriceProduct}`;
    productFinalTotal.textContent = `₹${totalPriceProduct + 50}`;
};