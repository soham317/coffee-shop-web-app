import { getCartProductFromLS } from "./getCartProductFromLS.js";
import { showToast } from "./showToast.js";
import { updateCartValue } from "./updateCartValue.js";

export const removeProdFromCart = (id, name) => {
  let cartProducts = getCartProductFromLS();

  cartProducts = cartProducts.filter(
    (curProd) => Number(curProd.id) !== Number(id)
  );

  localStorage.setItem(
    "cartProductLS",
    JSON.stringify(cartProducts)
  );

  updateCartValue(cartProducts);

  showToast("delete", name);

  window.dispatchEvent(new Event("cartUpdated"));
};