let cartCount = 0;

function addToCart(productName) {
  cartCount++;
  document.getElementById("cart-count").textContent = cartCount;
  alert(productName + " has been added to your cart!");
}

function toggleMenu() {
  document.getElementById("navbar").classList.toggle("show");
}

function scrollToProducts() {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}
