/**
 * MegaShop Products - Handles product display, filtering, sorting and interactions
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize products when DOM is fully loaded
    initProducts();

    // Set up event listeners for product interactions
    setupProductEventListeners();

    // Load initial products
    loadProducts();
});

// Product data and state
const productState = {
    currentCategory: 'all',
    currentSort: 'default',
    currentView: 'grid', // 'grid' or 'list'
    productsPerPage: 12,
    currentPage: 1,
    products: [],
    filteredProducts: []
};

/**
 * Initialize product functionality
 */
function initProducts() {
    // Set up view toggle
    const viewToggle = document.querySelector('.view-toggle');
    if (viewToggle) {
        viewToggle.addEventListener('click', function(e) {
            if (e.target.classList.contains('grid-view') || e.target.closest('.grid-view')) {
                toggleProductView('grid');
            } else if (e.target.classList.contains('list-view') || e.target.closest('.list-view')) {
                toggleProductView('list');
            }
        });
    }

    // Initialize product quick view modal
    initQuickViewModal();
}

/**
 * Set up event listeners for product interactions
 */
function setupProductEventListeners() {
    // Category filter buttons
    document.querySelectorAll('.category-filter').forEach(button => {
        button.addEventListener('click', function() {
            filterProductsByCategory(this.dataset.category);
        });
    });

    // Sort dropdown
    document.querySelector('.product-sort')?.addEventListener('change', function() {
        sortProducts(this.value);
    });

    // Product quick view buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('quick-view-button') || 
            e.target.closest('.quick-view-button')) {
            e.preventDefault();
            const productId = e.target.closest('.quick-view-button').dataset.productId;
            showQuickView(productId);
        }
    });

    // Wishlist buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('wishlist-button') || 
            e.target.closest('.wishlist-button')) {
            e.preventDefault();
            const productId = e.target.closest('.wishlist-button').dataset.productId;
            toggleWishlist(productId);
        }
    });

    // Compare buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('compare-button') || 
            e.target.closest('.compare-button')) {
            e.preventDefault();
            const productId = e.target.closest('.compare-button').dataset.productId;
            toggleCompare(productId);
        }
    });

    // Pagination
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('page-link') || 
            e.target.closest('.page-link')) {
            e.preventDefault();
            const page = parseInt(e.target.closest('.page-link').dataset.page);
            goToPage(page);
        }
    });
}

/**
 * Load products (in a real app, this would be an API call)
 */
function loadProducts() {
    // In a real implementation, this would fetch from your API
    // For this example, we'll use mock data
    const mockProducts = generateMockProducts(24);
    
    productState.products = mockProducts;
    productState.filteredProducts = [...mockProducts];
    
    // Render products
    renderProducts();
    
    // Update filters and counts
    updateProductCounts();
}

/**
 * Filter products by category
 * @param {string} category - Category to filter by
 */
function filterProductsByCategory(category) {
    productState.currentCategory = category;
    productState.currentPage = 1; // Reset to first page
    
    if (category === 'all') {
        productState.filteredProducts = [...productState.products];
    } else {
        productState.filteredProducts = productState.products.filter(
            product => product.categories.includes(category)
        );
    }
    
    // Apply current sort
    sortProducts(productState.currentSort);
    
    // Update UI
    updateCategoryFilterButtons();
    renderProducts();
    updateProductCounts();
}

/**
 * Sort products
 * @param {string} sortOption - Sorting option
 */
function sortProducts(sortOption) {
    productState.currentSort = sortOption;
    
    switch (sortOption) {
        case 'price-low':
            productState.filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            productState.filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name-asc':
            productState.filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            productState.filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'rating':
            productState.filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            productState.filteredProducts.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
            break;
        default:
            // Default sorting (perhaps by popularity or as they come from API)
            break;
    }
    
    renderProducts();
}

/**
 * Toggle between grid and list view
 * @param {string} view - 'grid' or 'list'
 */
function toggleProductView(view) {
    productState.currentView = view;
    const productGrid = document.querySelector('.product-grid');
    
    if (productGrid) {
        productGrid.className = `product-grid product-${view}-view`;
    }
    
    // Update active view button
    document.querySelectorAll('.view-toggle button').forEach(button => {
        button.classList.remove('active');
    });
    
    const activeButton = document.querySelector(`.${view}-view`);
    if (activeButton) {
        activeButton.classList.add('active');
    }
}

/**
 * Render products based on current state
 */
function renderProducts() {
    const productGrid = document.querySelector('.product-grid');
    if (!productGrid) return;
    
    // Calculate pagination
    const startIndex = (productState.currentPage - 1) * productState.productsPerPage;
    const endIndex = startIndex + productState.productsPerPage;
    const productsToShow = productState.filteredProducts.slice(startIndex, endIndex);
    
    // Clear existing products
    productGrid.innerHTML = '';
    
    if (productsToShow.length === 0) {
        productGrid.innerHTML = '<div class="no-products">No products found matching your criteria.</div>';
        return;
    }
    
    // Render each product
    productsToShow.forEach(product => {
        const productElement = createProductElement(product);
        productGrid.appendChild(productElement);
    });
    
    // Render pagination
    renderPagination();
}

/**
 * Create a product element
 * @param {Object} product - Product data
 * @returns {HTMLElement} - Product element
 */
function createProductElement(product) {
    const productElement = document.createElement('div');
    productElement.className = 'product-card';
    productElement.innerHTML = `
        <div class="product-badges">
            ${product.isNew ? '<span class="badge-new">New</span>' : ''}
            ${product.discount ? `<span class="badge-discount">-${product.discount}%</span>` : ''}
            ${product.isOutOfStock ? '<span class="badge-out">Out of Stock</span>' : ''}
        </div>
        <div class="product-image">
            <a href="product-detail.html?id=${product.id}">
                <img src="${product.image}" alt="${product.name}">
            </a>
            <div class="product-actions">
                <button class="quick-view-button" data-product-id="${product.id}">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="wishlist-button ${isInWishlist(product.id) ? 'in-wishlist' : ''}" 
                        data-product-id="${product.id}">
                    <i class="${isInWishlist(product.id) ? 'fas' : 'far'} fa-heart"></i>
                </button>
                <button class="compare-button" data-product-id="${product.id}">
                    <i class="fas fa-exchange-alt"></i>
                </button>
            </div>
            ${!product.isOutOfStock ? 
                `<button class="add-to-cart" data-product-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>` : 
                '<button class="add-to-cart disabled" disabled>Out of Stock</button>'}
        </div>
        <div class="product-details">
            <div class="product-category">${product.categories[0]}</div>
            <h3 class="product-name">
                <a href="product-detail.html?id=${product.id}">${product.name}</a>
            </h3>
            <div class="product-rating">
                ${renderRatingStars(product.rating)}
                <span class="rating-count">(${product.reviewCount})</span>
            </div>
            <div class="product-price">
                ${product.originalPrice ? 
                    `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                <span class="current-price">$${product.price.toFixed(2)}</span>
            </div>
        </div>
    `;
    
    return productElement;
}

/**
 * Render rating stars
 * @param {number} rating - Product rating (0-5)
 * @returns {string} - HTML for rating stars
 */
function renderRatingStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    // Full stars
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    // Half star
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    // Empty stars
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

/**
 * Update product counts and active filter buttons
 */
function updateProductCounts() {
    // Update product count
    const productCountElement = document.querySelector('.product-count');
    if (productCountElement) {
        productCountElement.textContent = `Showing ${Math.min(
            productState.currentPage * productState.productsPerPage, 
            productState.filteredProducts.length
        )} of ${productState.filteredProducts.length} products`;
    }
    
    // Update active category button
    document.querySelectorAll('.category-filter').forEach(button => {
        button.classList.toggle('active', button.dataset.category === productState.currentCategory);
    });
}

/**
 * Render pagination controls
 */
function renderPagination() {
    const totalPages = Math.ceil(productState.filteredProducts.length / productState.productsPerPage);
    const paginationContainer = document.querySelector('.pagination');
    
    if (!paginationContainer || totalPages <= 1) {
        if (paginationContainer) paginationContainer.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    const maxVisiblePages = 5;
    let startPage, endPage;
    
    if (totalPages <= maxVisiblePages) {
        startPage = 1;
        endPage = totalPages;
    } else {
        const maxPagesBeforeCurrent = Math.floor(maxVisiblePages / 2);
        const maxPagesAfterCurrent = Math.ceil(maxVisiblePages / 2) - 1;
        
        if (productState.currentPage <= maxPagesBeforeCurrent) {
            startPage = 1;
            endPage = maxVisiblePages;
        } else if (productState.currentPage + maxPagesAfterCurrent >= totalPages) {
            startPage = totalPages - maxVisiblePages + 1;
            endPage = totalPages;
        } else {
            startPage = productState.currentPage - maxPagesBeforeCurrent;
            endPage = productState.currentPage + maxPagesAfterCurrent;
        }
    }
    
    // Previous button
    paginationHTML += `
        <li class="page-item ${productState.currentPage === 1 ? 'disabled' : ''}">
            <a class="page-link" href="#" data-page="${productState.currentPage - 1}">
                <i class="fas fa-chevron-left"></i>
            </a>
        </li>
    `;
    
    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
        paginationHTML += `
            <li class="page-item ${i === productState.currentPage ? 'active' : ''}">
                <a class="page-link" href="#" data-page="${i}">${i}</a>
            </li>
        `;
    }
    
    // Next button
    paginationHTML += `
        <li class="page-item ${productState.currentPage === totalPages ? 'disabled' : ''}">
            <a class="page-link" href="#" data-page="${productState.currentPage + 1}">
                <i class="fas fa-chevron-right"></i>
            </a>
        </li>
    `;
    
    paginationContainer.innerHTML = paginationHTML;
}

/**
 * Go to specific page
 * @param {number} page - Page number to go to
 */
function goToPage(page) {
    const totalPages = Math.ceil(productState.filteredProducts.length / productState.productsPerPage);
    
    if (page < 1 || page > totalPages) return;
    
    productState.currentPage = page;
    renderProducts();
    updateProductCounts();
    
    // Scroll to top of products
    document.querySelector('.product-grid')?.scrollIntoView({
        behavior: 'smooth'
    });
}

/**
 * Initialize quick view modal
 */
function initQuickViewModal() {
    const modal = document.querySelector('#quick-view-modal');
    if (!modal) return;
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeQuickView();
        }
    });
    
    // Close button
    document.querySelector('.modal-close')?.addEventListener('click', closeQuickView);
}

/**
 * Show quick view for a product
 * @param {string} productId - ID of the product to show
 */
function showQuickView(productId) {
    const product = productState.products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.querySelector('#quick-view-modal');
    const modalContent = modal.querySelector('.modal-content');
    
    // Populate modal with product data
    modalContent.innerHTML = `
        <div class="quick-view-container">
            <div class="quick-view-images">
                <div class="main-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="thumbnail-images">
                    ${product.images?.map(img => `
                        <img src="${img}" alt="${product.name} thumbnail">
                    `).join('') || ''}
                </div>
            </div>
            <div class="quick-view-details">
                <h2 class="product-title">${product.name}</h2>
                <div class="product-meta">
                    <div class="product-sku">SKU: ${product.sku || 'N/A'}</div>
                    <div class="product-availability">
                        ${product.isOutOfStock ? 'Out of Stock' : 'In Stock'}
                    </div>
                </div>
                <div class="product-rating">
                    ${renderRatingStars(product.rating)}
                    <span class="rating-count">${product.reviewCount} reviews</span>
                    <a href="#reviews" class="review-link">Write a review</a>
                </div>
                <div class="product-price">
                    ${product.originalPrice ? 
                        `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                </div>
                <div class="product-description">
                    <p>${product.description || 'No description available.'}</p>
                </div>
                <div class="product-actions">
                    <div class="quantity-selector">
                        <button class="quantity-minus"><i class="fas fa-minus"></i></button>
                        <input type="number" id="quick-view-quantity" value="1" min="1">
                        <button class="quantity-plus"><i class="fas fa-plus"></i></button>
                    </div>
                    <button class="quick-view-add-to-cart" ${product.isOutOfStock ? 'disabled' : ''}>
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="wishlist-button ${isInWishlist(product.id) ? 'in-wishlist' : ''}" 
                            data-product-id="${product.id}">
                        <i class="${isInWishlist(product.id) ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
                <div class="product-meta-details">
                    <div class="meta-item">
                        <span class="meta-label">Category:</span>
                        <span class="meta-value">${product.categories.join(', ')}</span>
                    </div>
                    ${product.tags ? `
                    <div class="meta-item">
                        <span class="meta-label">Tags:</span>
                        <span class="meta-value">${product.tags.join(', ')}</span>
                    </div>
                    ` : ''}
                </div>
                <input type="hidden" id="quick-view-product-id" value="${product.id}">
            </div>
        </div>
    `;
    
    // Set up quantity selector
    const quantityInput = modalContent.querySelector('#quick-view-quantity');
    modalContent.querySelector('.quantity-plus')?.addEventListener('click', () => {
        quantityInput.value = parseInt(quantityInput.value) + 1;
    });
    modalContent.querySelector('.quantity-minus')?.addEventListener('click', () => {
        if (parseInt(quantityInput.value) > 1) {
            quantityInput.value = parseInt(quantityInput.value) - 1;
        }
    });
    
    // Show modal
    modal.classList.add('show');
    document.body.classList.add('modal-open');
}

/**
 * Close quick view modal
 */
function closeQuickView() {
    const modal = document.querySelector('#quick-view-modal');
    modal.classList.remove('show');
    document.body.classList.remove('modal-open');
}

/**
 * Check if product is in wishlist
 * @param {string} productId - Product ID to check
 * @returns {boolean} - True if in wishlist
 */
function isInWishlist(productId) {
    // In a real app, this would check against your wishlist data
    const wishlist = JSON.parse(localStorage.getItem('megashopWishlist') || '[]');
    return wishlist.includes(productId);
}

/**
 * Toggle product in wishlist
 * @param {string} productId - Product ID to toggle
 */
function toggleWishlist(productId) {
    let wishlist = JSON.parse(localStorage.getItem('megashopWishlist') || '[]');
    const isInList = wishlist.includes(productId);
    
    if (isInList) {
        wishlist = wishlist.filter(id => id !== productId);
    } else {
        wishlist.push(productId);
    }
    
    localStorage.setItem('megashopWishlist', JSON.stringify(wishlist));
    
    // Update wishlist buttons
    document.querySelectorAll(`.wishlist-button[data-product-id="${productId}"]`).forEach(button => {
        button.classList.toggle('in-wishlist', !isInList);
        button.querySelector('i').className = !isInList ? 'fas fa-heart' : 'far fa-heart';
    });
    
    // Update wishlist count in header
    updateWishlistCount();
}

/**
 * Update wishlist count in header
 */
function updateWishlistCount() {
    const wishlist = JSON.parse(localStorage.getItem('megashopWishlist') || '[]');
    const wishlistBadge = document.querySelector('.wishlist-badge');
    
    if (wishlistBadge) {
        wishlistBadge.textContent = wishlist.length;
        wishlistBadge.style.display = wishlist.length > 0 ? 'block' : 'none';
    }
}

/**
 * Toggle product in compare list
 * @param {string} productId - Product ID to toggle
 */
function toggleCompare(productId) {
    // Similar to wishlist but for compare functionality
    // Implementation would depend on your compare feature requirements
    console.log(`Toggle compare for product ${productId}`);
}

/**
 * Generate mock products for demo
 * @param {number} count - Number of products to generate
 * @returns {Array} - Array of mock products
 */
function generateMockProducts(count) {
    const categories = ['electronics', 'clothing', 'home', 'toys', 'books'];
    const mockProducts = [];
    
    for (let i = 1; i <= count; i++) {
        const hasDiscount = Math.random() > 0.7;
        const originalPrice = hasDiscount ? 
            Math.round((Math.random() * 500 + 50) / 5) * 5 : null;
        const discount = hasDiscount ? Math.floor(Math.random() * 50) + 10 : 0;
        const price = hasDiscount ? 
            originalPrice * (1 - discount / 100) : 
            Math.round((Math.random() * 500 + 10) / 5) * 5;
        
        mockProducts.push({
            id: `prod${i}`,
            sku: `MS${1000 + i}`,
            name: `Product ${i} ${faker.commerce.productName()}`,
            description: faker.commerce.productDescription(),
            price: parseFloat(price.toFixed(2)),
            originalPrice: originalPrice ? parseFloat(originalPrice.toFixed(2)) : null,
            discount: hasDiscount ? discount : null,
            image: `products/sample${(i % 5) + 1}.jpg`,
            images: [
                `products/sample${(i % 5) + 1}.jpg`,
                `products/sample${((i + 1) % 5) + 1}.jpg`,
                `products/sample${((i + 2) % 5) + 1}.jpg`
            ],
            categories: [
                categories[Math.floor(Math.random() * categories.length)],
                categories[Math.floor(Math.random() * categories.length)]
            ].filter((v, i, a) => a.indexOf(v) === i),
            tags: ['featured', 'new', 'popular', 'bestseller']
                .filter(() => Math.random() > 0.5),
            rating: parseFloat((Math.random() * 5).toFixed(1)),
            reviewCount: Math.floor(Math.random() * 100),
            isNew: Math.random() > 0.7,
            isOutOfStock: Math.random() > 0.9,
            dateAdded: faker.date.recent(90).toISOString()
        });
    }
    
    return mockProducts;
}

// Note: This uses faker.js for mock data. In a real implementation, you would:
// 1. Remove faker.js dependency
// 2. Replace generateMockProducts() with actual API calls to your backend
// 3. Implement proper error handling for API calls
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all header components
    initAnnouncementBar();
    initUtilityBar();
    initHeader();
    initNavigation();
    initAccessibility();
});

// ========== ANNOUNCEMENT BAR ==========
function initAnnouncementBar() {
    const announcementBar = document.querySelector('.announcement-bar');
    if (!announcementBar) return;

    // Add close button
    const closeButton = document.createElement('button');
    closeButton.className = 'announcement-close';
    closeButton.innerHTML = '<i class="fas fa-times"></i>';
    closeButton.setAttribute('aria-label', 'Close announcement');
    
    // Close functionality
    closeButton.addEventListener('click', function() {
        announcementBar.style.display = 'none';
        localStorage.setItem('announcementDismissed', 'true');
    });

    // Check if announcement was dismissed before
    if (localStorage.getItem('announcementDismissed') === 'true') {
        announcementBar.style.display = 'none';
    } else {
        announcementBar.querySelector('.announcement-container').appendChild(closeButton);
    }

    // Shop Now link
    const shopNowLink = announcementBar.querySelector('.announcement-link');
    if (shopNowLink) {
        shopNowLink.addEventListener('click', function(e) {
            e.preventDefault();
            // In a real implementation, this would redirect to a special offers page
            window.location.href = 'shop.html?promo=free-shipping';
        });
    }
}

// ========== UTILITY BAR ==========
function initUtilityBar() {
    // Currency dropdown
    const currencyDropdown = document.querySelector('.currency-dropdown');
    if (currencyDropdown) {
        currencyDropdown.addEventListener('change', function() {
            console.log('Currency changed to:', this.value);
            // In a real implementation, this would update prices or reload page with new currency
            // Example: window.location.href = `?currency=${this.value}`;
        });
    }

    // Language dropdown
    const languageDropdown = document.querySelector('.language-dropdown');
    if (languageDropdown) {
        languageDropdown.addEventListener('change', function() {
            console.log('Language changed to:', this.value);
            // In a real implementation, this would reload page with new language
            // Example: window.location.href = `?lang=${this.value}`;
        });
    }

    // Store locator link
    const storeLocatorLink = document.querySelector('.store-locator-link');
    if (storeLocatorLink) {
        storeLocatorLink.addEventListener('click', function(e) {
            e.preventDefault();
            // In a real implementation, this would open a store locator modal/page
            window.location.href = 'store-locator.html';
        });
    }

    // Phone link works by default with href="tel:"
}

// ========== HEADER FUNCTIONALITY ==========
function initHeader() {
    // Search functionality
    const searchForm = document.querySelector('.search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchInput = this.querySelector('.search-input');
            const category = this.querySelector('.search-category-selector').value;
            const query = searchInput.value.trim();
            
            if (query) {
                console.log(`Searching for "${query}" in category "${category}"`);
                // In a real implementation, redirect to search results
                // window.location.href = `search.html?q=${encodeURIComponent(query)}&category=${category}`;
            } else {
                searchInput.focus();
            }
        });
    }

    // Wishlist link
    const wishlistLink = document.querySelector('.wishlist-link');
    if (wishlistLink) {
        wishlistLink.addEventListener('click', function(e) {
            // In a real implementation, this would go to wishlist page
            // We're allowing default link behavior here
            console.log('Going to wishlist');
        });
    }

    // Account dropdown
    const accountTool = document.querySelector('.account-tool');
    if (accountTool) {
        const accountLink = accountTool.querySelector('.account-link');
        const accountDropdown = accountTool.querySelector('.account-dropdown');
        
        // Toggle dropdown on click (desktop)
        accountLink.addEventListener('click', function(e) {
            if (window.innerWidth > 768) {
                e.preventDefault();
                accountDropdown.classList.toggle('visible');
                
                // Close other dropdowns
                document.querySelectorAll('.account-dropdown, .cart-dropdown').forEach(dd => {
                    if (dd !== accountDropdown) dd.classList.remove('visible');
                });
            }
            // On mobile, default link behavior takes over
        });

        // Dropdown links
        accountDropdown.querySelectorAll('.dropdown-link').forEach(link => {
            link.addEventListener('click', function() {
                // In a real implementation, these would go to their respective pages
                console.log('Navigating to:', this.textContent);
            });
        });
    }

    // Cart functionality
    const cartTool = document.querySelector('.cart-tool');
    if (cartTool) {
        const cartLink = cartTool.querySelector('.cart-link');
        const cartDropdown = cartTool.querySelector('.cart-dropdown');
        
        // Toggle dropdown on click (desktop)
        cartLink.addEventListener('click', function(e) {
            if (window.innerWidth > 768) {
                e.preventDefault();
                cartDropdown.classList.toggle('visible');
                
                // Close other dropdowns
                document.querySelectorAll('.account-dropdown, .cart-dropdown').forEach(dd => {
                    if (dd !== cartDropdown) dd.classList.remove('visible');
                });
            }
            // On mobile, default link behavior takes over
        });

        // Remove item buttons
        cartDropdown.querySelectorAll('.cart-preview-remove').forEach(button => {
            button.addEventListener('click', function(e) {
                e.stopPropagation();
                const item = this.closest('.cart-preview-item');
                const itemName = item.querySelector('.cart-preview-name').textContent;
                
                // In a real implementation, this would remove from cart via AJAX
                item.remove();
                updateCartSummary();
                console.log(`Removed ${itemName} from cart`);
            });
        });

        // Checkout button
        const checkoutButton = cartDropdown.querySelector('.checkout-button');
        if (checkoutButton) {
            checkoutButton.addEventListener('click', function(e) {
                e.preventDefault();
                // In a real implementation, go to checkout
                window.location.href = 'checkout.html';
            });
        }

        // View cart link
        const viewCartLink = cartDropdown.querySelector('.view-cart-link');
        if (viewCartLink) {
            viewCartLink.addEventListener('click', function(e) {
                e.preventDefault();
                // In a real implementation, go to full cart page
                window.location.href = 'cart.html';
            });
        }
    }

    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.account-tool') && !e.target.closest('.cart-tool')) {
            document.querySelectorAll('.account-dropdown, .cart-dropdown').forEach(dd => {
                dd.classList.remove('visible');
            });
        }
    });
}

// ========== NAVIGATION ==========
function initNavigation() {
    // Mobile menu toggle
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    const mobileNav = document.querySelector('.mobile-navigation');
    
    if (mobileMenuButton && mobileNav) {
        mobileMenuButton.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            mobileNav.classList.toggle('open');
        });
    }

    // Mega menu functionality
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        const megaMenu = item.querySelector('.mega-menu');
        if (megaMenu) {
            item.addEventListener('mouseenter', function() {
                if (window.innerWidth > 768) {
                    megaMenu.classList.add('visible');
                }
            });
            
            item.addEventListener('mouseleave', function() {
                if (window.innerWidth > 768) {
                    megaMenu.classList.remove('visible');
                }
            });
            
            // For touch devices
            item.addEventListener('click', function(e) {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    megaMenu.classList.toggle('visible');
                }
            });
        }
    });
}

// ========== ACCESSIBILITY ==========
function initAccessibility() {
    // Skip links
    document.querySelectorAll('.skip-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.setAttribute('tabindex', '-1');
                targetElement.focus();
                
                // Remove tabindex after blur
                targetElement.addEventListener('blur', function() {
                    this.removeAttribute('tabindex');
                }, { once: true });
            }
        });
    });
}


document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const searchForm = document.querySelector('.search-form');
    const searchInput = document.querySelector('.search-input');
    const categorySelector = document.querySelector('.search-category-selector');
    
    // Handle search form submission
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const searchTerm = searchInput.value.trim();
        const category = categorySelector.value;
        
        if (searchTerm) {
            // Here you would typically make an AJAX request or redirect to search results
            console.log(`Searching for "${searchTerm}" in category "${category}"`);
            
            // Example: Redirect to search results page with query parameters
            // window.location.href = `search.html?q=${encodeURIComponent(searchTerm)}&category=${category}`;
            
            // For demonstration, just show an alert
            alert(`Search submitted: ${searchTerm} in ${category}`);
        } else {
            // Show error if search term is empty
            alert('Please enter a search term');
            searchInput.focus();
        }
    });
    
    // Optional: Enhance category selector with additional functionality
    categorySelector.addEventListener('change', function() {
        console.log('Category changed to:', this.value);
        // You could add logic here to pre-filter search suggestions
        // or update the search placeholder based on category
    });
    
    // Optional: Add search suggestions functionality
    searchInput.addEventListener('input', function() {
        const term = this.value.trim();
        if (term.length > 2) {
            // Here you would typically fetch search suggestions from your backend
            console.log('Fetching suggestions for:', term);
            // showSearchSuggestions(term, categorySelector.value);
        }
    });
    
    // Optional: Keyboard navigation for search
    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            this.value = '';
            // hideSearchSuggestions();
        }
        // Add other keyboard navigation as needed
    });
    
    // Mobile responsiveness could be added here
    function checkMobileView() {
        if (window.innerWidth < 768) {
            // Adjust for mobile view if needed
        }
    }
    
    window.addEventListener('resize', checkMobileView);
    checkMobileView();

});
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const languageDropdown = document.querySelector('.language-dropdown');
    const currencyDropdown = document.querySelector('.currency-dropdown');
    
    // Language data (would normally come from an API or translations file)
    const translations = {
        en: {
            welcome: "Welcome to MegaShop",
            searchPlaceholder: "Search for products...",
            categories: "All Categories",
            cart: "Cart",
            account: "Account",
            currency: "Currency",
            language: "Language"
        },
        es: {
            welcome: "Bienvenido a MegaShop",
            searchPlaceholder: "Buscar productos...",
            categories: "Todas las categorías",
            cart: "Carrito",
            account: "Cuenta",
            currency: "Moneda",
            language: "Idioma"
        },
        fr: {
            welcome: "Bienvenue sur MegaShop",
            searchPlaceholder: "Rechercher des produits...",
            categories: "Toutes les catégories",
            cart: "Panier",
            account: "Compte",
            currency: "Devise",
            language: "Langue"
        },
        am: {
            welcome: "እንኳን ወደ MegaShop በደህና መጡ",
            searchPlaceholder: "ምርቶችን ፈልግ...",
            categories: "ሁሉም ምድቦች",
            cart: "ጋሪ",
            account: "መለያ",
            currency: "ምንዛሪ",
            language: "ቋንቋ"
        }
    };

    // Current language
    let currentLanguage = languageDropdown.value;

    // Initialize from localStorage
    function initializePreferences() {
        const savedLanguage = localStorage.getItem('preferredLanguage');
        if (savedLanguage && translations[savedLanguage]) {
            languageDropdown.value = savedLanguage;
            currentLanguage = savedLanguage;
            updatePageLanguage();
        }
        
        const savedCurrency = localStorage.getItem('preferredCurrency');
        if (savedCurrency) {
            currencyDropdown.value = savedCurrency;
        }
    }

    // Update all page elements with translations
    function updatePageLanguage() {
        const lang = translations[currentLanguage];
        
        // Update search placeholder
        document.querySelector('.search-input').placeholder = lang.searchPlaceholder;
        
        // Update category selector default option
        document.querySelector('.search-category-selector option[value="all"]').textContent = lang.categories;
        
        // Update other elements (add more as needed)
        document.querySelectorAll('[data-translate="welcome"]').forEach(el => {
            el.textContent = lang.welcome;
        });
        
        document.querySelectorAll('[data-translate="cart"]').forEach(el => {
            el.textContent = lang.cart;
        });
        
        document.querySelectorAll('[data-translate="account"]').forEach(el => {
            el.textContent = lang.account;
        });
        
        document.querySelectorAll('[data-translate="currency"]').forEach(el => {
            el.textContent = lang.currency;
        });
        
        document.querySelectorAll('[data-translate="language"]').forEach(el => {
            el.textContent = lang.language;
        });
    }

    // Show language change modal
    function showLanguageChangeModal(langCode) {
        const langName = {
            en: "English",
            es: "Español",
            fr: "Français",
            am: "Amharic"
        }[langCode];
        
        const modal = document.createElement('div');
        modal.className = 'language-change-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-spinner"></div>
                <div class="modal-text">Switching to ${langName}...</div>
                <div class="modal-complete">Language changed to ${langName}!</div>
            </div>
        `;
        document.body.appendChild(modal);
        
        // Show loading state
        setTimeout(() => {
            modal.querySelector('.modal-spinner').style.display = 'none';
            modal.querySelector('.modal-text').style.display = 'none';
            modal.querySelector('.modal-complete').style.display = 'block';
            
            // Hide after delay
            setTimeout(() => {
                modal.style.opacity = '0';
                setTimeout(() => modal.remove(), 300);
            }, 1500);
        }, 1000);
    }

    // Language change handler
    languageDropdown.addEventListener('change', function() {
        const newLanguage = this.value;
        
        if (newLanguage !== currentLanguage && translations[newLanguage]) {
            // Show loading modal
            showLanguageChangeModal(newLanguage);
            
            // Update language
            currentLanguage = newLanguage;
            localStorage.setItem('preferredLanguage', newLanguage);
            
            // Update page content
            updatePageLanguage();
            
            // For a real application, you would also:
            // 1. Update the HTML lang attribute
            document.documentElement.lang = newLanguage;
            
            // 2. Send to analytics
            console.log('Language changed to:', newLanguage);
        }
    });

    // Currency change handler (simplified)
    currencyDropdown.addEventListener('change', function() {
        const newCurrency = this.value;
        localStorage.setItem('preferredCurrency', newCurrency);
        
        // In a real app, you would update prices here
        console.log('Currency changed to:', newCurrency);
    });

    // Initialize
    initializePreferences();
});

