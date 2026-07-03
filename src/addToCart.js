import { getCartProductFromLS } from "./getCartProductFromLS.js";
import { updateCartValue } from "./updateCartValue.js";
import { showToast } from "./showToast.js";

export const addToCart = (event, id, name) => {
  let arrLocalStorageProduct = getCartProductFromLS();

  const currentProdElem = event.target.closest(".card");

  let quantity = currentProdElem.querySelector(".productQuantity").innerText;

  let price = currentProdElem.querySelector(".productPrice").innerText;

  price = price.replace("₹", "");

  let existingProd = arrLocalStorageProduct.find(
    (curProd) => Number(curProd.id) === Number(id),
  );

  quantity = Number(quantity);
  price = Number(price);

  if (existingProd) {
    quantity = Number(existingProd.quantity) + quantity;

    let updatedCart = {
      id,
      quantity,
      price,
    };

    arrLocalStorageProduct = arrLocalStorageProduct.map((curProd) => {
      return Number(curProd.id) === Number(id) ? updatedCart : curProd;
    });
  } else {
    arrLocalStorageProduct.push({
      id,
      quantity,
      price,
    }); 
  }

  localStorage.setItem("cartProductLS", JSON.stringify(arrLocalStorageProduct));

  updateCartValue(arrLocalStorageProduct);

  showToast("add", name);

  window.dispatchEvent(new Event("cartUpdated"));
};





