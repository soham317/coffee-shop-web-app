import { addToCart } from "./addToCart.js";
import { homeQuantityToggle } from "./homeQuantityToggle.js";
import { setupWishlist } from "./wishlist";

const productContainer = document.querySelector("#productContainer");
const productTemplate = document.querySelector("#productTemplate");

export const showProductContainer = (products, container, limit = null) => {
  container.innerHTML = "";
  const finalProducts = limit ? products.slice(0, limit) : products;

  finalProducts.forEach((curProd) => {
    const { id, name, category, description, price, oldPrice, image, badge } =
      curProd;

    const productClone = document.importNode(productTemplate.content, true);

    // Card id
    productClone.querySelector(".card").setAttribute("data-id", id);

    productClone.querySelector(".category").textContent = category;

    productClone.querySelector(".productImage").src = image;

    productClone.querySelector(".productName").textContent = name;

    productClone.querySelector(".productDescription").textContent = description;

    productClone.querySelector(".productPrice").textContent = `₹${price}`;

    productClone.querySelector(".productActualPrice").textContent =
      `₹${oldPrice}`;

    productClone.querySelector(".badge").textContent = badge;

    productClone
      .querySelector(".add-to-cart-button")
      .addEventListener("click", (event) => {
        addToCart(event, id, name);
      });

    productClone
      .querySelector(".stockElement")
      .addEventListener("click", (event) => {
        homeQuantityToggle(event);
      });

    container.append(productClone);
  });
  setupWishlist();
};

fetch("./products.json")
  .then((response) => {
    console.log("Status:", response.status);
    return response.text();
  })
  .then((data) => {
    console.log(data);
  });
