document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const searchBtn = document.getElementById('search-btn');
    const closeSearch = document.getElementById('close-search');
    const searchOverlay = document.getElementById('search-overlay');
    const cartBtn = document.getElementById('cart-btn');
    const closeCart = document.getElementById('close-cart');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMobileMenu = document.getElementById('close-mobile-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const productsGrid = document.getElementById('products-grid');
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.querySelector('.cart-count');
    const subtotalEl = document.querySelector('.subtotal');
    const totalEl = document.querySelector('.total');
    const notificationToast = document.getElementById('notification-toast');
    const newsletterForm = document.getElementById('newsletter-form');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Sample product data
    const products = [
        {
            id: 1,
            title: "Premium Leather Wallet",
            category: "accessories",
            price: 89.99,
            originalPrice: 120.00,
            rating: 4.5,
            ratingCount: 128,
            image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            badge: "Bestseller",
            description: "Handcrafted from full-grain leather, this premium wallet features multiple card slots, a bill compartment, and a sleek, minimalist design."
        },
        {
            id: 2,
            title: "Designer Sunglasses",
            category: "accessories",
            price: 199.99,
            originalPrice: 250.00,
            rating: 4.8,
            ratingCount: 256,
            image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            badge: "New",
            description: "These luxury sunglasses feature polarized lenses with 100% UV protection and a lightweight titanium frame for all-day comfort."
        },
        {
            id: 3,
            title: "Smart Watch Pro",
            category: "electronics",
            price: 349.99,
            originalPrice: 399.99,
            rating: 4.7,
            ratingCount: 342,
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            badge: "Sale",
            description: "Track your fitness, receive notifications, and make payments with this advanced smartwatch featuring a always-on retina display."
        },
        {
            id: 4,
            title: "Wireless Noise-Canceling Headphones",
            category: "electronics",
            price: 299.99,
            originalPrice: 349.99,
            rating: 4.9,
            ratingCount: 512,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            description: "Experience premium sound quality with active noise cancellation and 30-hour battery life for uninterrupted listening."
        },
        {
            id: 5,
            title: "Cashmere Sweater",
            category: "fashion",
            price: 179.99,
            originalPrice: 229.99,
            rating: 4.6,
            ratingCount: 187,
            image: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            badge: "Limited",
            description: "Ultra-soft 100% cashmere sweater with a classic crew neck design, available in multiple sophisticated colors."
        },
        {
            id: 6,
            title: "Leather Crossbody Bag",
            category: "fashion",
            price: 249.99,
            originalPrice: 299.99,
            rating: 4.8,
            ratingCount: 231,
            image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            description: "Handmade from Italian leather, this crossbody bag features multiple compartments and an adjustable strap for versatile wear."
        },
        {
            id: 7,
            title: "Ceramic Coffee Set",
            category: "home",
            price: 129.99,
            originalPrice: 159.99,
            rating: 4.7,
            ratingCount: 98,
            image: "https://images.unsplash.com/photo-1593246049226-ded77bf90326?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            badge: "Popular",
            description: "Artisan-crafted ceramic coffee set includes a coffee pot and two cups, perfect for your morning ritual."
        },
        {
            id: 8,
            title: "Luxury Throw Blanket",
            category: "home",
            price: 149.99,
            originalPrice: 199.99,
            rating: 4.9,
            ratingCount: 176,
            image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            description: "Ultra-soft merino wool throw blanket with a subtle herringbone pattern, adding both warmth and style to your home."
        }
    ];

    // Cart data
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Initialize the page
    function init() {
        displayProducts(products);
        updateCartCount();
        renderCartItems();
        calculateCartTotal();
    }

    // Display products
    function displayProducts(productsToDisplay) {
        productsGrid.innerHTML = '';
        
        productsToDisplay.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.dataset.category = product.category;
            
            let badge = '';
            if (product.badge) {
                badge = `<span class="product-badge">${product.badge}</span>`;
            }
            
            const stars = renderStars(product.rating);
            
            productCard.innerHTML = `
                ${badge}
                <div class="product-img">
                    <img src="${product.image}" alt="${product.title}">
                    <div class="product-actions">
                        <button class="quick-view-btn" data-id="${product.id}"><i class="fas fa-eye"></i></button>
                        <button class="wishlist-btn" data-id="${product.id}"><i class="fas fa-heart"></i></button>
                    </div>
                </div>
                <div class="product-info">
                    <p class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</p>
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-price">
                        <span class="current-price">$${product.price.toFixed(2)}</span>
                        ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                    </div>
                    <div class="product-rating">
                        ${stars}
                        <span class="rating-count">(${product.ratingCount})</span>
                    </div>
                    <button class="add-to-cart" data-id="${product.id}">
                        <i class="fas fa-shopping-bag"></i> Add to Cart
                    </button>
                </div>
            `;
            
            productsGrid.appendChild(productCard);
        });
        
        // Add event listeners to new elements
        addProductEventListeners();
    }

    // Render star rating
    function renderStars(rating) {
        let stars = '';
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        
        for (let i = 1; i <= 5; i++) {
            if (i <= fullStars) {
                stars += '<i class="fas fa-star"></i>';
            } else if (i === fullStars + 1 && hasHalfStar) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            } else {
                stars += '<i class="far fa-star"></i>';
            }
        }
        
        return stars;
    }

    // Add event listeners to product buttons
    function addProductEventListeners() {
        // Quick view buttons
        document.querySelectorAll('.quick-view-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = parseInt(this.dataset.id);
                const product = products.find(p => p.id === productId);
                showQuickView(product);
            });
        });
        
        // Wishlist buttons
        document.querySelectorAll('.wishlist-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = parseInt(this.dataset.id);
                addToWishlist(productId);
            });
        });
        
        // Add to cart buttons
        document.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = parseInt(this.dataset.id);
                addToCart(productId);
            });
        });
    }

    // Show quick view modal
    function showQuickView(product) {
        const quickViewModal = document.getElementById('quick-view-modal');
        const quickViewContent = document.querySelector('.quick-view-content');
        
        quickViewContent.innerHTML = `
            <button class="quick-view-close"><i class="fas fa-times"></i></button>
            <div class="quick-view-img">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="quick-view-details">
                <p class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</p>
                <h2>${product.title}</h2>
                <div class="product-price">
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                </div>
                <div class="product-rating">
                    ${renderStars(product.rating)}
                    <span class="rating-count">${product.ratingCount} reviews</span>
                </div>
                <p class="product-description">${product.description}</p>
                <button class="add-to-cart btn btn-primary" data-id="${product.id}" style="width: 100%; margin-top: 1.5rem;">
                    <i class="fas fa-shopping-bag"></i> Add to Cart
                </button>
            </div>
        `;
        
        quickViewModal.classList.add('active');
        
        // Add event listener to close button
        document.querySelector('.quick-view-close').addEventListener('click', function() {
            quickViewModal.classList.remove('active');
        });
        
        // Add event listener to add to cart button in quick view
        document.querySelector('.quick-view-details .add-to-cart').addEventListener('click', function() {
            const productId = parseInt(this.dataset.id);
            addToCart(productId);
            quickViewModal.classList.remove('active');
        });
    }

    // Add to wishlist
    function addToWishlist(productId) {
        showNotification('Product added to wishlist');
        // In a real app, you would add to wishlist functionality here
    }

    // Add to cart
    function addToCart(productId) {
        const product = products.find(p => p.id === productId);
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
        
        updateCart();
        showNotification(`${product.title} added to cart`);
    }

    // Update cart
    function updateCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        renderCartItems();
        calculateCartTotal();
    }

    // Update cart count
    function updateCartCount() {
        const count = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = count;
    }

    // Render cart items
    function renderCartItems() {
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-bag"></i>
                    <p>Your bag is empty</p>
                    <a href="#" class="btn btn-primary">Continue Shopping</a>
                </div>
            `;
            return;
        }
        
        cartItems.innerHTML = '';
        
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.title}">
                </div>
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.title}</h4>
                    <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                    <div class="cart-item-actions">
                        <div class="quantity-selector">
                            <button class="decrease-qty" data-id="${item.id}">-</button>
                            <input type="number" value="${item.quantity}" min="1" class="qty-input" data-id="${item.id}">
                            <button class="increase-qty" data-id="${item.id}">+</button>
                        </div>
                        <button class="remove-item" data-id="${item.id}">Remove</button>
                    </div>
                </div>
            `;
            
            cartItems.appendChild(cartItem);
        });
        
        // Add event listeners to cart items
        addCartEventListeners();
    }

    // Add event listeners to cart items
    function addCartEventListeners() {
        // Decrease quantity buttons
        document.querySelectorAll('.decrease-qty').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = parseInt(this.dataset.id);
                updateCartItemQuantity(productId, -1);
            });
        });
        
        // Increase quantity buttons
        document.querySelectorAll('.increase-qty').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = parseInt(this.dataset.id);
                updateCartItemQuantity(productId, 1);
            });
        });
        
        // Quantity inputs
        document.querySelectorAll('.qty-input').forEach(input => {
            input.addEventListener('change', function() {
                const productId = parseInt(this.dataset.id);
                const newQuantity = parseInt(this.value);
                
                if (newQuantity < 1) {
                    this.value = 1;
                    return;
                }
                
                const item = cart.find(item => item.id === productId);
                if (item) {
                    item.quantity = newQuantity;
                    updateCart();
                }
            });
        });
        
        // Remove item buttons
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = parseInt(this.dataset.id);
                removeCartItem(productId);
            });
        });
    }

    // Update cart item quantity
    function updateCartItemQuantity(productId, change) {
        const item = cart.find(item => item.id === productId);
        
        if (item) {
            item.quantity += change;
            
            if (item.quantity < 1) {
                item.quantity = 1;
            }
            
            updateCart();
        }
    }

    // Remove cart item
    function removeCartItem(productId) {
        cart = cart.filter(item => item.id !== productId);
        updateCart();
    }

    // Calculate cart total
    function calculateCartTotal() {
        const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
        totalEl.textContent = `$${subtotal.toFixed(2)}`;
    }

    // Show notification
    function showNotification(message) {
        notificationToast.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        `;
        
        notificationToast.classList.add('active');
        
        setTimeout(() => {
            notificationToast.classList.remove('active');
        }, 3000);
    }

    // Filter products
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            
            if (filter === 'all') {
                displayProducts(products);
            } else {
                const filteredProducts = products.filter(product => product.category === filter);
                displayProducts(filteredProducts);
            }
        });
    });

    // Event listeners
    // Search
    searchBtn.addEventListener('click', function() {
        searchOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    closeSearch.addEventListener('click', function() {
        searchOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    // Cart
    cartBtn.addEventListener('click', function(e) {
        e.preventDefault();
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    closeCart.addEventListener('click', function() {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    cartOverlay.addEventListener('click', function() {
        cartSidebar.classList.remove('active');
        this.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    // Mobile menu
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    closeMobileMenu.addEventListener('click', function() {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    // Newsletter form
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        
        // In a real app, you would send this to your backend
        console.log('Subscribed with email:', email);
        showNotification('Thanks for subscribing!');
        this.reset();
    });
    
    // Initialize the page
    init();
});
document.addEventListener('DOMContentLoaded', function() {
    // Social media URLs (replace with your actual links)
    const socialUrls = {
        facebook: 'https://facebook.com/yourpage',
        instagram: 'https://instagram.com/yourpage', 
        twitter: 'https://twitter.com/yourpage',
        pinterest: 'https://pinterest.com/yourpage',
        youtube: 'https://youtube.com/yourpage'
    };

    // Get all social links
    const socialLinks = document.querySelectorAll('.social-links a');
    
    // Initialize each social link
    socialLinks.forEach(link => {
        const icon = link.querySelector('i');
        const platform = icon.className.replace('fab fa-', '');
        
        // 1. Set proper href
        link.href = socialUrls[platform] || '#';
        
        // 2. Add ARIA labels for accessibility
        link.setAttribute('aria-label', `Visit our ${platform} page`);
        
        // 3. Open in new tab
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
        
        // 4. Add click handler
        link.addEventListener('click', function(e) {
            // Track the click (replace with actual analytics)
            console.log(`Social link clicked: ${platform}`);
            
            // Optional: Prevent default if you want to handle differently
            // e.preventDefault();
            // window.open(this.href, '_blank');
        });
        
        // 5. Add hover effects using JavaScript (alternative to CSS)
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    // Bonus: Social share functionality
    function shareContent(platform, url = window.location.href, text = '') {
        let shareUrl;
        
        switch(platform) {
            case 'facebook':
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
                break;
            case 'twitter':
                shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
                break;
            case 'pinterest':
                shareUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}`;
                break;
            default:
                return;
        }
        
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
});
document.addEventListener('DOMContentLoaded', function() {
    // ========== CONTACT INFORMATION FUNCTIONALITY ==========
    const contactItems = document.querySelectorAll('.contact-info li');
    
    // Add click handlers for each contact method
    contactItems.forEach(item => {
        // Add cursor pointer to indicate clickable items
        item.style.cursor = 'pointer';
        
        // Add hover effect
        item.addEventListener('mouseenter', function() {
            this.style.color = '#e74c3c'; // Your theme's accent color
            this.querySelector('i').style.transform = 'scale(1.2)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.color = '';
            this.querySelector('i').style.transform = '';
        });
        
        // Handle clicks based on contact type
        item.addEventListener('click', function() {
            const iconClass = this.querySelector('i').className;
            
            if (iconClass.includes('fa-map-marker-alt')) {
                // Open address in Google Maps
                window.open('https://maps.google.com?q=123+Luxury+Ave,+Beverly+Hills,+CA+90210', '_blank');
            } 
            else if (iconClass.includes('fa-phone')) {
                // Initiate phone call on mobile, copy to clipboard on desktop
                if (/Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
                    window.location.href = 'tel:+18885555893'; // +1-888-555-LUXE
                } else {
                    navigator.clipboard.writeText('+1 (888) 555-LUXE').then(() => {
                        showNotification('Phone number copied to clipboard!');
                    });
                }
            }
            else if (iconClass.includes('fa-envelope')) {
                // Open default email client
                window.location.href = 'mailto:hello@luxemart.com?subject=Inquiry%20from%20LuxeMart%20Website';
            }
            else if (iconClass.includes('fa-clock')) {
                // Show detailed hours in a tooltip or modal
                showNotification('Our hours: Mon-Fri 9AM-9PM EST, Sat-Sun 10AM-6PM EST');
            }
        });
    });
    
    // ========== NOTIFICATION FUNCTION ==========
    function showNotification(message) {
        // Create notification element if it doesn't exist
        let notification = document.getElementById('contact-notification');
        
        if (!notification) {
            notification = document.createElement('div');
            notification.id = 'contact-notification';
            notification.style.position = 'fixed';
            notification.style.bottom = '20px';
            notification.style.right = '20px';
            notification.style.padding = '15px 20px';
            notification.style.backgroundColor = '#2c3e50';
            notification.style.color = 'white';
            notification.style.borderRadius = '4px';
            notification.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
            notification.style.zIndex = '1000';
            notification.style.transition = 'all 0.3s ease';
            notification.style.transform = 'translateY(100px)';
            notification.style.opacity = '0';
            document.body.appendChild(notification);
        }
        
        notification.textContent = message;
        notification.style.transform = 'translateY(0)';
        notification.style.opacity = '1';
        
        // Hide after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateY(100px)';
            notification.style.opacity = '0';
        }, 3000);
    }
    
    // ========== ENHANCED EMAIL FUNCTIONALITY ==========
    const emailItem = document.querySelector('.fa-envelope').parentNode;
    
    // Add long-press functionality for email (mobile)
    let pressTimer;
    emailItem.addEventListener('touchstart', function(e) {
        pressTimer = setTimeout(() => {
            navigator.clipboard.writeText('hello@luxemart.com').then(() => {
                showNotification('Email address copied to clipboard!');
            });
        }, 500); // 0.5 second press
    });
    
    emailItem.addEventListener('touchend', function(e) {
        clearTimeout(pressTimer);
    });
    
    // Prevent context menu on long press
    emailItem.addEventListener('contextmenu', function(e) {
        e.preventDefault();
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Cart System
    const cartSystem = {
        items: [],
        taxRate: 0.1, // 10% tax
        freeShippingThreshold: 100,
        standardShipping: 9.99,

        init() {
            this.loadCart();
            this.setupEventListeners();
        },

        loadCart() {
            const savedCart = localStorage.getItem('luxemart-cart');
            this.items = savedCart ? JSON.parse(savedCart) : [];
            this.updateCartUI();
        },

        saveCart() {
            localStorage.setItem('luxemart-cart', JSON.stringify(this.items));
        },

        setupEventListeners() {
            // Add to Cart buttons
            document.querySelectorAll('.add-to-cart').forEach(button => {
                button.addEventListener('click', (e) => {
                    const productCard = e.target.closest('.product-card');
                    this.addProductToCart({
                        id: productCard.dataset.productId,
                        name: productCard.dataset.productName,
                        price: parseFloat(productCard.dataset.productPrice),
                        image: productCard.dataset.productImage || 'default.jpg',
                        color: this.getSelectedVariant('color', productCard),
                        size: this.getSelectedVariant('size', productCard)
                    });
                });
            });

            // Cart toggle
            document.getElementById('cart-btn').addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleCart();
            });
        },

        getSelectedVariant(type, productCard) {
            const selector = productCard.querySelector(`.variant-select[data-variant-type="${type}"]`);
            return selector ? selector.value : null;
        },

        addProductToCart(product) {
            const existingItem = this.items.find(item => 
                item.id === product.id && 
                item.color === product.color && 
                item.size === product.size
            );

            if (existingItem) {
                existingItem.quantity++;
            } else {
                this.items.push({
                    ...product,
                    quantity: 1
                });
            }

            this.saveCart();
            this.updateCartUI();
            this.showNotification(`${product.name} added to cart`);
        },

        calculateTotals() {
            const subtotal = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const tax = subtotal * this.taxRate;
            const shipping = subtotal >= this.freeShippingThreshold ? 0 : this.standardShipping;
            const total = subtotal + tax + shipping;

            return {
                subtotal: subtotal.toFixed(2),
                tax: tax.toFixed(2),
                shipping: shipping.toFixed(2),
                total: total.toFixed(2),
                itemCount: this.items.reduce((count, item) => count + item.quantity, 0),
                freeShippingProgress: Math.min((subtotal / this.freeShippingThreshold) * 100, 100)
            };
        },

        updateCartUI() {
            const totals = this.calculateTotals();

            // Update cart counter
            const cartCount = document.querySelector('.cart-count');
            cartCount.textContent = totals.itemCount;
            cartCount.style.visibility = totals.itemCount > 0 ? 'visible' : 'hidden';

            // Update cart sidebar totals
            if (document.getElementById('cart-sidebar')) {
                document.querySelector('.subtotal').textContent = `$${totals.subtotal}`;
                document.querySelector('.tax').textContent = `$${totals.tax}`;
                document.querySelector('.shipping').textContent = 
                    totals.shipping === '0.00' ? 'FREE' : `$${totals.shipping}`;
                document.querySelector('.total').textContent = `$${totals.total}`;

                // Update free shipping progress
                const progressBar = document.querySelector('.free-shipping-progress');
                if (progressBar) {
                    progressBar.style.width = `${totals.freeShippingProgress}%`;
                    progressBar.textContent = `${Math.round(totals.freeShippingProgress)}%`;
                }
            }

            // Update cart items list
            this.renderCartItems();
        },

        renderCartItems() {
            const container = document.getElementById('cart-items');
            if (!container) return;

            if (this.items.length === 0) {
                container.innerHTML = `
                    <div class="empty-cart">
                        <i class="fas fa-shopping-bag"></i>
                        <p>Your bag is empty</p>
                        <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
                    </div>
                `;
                return;
            }

            container.innerHTML = this.items.map(item => `
                <div class="cart-item" data-id="${item.id}" data-color="${item.color || ''}" data-size="${item.size || ''}">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        ${item.color ? `<p>Color: ${item.color}</p>` : ''}
                        ${item.size ? `<p>Size: ${item.size}</p>` : ''}
                        <div class="price-row">
                            <span class="item-price">$${item.price.toFixed(2)}</span>
                            <span class="item-total">$${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                        <div class="quantity-controls">
                            <button class="quantity-btn minus">−</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn plus">+</button>
                        </div>
                    </div>
                    <button class="remove-item-btn">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `).join('');

            // Add event listeners for dynamic elements
            this.addCartItemEventListeners();
        },

        addCartItemEventListeners() {
            // Quantity increase
            document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
                btn.addEventListener('click', () => {
                    const itemElement = btn.closest('.cart-item');
                    this.updateItemQuantity(itemElement, 1);
                });
            });

            // Quantity decrease
            document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
                btn.addEventListener('click', () => {
                    const itemElement = btn.closest('.cart-item');
                    this.updateItemQuantity(itemElement, -1);
                });
            });

            // Remove item
            document.querySelectorAll('.remove-item-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const itemElement = btn.closest('.cart-item');
                    this.removeItem(itemElement);
                });
            });
        },

        updateItemQuantity(itemElement, change) {
            const itemId = itemElement.dataset.id;
            const color = itemElement.dataset.color || null;
            const size = itemElement.dataset.size || null;
            
            const item = this.items.find(item => 
                item.id === itemId && 
                item.color === color && 
                item.size === size
            );
            
            if (item) {
                item.quantity += change;
                
                if (item.quantity < 1) {
                    this.items = this.items.filter(i => i !== item);
                }
                
                this.saveCart();
                this.updateCartUI();
            }
        },

        removeItem(itemElement) {
            const itemId = itemElement.dataset.id;
            const color = itemElement.dataset.color || null;
            const size = itemElement.dataset.size || null;
            
            this.items = this.items.filter(item => 
                !(item.id === itemId && 
                item.color === color && 
                item.size === size)
            );
            
            this.saveCart();
            this.updateCartUI();
            this.showNotification('Item removed from cart');
        },

        toggleCart() {
            document.getElementById('cart-sidebar').classList.toggle('active');
            document.getElementById('cart-overlay').classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        },

        showNotification(message) {
            const toast = document.createElement('div');
            toast.className = 'cart-notification';
            toast.innerHTML = `
                <span>${message}</span>
                <a href="#" class="view-cart">View Cart</a>
            `;
            document.body.appendChild(toast);
            
            setTimeout(() => {
                toast.classList.add('show');
            }, 10);
            
            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 300);
            }, 3000);
            
            // Click handler for "View Cart" link
            toast.querySelector('.view-cart').addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleCart();
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 300);
            });
        }
    };

    // Initialize the cart system
    cartSystem.init();
});

