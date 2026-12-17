// Cart Count
let cartCount = 0;
let cartTotal = 0;

// Add to Cart Function
function addToCart(price) {
    cartCount++;

    cartTotal += price;

    document.getElementById("cart-count").textContent = cartCount;

    document.getElementById("cart-total").textContent = cartTotal.toLocaleString("en-IN");

    alert("Product added to cart successfully!");
}