export const filterProducts = (
  products,
  menuContainer,
  showProductContainer,
) => {
  const filterBtns = document.querySelectorAll(".filter-btn");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.category;

      if (category === "all") {
        showProductContainer(products, menuContainer);
        return;
      }

      const filteredProducts = products.filter((product) => {
        return product.type === category;
      });

      showProductContainer(filteredProducts, menuContainer);
    });
  });
};
