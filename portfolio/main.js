/**
 * MegaShop - Main JavaScript File
 * Contains all core functionality for the e-commerce site
 */

document.addEventListener('DOMContentLoaded', function() {
    // =============================================
    // Global Variables and Constants
    // =============================================
    const body = document.body;
    const html = document.documentElement;
    const currencySelector = document.querySelector('.currency-dropdown');
    const languageSelector = document.querySelector('.language-dropdown');
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    const mobileNav = document.querySelector('.mobile-navigation');
    const mobileNavClose = document.querySelector('.mobile-nav-close');
    const cartTool = document.querySelector('.cart-tool');
    const accountTool = document.querySelector('.account-tool');
    const backToTopButton = document.querySelector('.back-to-top');
    const themeStyle = document.getElementById('theme-style');
    const themeToggle = document.createElement('div'); // Will be added dynamically
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    let wishlistItems = JSON.parse(localStorage.getItem('wishlistItems')) || [];

    // =============================================
    // Initialize Functions
    // =============================================
    initMobileMenu();
    initDropdowns();
    initCart();
    initWishlist();
    initBackToTop();
    initThemeSwitcher();
    initHeroSlider();
    initDealCountdown();
    initProductTabs();
    initTestimonialSlider();
    initScrollReveal();
    initQuantitySelectors();
    initQuickView();
    initFormValidations();

    // =============================================
    // Mobile Menu Functionality
    // =============================================
    function initMobileMenu() {
        if (!mobileMenuButton || !mobileNav) return;

        mobileMenuButton.addEventListener('click', function() {
            mobileNav.classList.add('active');
            body.classList.add('no-scroll');
            this.setAttribute('aria-expanded', 'true');
        });

        mobileNavClose.addEventListener('click', function() {
            mobileNav.classList.remove('active');
            body.classList.remove('no-scroll');
            mobileMenuButton.setAttribute('aria-expanded', 'false');
        });

        // Close when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileNav.contains(e.target) && !mobileMenuButton.contains(e.target)) {
                mobileNav.classList.remove('active');
                body.classList.remove('no-scroll');
                mobileMenuButton.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // =============================================
    // Dropdown Menus (Account, Cart, etc.)
    // =============================================
    function initDropdowns() {
        // Account dropdown
        if (accountTool) {
            const accountLink = accountTool.querySelector('.account-link');
            const accountDropdown = accountTool.querySelector('.account-dropdown');

            accountLink.addEventListener('click', function(e) {
                e.preventDefault();
                accountDropdown.classList.toggle('active');
            });

            // Close when clicking outside
            document.addEventListener('click', function(e) {
                if (!accountTool.contains(e.target)) {
                    accountDropdown.classList.remove('active');
                }
            });
        }

        // Cart dropdown
        if (cartTool) {
            const cartLink = cartTool.querySelector('.cart-link');
            const cartDropdown = cartTool.querySelector('.cart-dropdown');

            cartLink.addEventListener('click', function(e) {
                e.preventDefault();
                cartDropdown.classList.toggle('active');
            });

            // Close when clicking outside
            document.addEventListener('click', function(e) {
                if (!cartTool.contains(e.target)) {
                    cartDropdown.classList.remove('active');
                }
            });
        }
    }

    // =============================================
    // Cart Functionality
    // =============================================
    function initCart() {
        updateCartCount();

        // Add to cart buttons
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', function() {
                const productId = this.dataset.productId;
                const productName = this.dataset.productName;
                const productPrice = parseFloat(this.dataset.productPrice);
                const productImage = this.dataset.productImage;

                addToCart(productId, productName, productPrice, productImage);
                animateAddToCart(this);
            });
        });

        // Remove from cart
        document.querySelectorAll('.cart-preview-remove').forEach(button => {
            button.addEventListener('click', function() {
                const itemId = this.dataset.itemId;
                removeFromCart(itemId);
            });
        });
    }

    function addToCart(id, name, price, image) {
        const existingItem = cartItems.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cartItems.push({
                id,
                name,
                price,
                image,
                quantity: 1
            });
        }

        saveCart();
        updateCartCount();
        updateCartDropdown();
    }

    function removeFromCart(id) {
        cartItems = cartItems.filter(item => item.id !== id);
        saveCart();
        updateCartCount();
        updateCartDropdown();
    }

    function saveCart() {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }

    function updateCartCount() {
        const count = cartItems.reduce((total, item) => total + item.quantity, 0);
        const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        const cartBadge = document.querySelector('.cart-badge');
        const cartTotal = document.querySelector('.cart-total');

        if (cartBadge) cartBadge.textContent = count;
        if (cartTotal) cartTotal.textContent = `$${total.toFixed(2)}`;
    }

    function updateCartDropdown() {
        const dropdownBody = document.querySelector('.cart-dropdown .dropdown-body');
        const cartSummary = document.querySelector('.cart-summary');
        const subtotalValue = document.querySelector('.subtotal-value');

        if (!dropdownBody) return;

        // Update items list
        dropdownBody.innerHTML = '';
        cartItems.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-preview-item';
            itemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-preview-image">
                <div class="cart-preview-details">
                    <div class="cart-preview-name">${item.name}</div>
                    <div class="cart-preview-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
                </div>
                <button class="cart-preview-remove" data-item-id="${item.id}">
                    <i class="fas fa-times"></i>
                </button>
            `;
            dropdownBody.appendChild(itemElement);
        });

        // Update summary
        const count = cartItems.reduce((total, item) => total + item.quantity, 0);
        const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        if (cartSummary) cartSummary.textContent = `${count} ${count === 1 ? 'item' : 'items'} in cart`;
        if (subtotalValue) subtotalValue.textContent = `$${total.toFixed(2)}`;

        // Rebind remove event listeners
        document.querySelectorAll('.cart-preview-remove').forEach(button => {
            button.addEventListener('click', function() {
                const itemId = this.dataset.itemId;
                removeFromCart(itemId);
            });
        });
    }

    function animateAddToCart(button) {
        button.classList.add('add-to-cart-animation');
        setTimeout(() => {
            button.classList.remove('add-to-cart-animation');
        }, 500);
    }

    // =============================================
    // Wishlist Functionality
    // =============================================
    function initWishlist() {
        updateWishlistCount();

        // Add to wishlist buttons
        document.querySelectorAll('.add-to-wishlist').forEach(button => {
            button.addEventListener('click', function() {
                const productId = this.dataset.productId;
                toggleWishlistItem(productId);
                this.classList.toggle('active');
            });

            // Check if item is already in wishlist
            const productId = button.dataset.productId;
            if (wishlistItems.includes(productId)) {
                button.classList.add('active');
            }
        });
    }

    function toggleWishlistItem(id) {
        const index = wishlistItems.indexOf(id);
        
        if (index === -1) {
            wishlistItems.push(id);
        } else {
            wishlistItems.splice(index, 1);
        }

        saveWishlist();
        updateWishlistCount();
    }

    function saveWishlist() {
        localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems));
    }

    function updateWishlistCount() {
        const count = wishlistItems.length;
        const wishlistBadge = document.querySelector('.wishlist-badge');

        if (wishlistBadge) wishlistBadge.textContent = count;
    }

    // =============================================
    // Back to Top Button
    // =============================================
    function initBackToTop() {
        if (!backToTopButton) return;

        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('visible');
            } else {
                backToTopButton.classList.remove('visible');
            }
        });

        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // =============================================
    // Theme Switcher
    // =============================================
    function initThemeSwitcher() {
        // Create theme toggle button if it doesn't exist
        themeToggle.className = 'theme-toggle';
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        themeToggle.setAttribute('aria-label', 'Toggle dark mode');
        themeToggle.title = 'Toggle dark mode';
        
        // Add to user tools section
        const userTools = document.querySelector('.user-tools-container');
        if (userTools) {
            userTools.prepend(themeToggle);
        }

        // Check for saved theme preference
        const savedTheme = localStorage.getItem('theme') || 'light';
        setTheme(savedTheme);

        // Toggle theme on click
        themeToggle.addEventListener('click', function() {
            const currentTheme = body.classList.contains('dark-theme') ? 'light' : 'dark';
            setTheme(currentTheme);
            localStorage.setItem('theme', currentTheme);
        });
    }

    function setTheme(theme) {
        if (theme === 'dark') {
            body.classList.add('dark-theme');
            themeStyle.href = 'css/theme-dark.css';
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            body.classList.remove('dark-theme');
            themeStyle.href = 'css/theme-light.css';
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    }

    // =============================================
    // Hero Slider
    // =============================================
    function initHeroSlider() {
        const slider = document.querySelector('.hero-slider');
        if (!slider) return;

        const slides = document.querySelectorAll('.hero-slide');
        const prevBtn = document.querySelector('.hero-prev');
        const nextBtn = document.querySelector('.hero-next');
        const indicators = document.querySelectorAll('.hero-indicator');
        
        let currentSlide = 0;
        const totalSlides = slides.length;

        // Show first slide
        showSlide(currentSlide);

        // Auto-rotate slides
        let slideInterval = setInterval(nextSlide, 5000);

        // Pause on hover
        slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
        slider.addEventListener('mouseleave', () => slideInterval = setInterval(nextSlide, 5000));

        // Navigation buttons
        if (prevBtn) {
            prevBtn.addEventListener('click', prevSlide);
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', nextSlide);
        }

        // Indicator buttons
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => goToSlide(index));
        });

        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('hero-slide-active'));
            indicators.forEach(indicator => indicator.classList.remove('hero-indicator-active'));
            
            slides[index].classList.add('hero-slide-active');
            indicators[index].classList.add('hero-indicator-active');
            currentSlide = index;
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            showSlide(currentSlide);
        }

        function prevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            showSlide(currentSlide);
        }

        function goToSlide(index) {
            showSlide(index);
        }
    }

    // =============================================
    // Deal of the Day Countdown
    // =============================================
    function initDealCountdown() {
        const countdownElement = document.querySelector('.countdown-timer');
        if (!countdownElement) return;

        // Set end time (24 hours from now)
        const endTime = new Date();
        endTime.setHours(endTime.getHours() + 24);

        updateCountdown();

        const countdownInterval = setInterval(updateCountdown, 1000);

        function updateCountdown() {
            const now = new Date();
            const remaining = endTime - now;

            if (remaining <= 0) {
                clearInterval(countdownInterval);
                countdownElement.innerHTML = '<div class="countdown-ended">Deal expired!</div>';
                return;
            }

            const hours = Math.floor((remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((remaining % (1000 * 60)) / 1000);

            document.querySelector('.countdown-number.hours').textContent = hours.toString().padStart(2, '0');
            document.querySelector('.countdown-number.minutes').textContent = minutes.toString().padStart(2, '0');
            document.querySelector('.countdown-number.seconds').textContent = seconds.toString().padStart(2, '0');
        }
    }

    // =============================================
    // Product Tabs
    // =============================================
    function initProductTabs() {
        const tabs = document.querySelectorAll('.tab-button');
        const tabContents = document.querySelectorAll('[data-tab-content]');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const target = tab.dataset.tabTarget;
                
                // Update active tab
                tabs.forEach(t => t.classList.remove('tab-button-active'));
                tab.classList.add('tab-button-active');
                
                // Show target content
                tabContents.forEach(content => {
                    content.style.display = content.id === target ? 'block' : 'none';
                });
            });
        });

        // Show first tab by default
        if (tabs.length > 0) {
            tabs[0].click();
        }
    }

    // =============================================
    // Testimonial Slider
    // =============================================
    function initTestimonialSlider() {
        const slider = document.querySelector('.testimonial-slider');
        if (!slider) return;

        const testimonials = document.querySelectorAll('.testimonial');
        const dots = document.querySelectorAll('.testimonial-dot');
        let currentIndex = 0;

        function showTestimonial(index) {
            testimonials.forEach(testimonial => {
                testimonial.style.display = 'none';
            });
            dots.forEach(dot => {
                dot.classList.remove('active');
            });

            testimonials[index].style.display = 'block';
            dots[index].classList.add('active');
            currentIndex = index;
        }

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => showTestimonial(index));
        });

        // Auto-rotate
        setInterval(() => {
            currentIndex = (currentIndex + 1) % testimonials.length;
            showTestimonial(currentIndex);
        }, 5000);

        // Show first testimonial
        showTestimonial(0);
    }

    // =============================================
    // Scroll Reveal Animation
    // =============================================
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('.reveal-on-scroll');

        function checkReveal() {
            revealElements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;

                if (elementTop < windowHeight - 100) {
                    element.classList.add('visible');
                }
            });
        }

        window.addEventListener('scroll', checkReveal);
        window.addEventListener('load', checkReveal);
        checkReveal(); // Initial check
    }

    // =============================================
    // Quantity Selectors
    // =============================================
    function initQuantitySelectors() {
        document.querySelectorAll('.quantity-selector').forEach(selector => {
            const minusBtn = selector.querySelector('.quantity-minus');
            const plusBtn = selector.querySelector('.quantity-plus');
            const input = selector.querySelector('.quantity-input');
            
            minusBtn.addEventListener('click', () => {
                let value = parseInt(input.value) || 1;
                if (value > 1) {
                    input.value = value - 1;
                }
            });
            
            plusBtn.addEventListener('click', () => {
                let value = parseInt(input.value) || 1;
                input.value = value + 1;
            });
        });
    }

    // =============================================
    // Quick View Modal
    // =============================================
    function initQuickView() {
        const quickViewButtons = document.querySelectorAll('.quick-view');
        const quickViewModal = document.querySelector('#quick-view-modal');
        const quickViewClose = document.querySelector('.quick-view-close');

        if (!quickViewModal) return;

        quickViewButtons.forEach(button => {
            button.addEventListener('click', function() {
                const productId = this.dataset.productId;
                openQuickView(productId);
            });
        });

        quickViewClose.addEventListener('click', closeQuickView);

        // Close when clicking outside
        quickViewModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeQuickView();
            }
        });

        function openQuickView(productId) {
            // In a real implementation, you would fetch product details here
            const product = {
                id: productId,
                name: 'Sample Product',
                price: 99.99,
                description: 'This is a sample product description.',
                images: ['products/sample1.jpg', 'products/sample2.jpg']
            };

            const modalContent = quickViewModal.querySelector('.modal-content');
            modalContent.innerHTML = `
                <div class="quick-view-images">
                    <img src="${product.images[0]}" alt="${product.name}">
                </div>
                <div class="quick-view-details">
                    <h3>${product.name}</h3>
                    <div class="price">$${product.price.toFixed(2)}</div>
                    <div class="description">${product.description}</div>
                    <button class="btn btn-primary add-to-cart" data-product-id="${product.id}">Add to Cart</button>
                </div>
            `;

            quickViewModal.classList.add('active');
            body.classList.add('no-scroll');

            // Rebind add to cart button
            const addToCartBtn = modalContent.querySelector('.add-to-cart');
            if (addToCartBtn) {
                addToCartBtn.addEventListener('click', function() {
                    addToCart(product.id, product.name, product.price, product.images[0]);
                    animateAddToCart(this);
                });
            }
        }

        function closeQuickView() {
            quickViewModal.classList.remove('active');
            body.classList.remove('no-scroll');
        }
    }

    // =============================================
    // Form Validations
    // =============================================
    function initFormValidations() {
        // Newsletter form
        const newsletterForm = document.querySelector('.newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const email = this.querySelector('.newsletter-input').value;
                const consent = this.querySelector('.consent-checkbox').checked;
                
                if (!email || !isValidEmail(email)) {
                    showFormError(this, 'Please enter a valid email address');
                    return;
                }
                
                if (!consent) {
                    showFormError(this, 'Please agree to receive emails');
                    return;
                }
                
                // In a real implementation, you would submit the form here
                showFormSuccess(this, 'Thank you for subscribing!');
                this.reset();
            });
        }

        function isValidEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }

        function showFormError(form, message) {
            let errorElement = form.querySelector('.form-error');
            
            if (!errorElement) {
                errorElement = document.createElement('div');
                errorElement.className = 'form-error';
                form.insertBefore(errorElement, form.firstChild);
            }
            
            errorElement.textContent = message;
            errorElement.classList.add('error-shake');
            
            setTimeout(() => {
                errorElement.classList.remove('error-shake');
            }, 500);
        }

        function showFormSuccess(form, message) {
            let successElement = form.querySelector('.form-success');
            
            if (!successElement) {
                successElement = document.createElement('div');
                successElement.className = 'form-success';
                form.insertBefore(successElement, form.firstChild);
            }
            
            successElement.textContent = message;
            successElement.classList.add('animate-fade-in');
            
            setTimeout(() => {
                successElement.classList.remove('animate-fade-in');
                setTimeout(() => successElement.remove(), 300);
            }, 3000);
        }
    }

    // =============================================
    // Currency and Language Selectors
    // =============================================
    if (currencySelector) {
        currencySelector.addEventListener('change', function() {
            // In a real implementation, you would update prices here
            localStorage.setItem('currency', this.value);
        });
    }

    if (languageSelector) {
        languageSelector.addEventListener('change', function() {
            // In a real implementation, you would change the language here
            localStorage.setItem('language', this.value);
        });
    }
});
document.querySelectorAll('.footer-social .social-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Get the icon class to determine which platform was clicked
      const iconClass = this.querySelector('i').classList[1];
      
      // Map icon classes to their respective URLs
      const socialUrls = {
        'fa-facebook-f': 'https://www.facebook.com/yourpage',
        'fa-twitter': 'https://twitter.com/yourhandle',
        'fa-instagram': 'https://www.instagram.com/yourusername',
        'fa-pinterest-p': 'https://www.pinterest.com/yourusername',
        'fa-youtube': 'https://www.youtube.com/yourchannel'
      };
      
      // Open the social media URL in a new tab
      if (socialUrls[iconClass]) {
        window.open(socialUrls[iconClass], '_blank', 'noopener,noreferrer');
      }
    });
  });
  document.addEventListener('DOMContentLoaded', function() {
    // Apple App Store button
    const appleButton = document.querySelector('.app-button-apple');
    appleButton.addEventListener('click', function(e) {
        e.preventDefault();
        // Replace with your actual App Store URL
        window.open('https://apps.apple.com/us/app/your-app-name/idYOUR_APP_ID', 
                   '_blank', 
                   'noopener,noreferrer');
    });

    // Google Play Store button
    const googleButton = document.querySelector('.app-button-google');
    googleButton.addEventListener('click', function(e) {
        e.preventDefault();
        // Replace with your actual Play Store URL
        window.open('https://play.google.com/store/apps/details?id=YOUR_APP_PACKAGE', 
                   '_blank', 
                   'noopener,noreferrer');
    });
});