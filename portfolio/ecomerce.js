// ecomerce.js - Main functionality for MegaShop eCommerce site

// ================ GLOBAL VARIABLES ================
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let currentUser = null;
let products = [];
let currentSlide = 0;

// ================ DOM ELEMENTS ================
const dom = {
    // Header elements
    cartCount: document.querySelector('.cart-count'),
    cartTotal: document.querySelector('.cart-total'),
    wishlistCount: document.querySelector('.wishlist-count'),
    searchForm: document.querySelector('.search-form'),
    
    // Navigation elements
    mobileMenuButton: document.querySelector('.mobile-menu-button'),
    mobileNav: document.querySelector('.mobile-navigation'),
    mobileNavClose: document.querySelector('.mobile-nav-close'),
    
    // Hero slider elements
    heroSlides: document.querySelectorAll('.hero-slide'),
    heroPrev: document.querySelector('.hero-prev'),
    heroNext: document.querySelector('.hero-next'),
    heroIndicators: document.querySelectorAll('.hero-indicator'),
    
    // Product elements
    productGrid: document.querySelector('.product-grid'),
    featuredProducts: document.querySelector('#featuredProducts'),
    
    // Deal of the day elements
    dealCountdown: document.querySelector('.countdown-timer'),
    dealStockProgress: document.querySelector('.progress-bar'),
    dealStockText: document.querySelector('.stock-text'),
    
    // Modal elements
    quickViewModal: document.querySelector('#quick-view-modal'),
    modalClose: document.querySelector('.modal-close'),
    
    // Footer elements
    backToTop: document.querySelector('.back-to-top'),
    
    // Newsletter form
    newsletterForm: document.querySelector('.newsletter-form'),
    
    // Currency/language selectors
    currencySelector: document.querySelector('.currency-dropdown'),
    languageSelector: document.querySelector('.language-dropdown')
};

// ================ INITIALIZATION ================
document.addEventListener('DOMContentLoaded', function() {
    initializeSampleProducts();
    setupEventListeners();
    initCart();
    initWishlist();
    initHeroSlider();
    initDealCountdown();
    initBackToTop();
    loadProducts();
    updateCartUI();
    updateWishlistUI();
});

// ================ PRODUCT FUNCTIONS ================
function initializeSampleProducts() {
    products = [
        {
            id: 1,
            name: "Wireless Headphones",
            description: "High-quality wireless headphones with noise cancellation",
            price: 99.99,
            originalPrice: 149.99,
            category: "electronics",
            image: "https://static.independent.co.uk/2024/10/30/12/Wireless-headphones.jpg?width=1200&height=630&fit=crop",
            rating: 4.5,
            reviews: 142,
            stock: 45,
            totalStock: 60,
            features: ["Bluetooth 5.0", "30hr battery life", "Active Noise Cancellation"],
            colors: ["Black", "White", "Blue"]
        },
        {
            id: 2,
            name: "Smart Watch",
            description: "Feature-rich smartwatch with health monitoring",
            price: 199.99,
            originalPrice: 249.99,
            category: "electronics",
            image: "https://hips.hearstapps.com/hmg-prod/images/best-smartwatches-673c8a73c3455.jpg",
            rating: 4.2,
            reviews: 89,
            stock: 32,
            totalStock: 50,
            features: ["Heart rate monitor", "Water resistant", "7-day battery"],
            colors: ["Black", "Silver", "Rose Gold"]
        },
        {
            id: 3,
            name: "Cotton T-Shirt",
            description: "Comfortable 100% cotton t-shirt",
            price: 24.99,
            originalPrice: 29.99,
            category: "clothing",
            image: "https://www.yourprint.in/new-admin-ajax.php?action=resize_outer_image&cfcache=all&url=med-s3/d-i-o/Tshirts/Men/tshirt_hs_men_pat_d48_o.jpg&resizeTo=600",
            rating: 4.0,
            reviews: 56,
            stock: 120,
            totalStock: 150,
            sizes: ["S", "M", "L", "XL"],
            colors: ["White", "Black", "Gray", "Navy"]
        },
        {
            id: 4,
            name: "Coffee Maker",
            description: "Automatic drip coffee maker with timer",
            price: 49.99,
            originalPrice: 69.99,
            category: "home",
            image: "https://cdnimg.webstaurantstore.com/uploads/seo_category/2024/3/commercial-coffee-makers/category-1.jpg",
            rating: 4.7,
            reviews: 203,
            stock: 28,
            totalStock: 40,
            features: ["24hr programmable", "12-cup capacity", "Pause & serve"]
        }
    ];
}

function loadProducts() {
    displayFeaturedProducts();
    if (dom.productGrid) {
        displayAllProducts();
    }
}

function displayFeaturedProducts() {
    if (!dom.featuredProducts) return;
    
    const shuffled = [...products].sort(() => 0.5 - Math.random());
    const featured = shuffled.slice(0, 4);
    
    dom.featuredProducts.innerHTML = featured.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-actions">
                    <button class="product-action-btn quick-view-btn" aria-label="Quick view">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="product-action-btn wishlist-btn" aria-label="Add to wishlist">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-rating">
                    ${generateStarRating(product.rating)}
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                </div>
                <button class="btn btn-primary add-to-cart-btn">Add to Cart</button>
            </div>
        </div>
    `).join('');
    
    addProductEventListeners();
}

function displayAllProducts() {
    dom.productGrid.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-actions">
                    <button class="product-action-btn quick-view-btn" aria-label="Quick view">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="product-action-btn wishlist-btn" aria-label="Add to wishlist">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
                ${product.stock < 10 ? '<div class="product-badge">Low Stock</div>' : ''}
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-rating">
                    ${generateStarRating(product.rating)}
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                </div>
                <button class="btn btn-primary add-to-cart-btn">Add to Cart</button>
            </div>
        </div>
    `).join('');
    
    addProductEventListeners();
}

function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            stars += '<i class="fas fa-star star-filled"></i>';
        } else if (i === fullStars + 1 && hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt star-half"></i>';
        } else {
            stars += '<i class="far fa-star star-empty"></i>';
        }
    }
    
    return stars;
}

// ================ CART FUNCTIONS ================
function initCart() {
    updateCartUI();
    updateCartDropdown();
}

function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity + quantity > product.stock) {
            showAlert(`Only ${product.stock} available in stock`, 'error');
            return;
        }
        existingItem.quantity += quantity;
    } else {
        if (quantity > product.stock) {
            showAlert(`Only ${product.stock} available in stock`, 'error');
            return;
        }
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity,
            maxQuantity: product.stock
        });
    }
    
    saveCart();
    updateCartUI();
    updateCartDropdown();
    showAlert(`${product.name} added to cart`, 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    updateCartDropdown();
}

function updateCartItemQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    if (newQuantity > product.stock) {
        showAlert(`Only ${product.stock} available in stock`, 'error');
        return;
    }
    
    item.quantity = newQuantity;
    saveCart();
    updateCartUI();
    updateCartDropdown();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function getCartCount() {
    return cart.reduce((total, item) => total + item.quantity, 0);
}

function updateCartUI() {
    if (dom.cartCount) {
        dom.cartCount.textContent = getCartCount();
    }
    
    if (dom.cartTotal) {
        dom.cartTotal.textContent = `$${getCartTotal().toFixed(2)}`;
    }
}

function updateCartDropdown() {
    const dropdownBody = document.querySelector('.cart-dropdown .dropdown-body');
    const dropdownFooter = document.querySelector('.cart-dropdown .dropdown-footer');
    
    if (!dropdownBody || !dropdownFooter) return;
    
    if (cart.length === 0) {
        dropdownBody.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
        dropdownFooter.innerHTML = '<a href="shop.html" class="btn btn-primary">Continue Shopping</a>';
        return;
    }
    
    const topItems = cart.slice(0, 2);
    
    dropdownBody.innerHTML = topItems.map(item => `
        <div class="cart-preview-item">
            <img src="${item.image}" alt="${item.name}" class="cart-preview-image">
            <div class="cart-preview-details">
                <div class="cart-preview-name">${item.name}</div>
                <div class="cart-preview-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
            </div>
            <button class="cart-preview-remove" data-id="${item.id}">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `).join('');
    
    dropdownFooter.innerHTML = `
        <div class="cart-subtotal">
            <span class="subtotal-label">Subtotal:</span>
            <span class="subtotal-value">$${getCartTotal().toFixed(2)}</span>
        </div>
        <a href="checkout.html" class="checkout-button btn btn-primary">Proceed to Checkout</a>
        <a href="cart.html" class="view-cart-link">View Full Cart (${getCartCount()})</a>
    `;
    
    document.querySelectorAll('.cart-preview-remove').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(button.dataset.id);
            removeFromCart(productId);
        });
    });
}

// ================ WISHLIST FUNCTIONS ================
function initWishlist() {
    updateWishlistUI();
}

function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    
    if (index === -1) {
        wishlist.push(productId);
        showAlert('Added to wishlist', 'success');
    } else {
        wishlist.splice(index, 1);
        showAlert('Removed from wishlist', 'info');
    }
    
    saveWishlist();
    updateWishlistUI();
    updateWishlistButtons();
}

function saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function updateWishlistUI() {
    if (dom.wishlistCount) {
        dom.wishlistCount.textContent = wishlist.length;
    }
}

function updateWishlistButtons() {
    document.querySelectorAll('.wishlist-btn').forEach(button => {
        const productCard = button.closest('.product-card');
        if (!productCard) return;
        
        const productId = parseInt(productCard.dataset.id);
        const icon = button.querySelector('i');
        
        if (wishlist.includes(productId)) {
            icon.classList.remove('far', 'fa-heart');
            icon.classList.add('fas', 'fa-heart', 'active');
        } else {
            icon.classList.remove('fas', 'fa-heart', 'active');
            icon.classList.add('far', 'fa-heart');
        }
    });
}

// ================ HERO SLIDER ================
function initHeroSlider() {
    if (dom.heroSlides.length === 0) return;
    
    showSlide(currentSlide);
    
    dom.heroPrev.addEventListener('click', showPrevSlide);
    dom.heroNext.addEventListener('click', showNextSlide);
    
    dom.heroIndicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => showSlide(index));
    });
    
    setInterval(showNextSlide, 5000);
}

function showSlide(index) {
    if (index >= dom.heroSlides.length) {
        index = 0;
    } else if (index < 0) {
        index = dom.heroSlides.length - 1;
    }
    
    dom.heroSlides.forEach(slide => {
        slide.classList.remove('hero-slide-active');
    });
    
    dom.heroSlides[index].classList.add('hero-slide-active');
    
    dom.heroIndicators.forEach(indicator => {
        indicator.classList.remove('hero-indicator-active');
    });
    dom.heroIndicators[index].classList.add('hero-indicator-active');
    
    currentSlide = index;
}

function showNextSlide() {
    showSlide(currentSlide + 1);
}

function showPrevSlide() {
    showSlide(currentSlide - 1);
}

// ================ DEAL OF THE DAY ================
function initDealCountdown() {
    if (!dom.dealCountdown) return;
    
    const dealEndTime = new Date();
    dealEndTime.setHours(dealEndTime.getHours() + 12);
    dealEndTime.setMinutes(dealEndTime.getMinutes() + 45);
    dealEndTime.setSeconds(dealEndTime.getSeconds() + 30);
    
    const countdownInterval = setInterval(() => {
        updateCountdown(dealEndTime, countdownInterval);
    }, 1000);
    
    const dealProduct = products[0];
    if (dealProduct) {
        const stockPercentage = (dealProduct.stock / dealProduct.totalStock) * 100;
        dom.dealStockProgress.style.width = `${stockPercentage}%`;
        dom.dealStockText.textContent = `Already sold: ${dealProduct.totalStock - dealProduct.stock}/${dealProduct.totalStock}`;
    }
}

function updateCountdown(endTime, interval) {
    const now = new Date();
    const diff = endTime - now;
    
    if (diff <= 0) {
        clearInterval(interval);
        dom.dealCountdown.innerHTML = '<div class="deal-ended">Deal has ended</div>';
        return;
    }
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    document.querySelector('.countdown-number:nth-child(1)').textContent = hours.toString().padStart(2, '0');
    document.querySelector('.countdown-number:nth-child(2)').textContent = minutes.toString().padStart(2, '0');
    document.querySelector('.countdown-number:nth-child(3)').textContent = seconds.toString().padStart(2, '0');
}

// ================ QUICK VIEW MODAL ================
function showQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modalContent = dom.quickViewModal.querySelector('.modal-content');
    
    modalContent.innerHTML = `
        <div class="quick-view-container">
            <div class="quick-view-images">
                <div class="main-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
            </div>
            <div class="quick-view-details">
                <h2>${product.name}</h2>
                <div class="product-rating">
                    ${generateStarRating(product.rating)}
                    <span class="rating-count">${product.reviews} reviews</span>
                    <a href="#" class="review-link">Write a review</a>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                    ${product.originalPrice ? `<span class="discount-percent">${Math.round((1 - product.price / product.originalPrice) * 100)}% OFF</span>` : ''}
                </div>
                <div class="product-description">
                    <p>${product.description}</p>
                </div>
                
                ${product.features ? `
                <div class="product-features">
                    <h4>Features:</h4>
                    <ul>
                        ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
                ` : ''}
                
                <div class="product-options">
                    ${product.colors ? `
                    <div class="option-group">
                        <label>Color:</label>
                        <div class="color-options">
                            ${product.colors.map(color => `
                                <button class="color-option" style="background-color: ${getColorValue(color)}" title="${color}"></button>
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}
                    
                    ${product.sizes ? `
                    <div class="option-group">
                        <label>Size:</label>
                        <div class="size-options">
                            ${product.sizes.map(size => `
                                <button class="size-option">${size}</button>
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}
                    
                    <div class="option-group">
                        <label>Quantity:</label>
                        <div class="quantity-selector">
                            <button class="quantity-btn minus">-</button>
                            <input type="number" class="quantity-input" value="1" min="1" max="${product.stock}">
                            <button class="quantity-btn plus">+</button>
                        </div>
                        <div class="stock-status">
                            ${product.stock > 10 ? 
                                `<span class="in-stock"><i class="fas fa-check"></i> In Stock</span>` : 
                                `<span class="low-stock"><i class="fas fa-exclamation-triangle"></i> Only ${product.stock} left</span>`
                            }
                        </div>
                    </div>
                </div>
                
                <div class="product-actions">
                    <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
                    <button class="btn btn-outline wishlist-btn" data-id="${product.id}">
                        <i class="${wishlist.includes(product.id) ? 'fas' : 'far'} fa-heart"></i> Wishlist
                    </button>
                </div>
            </div>
        </div>
    `;
    
    modalContent.querySelector('.add-to-cart-btn').addEventListener('click', () => {
        const quantity = parseInt(modalContent.querySelector('.quantity-input').value);
        addToCart(product.id, quantity);
        closeModal();
    });
    
    modalContent.querySelector('.wishlist-btn').addEventListener('click', () => {
        toggleWishlist(product.id);
        const icon = modalContent.querySelector('.wishlist-btn i');
        if (wishlist.includes(product.id)) {
            icon.classList.remove('far');
            icon.classList.add('fas');
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
        }
    });
    
    modalContent.querySelector('.quantity-btn.minus').addEventListener('click', () => {
        const input = modalContent.querySelector('.quantity-input');
        if (parseInt(input.value) > 1) {
            input.value = parseInt(input.value) - 1;
        }
    });
    
    modalContent.querySelector('.quantity-btn.plus').addEventListener('click', () => {
        const input = modalContent.querySelector('.quantity-input');
        if (parseInt(input.value) < product.stock) {
            input.value = parseInt(input.value) + 1;
        }
    });
    
    dom.quickViewModal.classList.add('modal-open');
}

function getColorValue(colorName) {
    const colors = {
        'Black': '#000000',
        'White': '#ffffff',
        'Blue': '#3498db',
        'Silver': '#bdc3c7',
        'Rose Gold': '#f7cac9',
        'Gray': '#7f8c8d',
        'Navy': '#34495e',
        'Red': '#e74c3c',
        'Green': '#2ecc71'
    };
    
    return colors[colorName] || colorName;
}

function closeModal() {
    dom.quickViewModal.classList.remove('modal-open');
}

// ================ BACK TO TOP BUTTON ================
function initBackToTop() {
    if (!dom.backToTop) return;
    
    window.addEventListener('scroll', toggleBackToTop);
    dom.backToTop.addEventListener('click', scrollToTop);
}

function toggleBackToTop() {
    if (window.pageYOffset > 300) {
        dom.backToTop.classList.add('back-to-top-visible');
    } else {
        dom.backToTop.classList.remove('back-to-top-visible');
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ================ EVENT LISTENERS ================
function setupEventListeners() {
    // Mobile menu toggle
    if (dom.mobileMenuButton) {
        dom.mobileMenuButton.addEventListener('click', toggleMobileMenu);
    }
    
    if (dom.mobileNavClose) {
        dom.mobileNavClose.addEventListener('click', toggleMobileMenu);
    }
    
    // Search form
    if (dom.searchForm) {
        dom.searchForm.addEventListener('submit', handleSearch);
    }
    
    // Newsletter form
    if (dom.newsletterForm) {
        dom.newsletterForm.addEventListener('submit', handleNewsletterSignup);
    }
    
    // Modal close
    if (dom.modalClose) {
        dom.modalClose.addEventListener('click', closeModal);
    }
    
    // Close modal when clicking outside
    dom.quickViewModal.addEventListener('click', (e) => {
        if (e.target === dom.quickViewModal) {
            closeModal();
        }
    });
    
    // Currency/language selectors
    if (dom.currencySelector) {
        dom.currencySelector.addEventListener('change', handleCurrencyChange);
    }
    
    if (dom.languageSelector) {
        dom.languageSelector.addEventListener('change', handleLanguageChange);
    }
}

function addProductEventListeners() {
    // Add to cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const productCard = button.closest('.product-card');
            if (!productCard) return;
            
            const productId = parseInt(productCard.dataset.id);
            addToCart(productId);
        });
    });
    
    // Wishlist buttons
    document.querySelectorAll('.wishlist-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const productCard = button.closest('.product-card');
            if (!productCard) return;
            
            const productId = parseInt(productCard.dataset.id);
            toggleWishlist(productId);
        });
    });
    
    // Quick view buttons
    document.querySelectorAll('.quick-view-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const productCard = button.closest('.product-card');
            if (!productCard) return;
            
            const productId = parseInt(productCard.dataset.id);
            showQuickView(productId);
        });
    });
}

function toggleMobileMenu() {
    const isExpanded = dom.mobileMenuButton.getAttribute('aria-expanded') === 'true';
    dom.mobileMenuButton.setAttribute('aria-expanded', !isExpanded);
    dom.mobileNav.style.display = isExpanded ? 'none' : 'block';
}

function handleSearch(e) {
    e.preventDefault();
    const searchInput = dom.searchForm.querySelector('.search-input');
    const searchTerm = searchInput.value.trim();
    
    if (searchTerm) {
        alert(`Searching for: ${searchTerm}`);
        searchInput.value = '';
    }
}

function handleNewsletterSignup(e) {
    e.preventDefault();
    const emailInput = dom.newsletterForm.querySelector('.newsletter-input');
    const consentCheckbox = dom.newsletterForm.querySelector('.consent-checkbox');
    const email = emailInput.value.trim();
    
    if (!email) {
        showAlert('Please enter your email address', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showAlert('Please enter a valid email address', 'error');
        return;
    }
    
    if (!consentCheckbox.checked) {
        showAlert('Please agree to receive marketing emails', 'error');
        return;
    }
    
    showAlert('Thank you for subscribing to our newsletter!', 'success');
    emailInput.value = '';
    consentCheckbox.checked = false;
}

function handleCurrencyChange() {
    const currency = dom.currencySelector.value;
    showAlert(`Currency changed to ${currency}`, 'info');
}

function handleLanguageChange() {
    const language = dom.languageSelector.value;
    showAlert(`Language changed to ${language}`, 'info');
}

// ================ UTILITY FUNCTIONS ================
function showAlert(message, type = 'info') {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    
    document.body.appendChild(alert);
    
    setTimeout(() => {
        alert.classList.add('fade-out');
        setTimeout(() => alert.remove(), 300);
    }, 3000);
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ================ DYNAMIC STYLES ================
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .alert {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            border-radius: 4px;
            color: white;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            transform: translateX(200%);
            animation: slideIn 0.3s forwards;
        }
        
        .alert-info {
            background-color: #3498db;
        }
        
        .alert-success {
            background-color: #27ae60;
        }
        
        .alert-error {
            background-color: #e74c3c;
        }
        
        .fade-out {
            animation: fadeOut 0.3s forwards;
        }
        
        @keyframes slideIn {
            to { transform: translateX(0); }
        }
        
        @keyframes fadeOut {
            to { opacity: 0; transform: translateX(200%); }
        }
        
        .quick-view-container {
            display: flex;
            gap: 30px;
        }
        
        .quick-view-images {
            flex: 1;
        }
        
        .quick-view-details {
            flex: 1;
        }
        
        .main-image img {
            width: 100%;
            height: auto;
            border-radius: 8px;
        }
        
        .product-options {
            margin: 20px 0;
        }
        
        .option-group {
            margin-bottom: 15px;
        }
        
        .option-group label {
            display: block;
            margin-bottom: 8px;
            font-weight: 500;
        }
        
        .color-options, .size-options {
            display: flex;
            gap: 8px;
        }
        
        .color-option {
            width: 30px;
            height: 30px;
            border-radius: 50%;
            border: 2px solid #eee;
            cursor: pointer;
        }
        
        .color-option:hover {
            border-color: #3498db;
        }
        
        .size-option {
            padding: 5px 10px;
            border: 1px solid #ddd;
            border-radius: 4px;
            cursor: pointer;
        }
        
        .size-option:hover {
            border-color: #3498db;
            color: #3498db;
        }
        
        .quantity-selector {
            display: flex;
            align-items: center;
            gap: 5px;
        }
        
        .quantity-btn {
            width: 30px;
            height: 30px;
            border: 1px solid #ddd;
            background: white;
            border-radius: 4px;
            font-size: 16px;
        }
        
        .quantity-input {
            width: 50px;
            height: 30px;
            text-align: center;
            border: 1px solid #ddd;
            border-radius: 4px;
        }
        
        .stock-status {
            margin-top: 5px;
            font-size: 14px;
        }
        
        .in-stock {
            color: #27ae60;
        }
        
        .low-stock {
            color: #f39c12;
        }
        
        .product-actions {
            display: flex;
            gap: 10px;
            margin-top: 20px;
        }
        
        .btn-outline {
            background: white;
            border: 1px solid #3498db;
            color: #3498db;
        }
        
        .product-actions {
            position: absolute;
            top: 10px;
            right: 10px;
            display: flex;
            flex-direction: column;
            gap: 5px;
        }
        
        .product-action-btn {
            width: 30px;
            height: 30px;
            border-radius: 50%;
            background: white;
            border: none;
            color: #2c3e50;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transform: translateY(10px);
            transition: all 0.3s ease;
        }
        
        .product-card:hover .product-action-btn {
            opacity: 1;
            transform: translateY(0);
        }
        
        .product-badge {
            position: absolute;
            top: 10px;
            left: 10px;
            background: #e74c3c;
            color: white;
            padding: 3px 8px;
            border-radius: 4px;
            font-size: 12px;
            font-weight: 500;
        }
    `;
    document.head.appendChild(style);
}

document.addEventListener('DOMContentLoaded', function() {
    // Social media URLs configuration
    const socialUrls = {
        facebook: 'https://www.facebook.com/YourPage',
        twitter: 'https://twitter.com/YourHandle',
        instagram: 'https://www.instagram.com/YourHandle',
        pinterest: 'https://www.pinterest.com/YourHandle',
        youtube: 'https://www.youtube.com/YourChannel'
    };

    // Get all social links
    const socialLinks = document.querySelectorAll('.footer-social .social-link');

    // Add click event listeners
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default anchor behavior
            
            // Determine which platform was clicked
            const icon = this.querySelector('i');
            let platformUrl;
            
            if (icon.classList.contains('fa-facebook-f')) {
                platformUrl = socialUrls.facebook;
            } else if (icon.classList.contains('fa-twitter')) {
                platformUrl = socialUrls.twitter;
            } else if (icon.classList.contains('fa-instagram')) {
                platformUrl = socialUrls.instagram;
            } else if (icon.classList.contains('fa-pinterest-p')) {
                platformUrl = socialUrls.pinterest;
            } else if (icon.classList.contains('fa-youtube')) {
                platformUrl = socialUrls.youtube;
            }

            // Open the social media platform in a new tab
            if (platformUrl) {
                window.open(platformUrl, '_blank', 'noopener,noreferrer');
                
                // Optional: Track the social media click
                trackSocialClick(platformUrl);
            }
        });
    });

    // Function to track social clicks (optional)
    function trackSocialClick(url) {
        console.log('Social link clicked:', url);
        // Add your analytics tracking code here
        // Example:
        // gtag('event', 'social_click', {
        //     'social_platform': getPlatformFromUrl(url),
        //     'event_category': 'Social'
        // });
    }
});


document.addEventListener('DOMContentLoaded', function() {
    // ==================== CURRENCY CONVERSION ====================
    const currencyDropdown = document.querySelector('.currency-dropdown');
    
    // Real-time conversion rates (example)
    const conversionRates = {
        USD: { rate: 1, symbol: '$' },
        EUR: { rate: 0.85, symbol: '€' },
        GBP: { rate: 0.73, symbol: '£' }
    };

    function formatPrice(amount, currency) {
        return `${conversionRates[currency].symbol}${amount.toFixed(2)}`;
    }

    function updateAllPrices(currency) {
        document.querySelectorAll('[data-base-price]').forEach(el => {
            const basePrice = parseFloat(el.dataset.basePrice);
            const convertedPrice = basePrice * conversionRates[currency].rate;
            el.textContent = formatPrice(convertedPrice, currency);
        });
    }

    function initializePrices() {
        document.querySelectorAll('.current-price, .original-price, .cart-total, .deal-price .current-price, .deal-price .original-price').forEach(el => {
            if (!el.dataset.basePrice) {
                const priceValue = parseFloat(el.textContent.replace(/[^0-9.]/g, ''));
                el.dataset.basePrice = priceValue;
            }
        });
    }

    if (currencyDropdown) {
        currencyDropdown.addEventListener('change', function() {
            const selectedCurrency = this.value;
            updateAllPrices(selectedCurrency);
            localStorage.setItem('preferredCurrency', selectedCurrency);
            showFeedback(`Currency changed to ${selectedCurrency}`);
        });

        const savedCurrency = localStorage.getItem('preferredCurrency') || 'USD';
        currencyDropdown.value = savedCurrency;
        updateAllPrices(savedCurrency);
    }

    // ==================== COMPLETE LANGUAGE SWITCHING ====================
    const languageDropdown = document.querySelector('.language-dropdown');
    
    // Comprehensive translation dictionary
    const translations = {
        en: {
            // Header
            "search_placeholder": "Search for products...",
            "wishlist": "Wishlist",
            "account": "Account",
            "cart": "Cart",
            
            // Navigation
            "home": "Home",
            "shop": "Shop",
            "deals": "Deals",
            "brands": "Brands",
            "blog": "Blog",
            "about": "About Us",
            "contact": "Contact",
            
            // Hero Banner
            "summer_collection": "Summer Collection 2023",
            "summer_discount": "Discover our new arrivals with up to 40% discount",
            "shop_now": "Shop Now",
            "view_lookbook": "View Lookbook",
            
            // Product Sections
            "featured_products": "Featured Products",
            "new_arrivals": "New Arrivals",
            "bestsellers": "Bestsellers",
            "on_sale": "On Sale",
            "view_all": "View All",
            "add_to_cart": "Add to Cart",
            
            // Testimonials
            "testimonials": "What Our Customers Say",
            
            // Newsletter
            "newsletter_title": "Subscribe to Our Newsletter",
            "newsletter_text": "Get the latest updates on new products and upcoming sales",
            "newsletter_placeholder": "Your email address",
            "newsletter_button": "Subscribe",
            "newsletter_consent": "I agree to receive marketing emails from MegaShop",
            
            // Footer
            "about_title": "About MegaShop",
            "quick_links": "Quick Links",
            "customer_service": "Customer Service",
            "contact_info": "Contact Info"
        },
        es: {
            "search_placeholder": "Buscar productos...",
            "wishlist": "Lista de deseos",
            "account": "Cuenta",
            "cart": "Carrito",
            "home": "Inicio",
            "shop": "Tienda",
            "deals": "Ofertas",
            "brands": "Marcas",
            "blog": "Blog",
            "about": "Sobre Nosotros",
            "contact": "Contacto",
            "summer_collection": "Colección de Verano 2023",
            "summer_discount": "Descubre nuestras novedades con hasta 40% de descuento",
            "shop_now": "Comprar Ahora",
            "view_lookbook": "Ver Catálogo",
            "featured_products": "Productos Destacados",
            "new_arrivals": "Novedades",
            "bestsellers": "Más Vendidos",
            "on_sale": "En Oferta",
            "view_all": "Ver Todos",
            "add_to_cart": "Añadir al Carrito",
            "testimonials": "Lo Que Dicen Nuestros Clientes",
            "newsletter_title": "Suscríbete a Nuestro Boletín",
            "newsletter_text": "Recibe las últimas actualizaciones sobre nuevos productos y próximas ventas",
            "newsletter_placeholder": "Tu dirección de correo",
            "newsletter_button": "Suscribirse",
            "newsletter_consent": "Acepto recibir correos de marketing de MegaShop",
            "about_title": "Sobre MegaShop",
            "quick_links": "Enlaces Rápidos",
            "customer_service": "Servicio al Cliente",
            "contact_info": "Información de Contacto"
        },
        fr: {
            "search_placeholder": "Rechercher des produits...",
            "wishlist": "Liste de souhaits",
            "account": "Compte",
            "cart": "Panier",
            "home": "Accueil",
            "shop": "Boutique",
            "deals": "Offres",
            "brands": "Marques",
            "blog": "Blog",
            "about": "À propos",
            "contact": "Contact",
            "summer_collection": "Collection Été 2023",
            "summer_discount": "Découvrez nos nouveautés avec jusqu'à 40% de réduction",
            "shop_now": "Acheter Maintenant",
            "view_lookbook": "Voir le Catalogue",
            "featured_products": "Produits Phares",
            "new_arrivals": "Nouveautés",
            "bestsellers": "Meilleures Ventes",
            "on_sale": "En Promotion",
            "view_all": "Voir Tout",
            "add_to_cart": "Ajouter au Panier",
            "testimonials": "Témoignages de Nos Clients",
            "newsletter_title": "Abonnez-vous à Notre Newsletter",
            "newsletter_text": "Recevez les dernières actualités sur nos nouveaux produits et promotions à venir",
            "newsletter_placeholder": "Votre adresse email",
            "newsletter_button": "S'abonner",
            "newsletter_consent": "J'accepte de recevoir des emails marketing de MegaShop",
            "about_title": "À propos de MegaShop",
            "quick_links": "Liens Rapides",
            "customer_service": "Service Client",
            "contact_info": "Coordonnées"
        },
        am: {
            "search_placeholder": "ምርቶችን ይፈልጉ...",
            "wishlist": "የምኞት ዝርዝር",
            "account": "መለያ",
            "cart": "ጋሪ",
            "home": "መነሻ",
            "shop": "ሱቅ",
            "deals": "ስምሪቶች",
            "brands": "የምርት ስም",
            "blog": "ብሎግ",
            "about": "ስለ እኛ",
            "contact": "አግኙን",
            "summer_collection": "የበጋ 2023 ስብስብ",
            "summer_discount": "እስከ 40% ቅናሽ ያላቸውን አዳዲስ ምርቶች ይመልከቱ",
            "shop_now": "አሁን ይግዙ",
            "view_lookbook": "ካታሎግ ይመልከቱ",
            "featured_products": "የተለዩ ምርቶች",
            "new_arrivals": "አዳዲስ ምርቶች",
            "bestsellers": "በብዛት የሚሸጡ",
            "on_sale": "በቅናሽ",
            "view_all": "ሁሉንም ይመልከቱ",
            "add_to_cart": "ወደ ጋሪ ያክሉ",
            "testimonials": "ደንበኞቻችን ምን ይላሉ",
            "newsletter_title": "ለመጽሔታችን ይመዝገቡ",
            "newsletter_text": "ስለ አዳዲስ ምርቶች እና የሚመጡ ሽያጮች የቅርብ ማዘመኛዎችን ያግኙ",
            "newsletter_placeholder": "የኢሜል አድራሻዎ",
            "newsletter_button": "ይመዝገቡ",
            "newsletter_consent": "ከ MegaShop የማህበራዊ ሚዲያ መልዕክቶችን የመቀበል ፈቃደኛ ነኝ",
            "about_title": "ስለ MegaShop",
            "quick_links": "ፈጣን አገናኞች",
            "customer_service": "የደንበኛ አገልግሎት",
            "contact_info": "የመገኛ መረጃ"
        }
    };

    function updateLanguage(lang) {
        // Update all translatable elements
        Object.keys(translations[lang]).forEach(key => {
            document.querySelectorAll(`[data-i18n="${key}"]`).forEach(el => {
                el.textContent = translations[lang][key];
            });
        });

        // Update HTML lang attribute
        document.documentElement.lang = lang;

        // Update RTL for Amharic
        document.body.style.direction = lang === 'am' ? 'rtl' : 'ltr';
    }

    if (languageDropdown) {
        languageDropdown.addEventListener('change', function() {
            const selectedLanguage = this.value;
            updateLanguage(selectedLanguage);
            localStorage.setItem('preferredLanguage', selectedLanguage);
            showFeedback(`Language changed to ${getLanguageName(selectedLanguage)}`);
        });

        const savedLanguage = localStorage.getItem('preferredLanguage') || 'en';
        languageDropdown.value = savedLanguage;
        updateLanguage(savedLanguage);
    }

    // ==================== HELPER FUNCTIONS ====================
    function getLanguageName(code) {
        const names = { en: "English", es: "Español", fr: "Français", am: "Amharic" };
        return names[code] || code;
    }

    function showFeedback(message) {
        const feedback = document.createElement('div');
        feedback.className = 'language-feedback';
        feedback.textContent = message;
        document.body.appendChild(feedback);
        
        setTimeout(() => {
            feedback.style.opacity = '0';
            setTimeout(() => feedback.remove(), 500);
        }, 3000);
    }

    // ==================== INITIALIZATION ====================
    initializePrices();
    
    // Add data-i18n attributes to all elements that need translation
    // This would normally be in your HTML template
    const elementsToTranslate = {
        // Search
        '.search-input[placeholder]': 'search_placeholder',
        
        // User Tools
        '.wishlist-text': 'wishlist',
        '.account-text': 'account',
        '.cart-text': 'cart',
        
        // Navigation
        '.nav-item-home .nav-text': 'home',
        '.nav-item-shop .nav-text': 'shop',
        '.nav-item-deals .nav-text': 'deals',
        '.nav-item-brands .nav-text': 'brands',
        '.nav-item-blog .nav-text': 'blog',
        '.nav-item-about .nav-text': 'about',
        '.nav-item-contact .nav-text': 'contact',
        
        // Hero Banner
        '.hero-title': 'summer_collection',
        '.hero-subtitle': 'summer_discount',
        '.hero-button-primary': 'shop_now',
        '.hero-button-secondary': 'view_lookbook',
        
        // Product Sections
        '.section-title': 'featured_products',
        '.tab-button:nth-child(1)': 'new_arrivals',
        '.tab-button:nth-child(2)': 'bestsellers',
        '.tab-button:nth-child(3)': 'on_sale',
        '.section-view-all': 'view_all',
        '.add-to-cart': 'add_to_cart',
        
        // Testimonials
        '.section-title': 'testimonials',
        
        // Newsletter
        '.newsletter-title': 'newsletter_title',
        '.newsletter-text': 'newsletter_text',
        '.newsletter-input[placeholder]': 'newsletter_placeholder',
        '.newsletter-button': 'newsletter_button',
        '.consent-label': 'newsletter_consent',
        
        // Footer
        '.footer-about .footer-title': 'about_title',
        '.footer-links .footer-title': 'quick_links',
        '.footer-customer-service .footer-title': 'customer_service',
        '.footer-contact .footer-title': 'contact_info'
    };

    Object.keys(elementsToTranslate).forEach(selector => {
        const elements = document.querySelectorAll(selector);
        const translationKey = elementsToTranslate[selector];
        
        elements.forEach(el => {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.setAttribute('data-i18n-placeholder', translationKey);
                el.placeholder = translations['en'][translationKey];
            } else {
                el.setAttribute('data-i18n', translationKey);
            }
        });
    });

    // Add RTL font for Amharic
    const fontLink = document.createElement('link');
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@400;700&display=swap';
    fontLink.rel = 'stylesheet';
    document.head.appendChild(fontLink);
});

// Add CSS for feedback and RTL support
const style = document.createElement('style');
style.textContent = `
    .language-feedback {
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background-color: #4CAF50;
        color: white;
        padding: 12px 24px;
        border-radius: 4px;
        z-index: 1000;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        transition: opacity 0.3s;
    }
    
    [lang="am"] {
        font-family: 'Noto Sans Ethiopic', sans-serif;
    }
    
    [lang="am"] body {
        text-align: right;
    }
`;
document.head.appendChild(style);

// Mobile Navigation Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    const mobileNavClose = document.querySelector('.mobile-nav-close');
    const mobileNavigation = document.getElementById('mobile-navigation');
    const mobileNavMenu = document.querySelector('.mobile-nav-menu');
    
    // Create mobile menu items that mirror desktop navigation
    function createMobileMenuItems() {
        // Get desktop navigation items
        const desktopNavItems = document.querySelectorAll('.nav-item');
        
        // Clear existing mobile menu items
        mobileNavMenu.innerHTML = '';
        
        // Create mobile versions of desktop navigation items
        desktopNavItems.forEach(item => {
            const navLink = item.querySelector('.nav-link');
            const navIcon = item.querySelector('.nav-icon');
            const navText = item.querySelector('.nav-text');
            
            // Create mobile menu item
            const mobileNavItem = document.createElement('li');
            mobileNavItem.className = 'mobile-nav-item';
            
            // Create mobile menu link
            const mobileNavLink = document.createElement('a');
            mobileNavLink.href = navLink.href;
            mobileNavLink.className = 'mobile-nav-link';
            
            // Add icon if exists
            if (navIcon) {
                const iconClone = navIcon.cloneNode(true);
                mobileNavLink.appendChild(iconClone);
            }
            
            // Add text
            if (navText) {
                const textSpan = document.createElement('span');
                textSpan.className = 'mobile-nav-text';
                textSpan.textContent = navText.textContent;
                mobileNavLink.appendChild(textSpan);
            }
            
            // Handle mega menu items
            const megaMenu = item.querySelector('.mega-menu');
            if (megaMenu) {
                // Add dropdown toggle
                const dropdownToggle = document.createElement('button');
                dropdownToggle.className = 'mobile-dropdown-toggle';
                dropdownToggle.innerHTML = '<i class="fas fa-chevron-down"></i>';
                mobileNavLink.appendChild(dropdownToggle);
                
                // Create mobile mega menu
                const mobileMegaMenu = document.createElement('div');
                mobileMegaMenu.className = 'mobile-mega-menu';
                
                // Clone mega menu content
                const megaMenuColumns = megaMenu.querySelectorAll('.mega-menu-column');
                megaMenuColumns.forEach(column => {
                    const columnClone = column.cloneNode(true);
                    mobileMegaMenu.appendChild(columnClone);
                });
                
                mobileNavItem.appendChild(mobileMegaMenu);
                
                // Add click event to toggle dropdown
                mobileNavLink.addEventListener('click', function(e) {
                    if (window.innerWidth <= 768) { // Only on mobile
                        e.preventDefault();
                        mobileNavItem.classList.toggle('mobile-nav-item-open');
                    }
                });
            }
            
            mobileNavItem.appendChild(mobileNavLink);
            mobileNavMenu.appendChild(mobileNavItem);
        });
        
        // Add additional mobile-only items if needed
        const mobileOnlyItems = [
            { icon: 'fas fa-user', text: 'My Account', href: 'account.html' },
            { icon: 'fas fa-heart', text: 'Wishlist', href: 'wishlist.html' },
            { icon: 'fas fa-shopping-cart', text: 'Cart', href: 'cart.html' },
            { icon: 'fas fa-phone', text: 'Contact', href: 'contact.html' }
        ];
        
        mobileOnlyItems.forEach(item => {
            const mobileNavItem = document.createElement('li');
            mobileNavItem.className = 'mobile-nav-item mobile-only';
            
            const mobileNavLink = document.createElement('a');
            mobileNavLink.href = item.href;
            mobileNavLink.className = 'mobile-nav-link';
            
            const icon = document.createElement('i');
            icon.className = item.icon;
            
            const textSpan = document.createElement('span');
            textSpan.className = 'mobile-nav-text';
            textSpan.textContent = item.text;
            
            mobileNavLink.appendChild(icon);
            mobileNavLink.appendChild(textSpan);
            mobileNavItem.appendChild(mobileNavLink);
            
            mobileNavMenu.appendChild(mobileNavItem);
        });
    }
    
    // Toggle mobile menu
    function toggleMobileMenu() {
        const isExpanded = mobileMenuButton.getAttribute('aria-expanded') === 'true';
        mobileMenuButton.setAttribute('aria-expanded', !isExpanded);
        mobileNavigation.classList.toggle('mobile-nav-active');
        document.body.classList.toggle('no-scroll');
    }
    
    // Close mobile menu
    function closeMobileMenu() {
        mobileMenuButton.setAttribute('aria-expanded', 'false');
        mobileNavigation.classList.remove('mobile-nav-active');
        document.body.classList.remove('no-scroll');
        
        // Close any open dropdowns
        document.querySelectorAll('.mobile-nav-item-open').forEach(item => {
            item.classList.remove('mobile-nav-item-open');
        });
    }
    
    // Initialize mobile navigation
    function initMobileNavigation() {
        // Create mobile menu items
        createMobileMenuItems();
        
        // Event listeners
        mobileMenuButton.addEventListener('click', toggleMobileMenu);
        mobileNavClose.addEventListener('click', closeMobileMenu);
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (mobileNavigation.classList.contains('mobile-nav-active') && 
                !event.target.closest('.mobile-navigation') && 
                !event.target.closest('.mobile-menu-button')) {
                closeMobileMenu();
            }
        });
        
        // Close menu when pressing Escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && mobileNavigation.classList.contains('mobile-nav-active')) {
                closeMobileMenu();
            }
        });
        
        // Handle window resize
        let resizeTimer;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                if (window.innerWidth > 768) {
                    closeMobileMenu();
                }
            }, 250);
        });
    }
    
    // Initialize when DOM is loaded
    initMobileNavigation();
});

// Add these styles to your CSS for the mobile navigation to work properly
const mobileNavStyles = `
/* Mobile Navigation Styles */
.mobile-navigation {
    position: fixed;
    top: 0;
    left: -100%;
    width: 80%;
    max-width: 320px;
    height: 100vh;
    background: #fff;
    z-index: 1000;
    overflow-y: auto;
    transition: left 0.3s ease;
    box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
}

.mobile-navigation.mobile-nav-active {
    left: 0;
}

.mobile-nav-container {
    padding: 20px;
}

.mobile-nav-header {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 20px;
}

.mobile-nav-close {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #333;
}

.mobile-nav-menu {
    list-style: none;
    padding: 0;
    margin: 0;
}

.mobile-nav-item {
    border-bottom: 1px solid #eee;
}

.mobile-nav-link {
    display: flex;
    align-items: center;
    padding: 15px 0;
    text-decoration: none;
    color: #333;
    font-weight: 500;
    position: relative;
}

.mobile-nav-link i {
    margin-right: 12px;
    font-size: 1.1rem;
    width: 20px;
    text-align: center;
}

.mobile-dropdown-toggle {
    position: absolute;
    right: 0;
    background: none;
    border: none;
    font-size: 0.9rem;
    cursor: pointer;
    padding: 5px;
}

.mobile-mega-menu {
    display: none;
    padding-left: 20px;
    padding-bottom: 15px;
}

.mobile-nav-item-open .mobile-mega-menu {
    display: block;
}

.mobile-nav-item-open .mobile-dropdown-toggle i {
    transform: rotate(180deg);
}

.mobile-mega-menu .mega-menu-column {
    margin-bottom: 20px;
}

.mobile-mega-menu .mega-menu-title {
    font-size: 1rem;
    margin-bottom: 10px;
    color: #333;
}

.mobile-mega-menu .mega-menu-list {
    list-style: none;
    padding: 0;
    margin: 0;
}

.mobile-mega-menu .mega-menu-item {
    margin-bottom: 8px;
}

.mobile-mega-menu .mega-menu-link {
    display: flex;
    align-items: center;
    text-decoration: none;
    color: #666;
    font-size: 0.9rem;
}

.mobile-mega-menu .mega-menu-link i {
    margin-right: 8px;
    font-size: 0.9rem;
}

.mobile-mega-menu .mega-menu-promo {
    display: none; /* Hide promo in mobile view */
}

.mobile-only {
    display: none;
}

@media (max-width: 768px) {
    .mobile-only {
        display: block;
    }
}

/* Overlay when mobile menu is open */
body.no-scroll {
    overflow: hidden;
}

body::after {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    z-index: 999;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
}

body.no-scroll::after {
    opacity: 1;
    visibility: visible;
}
`;

// Add the styles to the document
const styleSheet = document.createElement('style');
styleSheet.textContent = mobileNavStyles;
document.head.appendChild(styleSheet);
// Daily Deal functionality
class DailyDeal {
    constructor() {
        this.countdownInterval = null;
        this.initializeDeal();
        this.bindEvents();
    }

    // Initialize the deal functionality
    initializeDeal() {
        this.startCountdown();
        this.updateStockProgress();
    }

    // Bind event listeners
    bindEvents() {
        // Add to cart button
        const addToCartBtn = document.querySelector('.deal-button-cart');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', () => this.addToCart());
        }

        // Wishlist button
        const wishlistBtn = document.querySelector('.deal-button-wishlist');
        if (wishlistBtn) {
            wishlistBtn.addEventListener('click', () => this.toggleWishlist(wishlistBtn));
        }

        // Compare button
        const compareBtn = document.querySelector('.deal-button-compare');
        if (compareBtn) {
            compareBtn.addEventListener('click', () => this.addToCompare(compareBtn));
        }

        // Handle beforeunload to clean up intervals
        window.addEventListener('beforeunload', () => {
            if (this.countdownInterval) {
                clearInterval(this.countdownInterval);
            }
        });
    }

    // Start the countdown timer
    startCountdown() {
        const hoursElement = document.querySelector('.countdown-segment:nth-child(1) .countdown-number');
        const minutesElement = document.querySelector('.countdown-segment:nth-child(2) .countdown-number');
        const secondsElement = document.querySelector('.countdown-segment:nth-child(3) .countdown-number');

        // Set initial time (12 hours, 45 minutes, 30 seconds)
        let hours = 12;
        let minutes = 45;
        let seconds = 30;

        // Update the countdown every second
        this.countdownInterval = setInterval(() => {
            // Decrement seconds
            seconds--;
            
            // Handle minute and hour rollover
            if (seconds < 0) {
                seconds = 59;
                minutes--;
                
                if (minutes < 0) {
                    minutes = 59;
                    hours--;
                    
                    // If the deal has ended
                    if (hours < 0) {
                        clearInterval(this.countdownInterval);
                        this.dealEnded();
                        return;
                    }
                }
            }
            
            // Update the DOM
            hoursElement.textContent = hours.toString().padStart(2, '0');
            minutesElement.textContent = minutes.toString().padStart(2, '0');
            secondsElement.textContent = seconds.toString().padStart(2, '0');
        }, 1000);
    }

    // Handle when the deal ends
    dealEnded() {
        // Update UI to show deal has ended
        const countdownTitle = document.querySelector('.countdown-title');
        const countdownTimer = document.querySelector('.countdown-timer');
        const addToCartBtn = document.querySelector('.deal-button-cart');
        
        if (countdownTitle) {
            countdownTitle.textContent = "This deal has ended!";
        }
        
        if (countdownTimer) {
            countdownTimer.innerHTML = '<div class="deal-ended">Check back tomorrow for new deals!</div>';
        }
        
        if (addToCartBtn) {
            addToCartBtn.textContent = "Deal Expired";
            addToCartBtn.disabled = true;
            addToCartBtn.style.opacity = "0.7";
            addToCartBtn.style.cursor = "not-allowed";
        }
        
        // Fire custom event for other components to listen to
        document.dispatchEvent(new CustomEvent('dealEnded', {
            detail: { product: "Premium Wireless Headphones" }
        }));
    }

    // Update stock progress indicator
    updateStockProgress() {
        const stockText = document.querySelector('.stock-text');
        const progressBar = document.querySelector('.progress-bar');
        
        if (stockText && progressBar) {
            const sold = 45;
            const total = 60;
            const percentage = (sold / total) * 100;
            
            // Update progress bar width
            progressBar.style.width = `${percentage}%`;
            
            // Change color based on stock level
            if (percentage > 80) {
                progressBar.style.backgroundColor = "#ef4444"; // red for low stock
            } else if (percentage > 50) {
                progressBar.style.backgroundColor = "#f59e0b"; // orange for medium stock
            } else {
                progressBar.style.backgroundColor = "#10b981"; // green for good stock
            }
        }
    }

    // Add product to cart
    addToCart() {
        const product = {
            id: 'deal-123',
            name: 'Premium Wireless Headphones',
            price: 129.99,
            quantity: 1,
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
        };
        
        // Get existing cart or create new one
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        
        // Check if product already in cart
        const existingItemIndex = cart.findIndex(item => item.id === product.id);
        
        if (existingItemIndex !== -1) {
            // Update quantity if already in cart
            cart[existingItemIndex].quantity += 1;
        } else {
            // Add new item to cart
            cart.push(product);
        }
        
        // Save updated cart
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Update cart UI (if function exists)
        if (typeof updateCartUI === 'function') {
            updateCartUI();
        }
        
        // Show confirmation
        this.showNotification('Product added to cart!');
        
        // Fire custom event
        document.dispatchEvent(new CustomEvent('productAddedToCart', {
            detail: { product }
        }));
    }

    // Toggle product in wishlist
    toggleWishlist(button) {
        const productId = 'deal-123';
        let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
        const icon = button.querySelector('i');
        
        // Check if product is in wishlist
        const index = wishlist.indexOf(productId);
        
        if (index !== -1) {
            // Remove from wishlist
            wishlist.splice(index, 1);
            icon.classList.remove('fas', 'fa-heart');
            icon.classList.add('far', 'fa-heart');
            this.showNotification('Removed from wishlist');
        } else {
            // Add to wishlist
            wishlist.push(productId);
            icon.classList.remove('far', 'fa-heart');
            icon.classList.add('fas', 'fa-heart');
            this.showNotification('Added to wishlist!');
        }
        
        // Save updated wishlist
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        
        // Update wishlist count if function exists
        if (typeof updateWishlistCount === 'function') {
            updateWishlistCount();
        }
        
        // Fire custom event
        document.dispatchEvent(new CustomEvent('wishlistUpdated', {
            detail: { productId, inWishlist: index === -1 }
        }));
    }

    // Add product to compare
    addToCompare(button) {
        const product = {
            id: 'deal-123',
            name: 'Premium Wireless Headphones',
            price: 129.99,
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
        };
        
        let compareList = JSON.parse(localStorage.getItem('compare')) || [];
        
        // Check if product already in compare list
        if (compareList.some(item => item.id === product.id)) {
            this.showNotification('Product already in comparison list');
            return;
        }
        
        // Check if maximum comparison items reached
        if (compareList.length >= 4) {
            this.showNotification('Maximum 4 products can be compared at once');
            return;
        }
        
        // Add to compare list
        compareList.push(product);
        localStorage.setItem('compare', JSON.stringify(compareList));
        
        // Visual feedback
        button.classList.add('compare-active');
        setTimeout(() => {
            button.classList.remove('compare-active');
        }, 1000);
        
        this.showNotification('Added to comparison!');
        
        // Fire custom event
        document.dispatchEvent(new CustomEvent('compareListUpdated', {
            detail: { product, action: 'added' }
        }));
    }

    // Show notification
    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'deal-notification';
        notification.innerHTML = `
            <div class="deal-notification-content">
                <i class="fas fa-check-circle"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add styles if not already added
        if (!document.querySelector('#deal-notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'deal-notification-styles';
            styles.textContent = `
                .deal-notification {
                    position: fixed;
                    bottom: 20px;
                    right: 20px;
                    background: #10b981;
                    color: white;
                    padding: 12px 20px;
                    border-radius: 8px;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                    z-index: 1000;
                    animation: slideIn 0.3s ease, fadeOut 0.5s ease 2.5s forwards;
                }
                
                .deal-notification-content {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                
                @keyframes slideIn {
                    from { transform: translateX(100px); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                
                @keyframes fadeOut {
                    from { opacity: 1; }
                    to { opacity: 0; visibility: hidden; }
                }
            `;
            document.head.appendChild(styles);
        }
        
        // Add to page and remove after animation
        document.body.appendChild(notification);
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new DailyDeal();
});

// Optional: Export for use in other modules if using ES6 modules
// export default DailyDeal;



document.addEventListener('DOMContentLoaded', function() {
    // ========== CONTACT INFORMATION FUNCTIONALITY ==========
    const contactItems = document.querySelectorAll('.contact-item');
    
    contactItems.forEach(item => {
        // Add click event to each contact item
        item.addEventListener('click', function() {
            const contactText = this.querySelector('.contact-text');
            const textToCopy = contactText.textContent;
            
            // Copy to clipboard functionality
            copyToClipboard(textToCopy);
            
            // Visual feedback
            showCopyFeedback(this);
        });
        
        // Add hover effect for better UX
        item.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#f5f5f5';
            this.style.cursor = 'pointer';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
        });
    });
    
    // Function to copy text to clipboard
    function copyToClipboard(text) {
        // Create a temporary textarea element
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        
        // Select and copy the text
        textarea.select();
        try {
            const successful = document.execCommand('copy');
            console.log('Copied to clipboard: ' + (successful ? 'successful' : 'unsuccessful'));
        } catch (err) {
            console.error('Failed to copy: ', err);
        }
        
        // Remove the temporary element
        document.body.removeChild(textarea);
    }
    
    // Function to show visual feedback when text is copied
    function showCopyFeedback(element) {
        const originalHTML = element.innerHTML;
        const originalBackground = element.style.backgroundColor;
        
        // Change to checkmark icon temporarily
        element.innerHTML = '<i class="fas fa-check contact-icon"></i><span class="contact-text">Copied to clipboard!</span>';
        element.style.backgroundColor = '#e8f5e9'; // Light green background
        
        // Revert back after 2 seconds
        setTimeout(() => {
            element.innerHTML = originalHTML;
            element.style.backgroundColor = originalBackground;
        }, 2000);
    }
    
    // ========== PHONE NUMBER FUNCTIONALITY ==========
    const phoneItem = document.querySelector('.contact-item:nth-child(2)'); // Second item is phone
    if (phoneItem) {
        phoneItem.addEventListener('click', function(e) {
            // For mobile devices, initiate a phone call
            if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
                window.location.href = 'tel:+18005551234';
                e.preventDefault(); // Prevent the copy functionality on mobile
            }
        });
    }
    
    // ========== EMAIL FUNCTIONALITY ==========
    const emailItem = document.querySelector('.contact-item:nth-child(3)'); // Third item is email
    if (emailItem) {
        emailItem.addEventListener('click', function(e) {
            // Open default email client
            window.location.href = 'mailto:info@megashop.com';
            e.preventDefault(); // Prevent the copy functionality
        });
    }
    
    // ========== MAP FUNCTIONALITY ==========
    const addressItem = document.querySelector('.contact-item:nth-child(1)'); // First item is address
    if (addressItem) {
        addressItem.addEventListener('click', function() {
            // Open address in Google Maps
            const address = encodeURIComponent('123 Commerce Street, Business City, BC 12345');
            window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
        });
    }
});
 
document.addEventListener('DOMContentLoaded', function() {
    // ========== NEWSLETTER FORM FUNCTIONALITY ==========
    const newsletterForm = document.querySelector('.newsletter-form');
    const newsletterInput = document.querySelector('.newsletter-input');
    const newsletterButton = document.querySelector('.newsletter-button');
    const consentCheckbox = document.querySelector('.consent-checkbox');
    
    if (newsletterForm) {
        // Add submit event listener to the form
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent default form submission
            
            // Validate and process the form
            if (validateNewsletterForm()) {
                processNewsletterSubscription();
            }
        });
        
        // Real-time validation as user types
        if (newsletterInput) {
            newsletterInput.addEventListener('input', function() {
                validateEmailField(this);
            });
            
            newsletterInput.addEventListener('blur', function() {
                validateEmailField(this);
            });
        }
        
        // Enable/disable button based on consent
        if (consentCheckbox) {
            consentCheckbox.addEventListener('change', function() {
                toggleSubscribeButton();
            });
        }
    }
    
    // Validate the email field
    function validateEmailField(field) {
        const email = field.value.trim();
        const isValid = isValidEmail(email);
        
        // Visual feedback
        if (email === '') {
            resetFieldStyles(field);
        } else if (isValid) {
            setValidFieldStyles(field);
        } else {
            setInvalidFieldStyles(field);
        }
        
        return isValid;
    }
    
    // Check if email is valid
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Toggle subscribe button state
    function toggleSubscribeButton() {
        if (newsletterButton && consentCheckbox) {
            newsletterButton.disabled = !consentCheckbox.checked;
            newsletterButton.style.opacity = consentCheckbox.checked ? '1' : '0.7';
            newsletterButton.style.cursor = consentCheckbox.checked ? 'pointer' : 'not-allowed';
        }
    }
    
    // Validate the entire form
    function validateNewsletterForm() {
        let isValid = true;
        
        // Validate email
        if (newsletterInput) {
            isValid = validateEmailField(newsletterInput) && isValid;
        }
        
        // Validate consent
        if (consentCheckbox && !consentCheckbox.checked) {
            showConsentError();
            isValid = false;
        }
        
        return isValid;
    }
    
    // Process the newsletter subscription
    function processNewsletterSubscription() {
        const email = newsletterInput.value.trim();
        
        // Show loading state
        setButtonLoadingState(true);
        
        // Simulate API call (replace with actual API call)
        setTimeout(() => {
            // Success response simulation
            showSuccessMessage('Thank you for subscribing to our newsletter!');
            
            // Reset form
            newsletterForm.reset();
            resetFieldStyles(newsletterInput);
            setButtonLoadingState(false);
            toggleSubscribeButton();
            
            // You would typically send the data to your server here
            console.log('Subscribed email:', email);
            
        }, 1500); // Simulate network delay
    }
    
    // Show consent error
    function showConsentError() {
        if (consentCheckbox) {
            // Create or show error message
            let errorElement = document.querySelector('.consent-error');
            
            if (!errorElement) {
                errorElement = document.createElement('div');
                errorElement.className = 'consent-error';
                errorElement.style.color = '#dc3545';
                errorElement.style.fontSize = '14px';
                errorElement.style.marginTop = '5px';
                consentCheckbox.parentNode.appendChild(errorElement);
            }
            
            errorElement.textContent = 'Please agree to receive marketing emails';
            
            // Remove error after 5 seconds
            setTimeout(() => {
                errorElement.textContent = '';
            }, 5000);
        }
    }
    
    // Set button to loading state
    function setButtonLoadingState(isLoading) {
        if (newsletterButton) {
            if (isLoading) {
                newsletterButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Subscribing...';
                newsletterButton.disabled = true;
            } else {
                newsletterButton.innerHTML = 'Subscribe';
                newsletterButton.disabled = false;
                toggleSubscribeButton();
            }
        }
    }
    
    // Show success message
    function showSuccessMessage(message) {
        // Create success message element
        const successElement = document.createElement('div');
        successElement.className = 'newsletter-success';
        successElement.style.color = '#28a745';
        successElement.style.padding = '10px';
        successElement.style.marginTop = '10px';
        successElement.style.borderRadius = '4px';
        successElement.style.backgroundColor = '#d4edda';
        successElement.style.border = '1px solid #c3e6cb';
        successElement.textContent = message;
        
        // Insert after the form
        newsletterForm.parentNode.insertBefore(successElement, newsletterForm.nextSibling);
        
        // Remove message after 5 seconds
        setTimeout(() => {
            successElement.remove();
        }, 5000);
    }
    
    // Style functions
    function setValidFieldStyles(field) {
        field.style.borderColor = '#28a745';
        field.style.boxShadow = '0 0 0 0.2rem rgba(40, 167, 69, 0.25)';
    }
    
    function setInvalidFieldStyles(field) {
        field.style.borderColor = '#dc3545';
        field.style.boxShadow = '0 0 0 0.2rem rgba(220, 53, 69, 0.25)';
    }
    
    function resetFieldStyles(field) {
        field.style.borderColor = '';
        field.style.boxShadow = '';
    }
    
    // Initialize button state
    toggleSubscribeButton();
});
