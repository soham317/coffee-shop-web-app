import { getCartProductFromLS } from "./getCartProductFromLS";

export const fetchQuantityFromCartLS = (id, price) => {

  let cartProducts = getCartProductFromLS();

  let existingProduct = cartProducts.find(
    (curProd) => Number(curProd.id) === Number(id)
  );

  let quantity = 1; 

  if (existingProduct) {
    quantity = existingProduct.quantity;
  }

  return { quantity, price };
};