document.addEventListener('DOMContentLoaded', function() {
    // Menu toggle
    const menuItems = document.getElementById('MenuItems');
    
    function toggleMenu() {
        if (menuItems.style.maxHeight) {
            menuItems.style.maxHeight = null;
        } else {
            menuItems.style.maxHeight = menuItems.scrollHeight + 'px';
        }
    }
    
    // Shopping cart functionality
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = document.getElementById('cart-count');
    const cartModal = document.getElementById('cart-modal');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const checkoutBtn = document.getElementById('checkout-btn');
    const closeModal = document.querySelector('.close');
    
    // Update cart count
    function updateCartCount() {
        const count = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = count;
    }
    
    // Update cart total
    function updateCartTotal() {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalElement.textContent = total.toFixed(2);
    }
    
    // Render cart items
    function renderCartItems() {
        if (cart.length === 0) {
            emptyCartMessage.style.display = 'block';
            cartItemsContainer.innerHTML = '';
            checkoutBtn.style.display = 'none';
            return;
        }
        
        emptyCartMessage.style.display = 'none';
        checkoutBtn.style.display = 'block';
        
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item fade-in">
                <img src="https://via.placeholder.com/50x50?text=Product+${item.id}" alt="${item.name}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="decrease-quantity" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="increase-quantity" data-id="${item.id}">+</button>
                </div>
                <div class="remove-item" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </div>
            </div>
        `).join('');
        
        // Add event listeners to quantity buttons
        document.querySelectorAll('.increase-quantity').forEach(button => {
            button.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                const item = cart.find(item => item.id === id);
                if (item) {
                    item.quantity++;
                    saveCart();
                    renderCartItems();
                    updateCartCount();
                    updateCartTotal();
                    showToast(`${item.name} quantity increased`);
                }
            });
        });
        
        document.querySelectorAll('.decrease-quantity').forEach(button => {
            button.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                const itemIndex = cart.findIndex(item => item.id === id);
                if (itemIndex !== -1) {
                    if (cart[itemIndex].quantity > 1) {
                        cart[itemIndex].quantity--;
                        showToast(`${cart[itemIndex].name} quantity decreased`);
                    } else {
                        cart.splice(itemIndex, 1);
                        showToast('Item removed from cart');
                    }
                    saveCart();
                    renderCartItems();
                    updateCartCount();
                    updateCartTotal();
                }
            });
        });
        
        document.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                const itemIndex = cart.findIndex(item => item.id === id);
                if (itemIndex !== -1) {
                    const itemName = cart[itemIndex].name;
                    cart.splice(itemIndex, 1);
                    saveCart();
                    renderCartItems();
                    updateCartCount();
                    updateCartTotal();
                    showToast(`${itemName} removed from cart`);
                }
            });
        });
    }
    
    // Save cart to localStorage
    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }
    
    // Add to cart functionality
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            const name = this.getAttribute('data-name');
            const price = parseFloat(this.getAttribute('data-price'));
            
            const existingItem = cart.find(item => item.id === id);
            
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({
                    id,
                    name,
                    price,
                    quantity: 1
                });
            }
            
            saveCart();
            updateCartCount();
            showToast(`${name} added to cart`);
            
            // Add animation to button
            this.classList.add('clicked');
            setTimeout(() => {
                this.classList.remove('clicked');
            }, 300);
        });
    });
    
    // Show toast notification
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 500);
        }, 3000);
    }
    
    // Modal functionality
    document.querySelector('.cart-icon').addEventListener('click', function(e) {
        e.preventDefault();
        cartModal.style.display = 'block';
        renderCartItems();
        updateCartTotal();
    });
    
    closeModal.addEventListener('click', function() {
        cartModal.style.display = 'none';
    });
    
    window.addEventListener('click', function(event) {
        if (event.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });
    
    // Checkout button
    checkoutBtn.addEventListener('click', function() {
        if (cart.length > 0) {
            alert('Thank you for your purchase!');
            cart = [];
            saveCart();
            updateCartCount();
            renderCartItems();
            updateCartTotal();
            cartModal.style.display = 'none';
        }
    });
    
    // Initialize
    updateCartCount();
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Close menu if open on mobile
                if (menuItems.style.maxHeight) {
                    menuItems.style.maxHeight = null;
                }
            }
        });
    });
    
    // Expose toggleMenu to global scope for the menu icon click
    window.toggleMenu = toggleMenu;
});
document.addEventListener('DOMContentLoaded', function() {
    // Make useful links clickable (would link to actual pages in a real site)
    const usefulLinks = document.querySelectorAll('.footer-col-3 ul li');
    usefulLinks.forEach(link => {
        link.addEventListener('click', function() {
            // In a real site, these would link to actual pages
            const linkText = this.textContent;
            console.log(`Navigating to ${linkText} page`);
            // alert(`This would navigate to our ${linkText} page in a real implementation`);
        });
    });

    // Make social media links clickable
    const socialLinks = document.querySelectorAll('.footer-col-4 ul li');
    const socialMediaUrls = {
        'Facebook': 'https://facebook.com',
        'Twitter': 'https://twitter.com',
        'Instagram': 'https://instagram.com',
        'YouTube': 'https://youtube.com'
    };
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function() {
            const platform = this.textContent;
            if (socialMediaUrls[platform]) {
                window.open(socialMediaUrls[platform], '_blank');
            }
        });
    });

    // Make app store links clickable
    const appLogos = document.querySelectorAll('.app-logo img');
    const appLinks = [
        'https://www.apple.com/app-store/',
        'https://play.google.com/store'
    ];
    
    appLogos.forEach((logo, index) => {
        logo.addEventListener('click', function() {
            window.open(appLinks[index], '_blank');
        });
    });
});