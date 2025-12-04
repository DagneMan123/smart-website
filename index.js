// Main JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize sliders
    initHeroSlider();
    initTestimonialSlider();
    
    // Initialize countdown timer
    initDealCountdown();
    
    // Back to top button
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({top: 0, behavior: 'smooth'});
    });
    
    // Tab functionality for featured products
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            // Filter products based on tab
            filterProducts(this.dataset.tab);
        });
    });
    
    // Quick view modal
    const quickViewButtons = document.querySelectorAll('.quick-view');
    quickViewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.dataset.product;
            openQuickView(productId);
        });
    });
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            // In a real implementation, you would send this to your backend
            alert(`Thank you for subscribing with ${email}`);
            this.reset();
        });
    }
    
    // Mobile menu toggle
    const mobileMenuToggle = document.createElement('button');
    mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    mobileMenuToggle.classList.add('mobile-menu-toggle');
    document.querySelector('.header-container').appendChild(mobileMenuToggle);
    
    mobileMenuToggle.addEventListener('click', function() {
        document.querySelector('.nav-menu').classList.toggle('show');
    });
});

function initHeroSlider() {
    // Hero slider implementation
    const slider = document.querySelector('.hero-slider .slider-wrapper');
    const slides = document.querySelectorAll('.hero-slider .slide');
    const dots = document.querySelectorAll('.hero-slider .dot');
    const prevBtn = document.querySelector('.hero-slider .prev-slide');
    const nextBtn = document.querySelector('.hero-slider .next-slide');
    
    let currentIndex = 0;
    const slideCount = slides.length;
    
    function updateSlider() {
        slider.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
    
    function nextSlide() {
        currentIndex = (currentIndex + 1) % slideCount;
        updateSlider();
    }
    
    function prevSlide() {
        currentIndex = (currentIndex - 1 + slideCount) % slideCount;
        updateSlider();
    }
    
    // Auto-rotate slides
    let slideInterval = setInterval(nextSlide, 5000);
    
    // Pause on hover
    slider.parentElement.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });
    
    slider.parentElement.addEventListener('mouseleave', () => {
        slideInterval = setInterval(nextSlide, 5000);
    });
    
    // Navigation buttons
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateSlider();
        });
    });
}

function initTestimonialSlider() {
    // Testimonial slider implementation
    const slider = document.querySelector('.testimonials-slider');
    const testimonials = document.querySelectorAll('.testimonial');
    const prevBtn = document.querySelector('.prev-testimonial');
    const nextBtn = document.querySelector('.next-testimonial');
    
    let currentIndex = 0;
    const testimonialCount = testimonials.length;
    
    function updateTestimonial() {
        slider.style.transform = `translateX(-${currentIndex * 100}%)`;
    }
    
    function nextTestimonial() {
        currentIndex = (currentIndex + 1) % testimonialCount;
        updateTestimonial();
    }
    
    function prevTestimonial() {
        currentIndex = (currentIndex - 1 + testimonialCount) % testimonialCount;
        updateTestimonial();
    }
    
    // Navigation buttons
    nextBtn.addEventListener('click', nextTestimonial);
    prevBtn.addEventListener('click', prevTestimonial);
}

function initDealCountdown() {
    // Set the date we're counting down to (24 hours from now)
    const countDownDate = new Date();
    countDownDate.setHours(countDownDate.getHours() + 24);
    
    // Update the count down every 1 second
    const x = setInterval(function() {
        // Get today's date and time
        const now = new Date().getTime();
        
        // Find the distance between now and the count down date
        const distance = countDownDate - now;
        
        // Time calculations for hours, minutes and seconds
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Display the result
        document.getElementById("hours").textContent = hours.toString().padStart(2, '0');
        document.getElementById("minutes").textContent = minutes.toString().padStart(2, '0');
        document.getElementById("seconds").textContent = seconds.toString().padStart(2, '0');
        
        // If the count down is finished, reset it
        if (distance < 0) {
            clearInterval(x);
            // Reset for another 24 hours
            initDealCountdown();
        }
    }, 1000);
}

function filterProducts(category) {
    // In a real implementation, this would filter the products
    console.log(`Filtering by ${category}`);
    // You would typically make an AJAX request here to get filtered products
    // and then update the products grid with the new data
}

function openQuickView(productId) {
    // In a real implementation, this would fetch product details
    const modal = document.getElementById('quickViewModal');
    const modalContent = modal.querySelector('.modal-content');
    
    // Show loading state
    modalContent.innerHTML = '<div class="loading">Loading product details...</div>';
    modal.classList.add('show');
    
    // Simulate loading product data (in a real app, this would be an AJAX call)
    setTimeout(() => {
        modalContent.innerHTML = `
            <div class="quick-view-content">
                <div class="quick-view-images">
                    <img src="images/products/product-${productId}-large.jpg" alt="Product ${productId}">
                </div>
                <div class="quick-view-details">
                    <h2>Product ${productId} Details</h2>
                    <div class="price">$${(199 + productId * 50).toFixed(2)}</div>
                    <div class="rating">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star-half-alt"></i>
                        <span>(42 reviews)</span>
                    </div>
                    <p>Detailed product description would go here with all specifications and features. This product is part of our premium collection and comes with a 2-year warranty.</p>
                    <div class="product-options">
                        <div class="option">
                            <label>Color:</label>
                            <select>
                                <option>Black</option>
                                <option>White</option>
                                <option>Silver</option>
                            </select>
                        </div>
                        <div class="option">
                            <label>Size:</label>
                            <select>
                                <option>Small</option>
                                <option>Medium</option>
                                <option>Large</option>
                            </select>
                        </div>
                        <div class="option">
                            <label>Quantity:</label>
                            <input type="number" value="1" min="1">
                        </div>
                    </div>
                    <button class="btn btn-primary">Add to Cart</button>
                    <button class="btn btn-secondary">Add to Wishlist</button>
                </div>
            </div>
        `;
    }, 500);
    
    // Close modal when clicking the close button
    modal.querySelector('.modal-close').addEventListener('click', () => {
        modal.classList.remove('show');
    });
}

// Close modal when clicking outside content
window.addEventListener('click', function(event) {
    const modal = document.getElementById('quickViewModal');
    if (event.target === modal) {
        modal.classList.remove('show');
    }
});

// Add to cart functionality
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('add-to-cart') || e.target.closest('.add-to-cart')) {
        const productCard = e.target.closest('.product-card');
        const productName = productCard.querySelector('.product-title').textContent;
        const productPrice = productCard.querySelector('.current-price').textContent;
        
        // In a real implementation, you would add to cart storage/API
        alert(`Added to cart: ${productName} - ${productPrice}`);
        
        // Update cart count
        const cartCount = document.querySelector('.cart-dropdown .badge');
        if (cartCount) {
            const currentCount = parseInt(cartCount.textContent) || 0;
            cartCount.textContent = currentCount + 1;
        }
    }
});