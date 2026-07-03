import products from "./coffeecard.json";
import { getCartProductFromLS } from "./getCartProductFromLS.js";
import { fetchQuantityFromCartLS } from "./fetchQuantityFromCartLS.js";
import { removeProdFromCart } from "./removeProdFromCart.js";
import { incrementDecrement } from "./incrementDecrement.js";
import { updateCartProductTotal } from "./updateCartProductTotal.js";
import { updateCartValue } from "./updateCartValue.js";

const cardElement = document.querySelector("#productCartContainer");

const templateContainer = document.querySelector("#productCartTemplate");

export const showCartProduct = () => {
  cardElement.innerHTML = "";

  let cartProducts = getCartProductFromLS();

  let filterProducts = products.filter((curProd) => {
    return cartProducts.some(
      (curElem) => Number(curElem.id) === Number(curProd.id),
    );
  });

  filterProducts.forEach((curProd) => {
    const { badge, id, image, name, price } = curProd;

    let productClone = document.importNode(templateContainer.content, true);
     
    const LSActualData = fetchQuantityFromCartLS(id, price);
    
    productClone.querySelector("#cardValue").setAttribute("id", `card${id}`);

    productClone.querySelector(".productImage").src = image;

    productClone.querySelector(".productName").textContent = name;

    productClone.querySelector(".badge").textContent = badge;

    productClone.querySelector(".productPrice").textContent =
      `₹${LSActualData.price * LSActualData.quantity}`;

    productClone.querySelector(".productQuantity").textContent =
      LSActualData.quantity;

    productClone.querySelector(".stockElement").addEventListener("click",(event)=>{
      incrementDecrement(event,id,price);
    })
    productClone
      .querySelector(".remove-to-cart-button")
      .addEventListener("click", () => removeProdFromCart(id,name));

    cardElement.appendChild(productClone);
  });
};

showCartProduct();
window.addEventListener("cartUpdated", () => {
  showCartProduct();
  updateCartProductTotal();
});

updateCartProductTotal();