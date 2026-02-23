// SwiftShop - Main Application Logic
// This file handles all the interactive functionality

// ========================================
// STATE MANAGEMENT
// ========================================
let cart = [];
let currentFilter = 'all';
let currentSearchTerm = '';
let maxPrice = 2000;

// ========================================
// DOM ELEMENTS
// ========================================
const productsContainer = document.getElementById('productsContainer');
const cartBadge = document.getElementById('cartBadge');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const totalPrice = document.getElementById('totalPrice');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const priceRange = document.getElementById('priceRange');
const maxPriceDisplay = document.getElementById('maxPrice');
const emptyState = document.getElementById('emptyState');
const toast = document.getElementById('toast');

// ========================================
// INITIALIZATION
// ========================================
function init() {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('swiftshop_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }

    // Display all products initially
    displayProducts(products);

    // Setup event listeners
    setupEventListeners();
}

// ========================================
// EVENT LISTENERS SETUP
// ========================================
function setupEventListeners() {
    // Cart toggle
    cartBtn.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartSidebar);
    cartOverlay.addEventListener('click', closeCartSidebar);

    // Search functionality
    searchInput.addEventListener('input', handleSearch);

    // Category filters
    filterButtons.forEach(btn => {
        btn.addEventListener('click', handleCategoryFilter);
    });

    // Price range slider
    priceRange.addEventListener('input', handlePriceFilter);
}

// ========================================
// DISPLAY PRODUCTS FUNCTION
// ========================================
function displayProducts(productList) {
    // Clear the container
    productsContainer.innerHTML = '';

    // Check if productList is empty
    if (productList.length === 0) {
        emptyState.style.display = 'block';
        return;
    } else {
        emptyState.style.display = 'none';
    }

    // Create product cards using map
    productList.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.style.animationDelay = `${index * 0.1}s`;

        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-overlay">
                    <button class="quick-add-btn" onclick="addToCart(${product.id})">
                        Quick Add
                    </button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;

        productsContainer.appendChild(productCard);
    });
}

// ========================================
// FILTER BY CATEGORY
// ========================================
function filterByCategory(category) {
    currentFilter = category;
    applyFilters();
}

function handleCategoryFilter(e) {
    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    const category = e.target.dataset.category;
    filterByCategory(category);
}

// ========================================
// SEARCH FUNCTIONALITY
// ========================================
function handleSearch(e) {
    currentSearchTerm = e.target.value.toLowerCase();
    applyFilters();
}

// ========================================
// PRICE FILTER
// ========================================
function handlePriceFilter(e) {
    maxPrice = parseInt(e.target.value);
    maxPriceDisplay.textContent = `$${maxPrice}`;
    applyFilters();
}

// ========================================
// APPLY ALL FILTERS
// ========================================
function applyFilters() {
    let filteredProducts = products;

    // Filter by category
    if (currentFilter !== 'all') {
        filteredProducts = filteredProducts.filter(product => 
            product.category === currentFilter
        );
    }

    // Filter by search term
    if (currentSearchTerm) {
        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(currentSearchTerm) ||
            product.description.toLowerCase().includes(currentSearchTerm)
        );
    }

    // Filter by price
    filteredProducts = filteredProducts.filter(product =>
        product.price <= maxPrice
    );

    displayProducts(filteredProducts);
}

// ========================================
// ADD TO CART FUNCTION
// ========================================
function addToCart(productId) {
    // Find the product in the main array
    const product = products.find(p => p.id === productId);
    
    if (!product) return;

    // Check if product already exists in cart
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        // Increase quantity
        existingItem.quantity += 1;
    } else {
        // Add new item with quantity 1
        cart.push({
            ...product,
            quantity: 1
        });
    }

    // Save to localStorage
    saveToStorage();

    // Update UI
    updateCartUI();

    // Show toast notification
    showToast(`${product.name} added to cart!`);
}

// ========================================
// REMOVE FROM CART WITH ANIMATION
// ========================================
function removeFromCart(productId) {
    const itemElement = document.querySelector(`[data-product-id="${productId}"]`);
    
    if (itemElement) {
        // Add fade-out animation
        itemElement.classList.add('fade-out');
        
        // Wait for animation to complete before removing
        setTimeout(() => {
            cart = cart.filter(item => item.id !== productId);
            saveToStorage();
            updateCartUI();
        }, 300); // Match the CSS animation duration
    }
}

// ========================================
// UPDATE QUANTITY
// ========================================
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity += change;
        
        // Remove item if quantity is 0
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveToStorage();
            updateCartUI();
        }
    }
}

// ========================================
// UPDATE CART UI
// ========================================
function updateCartUI() {
    // Update cart badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
    cartBadge.style.display = totalItems > 0 ? 'flex' : 'none';

    // Update cart items display
    if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartFooter.style.display = 'none';
        cartItems.innerHTML = '';
    } else {
        cartEmpty.style.display = 'none';
        cartFooter.style.display = 'block';
        renderCartItems();
        updateCartTotal();
    }
}

// ========================================
// RENDER CART ITEMS
// ========================================
function renderCartItems() {
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item" data-product-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p class="cart-item-price">$${item.price.toFixed(2)}</p>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>
            </div>
        </div>
    `).join('');
}

// ========================================
// UPDATE CART TOTAL
// ========================================
function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPrice.textContent = `$${total.toFixed(2)}`;
}

// ========================================
// CART SIDEBAR FUNCTIONS
// ========================================
function openCart() {
    cartSidebar.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

// ========================================
// LOCALSTORAGE FUNCTIONS
// ========================================
function saveToStorage() {
    localStorage.setItem('swiftshop_cart', JSON.stringify(cart));
}

// ========================================
// TOAST NOTIFICATION
// ========================================
function showToast(message) {
    const toastMessage = document.getElementById('toastMessage');
    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ========================================
// INITIALIZE APP WHEN DOM IS LOADED
// ========================================
document.addEventListener('DOMContentLoaded', init);