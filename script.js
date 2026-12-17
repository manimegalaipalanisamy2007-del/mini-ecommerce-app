// ===============================
// SHOP EASE - MINI E-COMMERCE APP
// ===============================

// Product Data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1299,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 1999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1499,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Backpack",
        price: 899,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },
    {
        id: 5,
        name: "Camera",
        price: 2499,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    },
    {
        id: 6,
        name: "Sunglasses",
        price: 599,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 7,
        name: "Laptop",
        price: 45999,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
    },
    {
        id: 8,
        name: "Mobile Phone",
        price: 15999,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
    }
];

// Load Cart from Local Storage
let cart = {};

try {
    cart = JSON.parse(localStorage.getItem("shopEaseCart")) || {};
} catch (error) {
    cart = {};
}

// Format Price
function formatPrice(price) {
    return price.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    });
}

// Display Products
function displayProducts() {

    const productList = document.getElementById("product-list");

    productList.innerHTML = products.map(product => `
        <div class="product-card">

            <img src="${product.image}"
                 alt="${product.name}"
                 loading="lazy">

            <h3>${product.name}</h3>

            <p>${formatPrice(product.price)}</p>

            <button onclick="addToCart(${product.id})">
                Add to Cart 🛒
            </button>

        </div>
    `).join("");
}

// Add Product to Cart
function addToCart(id) {

    if (cart[id]) {
        cart[id]++;
    } else {
        cart[id] = 1;
    }

    saveCart();

    alert("Product added to cart successfully!");
}

// Change Product Quantity
function changeQuantity(id, change) {

    if (!cart[id]) return;

    cart[id] += change;

    if (cart[id] <= 0) {
        delete cart[id];
    }

    saveCart();
}

// Remove Product
function removeItem(id) {

    delete cart[id];

    saveCart();
}

// Calculate Totals
function calculateTotals() {

    let subtotal = 0;

    Object.keys(cart).forEach(id => {

        const product = products.find(
            item => item.id === Number(id)
        );

        if (product) {
            subtotal += product.price * cart[id];
        }

    });

    const delivery = subtotal === 0 ? 0 :
        subtotal < 500 ? 40 : 0;

    const total = subtotal + delivery;

    return {
        subtotal,
        delivery,
        total
    };
}

// Display Cart
function displayCart() {

    const cartItems = document.getElementById("cart-items");

    const items = Object.keys(cart);

    if (items.length === 0) {

        cartItems.innerHTML = `
            <p style="text-align:center;padding:20px;">
                Your cart is empty. Start shopping!
            </p>
        `;

    } else {

        cartItems.innerHTML = items.map(id => {

            const product = products.find(
                item => item.id === Number(id)
            );

            if (!product) return "";

            const quantity = cart[id];

            return `
                <div class="cart-item">

                    <div>
                        <strong>${product.name}</strong>
                        <p>${formatPrice(product.price)}</p>
                    </div>

                    <div>
                        <button onclick="changeQuantity(${id}, -1)">
                            −
                        </button>

                        <strong>${quantity}</strong>

                        <button onclick="changeQuantity(${id}, 1)">
                            +
                        </button>
                    </div>

                    <div>
                        <strong>
                            ${formatPrice(product.price * quantity)}
                        </strong>

                        <button onclick="removeItem(${id})"
                                style="background:#ef4444;color:white;">
                            Remove
                        </button>
                    </div>

                </div>
            `;

        }).join("");

    }

    updateTotals();
}

// Update Price Details
function updateTotals() {

    const totals = calculateTotals();

    document.getElementById("subtotal").textContent =
        formatPrice(totals.subtotal);

    document.getElementById("delivery").textContent =
        formatPrice(totals.delivery);

    document.getElementById("total").textContent =
        formatPrice(totals.total);
}

// Save Cart in Local Storage
function saveCart() {

    localStorage.setItem(
        "shopEaseCart",
        JSON.stringify(cart)
    );

    displayCart();
}

// Checkout Preview
function checkout() {

    const items = Object.keys(cart);

    if (items.length === 0) {

        alert("Your cart is empty! Add products first.");

        return;
    }

    const details = document.getElementById("checkout-details");

    details.innerHTML = items.map(id => {

        const product = products.find(
            item => item.id === Number(id)
        );

        return `
            <p>
                ${product.name} × ${cart[id]}
                = ${formatPrice(product.price * cart[id])}
            </p>
        `;

    }).join("");

    const totals = calculateTotals();

    document.getElementById("checkout-total").innerHTML = `
        <strong>
            Subtotal: ${formatPrice(totals.subtotal)}<br><br>
            Delivery: ${formatPrice(totals.delivery)}<br><br>
            Grand Total: ${formatPrice(totals.total)}
        </strong>
    `;

    document.getElementById("checkout-modal").style.display = "flex";
}

// Close Checkout
function closeCheckout() {

    document.getElementById("checkout-modal").style.display = "none";

}

// Close Modal by Clicking Outside
window.addEventListener("click", function(event) {

    const modal = document.getElementById("checkout-modal");

    if (event.target === modal) {
        closeCheckout();
    }

});

// Initialize Application
displayProducts();
displayCart();