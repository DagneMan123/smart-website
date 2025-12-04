document.addEventListener('DOMContentLoaded', function() {
    // Sample deal data
    const dealsData = [
        {
            id: 1,
            title: "Wireless Bluetooth Headphones with Mic",
            image: "https://i.rtings.com/assets/pages/8U3BTJO2/best-wireless-bluetooth-headphones-20230906-medium.jpg?format=auto",
            currentPrice: 59.99,
            originalPrice: 99.99,
            discount: "40% OFF",
            rating: 4.5,
            category: "electronics",
            badge: "Hot"
        },
        {
            id: 2,
            title: "Men's Running Shoes - Lightweight & Comfortable",
            image: "https://d1nymbkeomeoqg.cloudfront.net/photos/28/73/408849_7358_XL.jpg",
            currentPrice: 45.50,
            originalPrice: 75.00,
            discount: "39% OFF",
            rating: 4.2,
            category: "fashion",
            badge: "Bestseller"
        },
        {
            id: 3,
            title: "Air Fryer - 5.5L Digital with 8 Presets",
            image: "https://f.nooncdn.com/p/pnsku/N53047434A/45/_/1750747034/0d192a0c-e768-4141-84ae-cdd17f12dee4.jpg?width=1200",
            currentPrice: 89.99,
            originalPrice: 129.99,
            discount: "31% OFF",
            rating: 4.7,
            category: "home",
            badge: "Limited"
        },
        {
            id: 4,
            title: "Smart Watch with Fitness Tracker",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF-V9nqB1GRyHHMuZ_RcZn8GtgQQ3Zf1xdKw&s",
            currentPrice: 79.99,
            originalPrice: 119.99,
            discount: "33% OFF",
            rating: 4.3,
            category: "electronics",
            badge: "New"
        },
        {
            id: 5,
            title: "Women's Summer Dress - Floral Print",
            image: "https://images-cdn.ubuy.qa/643f3ade2a8c557a0862313b-women-summer-short-sleeve-flower-pattern.jpg",
            currentPrice: 29.99,
            originalPrice: 49.99,
            discount: "40% OFF",
            rating: 4.0,
            category: "fashion",
            badge: "Trending"
        },
        {
            id: 6,
            title: "Non-Stick Cookware Set - 10 Piece",
            image: "https://farberwarecookware.com/cdn/shop/files/Square-13548_FBW_FSI_10PcSet_Glam_Yellow_MIL_crop.jpg?v=1695914531",
            currentPrice: 129.99,
            originalPrice: 199.99,
            discount: "35% OFF",
            rating: 4.6,
            category: "home",
            badge: "Deal"
        },
        {
            id: 7,
            title: "Wireless Charging Pad - Fast Qi Charger",
            image: "https://m.media-amazon.com/images/I/61PIwLVZ+NL._UF1000,1000_QL80_.jpg",
            currentPrice: 19.99,
            originalPrice: 29.99,
            discount: "33% OFF",
            rating: 4.1,
            category: "electronics",
            badge: "Sale"
        },
        {
            id: 8,
            title: "Men's Casual Shirt - Slim Fit",
            image: "https://i.ebayimg.com/images/g/iDgAAOSw81ZnjgBV/s-l1200.jpg",
            currentPrice: 24.99,
            originalPrice: 39.99,
            discount: "38% OFF",
            rating: 4.0,
            category: "fashion",
            badge: "Popular"
        }
    ];

    // DOM Elements
    const dealsTrack = document.querySelector('.deals-track');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const tabButtons = document.querySelectorAll('.tab-btn');
    const countdownElement = document.getElementById('countdown');

    // Initialize deals
    function renderDeals(deals) {
        dealsTrack.innerHTML = '';
        
        deals.forEach(deal => {
            const dealItem = document.createElement('div');
            dealItem.className = 'deal-item';
            dealItem.dataset.category = deal.category;
            
            dealItem.innerHTML = `
                <span class="deal-badge">${deal.badge}</span>
                <img src="${deal.image}" alt="${deal.title}" class="deal-image">
                <div class="deal-info">
                    <h3 class="deal-title">${deal.title}</h3>
                    <div class="deal-price">
                        <span class="current-price">$${deal.currentPrice.toFixed(2)}</span>
                        <span class="original-price">$${deal.originalPrice.toFixed(2)}</span>
                        <span class="discount">${deal.discount}</span>
                    </div>
                    <div class="deal-rating">
                        ${getStarRating(deal.rating)}
                    </div>
                    <button class="add-to-cart">Add to Cart</button>
                </div>
            `;
            
            dealsTrack.appendChild(dealItem);
        });
    }

    // Star rating helper function
    function getStarRating(rating) {
        let stars = '';
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        
        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star"></i>';
        }
        
        if (hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        }
        
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        for (let i = 0; i < emptyStars; i++) {
            stars += '<i class="far fa-star"></i>';
        }
        
        return stars;
    }

    // Filter deals by category
    function filterDeals(category) {
        if (category === 'all') {
            renderDeals(dealsData);
        } else {
            const filteredDeals = dealsData.filter(deal => deal.category === category);
            renderDeals(filteredDeals);
        }
    }

    // Navigation buttons
    let scrollAmount = 0;
    const scrollStep = 240; // Adjust based on your item width + gap
    
    nextBtn.addEventListener('click', () => {
        scrollAmount += scrollStep;
        if (scrollAmount > dealsTrack.scrollWidth - dealsTrack.clientWidth) {
            scrollAmount = dealsTrack.scrollWidth - dealsTrack.clientWidth;
        }
        dealsTrack.scrollTo({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });
    
    prevBtn.addEventListener('click', () => {
        scrollAmount -= scrollStep;
        if (scrollAmount < 0) {
            scrollAmount = 0;
        }
        dealsTrack.scrollTo({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });

    // Tab filtering
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            filterDeals(button.dataset.category);
        });
    });

    // Countdown timer
    function updateCountdown() {
        const now = new Date();
        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);
        
        const diff = endOfDay - now;
        
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        countdownElement.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    setInterval(updateCountdown, 1000);
    updateCountdown();

    // Initialize with all deals
    renderDeals(dealsData);
});