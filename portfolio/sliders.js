/**
 * MegaShop Sliders - Handles all slider functionality for the e-commerce site
 * Includes: Hero banner slider, testimonial slider, and product carousels
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all sliders when DOM is fully loaded
    initHeroSlider();
    initTestimonialSlider();
    initProductCarousels();
    
    // Set up event listeners for slider controls
    setupSliderControls();
});

/**
 * Initialize the hero banner slider
 */
function initHeroSlider() {
    const heroSlider = document.querySelector('.hero-slider');
    if (!heroSlider) return;

    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.hero-indicator');
    const prevBtn = document.querySelector('.hero-prev');
    const nextBtn = document.querySelector('.hero-next');
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    
    // Show first slide by default
    showSlide(currentSlide);
    
    // Auto-rotate slides every 5 seconds
    let slideInterval = setInterval(nextSlide, 5000);
    
    // Pause auto-rotation when user interacts with slider
    heroSlider.addEventListener('mouseenter', () => clearInterval(slideInterval));
    heroSlider.addEventListener('mouseleave', () => {
        slideInterval = setInterval(nextSlide, 5000);
    });
    
    /**
     * Show specific slide
     * @param {number} index - Slide index to show
     */
    function showSlide(index) {
        // Validate index
        if (index >= totalSlides) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = totalSlides - 1;
        } else {
            currentSlide = index;
        }
        
        // Hide all slides
        slides.forEach(slide => {
            slide.classList.remove('hero-slide-active');
        });
        
        // Show current slide
        slides[currentSlide].classList.add('hero-slide-active');
        
        // Update indicators
        indicators.forEach(indicator => {
            indicator.classList.remove('hero-indicator-active');
        });
        indicators[currentSlide].classList.add('hero-indicator-active');
    }
    
    /**
     * Go to next slide
     */
    function nextSlide() {
        showSlide(currentSlide + 1);
    }
    
    /**
     * Go to previous slide
     */
    function prevSlide() {
        showSlide(currentSlide - 1);
    }
    
    // Add click handlers for navigation buttons
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    
    // Add click handlers for indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => showSlide(index));
    });
}

/**
 * Initialize the testimonial slider
 */
function initTestimonialSlider() {
    const testimonialSlider = document.querySelector('.testimonial-slider');
    if (!testimonialSlider) return;
    
    const testimonials = testimonialSlider.querySelectorAll('.testimonial-slide');
    const prevBtn = testimonialSlider.querySelector('.testimonial-prev');
    const nextBtn = testimonialSlider.querySelector('.testimonial-next');
    const indicators = testimonialSlider.querySelectorAll('.testimonial-indicator');
    
    let currentTestimonial = 0;
    const totalTestimonials = testimonials.length;
    
    // Show first testimonial by default
    showTestimonial(currentTestimonial);
    
    /**
     * Show specific testimonial
     * @param {number} index - Testimonial index to show
     */
    function showTestimonial(index) {
        // Validate index
        if (index >= totalTestimonials) {
            currentTestimonial = 0;
        } else if (index < 0) {
            currentTestimonial = totalTestimonials - 1;
        } else {
            currentTestimonial = index;
        }
        
        // Hide all testimonials
        testimonials.forEach(testimonial => {
            testimonial.style.display = 'none';
        });
        
        // Show current testimonial
        testimonials[currentTestimonial].style.display = 'block';
        
        // Update indicators
        if (indicators.length > 0) {
            indicators.forEach(indicator => {
                indicator.classList.remove('testimonial-indicator-active');
            });
            indicators[currentTestimonial].classList.add('testimonial-indicator-active');
        }
    }
    
    /**
     * Go to next testimonial
     */
    function nextTestimonial() {
        showTestimonial(currentTestimonial + 1);
    }
    
    /**
     * Go to previous testimonial
     */
    function prevTestimonial() {
        showTestimonial(currentTestimonial - 1);
    }
    
    // Add click handlers for navigation buttons
    if (nextBtn) nextBtn.addEventListener('click', nextTestimonial);
    if (prevBtn) prevBtn.addEventListener('click', prevTestimonial);
    
    // Add click handlers for indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => showTestimonial(index));
    });
    
    // Auto-rotate testimonials every 7 seconds
    setInterval(nextTestimonial, 7000);
}

/**
 * Initialize product carousels
 */
function initProductCarousels() {
    const productCarousels = document.querySelectorAll('.product-carousel');
    
    productCarousels.forEach(carousel => {
        const products = carousel.querySelectorAll('.product-card');
        const prevBtn = carousel.querySelector('.carousel-prev');
        const nextBtn = carousel.querySelector('.carousel-next');
        
        let currentProductIndex = 0;
        const productsPerSlide = getProductsPerSlide();
        const totalSlides = Math.ceil(products.length / productsPerSlide);
        
        // Show first set of products
        showProducts(currentProductIndex);
        
        /**
         * Calculate how many products to show per slide based on screen width
         */
        function getProductsPerSlide() {
            if (window.innerWidth >= 1200) return 4; // Large screens
            if (window.innerWidth >= 768) return 3;  // Medium screens
            if (window.innerWidth >= 480) return 2;  // Small screens
            return 1;                                // Extra small screens
        }
        
        /**
         * Show specific set of products
         * @param {number} slideIndex - Slide index to show
         */
        function showProducts(slideIndex) {
            // Validate index
            if (slideIndex >= totalSlides) {
                currentProductIndex = 0;
            } else if (slideIndex < 0) {
                currentProductIndex = totalSlides - 1;
            } else {
                currentProductIndex = slideIndex;
            }
            
            // Hide all products
            products.forEach(product => {
                product.style.display = 'none';
            });
            
            // Show current set of products
            const startIndex = currentProductIndex * productsPerSlide;
            const endIndex = startIndex + productsPerSlide;
            
            for (let i = startIndex; i < endIndex && i < products.length; i++) {
                products[i].style.display = 'block';
            }
        }
        
        /**
         * Go to next set of products
         */
        function nextProducts() {
            showProducts(currentProductIndex + 1);
        }
        
        /**
         * Go to previous set of products
         */
        function prevProducts() {
            showProducts(currentProductIndex - 1);
        }
        
        // Add click handlers for navigation buttons
        if (nextBtn) nextBtn.addEventListener('click', nextProducts);
        if (prevBtn) prevBtn.addEventListener('click', prevProducts);
        
        // Update on window resize
        window.addEventListener('resize', () => {
            const newProductsPerSlide = getProductsPerSlide();
            if (newProductsPerSlide !== productsPerSlide) {
                showProducts(currentProductIndex);
            }
        });
    });
}

/**
 * Set up event listeners for slider controls
 */
function setupSliderControls() {
    // Tab controls for featured products section
    const tabButtons = document.querySelectorAll('.section-tabs .tab-button');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            tabButtons.forEach(btn => {
                btn.classList.remove('tab-button-active');
            });
            
            // Add active class to clicked button
            this.classList.add('tab-button-active');
            
            // Here you would typically load/filter products based on the tab
            // For example: loadProducts(this.dataset.category);
        });
    });
}

/**
 * Utility function to load products (would typically make an AJAX call)
 * @param {string} category - Product category to load
 */
function loadProducts(category) {
    // In a real implementation, this would make an AJAX request to get products
    console.log(`Loading products for category: ${category}`);
    // Update the product grid with new products
}

