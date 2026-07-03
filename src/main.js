import "./style.css";
import "./Hero-counter";
import "./updateTimer";
import "./Slider";
import "./Navbar-scroller";
import "./showAddToCartCards";
import { updateWishlistCount } from "./updateWishlistCount";
import { showProductContainer } from "./homeProductCards";
import { filterProducts } from "./filterProducts";
import { sortProducts } from "./sortProducts";
import { setupWishlist } from "./wishlist";
import products from "./coffeecard.json";


const homeContainer = document.querySelector("#productContainer");
const menuContainer = document.querySelector("#menuProductContainer");
const searchInput = document.querySelector("#searchInput");

// Home Products
showProductContainer(products, homeContainer, 6);

// Menu Products
showProductContainer(products, menuContainer);

// Filter
filterProducts(products, menuContainer, showProductContainer);

// Sort
sortProducts(products, menuContainer, showProductContainer);

/* PAGE SECTIONS */
/* ========================= */

const mainContainer = document.querySelector(".main-container");
const homeSection = document.getElementById("home-section");
const menuSection = document.getElementById("menu-section");
const cartSection = document.getElementById("cart-section");
const aboutSection = document.getElementById("about-section");

/* ========================= */
/* SHOW PAGE FUNCTION */
/* ========================= */

function showPage(page) {
  /* HIDE ALL */

  mainContainer.style.display = "none";

  homeSection.style.display = "none";

  cartSection.style.display = "none";
  menuSection.style.display = "none";

  aboutSection.style.display = "none";

  /* SHOW TARGET PAGE */

  if (page === "home") {
    mainContainer.style.display = "block";

    homeSection.style.display = "block";
  }
  if (page === "cart") {
    cartSection.style.display = "block";
  }
  if (page === "menu") {
    menuSection.style.display = "block";
  }
  if (page === "about") {
    aboutSection.style.display = "block";
  }
}

/* ========================= */
/* NAVIGATION */
/* ========================= */

document.addEventListener("click", (e) => {
  /* HOME */

  if (e.target.classList.contains("back-home") || e.target.id === "home-btn") {
    e.preventDefault();
closeMobileMenu();
    showPage("home");
  }

  /* CART */

  if (e.target.id === "cart-btn" || e.target.classList.contains("open-cart")) {
    e.preventDefault();
closeMobileMenu();
    showPage("cart");
  }

  /* MENU */

  if (e.target.id === "menu-btn" || e.target.classList.contains("open-menu")) {
    e.preventDefault();
closeMobileMenu();
    showPage("menu");
  }

  /* ABOUT */

  if (
    e.target.id === "about-btn" || e.target.classList.contains("open-about")) {
    e.preventDefault();
      closeMobileMenu();
    showPage("about");
  }
});

/* ========================= */
/* AUTH ELEMENTS */
/* ========================= */

import { showToast } from "./loginToast";

const authModal = document.getElementById("authModal");
const closeAuth = document.getElementById("closeAuth");

const signupBtn = document.getElementById("signupBtn");
const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");

const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");

/* =========================
   AUTH MODAL
========================= */

if (localStorage.getItem("login") !== "true") {
  authModal.classList.add("show");
}

/* =========================
   TAB SWITCHING
========================= */

loginTab.addEventListener("click", () => {
  loginTab.classList.add("active");
  signupTab.classList.remove("active");

  loginForm.classList.add("active");
  signupForm.classList.remove("active");
});

signupTab.addEventListener("click", () => {
  signupTab.classList.add("active");
  loginTab.classList.remove("active");

  signupForm.classList.add("active");
  loginForm.classList.remove("active");
});

showSignup.addEventListener("click", () => {
  signupTab.click();
});

showLogin.addEventListener("click", () => {
  loginTab.click();
});

/* =========================
   CLOSE MODAL
========================= */

closeAuth.addEventListener("click", () => {
  if (localStorage.getItem("login") === "true") {
    authModal.classList.remove("show");
  }
});

/* =========================
   SIGNUP
========================= */

signupBtn.addEventListener("click", () => {
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value.trim();

  if (!name || !email || !password) {
    showToast("Please Fill All Fields", "error");
    return;
  }

  if (name.length < 3) {
    showToast("Name must be at least 3 characters", "error");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    showToast("Enter a Valid Email", "error");
    return;
  }

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

  if (!passwordRegex.test(password)) {
    showToast(
      "Password must have 8 chars, uppercase, lowercase and number",
      "error"
    );
    return;
  }

  const existingUser = JSON.parse(localStorage.getItem("user"));

  if (existingUser && existingUser.email === email) {
    showToast("Email Already Registered", "error");
    return;
  }

  const user = {
    name,
    email,
    password,
  };

  localStorage.setItem("user", JSON.stringify(user));

  showToast("Signup Successful");

  document.getElementById("signupName").value = "";
  document.getElementById("signupEmail").value = "";
  document.getElementById("signupPassword").value = "";

  signupTab.classList.remove("active");
  loginTab.classList.add("active");

  signupForm.classList.remove("active");
  loginForm.classList.add("active");
});

/* =========================
   LOGIN
========================= */
loginBtn.addEventListener("click", () => {
  const loginEmail = document.getElementById("loginEmail").value.trim();
  const loginPassword = document
    .getElementById("loginPassword")
    .value.trim();

  if (!loginEmail || !loginPassword) {
    showToast("Please Fill All Fields", "error");
    return;
  }

  const savedUser = JSON.parse(localStorage.getItem("user"));

  if (!savedUser) {
    showToast("Please Signup First", "error");
    return;
  }

  if (
    loginEmail === savedUser.email &&
    loginPassword === savedUser.password
  ) {
    localStorage.setItem("login", "true");

    showToast("Login Successful");

    authModal.classList.remove("show");

    document.getElementById("loginEmail").value = "";
    document.getElementById("loginPassword").value = "";
  } else {
    showToast("Wrong Email or Password", "error");
  }
});

/* =========================
   LOGOUT
========================= */

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("login");

  showToast("Logout Successful");

  setTimeout(() => {
    location.reload();
  }, 1000);
});
// Search
searchInput.addEventListener("input", (event) => {
  const searchValue = event.target.value.toLowerCase();

  const filteredProducts = products.filter((product) => {
    return product.name.toLowerCase().includes(searchValue);
  });

  showProductContainer(filteredProducts, menuContainer);
});

const openContact = document.getElementById("openContact");
const contactPage = document.getElementById("contactPage");

openContact.addEventListener("click", (e) => {
  e.preventDefault();

  contactPage.classList.add("show");
});

window.addEventListener("click", (e) => {
  if (e.target === contactPage) {
    contactPage.classList.remove("show");
  }
});

function goToProducts() {
  document.getElementById("products").scrollIntoView({
    behavior: "smooth",
  });
};

document.querySelector(".order-btn").addEventListener("click", goToProducts);
document.querySelector(".menu-btn").addEventListener("click", goToProducts);

document.getElementById("learnMoreBtn").addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("about-btn").click();
});

document.getElementById("orderNowBtn").addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("menu-btn").click();
});

updateWishlistCount();



const hamburgers = document.querySelectorAll(".hamburger");

hamburgers.forEach((hamburger) => {
  hamburger.addEventListener("click", () => {

    const navbar = hamburger.closest(".navbar");
    const nav = navbar.querySelector(".nav");

    hamburger.classList.toggle("active");
    nav.classList.toggle("active");

  });
});

function closeMobileMenu() {
  document.querySelectorAll(".hamburger").forEach((hamburger) => {
    hamburger.classList.remove("active");
  });

  document.querySelectorAll(".nav").forEach((nav) => {
    nav.classList.remove("active");
  });
}