export const updateCartValue = (cartProducts) => {

  const cartValues = document.querySelectorAll(".cartValue");

  cartValues.forEach((cartValue) => {
    cartValue.innerHTML = cartProducts.length;
  });

};