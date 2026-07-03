import { getCartProductFromLS } from "./getCartProductFromLS.js";
import { updateCartProductTotal } from "./updateCartProductTotal.js";
import { updateCartValue } from "./updateCartValue.js";

export const incrementDecrement = (event, id, price) => {

  let localCartProducts = getCartProductFromLS();

  let existingProd = localCartProducts.find(
    (curProd) => Number(curProd.id) === Number(id)
  );

  let quantity = existingProd ? existingProd.quantity : 1;

  // increment
  if (event.target.classList.contains("cartIncrement")) {
    quantity++;
  }

  // decrement
  if (
    event.target.classList.contains("cartDecrement") &&
    quantity > 1
  ) {
    quantity--;
  }

  const updatedProduct = {
    id,
    quantity,
    price,
  };

  const updatedCart = localCartProducts.map((curProd) =>
    Number(curProd.id) === Number(id)
      ? updatedProduct
      : curProd
  );

  localStorage.setItem(
    "cartProductLS",
    JSON.stringify(updatedCart)
  );

  // updateCartValue(updatedCart);
  updateCartProductTotal();
  // 🔥 UI re-render
  window.dispatchEvent(new Event("cartUpdated"));
};