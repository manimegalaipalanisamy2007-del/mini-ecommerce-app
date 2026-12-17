// Shopping Cart
let cartCount = 0;
let cartTotal = 0;

// Add Product to Cart
function addToCart(price) {

    cartCount++;
    cartTotal += price;

    // Update Cart Count
    document.getElementById("cart-count").textContent = cartCount;

    // Update Cart Total
    document.getElementById("cart-total").textContent =
        cartTotal.toLocaleString("en-IN");

    // Success Message
    alert("Product added to cart successfully!");
}