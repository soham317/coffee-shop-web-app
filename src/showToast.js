export function showToast(operation, name) {
  const toast = document.createElement("div");

  toast.classList.add("toast");

  if (operation === "add") {
    toast.textContent = ` ${name} has been added to cart.`;
  } else {
    toast.textContent = ` ${name} has been removed from cart.`;
  }

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}