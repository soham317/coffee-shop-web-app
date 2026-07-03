export const homeQuantityToggle = (event) => {
  const currentCardElement = event.target.closest(".card");

  const productQuantity = currentCardElement.querySelector(".productQuantity");

  let quantity = parseInt(productQuantity.getAttribute("data-quantity")) || 1;

  if (event.target.classList.contains("cartIncrement")) {
    quantity++;
  }

  if (event.target.classList.contains("cartDecrement")) {
    if (quantity > 1) {
      quantity--;
    }
  }

  productQuantity.innerText = quantity;

  productQuantity.setAttribute("data-quantity", quantity.toString());

  return quantity;
};
