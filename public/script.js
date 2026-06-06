const API_URL = "http://localhost:5000";

let cart = [];

// Register User
async function registerUser() {

    const name = document.getElementById("registerName").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;

    const response = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            email,
            password
        })
    });

    const data = await response.json();
    alert(data.message);
}

// Login User
async function loginUser() {

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email,
            password
        })
    });

    const data = await response.json();
    alert(data.message);
}

// Load Products
async function loadProducts() {

    const response = await fetch(`${API_URL}/products`);
    const products = await response.json();

    const productList =
        document.getElementById("productList");

    productList.innerHTML = "";

    products.forEach(product => {

        const div =
            document.createElement("div");

        div.className = "product";

        div.innerHTML = `
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>
            <button onclick="addToCart(
                '${product.name}',
                ${product.price}
            )">
                Add to Cart
            </button>
        `;

        productList.appendChild(div);
    });
}

// Add to Cart
function addToCart(name, price) {

    cart.push({ name, price });

    renderCart();
}

// Render Cart
function renderCart() {

    const cartList =
        document.getElementById("cartList");

    cartList.innerHTML = "";

    cart.forEach(item => {

        const li =
            document.createElement("li");

        li.innerText =
            `${item.name} - ₹${item.price}`;

        cartList.appendChild(li);
    });
}

// Checkout
function checkout() {

    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    alert("Order placed successfully!");

    cart = [];

    renderCart();
}

window.onload = loadProducts;