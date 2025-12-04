document.addEventListener('DOMContentLoaded', function() {
    // Initialize image sliders for each product
    document.querySelectorAll('.wishlist-item').forEach(item => {
        const slider = item.querySelector('.image-slider');
        const images = slider.querySelectorAll('img');
        const prevBtn = item.querySelector('.slider-prev');
        const nextBtn = item.querySelector('.slider-next');
        
        let currentIndex = 0;
        
        // Show first image by default
        images[currentIndex].classList.add('active');
        
        // Next button functionality
        nextBtn.addEventListener('click', function() {
            images[currentIndex].classList.remove('active');
            currentIndex = (currentIndex + 1) % images.length;
            images[currentIndex].classList.add('active');
        });
        
        // Previous button functionality
        prevBtn.addEventListener('click', function() {
            images[currentIndex].classList.remove('active');
            currentIndex = (currentIndex - 1 + images.length) % images.length;
            images[currentIndex].classList.add('active');
        });
    });

    // Remove item from wishlist
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const item = this.closest('.wishlist-item');
            item.classList.add('animate__animated', 'animate__fadeOut');
            
            item.addEventListener('animationend', function() {
                item.remove();
                updateWishlistCount();
                showNotification('Item removed from wishlist', 'info');
            });
        });
    });

    // Add to cart functionality
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const item = this.closest('.wishlist-item');
            const productName = item.querySelector('.item-title').textContent;
            
            item.classList.add('animate__animated', 'animate__zoomOut');
            
            item.addEventListener('animationend', function() {
                item.remove();
                updateWishlistCount();
                showNotification(`${productName} added to cart`, 'success');
            });
        });
    });

    // Move to cart functionality
    document.querySelectorAll('.move-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const item = this.closest('.wishlist-item');
            const productName = item.querySelector('.item-title').textContent;
            
            item.classList.add('animate__animated', 'animate__zoomOut');
            
            item.addEventListener('animationend', function() {
                item.remove();
                updateWishlistCount();
                showNotification(`${productName} moved to cart`, 'success');
            });
        });
    });

    // Quick view functionality
    document.querySelectorAll('.quick-view').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const item = this.closest('.wishlist-item');
            const productName = item.querySelector('.item-title').textContent;
            
            // In a real app, you would show a quick view modal here
            showNotification(`Quick view for ${productName}`, 'info');
        });
    });

    // Share wishlist functionality
    document.querySelector('.share-wishlist').addEventListener('click', function() {
        if (navigator.share) {
            navigator.share({
                title: 'My MegaShop Wishlist',
                text: 'Check out my wishlist on MegaShop',
                url: window.location.href
            }).catch(err => {
                console.log('Error sharing:', err);
                showNotification('Error sharing wishlist', 'error');
            });
        } else {
            // Fallback for browsers that don't support Web Share API
            const shareUrl = `mailto:?subject=My MegaShop Wishlist&body=Check out my wishlist: ${window.location.href}`;
            window.open(shareUrl, '_blank');
        }
    });

    // Clear all wishlist items
    document.querySelector('.clear-wishlist').addEventListener('click', function() {
        const wishlistGrid = document.querySelector('.wishlist-grid');
        const items = wishlistGrid.querySelectorAll('.wishlist-item');
        
        if (items.length === 0) {
            showNotification('Your wishlist is already empty', 'info');
            return;
        }
        
        if (confirm('Are you sure you want to clear your entire wishlist?')) {
            items.forEach((item, index) => {
                setTimeout(() => {
                    item.classList.add('animate__animated', 'animate__fadeOut');
                    
                    item.addEventListener('animationend', function() {
                        item.remove();
                        
                        if (index === items.length - 1) {
                            updateWishlistCount();
                            showNotification('Wishlist cleared', 'info');
                        }
                    });
                }, index * 100);
            });
        }
    });

    // Update wishlist count in header and title
    function updateWishlistCount() {
        const count = document.querySelectorAll('.wishlist-item').length;
        document.querySelector('.item-count').textContent = `(${count} ${count === 1 ? 'item' : 'items'})`;
        
        // Update header count if exists
        const headerCount = document.querySelector('.wishlist-count');
        if (headerCount) {
            headerCount.textContent = count;
            headerCount.classList.add('animate__animated', 'animate__bounce');
            
            headerCount.addEventListener('animationend', function() {
                headerCount.classList.remove('animate__animated', 'animate__bounce');
            });
        }
    }

    // Notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type} animate__animated animate__fadeInUp`;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.classList.remove('animate__fadeInUp');
            notification.classList.add('animate__fadeOut');
            
            notification.addEventListener('animationend', function() {
                document.body.removeChild(notification);
            });
        }, 3000);
    }

    // Load recently viewed products
    function loadRecentlyViewed() {
        const carousel = document.querySelector('.product-carousel');
        
        // Sample recently viewed products
        const products = [
            {
                name: 'Wireless Earbuds Pro',
                price: 79.99,
                image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8aGVhZHBob25lc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60',
                rating: 4
            },
            {
                name: 'Smartphone Stand',
                price: 19.99,
                image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGhvbmUlMjBzdGFuZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60',
                rating: 3
            },
            {
                name: 'Desk Lamp',
                price: 39.99,
                image: 'https://images.unsplash.com/photo-1580477667995-2b94f01c9516?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGVzayUyMGxhbXB8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60',
                rating: 5
            },
            {
                name: 'Yoga Mat',
                price: 29.99,
                image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8eW9nYSUyMG1hdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60',
                rating: 4
            },
            {
                name: 'Coffee Mug',
                price: 12.99,
                image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29mZmVlJTIwbXVnfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60',
                rating: 4
            }
        ];
        
        products.forEach((product, index) => {
            const productElement = document.createElement('div');
            productElement.className = 'product-card animate__animated animate__fadeIn';
            productElement.style.animationDelay = `${index * 0.1}s`;
            productElement.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                    <button class="quick-view" title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
                <div class="product-details">
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <button class="add-to-wishlist" title="Add to Wishlist">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            `;
            
            carousel.appendChild(productElement);
        });
    }
    
    // Initialize page
    updateWishlistCount();
    loadRecentlyViewed();
});
document.addEventListener('DOMContentLoaded', function() {
    // Function to update the UI after removing an item
    function handleRemoveItem(item) {
        const productName = item.querySelector('.item-title').textContent;
        
        // Add removal animation
        item.classList.add('removing');
        
        // After animation completes, remove the item
        setTimeout(() => {
            item.remove();
            
            // Show confirmation
            alert(`${productName} has been removed from your wishlist`);
            
            // Update wishlist count (if you have a counter)
            updateWishlistCount(-1);
            
            // Check if wishlist is now empty
            checkEmptyWishlist();
        }, 300); // Match this with your CSS transition duration
    }

    // Function to handle adding to cart
    function handleAddToCart(item) {
        const productName = item.querySelector('.item-title').textContent;
        const priceText = item.querySelector('.current-price').textContent;
        
        // Add animation
        item.classList.add('adding-to-cart');
        
        setTimeout(() => {
            // In a real app, you would add to cart here
            console.log(`Added to cart: ${productName} - ${priceText}`);
            
            // Show confirmation
            alert(`${productName} has been added to your cart`);
            
            // Update cart count (if you have a counter)
            updateCartCount(1);
            
            // Optional: Remove from wishlist after adding to cart
            // item.remove();
            // updateWishlistCount(-1);
            // checkEmptyWishlist();
            
            // Reset animation
            item.classList.remove('adding-to-cart');
        }, 300);
    }

    // Function to update wishlist count
    function updateWishlistCount(change) {
        const wishlistCount = document.querySelector('.wishlist-count');
        if (wishlistCount) {
            const currentCount = parseInt(wishlistCount.textContent) || 0;
            wishlistCount.textContent = currentCount + change;
        }
    }

    // Function to update cart count
    function updateCartCount(change) {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            const currentCount = parseInt(cartCount.textContent) || 0;
            cartCount.textContent = currentCount + change;
        }
    }

    // Function to check if wishlist is empty
    function checkEmptyWishlist() {
        const items = document.querySelectorAll('.wishlist-item');
        const emptyMessage = document.querySelector('.empty-wishlist');
        
        if (items.length === 0 && emptyMessage) {
            emptyMessage.style.display = 'block';
        }
    }

    // Add event listeners to all remove buttons
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const item = this.closest('.wishlist-item');
            handleRemoveItem(item);
        });
    });

    // Add event listeners to all add to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const item = this.closest('.wishlist-item');
            handleAddToCart(item);
        });
    });
});
document.addEventListener('DOMContentLoaded', function() {
    // Quick View Button Functionality
    document.querySelectorAll('.quick-view').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productCard = this.closest('.wishlist-item');
            const productName = productCard.querySelector('.item-title').textContent;
            const productPrice = productCard.querySelector('.current-price').textContent;
            const productImage = productCard.querySelector('.image-slider img.active').src;
            
            // In a real implementation, you would show a modal here
            console.log('Quick View:', productName, productPrice);
            
            // For demonstration, we'll show an alert
            alert(`Quick View:\n${productName}\nPrice: ${productPrice}`);
            
            // Alternatively, you could open a modal:
            // openQuickViewModal({
            //     name: productName,
            //     price: productPrice,
            //     image: productImage
            // });
        });
    });

    // Move to Cart Button Functionality
    document.querySelectorAll('.move-to-cart').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productCard = this.closest('.wishlist-item');
            const productName = productCard.querySelector('.item-title').textContent;
            const productPrice = productCard.querySelector('.current-price').textContent;
            
            // Add animation
            productCard.classList.add('moving-to-cart');
            
            setTimeout(() => {
                // 1. Add to cart (in a real app, you would update your cart state)
                console.log('Moved to cart:', productName, productPrice);
                
                // 2. Update cart count in header
                updateCartCount(1);
                
                // 3. Remove from wishlist
                productCard.remove();
                updateWishlistCount(-1);
                
                // 4. Show confirmation
                showNotification(`${productName} moved to cart`);
                
                // 5. Check if wishlist is now empty
                checkEmptyWishlist();
            }, 300); // Match this duration with your CSS transition
        });
    });

    // Helper function to update cart count
    function updateCartCount(change) {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            const currentCount = parseInt(cartCount.textContent) || 0;
            cartCount.textContent = currentCount + change;
            
            // Add visual feedback
            cartCount.classList.add('updated');
            setTimeout(() => cartCount.classList.remove('updated'), 500);
        }
    }

    // Helper function to update wishlist count
    function updateWishlistCount(change) {
        const wishlistCount = document.querySelector('.wishlist-count');
        if (wishlistCount) {
            const currentCount = parseInt(wishlistCount.textContent) || 0;
            wishlistCount.textContent = currentCount + change;
            
            // Add visual feedback
            wishlistCount.classList.add('updated');
            setTimeout(() => wishlistCount.classList.remove('updated'), 500);
        }
    }

    // Helper function to show notifications
    function showNotification(message) {
        // In a real app, use your notification system
        console.log('Notification:', message);
        alert(message); // Simple fallback
        
        // Example for a proper notification:
        // const notification = document.createElement('div');
        // notification.className = 'notification';
        // notification.textContent = message;
        // document.body.appendChild(notification);
        // setTimeout(() => notification.remove(), 3000);
    }

    // Helper function to check empty wishlist
    function checkEmptyWishlist() {
        const items = document.querySelectorAll('.wishlist-item');
        const emptyMessage = document.querySelector('.empty-wishlist');
        
        if (items.length === 0 && emptyMessage) {
            emptyMessage.style.display = 'block';
        }
    }
});

