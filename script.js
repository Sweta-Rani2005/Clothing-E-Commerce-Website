// URBANPULSE - Storefront catalogue
const products = [
    { id: 1, name: "Graphic Print T-Shirt", price: 1299, category: "Topwear", image: "tshirt.jpg", rating: "4.8", reviews: 124, badge: "BESTSELLER" },
    { id: 2, name: "Street Cargo Joggers", price: 2499, category: "Bottomwear", image: "joggers.jpg", rating: "4.6", reviews: 86, badge: "TRENDING" },
    { id: 3, name: "Colour-Block Bomber Jacket", price: 3499, category: "Outerwear", image: "jacket.jpg", rating: "4.9", reviews: 52, badge: "NEW DROP" },
    { id: 4, name: "Digital Glitch Hoodie", price: 2299, category: "Topwear", image: "hoodie.jpg", rating: "4.7", reviews: 93, badge: "JUST IN" },
    { id: 5, name: "Classic Street Jeans", price: 1899, category: "Bottomwear", image: "jeans.jpg", rating: "4.5", reviews: 147, badge: "TOP RATED" },
    { id: 6, name: "Urban Sneakers", price: 2999, category: "Footwear", image: "sneakers.jpg", rating: "4.8", reviews: 118, badge: "BESTSELLER" },
    { id: 7, name: "Street Utility Bag", price: 999, category: "Accessories", image: "bag.jpg", rating: "4.6", reviews: 64, badge: "GOOD PICK" },
    { id: 8, name: "Classic Beanie", price: 599, category: "Accessories", image: "beanie.jpg", rating: "4.7", reviews: 39, badge: "UNDER ₹999" }
];

let cart = [];
let activeCategory = "All";
let searchTerm = "";

function displayProducts() {
    const productList = document.getElementById("product-list");
    const emptyState = document.getElementById("empty-state");
    const sortBy = document.getElementById("sort-select").value;
    let visibleProducts = products.filter(product => {
        const matchesCategory = activeCategory === "All" || product.category === activeCategory;
        const matchesSearch = `${product.name} ${product.category}`.toLowerCase().includes(searchTerm);
        return matchesCategory && matchesSearch;
    });

    if (sortBy === "price-low") visibleProducts.sort((a, b) => a.price - b.price);
    if (sortBy === "price-high") visibleProducts.sort((a, b) => b.price - a.price);
    if (sortBy === "name") visibleProducts.sort((a, b) => a.name.localeCompare(b.name));

    productList.innerHTML = "";
    document.getElementById("results-count").textContent = `${visibleProducts.length} ${visibleProducts.length === 1 ? "style" : "styles"}`;
    emptyState.hidden = visibleProducts.length > 0;

    visibleProducts.forEach(product => {
        const originalPrice = Math.round(product.price * 1.35 / 10) * 10;
        const discount = Math.round((1 - product.price / originalPrice) * 100);
        const card = document.createElement("article");
        card.className = "product-card";
        card.innerHTML = `
            <div class="product-image">
                <img src="./images/${product.image}" alt="${product.name}" loading="lazy">
                <span class="product-badge">${product.badge}</span>
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3>${product.name}</h3>
                <div class="rating-row"><span class="rating">${product.rating} ★</span><span class="rating-count">(${product.reviews})</span></div>
                <div class="price-row"><span class="price">₹${product.price.toLocaleString("en-IN")}</span><span class="original-price">₹${originalPrice.toLocaleString("en-IN")}</span><span class="discount">${discount}% off</span></div>
                <div class="product-actions">
                    <button class="add-button" onclick="addToCart(${product.id})" type="button">Add to Bag</button>
                    <button class="buy-now-button" onclick="buyNow(${product.id})" type="button">Buy Now</button>
                </div>
            </div>
        `;
        productList.appendChild(card);
    });
}

function addToCart(id, showConfirmation = true) {
    const product = products.find(item => item.id === id);
    if (!product) return;

    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    if (showConfirmation) showToast(`${product.name} added to your bag`);
}

function buyNow(id) {
    addToCart(id, false);
    document.getElementById("cart").scrollIntoView({ behavior: "smooth" });
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    document.getElementById("cart-count").textContent = itemCount;
    document.getElementById("bag-heading-count").textContent = `(${itemCount} ${itemCount === 1 ? "item" : "items"})`;
    document.getElementById("cart-subtotal").textContent = `₹${total.toLocaleString("en-IN")}`;
    document.getElementById("cart-total").textContent = `₹${total.toLocaleString("en-IN")}`;
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your bag is waiting for a little something.</p>';
        return;
    }

    cart.forEach(item => {
        const row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML = `
            <span class="cart-item-name">${item.name} <span>× ${item.quantity}</span></span>
            <span class="cart-item-price">₹${(item.price * item.quantity).toLocaleString("en-IN")}</span>
            <button type="button" onclick="removeFromCart(${item.id})" aria-label="Remove ${item.name} from bag">Remove</button>
        `;
        cartItems.appendChild(row);
    });
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function setCategory(category) {
    activeCategory = category;
    document.querySelectorAll("[data-category]").forEach(button => {
        button.classList.toggle("active", button.dataset.category === category);
    });
    displayProducts();
}

document.querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => setCategory(button.dataset.category));
});

document.getElementById("search-form").addEventListener("submit", event => {
    event.preventDefault();
    searchTerm = document.getElementById("search-input").value.trim().toLowerCase();
    setCategory("All");
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("search-input").addEventListener("input", event => {
    searchTerm = event.target.value.trim().toLowerCase();
    setCategory("All");
});

document.getElementById("sort-select").addEventListener("change", displayProducts);

function scrollToProducts() {
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("cart-button").addEventListener("click", () => {
    document.getElementById("cart").scrollIntoView({ behavior: "smooth" });
});

function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.textContent = `✓  ${message}`;
    document.body.appendChild(toast);
    window.setTimeout(() => toast.remove(), 2600);
}

function showCheckoutNotice() {
    showToast("Checkout is a demo right now — your bag is saved here.");
}

displayProducts();
updateCart();