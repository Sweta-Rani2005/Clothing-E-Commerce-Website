// URBANPULSE - Product Data

const products = [
    {
        id: 1,
        name: "Graphic Print T-Shirt",
        price: 1299,
        category: "Topwear",
        image: "tshirt.jpg",
        color: "#353535"
    },
    {
        id: 2,
        name: "Street Cargo Joggers",
        price: 2499,
        category: "Bottomwear",
        image: "joggers.jpg",
        color: "#77716E"
    },
    {
        id: 3,
        name: "Colour-Block Bomber Jacket",
        price: 3499,
        category: "Outerwear",
        image: "jacket.jpg",
        color: "#8624DD"
    },
    {
        id: 4,
        name: "Digital Glitch Hoodie",
        price: 2299,
        category: "Topwear",
        image: "hoodie.jpg",
        color: "#DD3689"
    },
    {
        id: 5,
        name: "Classic Street Jeans",
        price: 1899,
        category: "Bottomwear",
        image: "jeans.jpg",
        color: "#5797ED"
    },
    {
        id: 6,
        name: "Urban Sneakers",
        price: 2999,
        category: "Footwear",
        image: "sneakers.jpg",
        color: "#E8DDD5"
    },
    {
        id: 7,
        name: "Street Utility Bag",
        price: 999,
        category: "Accessories",
        image: "bag.jpg",
        color: "#252525"
    },
    {
        id: 8,
        name: "Classic Beanie",
        price: 599,
        category: "Accessories",
        image: "beanie.jpg",
        color: "#E04435"
    }
];

// Shopping Cart
let cart = [];

// Display Products
function displayProducts(category = "All") {

    const productList = document.getElementById("product-list");

    const filteredProducts = category === "All"
        ? products
        : products.filter(product => product.category === category);

    productList.innerHTML = "";

    filteredProducts.forEach(product => {

        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                 <img src="./images/${product.image}" alt="${product.name}">
        
            </div>

            <div class="product-info">
                <h3>${product.name}</h3>

                <p class="price">
                    ₹${product.price.toLocaleString("en-IN")}
                </p>

                <button class="add-button"
                    onclick="addToCart(${product.id})">
                    Add to Bag
                </button>
            </div>
        `;

        productList.appendChild(card);
    });
}

// Add Product to Cart
function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    alert(product.name + " added to your bag!");
}

// Update Cart
function updateCart() {

    const cartItems = document.getElementById("cart-items");

    const cartCount = document.getElementById("cart-count");

    const cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;
        count += item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <span>${item.name} × ${item.quantity}</span>

            <span>₹${(item.price * item.quantity).toLocaleString("en-IN")}</span>

            <button onclick="removeFromCart(${item.id})">
                Remove
            </button>
        `;

        cartItems.appendChild(div);
    });

    cartCount.textContent = count;

    cartTotal.textContent =
        "Total: ₹" + total.toLocaleString("en-IN");

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your bag is empty.</p>";
    }
}

// Remove Product
function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();
}

// Category Filtering
document.querySelectorAll(".categories button").forEach(button => {

    button.addEventListener("click", function () {

        document.querySelectorAll(".categories button")
            .forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");

        displayProducts(this.dataset.category);
    });
});

// Shop Now Button
function scrollToProducts() {

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

// Shopping Cart Button
document.getElementById("cart-button").addEventListener("click", function () {

    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });

});

// Initial Display
displayProducts();
updateCart();