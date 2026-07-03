export const sortProducts = (products, menuContainer, showProductContainer) => {
  const sortSelect = document.getElementById("sort-products");

  sortSelect.addEventListener("change", (e) => {
    const value = e.target.value;

    let sortedProducts = [...products];

    if (value === "lowToHigh") {
      sortedProducts.sort((a, b) => a.price - b.price);
    } else if (value === "highToLow") {
      sortedProducts.sort((a, b) => b.price - a.price);
    }

    showProductContainer(sortedProducts, menuContainer);
  });
};
