/* ========================================
   PRODUCT DATA - Fetched from API
   ======================================== */
fetch('https://fakestoreapi.com/products')
  .then(res => res.json())
  .then(data => console.log(data));
let products = [];

// Fallback products in case API fails
const fallbackProducts = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        description: "Premium wireless headphones with noise cancellation and 30-hour battery life.",
        stock: 15
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 199.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
        description: "Feature-rich smartwatch with fitness tracking, heart rate monitor, and water resistance.",
        stock: 10
    },
    {
        id: 3,
        name: "USB-C Cable",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1569163139394-de4798aa62b2?w=400&h=400&fit=crop",
        description: "Fast charging USB-C cable compatible with all modern devices.",
        stock: 50
    },
    {
        id: 4,
        name: "Phone Case",
        price: 24.99,
        image: "https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=400&h=400&fit=crop",
        description: "Durable protective phone case with premium material and sleek design.",
        stock: 30
    },
    {
        id: 5,
        name: "Power Bank",
        price: 34.99,
        image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop",
        description: "20000mAh portable power bank with dual USB ports and fast charging.",
        stock: 20
    },
    {
        id: 6,
        name: "Screen Protector",
        price: 9.99,
        image: "https://images.unsplash.com/photo-1595432707802-5d2d5d9aeb5b?w=400&h=400&fit=crop",
        description: "Tempered glass screen protector with anti-fingerprint coating.",
        stock: 100
    },
    {
        id: 7,
        name: "Portable Speaker",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1589003077984-894e133814c9?w=400&h=400&fit=crop",
        description: "Waterproof Bluetooth speaker with 12-hour battery and amazing sound quality.",
        stock: 12
    },
    {
        id: 8,
        name: "Phone Stand",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1606933248051-5ce98befdc56?w=400&h=400&fit=crop",
        description: "Adjustable phone stand for desk use, compatible with all phone sizes.",
        stock: 40
    }
];

// Fetch products from Open Food Facts API (free, no authentication needed)
async function fetchProductsFromAPI() {
    try {
        // Fetch from Open Food Facts API - gets food products with prices
        const response = await fetch(
            'https://world.openfoodfacts.org/api/v0/products?page=1&page_size=8&sort=popularity'
        );

        if (!response.ok) throw new Error('API request failed');

        const data = await response.json();
        const apiProducts = data.products || [];

        // Transform API data into our product format
        if (apiProducts.length > 0) {
            products = apiProducts.map((product, index) => ({
                id: index + 1,
                name: product.product_name || 'Unknown Product',
                price: parseFloat(product.price) || (Math.random() * 100 + 10).toFixed(2),
                image: product.image_url || 'https://via.placeholder.com/400?text=No+Image',
                description: product.brands ? `Brand: ${product.brands}` : 'Quality product',
                stock: Math.floor(Math.random() * 50) + 5
            })).slice(0, 8); // Limit to 8 products

            return true; // Success
        } else {
            throw new Error('No products found');
        }
    } catch (error) {
        console.warn('API fetch failed, using fallback products:', error);
        // Use fallback products if API fails
        products = [...fallbackProducts];
        return false; // Failed, using fallback
    }
}

// Alternative: Fetch from JSONPlaceholder (mock API for testing)
async function fetchProductsFromMockAPI() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=8');
        if (!response.ok) throw new Error('Mock API failed');

        const data = await response.json();
        products = data.map((item, index) => ({
            id: index + 1,
            name: item.title.substring(0, 30),
            price: (Math.random() * 200 + 10).toFixed(2),
            image: `https://picsum.photos/400/400?random=${index}`,
            description: item.body.substring(0, 100) + '...',
            stock: Math.floor(Math.random() * 50) + 5
        }));
        return true;
    } catch (error) {
        console.warn('Mock API failed, using fallback:', error);
        products = [...fallbackProducts];
        return false;
    }
}

/* ========================================
   CART STATE - Manages shopping cart
   ======================================== */

let cart = [];

// Load cart from localStorage on page load
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

/* ========================================
   DOM ELEMENTS - References to HTML elements
   ======================================== */

const productsList = document.getElementById('productsList');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearch');
const cartModal = document.getElementById('cartModal');
const closeCartBtn = document.getElementById('closeCart');
const cartLink = document.querySelector('.cart-link');
const cartItemsContainer = document.getElementById('cartItems');
const emptyCartMessage = document.getElementById('emptyCart');
const cartCountBadge = document.querySelector('.cart-count');
const totalItemsSpan = document.getElementById('totalItems');
const totalPriceSpan = document.getElementById('totalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');
const emptyMessage = document.getElementById('emptyMessage');

const productModal = document.getElementById('productModal');
const closeProductBtn = document.getElementById('closeProduct');
const modalProductImage = document.getElementById('modalProductImage');
const modalProductName = document.getElementById('modalProductName');
const modalProductDescription = document.getElementById('modalProductDescription');
const modalProductPrice = document.getElementById('modalProductPrice');
const modalProductStock = document.getElementById('modalProductStock');
const addToCartBtn = document.getElementById('addToCartBtn');

/* ========================================
   PRODUCT RENDERING FUNCTIONS
   ======================================== */

// Render all products (or filtered products)
function renderProducts(productsToRender = products) {
    productsList.innerHTML = '';

    if (productsToRender.length === 0) {
        emptyMessage.style.display = 'block';
        return;
    }

    emptyMessage.style.display = 'none';

    productsToRender.forEach(product => {
        const productCard = createProductCard(product);
        productsList.appendChild(productCard);
    });
}

// Create a single product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/400?text=${encodeURIComponent(product.name)}'">
        <div class="product-body">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <div class="product-actions">
                <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
                <button class="btn btn-secondary view-details-btn" data-id="${product.id}">Details</button>
            </div>
        </div>
    `;

    // Add event listeners to buttons
    card.querySelector('.add-to-cart-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        addProductToCart(product.id);
    });

    card.querySelector('.view-details-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        openProductModal(product);
    });

    return card;
}

/* ========================================
   SEARCH FUNCTIONALITY
   ======================================== */

// Filter products by search query
function filterProducts(query) {
    const lowercaseQuery = query.toLowerCase().trim();

    if (lowercaseQuery === '') {
        renderProducts(products);
        return;
    }

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(lowercaseQuery)
    );

    renderProducts(filteredProducts);
}

// Search input event listener
searchInput.addEventListener('input', (e) => {
    filterProducts(e.target.value);
});

// Clear search button
clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    renderProducts(products);
    searchInput.focus();
});

/* ========================================
   CART MANAGEMENT FUNCTIONS
   ======================================== */

// Add product to cart
function addProductToCart(productId) {
    const product = products.find(p => p.id === productId);

    if (!product) return;

    // Check if product already exists in cart
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        // Increase quantity if product is already in cart
        existingItem.quantity += 1;
    } else {
        // Add new product to cart
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();

    // Show visual feedback
    showAddedNotification(product.name);
}

// Remove product from cart
function removeProductFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

// Update quantity of cart item
function updateCartItemQuantity(productId, quantity) {
    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        if (quantity <= 0) {
            removeProductFromCart(productId);
        } else {
            cartItem.quantity = quantity;
            saveCart();
            updateCartUI();
        }
    }
}

// Calculate cart totals
function calculateCartTotals() {
    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach(item => {
        totalItems += item.quantity;
        totalPrice += item.price * item.quantity;
    });

    return { totalItems, totalPrice };
}

// Update cart UI (badge count, modal content, etc.)
function updateCartUI() {
    const { totalItems, totalPrice } = calculateCartTotals();

    // Update cart badge
    cartCountBadge.textContent = totalItems;

    // Update cart summary
    totalItemsSpan.textContent = totalItems;
    totalPriceSpan.textContent = `$${totalPrice.toFixed(2)}`;

    // Render cart items
    renderCartItems();

    // Enable/disable checkout button
    checkoutBtn.disabled = cart.length === 0;
}

// Render cart items in modal
function renderCartItems() {
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        emptyCartMessage.style.display = 'block';
        return;
    }

    emptyCartMessage.style.display = 'none';

    cart.forEach(item => {
        const cartItemElement = createCartItemElement(item);
        cartItemsContainer.appendChild(cartItemElement);
    });
}

// Create a single cart item element
function createCartItemElement(item) {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
        <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-quantity">
                <input type="number" min="1" value="${item.quantity}" class="qty-input" data-id="${item.id}" style="width: 50px; padding: 0.3rem;">
            </div>
        </div>
        <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
        <button class="btn btn-danger remove-from-cart" data-id="${item.id}">Remove</button>
    `;

    // Quantity change event
    div.querySelector('.qty-input').addEventListener('change', (e) => {
        updateCartItemQuantity(item.id, parseInt(e.target.value));
    });

    // Remove button event
    div.querySelector('.remove-from-cart').addEventListener('click', () => {
        removeProductFromCart(item.id);
    });

    return div;
}

// Show notification when product is added
function showAddedNotification(productName) {
    const notification = document.createElement('div');
    notification.textContent = `✓ ${productName} added to cart!`;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #4caf50;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        z-index: 2000;
        animation: slideInUp 0.3s ease;
        font-weight: bold;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutDown 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

/* ========================================
   CART MODAL FUNCTIONS
   ======================================== */

// Open cart modal
function openCartModal() {
    cartModal.classList.add('active');
    updateCartUI();
}

// Close cart modal
function closeCartModal() {
    cartModal.classList.remove('active');
}

// Cart link click event
cartLink.addEventListener('click', (e) => {
    e.preventDefault();
    openCartModal();
});

// Close cart modal button
closeCartBtn.addEventListener('click', closeCartModal);

// Close modal when clicking outside
cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        closeCartModal();
    }
});

// Checkout button click
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return;

    const { totalItems, totalPrice } = calculateCartTotals();
    alert(`
Order Summary:
━━━━━━━━━━━━━━━━━━━━━
Total Items: ${totalItems}
Total Price: $${totalPrice.toFixed(2)}
━━━━━━━━━━━━━━━━━━━━━

Thank you for shopping at ShopHub!
This is a demo checkout. In a real application, this would process the payment.

Your cart has been cleared.
    `);

    // Clear cart and close modal
    cart = [];
    saveCart();
    updateCartUI();
    closeCartModal();
});

/* ========================================
   PRODUCT DETAILS MODAL
   ======================================== */

let currentProduct = null;

// Open product details modal
function openProductModal(product) {
    currentProduct = product;
    modalProductImage.src = product.image;
    modalProductImage.onerror = function() {
        this.src = `https://via.placeholder.com/400?text=${encodeURIComponent(product.name)}`;
    };
    modalProductName.textContent = product.name;
    modalProductDescription.textContent = product.description;
    modalProductPrice.textContent = `$${product.price.toFixed(2)}`;
    modalProductStock.textContent = product.stock > 0 ? `${product.stock} in stock` : 'Out of stock';

    // Enable/disable add to cart button based on stock
    addToCartBtn.disabled = product.stock === 0;

    productModal.classList.add('active');
}

// Close product details modal
function closeProductModal() {
    productModal.classList.remove('active');
    currentProduct = null;
}

// Close product modal button
closeProductBtn.addEventListener('click', closeProductModal);

// Close modal when clicking outside
productModal.addEventListener('click', (e) => {
    if (e.target === productModal) {
        closeProductModal();
    }
});

// Add to cart from product modal
addToCartBtn.addEventListener('click', () => {
    if (currentProduct) {
        addProductToCart(currentProduct.id);
        closeProductModal();
    }
});

/* ========================================
   KEYBOARD SHORTCUTS
   ======================================== */

// Press 'Escape' to close modals
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCartModal();
        closeProductModal();
    }
});

/* ========================================
   INITIALIZATION
   ======================================== */

// Initialize the app on page load
async function initializeApp() {
    loadCart();
    
    // Show loading message while fetching products
    productsList.innerHTML = '<p style="text-align: center; padding: 2rem; color: #666;">Loading products...</p>';
    
    // Try to fetch from API, fall back to static data if it fails
    const apiSuccess = await fetchProductsFromAPI();
    
    if (!apiSuccess) {
        console.log('Using fallback products - API unavailable');
    }
    
    renderProducts(products);
    updateCartUI();
}

// Run initialization when DOM is fully loaded
document.addEventListener('DOMContentLoaded', initializeApp);

/* ========================================
   CSS ANIMATIONS (injected)
   ======================================== */

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            transform: translateY(100px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }

    @keyframes slideOutDown {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(100px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
