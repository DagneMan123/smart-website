document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.add('active');
    });
    
    mobileMenuClose.addEventListener('click', function() {
        mobileMenu.classList.remove('active');
    });
    
    // Close mobile menu when clicking on a link
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu a');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
        });
    });
    
    // Sticky Header
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Back to Top Button
    const backToTopBtn = document.querySelector('.back-to-top');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Vehicle Data
    const vehicles = [
        {
            id: 1,
            name: 'Toyota Corolla',
            type: 'economy',
            price: 45,
            seats: 5,
            transmission: 'Automatic',
            fuel: 'Hybrid',
            image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
            features: ['Bluetooth', 'Air Conditioning', 'Backup Camera', 'Keyless Entry']
        },
        {
            id: 2,
            name: 'BMW 5 Series',
            type: 'luxury',
            price: 120,
            seats: 5,
            transmission: 'Automatic',
            fuel: 'Premium',
            image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
            features: ['Leather Seats', 'Navigation', 'Heated Seats', 'Sunroof', 'Premium Sound']
        },
        {
            id: 3,
            name: 'Ford Explorer',
            type: 'suv',
            price: 85,
            seats: 7,
            transmission: 'Automatic',
            fuel: 'Regular',
            image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
            features: ['Third Row Seating', 'All-Wheel Drive', 'Apple CarPlay', 'Blind Spot Monitoring']
        },
        {
            id: 4,
            name: 'Honda Civic',
            type: 'compact',
            price: 50,
            seats: 5,
            transmission: 'Automatic',
            fuel: 'Regular',
            image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1064&q=80',
            features: ['Apple CarPlay', 'Android Auto', 'Lane Keeping Assist', 'Adaptive Cruise Control']
        },
        {
            id: 5,
            name: 'Porsche 911',
            type: 'sports',
            price: 250,
            seats: 2,
            transmission: 'Automatic',
            fuel: 'Premium',
            image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1064&q=80',
            features: ['Sport Mode', 'Premium Sound', 'Performance Tires', 'Rear Wheel Drive']
        },
        {
            id: 6,
            name: 'Chrysler Pacifica',
            type: 'minivan',
            price: 75,
            seats: 8,
            transmission: 'Automatic',
            fuel: 'Regular',
            image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
            features: ['Stow-n-Go Seating', 'Dual Screen Entertainment', 'Hands-Free Sliding Doors', 'Tri-Zone Climate Control']
        }
    ];
    
    // Filter Vehicles
    const vehicleGrid = document.querySelector('.vehicle-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    function displayVehicles(filter = 'all') {
        vehicleGrid.innerHTML = '';
        
        const filteredVehicles = filter === 'all' 
            ? vehicles 
            : vehicles.filter(vehicle => vehicle.type === filter);
        
        filteredVehicles.forEach(vehicle => {
            const vehicleCard = document.createElement('div');
            vehicleCard.className = 'vehicle-card';
            vehicleCard.dataset.id = vehicle.id;
            
            vehicleCard.innerHTML = `
                <div class="vehicle-image">
                    <img src="${vehicle.image}" alt="${vehicle.name}">
                </div>
                <div class="vehicle-info">
                    <h3>${vehicle.name}</h3>
                    <div class="vehicle-meta">
                        <span><i class="fas fa-users"></i> ${vehicle.seats} seats</span>
                        <span><i class="fas fa-gas-pump"></i> ${vehicle.fuel}</span>
                        <span><i class="fas fa-cog"></i> ${vehicle.transmission}</span>
                    </div>
                    <div class="vehicle-price">
                        <div class="price">$${vehicle.price}<span>/day</span></div>
                        <button class="btn primary">Book Now</button>
                    </div>
                </div>
            `;
            
            vehicleGrid.appendChild(vehicleCard);
        });
        
        // Add event listeners to book buttons
        document.querySelectorAll('.vehicle-card .btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const vehicleId = parseInt(this.closest('.vehicle-card').dataset.id);
                const vehicle = vehicles.find(v => v.id === vehicleId);
                openVehicleModal(vehicle);
            });
        });
    }
    
    // Initialize with all vehicles
    displayVehicles();
    
    // Filter buttons event listeners
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const filter = this.dataset.filter;
            displayVehicles(filter);
        });
    });
    
    // Testimonial Slider
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    let currentSlide = 0;
    
    function showSlide(index) {
        testimonialSlides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        testimonialSlides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % testimonialSlides.length;
        showSlide(currentSlide);
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + testimonialSlides.length) % testimonialSlides.length;
        showSlide(currentSlide);
    }
    
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            showSlide(index);
        });
    });
    
    // Auto slide change every 5 seconds
    setInterval(nextSlide, 5000);
    
    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            this.classList.toggle('active');
            const answer = this.nextElementSibling;
            
            if (this.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = '0';
            }
        });
    });
    
    // Vehicle Modal
    const vehicleModal = document.getElementById('vehicleModal');
    const modalClose = document.querySelector('.modal-close');
    
    function openVehicleModal(vehicle) {
        const modalBody = document.querySelector('.modal-body');
        
        modalBody.innerHTML = `
            <div class="vehicle-modal-content">
                <div class="vehicle-modal-image">
                    <img src="${vehicle.image}" alt="${vehicle.name}">
                </div>
                <div class="vehicle-modal-info">
                    <h2>${vehicle.name}</h2>
                    <div class="vehicle-modal-price">$${vehicle.price}<span>/day</span></div>
                    
                    <div class="vehicle-modal-features">
                        <div><i class="fas fa-users"></i> ${vehicle.seats} Seats</div>
                        <div><i class="fas fa-gas-pump"></i> ${vehicle.fuel} Fuel</div>
                        <div><i class="fas fa-cog"></i> ${vehicle.transmission}</div>
                        <div><i class="fas fa-car"></i> ${vehicle.type.charAt(0).toUpperCase() + vehicle.type.slice(1)}</div>
                    </div>
                    
                    <h3>Features</h3>
                    <ul class="features-list">
                        ${vehicle.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                    </ul>
                    
                    <form class="vehicle-modal-form">
                        <div class="form-group">
                            <label for="modal-pickup-date">Pickup Date</label>
                            <input type="date" id="modal-pickup-date" required>
                        </div>
                        <div class="form-group">
                            <label for="modal-return-date">Return Date</label>
                            <input type="date" id="modal-return-date" required>
                        </div>
                        <button type="submit" class="btn primary">Book This Vehicle</button>
                    </form>
                </div>
            </div>
        `;
        
        // Add event listener to the form in the modal
        document.querySelector('.vehicle-modal-form')?.addEventListener('submit', function(e) {
            e.preventDefault();
            vehicleModal.classList.remove('active');
            showSuccessModal(`Your booking request for the ${vehicle.name} has been received. We'll contact you shortly to confirm your reservation.`);
        });
        
        vehicleModal.classList.add('active');
    }
    
    // Close modal when clicking the close button
    modalClose.addEventListener('click', function() {
        vehicleModal.classList.remove('active');
    });
    
    // Close modal when clicking outside the modal content
    vehicleModal.addEventListener('click', function(e) {
        if (e.target === vehicleModal) {
            vehicleModal.classList.remove('active');
        }
    });
    
    // Success Modal
    const successModal = document.getElementById('successModal');
    const successModalClose = document.getElementById('successModalClose');
    
    function showSuccessModal(message) {
        document.getElementById('successMessage').textContent = message;
        successModal.classList.add('active');
    }
    
    successModalClose.addEventListener('click', function() {
        successModal.classList.remove('active');
    });
    
    successModal.addEventListener('click', function(e) {
        if (e.target === successModal) {
            successModal.classList.remove('active');
        }
    });
    
    // Form Submissions
    document.getElementById('bookingForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        showSuccessModal("Thank you for your booking request! We've found available vehicles matching your criteria and will contact you shortly to confirm your reservation.");
    });
    
    document.getElementById('contactForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        showSuccessModal("Thank you for your message! Our team will get back to you within 24 hours.");
        this.reset();
    });
    
    document.getElementById('newsletterForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        showSuccessModal("Thank you for subscribing to our newsletter! You'll receive our latest deals and offers in your inbox.");
        this.reset();
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Set minimum date for booking forms to today
    const today = new Date().toISOString().split('T')[0];
    document.querySelectorAll('input[type="date"]').forEach(input => {
        input.min = today;
    });
    
    // Initialize date inputs for booking form
    const pickupDateInput = document.getElementById('pickup-date');
    const returnDateInput = document.getElementById('return-date');
    
    if (pickupDateInput && returnDateInput) {
        pickupDateInput.addEventListener('change', function() {
            returnDateInput.min = this.value;
            
            // If return date is before pickup date, reset it
            if (returnDateInput.value && returnDateInput.value < this.value) {
                returnDateInput.value = '';
            }
        });
    }
});