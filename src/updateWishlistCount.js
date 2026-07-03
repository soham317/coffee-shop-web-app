export const updateWishlistCount = () => {
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  const wishlistCount = document.querySelector(".wishlist-count");

  if (wishlistCount) {
    wishlistCount.textContent = wishlist.length;
  }
};
