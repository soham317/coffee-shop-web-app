import { updateWishlistCount } from "./updateWishlistCount";
updateWishlistCount();
export const setupWishlist = () => {
  const wishlistBtns = document.querySelectorAll(".wishlist");

  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || []; 

  wishlistBtns.forEach((btn) => {
    const card = btn.closest(".card");
    const id = Number(card.dataset.id);   

    if (wishlist.includes(id)) {     ////
      btn.innerHTML = "♥";
      btn.classList.add("active");
    }
    btn.addEventListener("click", () => {
      let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

      const exists = wishlist.includes(id);

      if (exists) {
        wishlist = wishlist.filter((item) => item !== id);
        btn.innerHTML = "♡";
        btn.classList.remove("active");
      } else {
        wishlist.push(id);
        btn.innerHTML = "♥";
        btn.classList.add("active");
      }

      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      updateWishlistCount();
    });
  });
};
