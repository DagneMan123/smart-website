const navLinks = document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

menuOpenButton.addEventListener("click", () => {
  // Toggle mobile menu visibility
  document.body.classList.toggle("show-mobile-menu");
});

menuCloseButton.addEventListener("click", () => menuOpenButton.click());
navLinks.forEach(link =>{
link.addEventListener("click", () =>  menuOpenButton.click());
});

const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,



  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  //Responnsive breakpoints
  breakpoints: {
    0:{
      slidesPerView: 1
    },
    768:{
      slidesPerView: 2
    },
    1024:{
      slidesPerView: 3
    }
    
  }
});
// Get all social links
const socialLinks = document.querySelectorAll('.social-link');

// Add click event listeners to each social link
socialLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault(); // Prevent default anchor behavior
    
    // Determine which platform was clicked
    const icon = this.querySelector('i');
    let url;
    
    if (icon.classList.contains('fa-facebook')) {
      url = 'https://www.facebook.com/yourcoffeeshop';
    } else if (icon.classList.contains('fa-instagram')) {
      url = 'https://www.instagram.com/yourcoffeeshop';
    } else if (icon.classList.contains('fa-x-twitter')) {
      url = 'https://twitter.com/yourcoffeeshop';
    }
    
    // Open the URL in a new tab if it was determined
    if (url) {
      window.open(url, '_blank');
    }
  });
});

// Contact Section Functionality
document.addEventListener('DOMContentLoaded', function() {
  // Make contact info interactive
  const contactInfos = document.querySelectorAll('.contact-info-list li');
  
  contactInfos.forEach(info => {
    const icon = info.querySelector('i');
    const text = info.querySelector('p').textContent.trim();
    
    // Make email clickable
    if (icon.classList.contains('fa-envelope')) {
      info.style.cursor = 'pointer';
      info.addEventListener('click', function() {
        window.location.href = `mailto:${text}`;
      });
    }
    
    // Make phone number clickable
    if (icon.classList.contains('fa-phone')) {
      info.style.cursor = 'pointer';
      info.addEventListener('click', function() {
        const phoneNumber = text.replace(/\D/g, '');
        window.location.href = `tel:${phoneNumber}`;
      });
    }
    
    // Make website clickable
    if (icon.classList.contains('fa-globe')) {
      info.style.cursor = 'pointer';
      info.addEventListener('click', function() {
        let url = text.startsWith('www.') ? `https://${text}` : text;
        window.open(url, '_blank');
      });
    }
    
    // Make address clickable (opens Google Maps)
    if (icon.classList.contains('fa-location-crosshairs')) {
      info.style.cursor = 'pointer';
      info.addEventListener('click', function() {
        const address = encodeURIComponent(text);
        window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
      });
    }
  });

  // Form submission handling
  const contactForm = document.querySelector('.contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form values
      const name = this.querySelector('input[type="text"]').value;
      const email = this.querySelector('input[type="email"]').value;
      const message = this.querySelector('textarea').value;
      
      // Basic validation
      if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
      }
      
      // Here you would typically send the data to a server
      // For demonstration, we'll just log it and show a success message
      console.log('Form submitted:', { name, email, message });
      
      // Show success message
      alert('Thank you for your message! We will get back to you soon.');
      
      // Reset form
      this.reset();
      
      // In a real implementation, you would use fetch() to send to a backend:
      /*
      fetch('your-backend-endpoint', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, message }),
      })
      .then(response => response.json())
      .then(data => {
        alert('Message sent successfully!');
        this.reset();
      })
      .catch(error => {
        console.error('Error:', error);
        alert('There was an error sending your message.');
      });
      */
    });
  }
});
document.addEventListener('DOMContentLoaded', function() {
  // ===== Mobile Menu Toggle =====
  const menuOpenBtn = document.getElementById('menu-open-button');
  const menuCloseBtn = document.getElementById('menu-close-button');
  const navMenu = document.querySelector('.nav-menu');

  if (menuOpenBtn && menuCloseBtn && navMenu) {
    menuOpenBtn.addEventListener('click', () => {
      navMenu.classList.add('active');
    });

    menuCloseBtn.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  }

  // ===== Smooth Scrolling for All Navigation Links =====
  document.querySelectorAll('.nav-link, .order-now, .contact-us').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Close mobile menu if open
      if (navMenu) navMenu.classList.remove('active');
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      // Special case for Home (scroll to top)
      if (targetId === '#home') {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
        return;
      }
      
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        
        // Update URL hash without jumping
        if (history.pushState) {
          history.pushState(null, null, targetId);
        } else {
          location.hash = targetId;
        }
      }
    });
  });

  // ===== Testimonials Slider =====
  const testimonialSwiper = new Swiper('.testimonials-section .swiper', {
    loop: true,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
  });

  // ===== Social Links =====
  const socialLinks = document.querySelectorAll('.social-link');
  socialLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const icon = this.querySelector('i');
      let url;
      
      if (icon.classList.contains('fa-facebook')) {
        url = 'https://www.facebook.com/yourcoffeeshop';
      } else if (icon.classList.contains('fa-instagram')) {
        url = 'https://www.instagram.com/yourcoffeeshop';
      } else if (icon.classList.contains('fa-x-twitter')) {
        url = 'https://twitter.com/yourcoffeeshop';
      }
      
      if (url) window.open(url, '_blank');
    });
  });

  // ===== Contact Form Submission =====
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form values
      const name = this.querySelector('input[type="text"]').value;
      const email = this.querySelector('input[type="email"]').value;
      const message = this.querySelector('textarea').value;
      
      // Basic validation
      if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
      }
      
      // Here you would typically send the data to a server
      console.log('Form submitted:', { name, email, message });
      alert('Thank you for your message! We will get back to you soon.');
      this.reset();
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  // Add click handlers to both buttons
  document.querySelector('.order-now')?.addEventListener('click', (e) => {
    e.preventDefault();
    smoothScroll('#menu');
    // Optional: Add visual feedback
    e.target.classList.add('active');
    setTimeout(() => e.target.classList.remove('active'), 300);
  });

  document.querySelector('.contact-us')?.addEventListener('click', (e) => {
    e.preventDefault();
    smoothScroll('#contact');
    // Optional: Focus on first form field
    document.querySelector('#contact input')?.focus();
  });

  // Smooth scroll function
  function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100, // Adjust offset as needed
        behavior: 'smooth'
      });
    }
  }
});



