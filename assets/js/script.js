// ===========================
// MOBILE MENU TOGGLE
// ===========================

function initMobileMenu() {
  const mobileMenuButton = document.querySelector('.mobile-menu-button');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
  const mobileMenuLinks = document.querySelectorAll('.mobile-menu .nav-link');

  if (mobileMenuButton) {
    mobileMenuButton.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      mobileMenuOverlay.classList.toggle('open');
    });
  }

  if (mobileMenuOverlay) {
    mobileMenuOverlay.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      mobileMenuOverlay.classList.remove('open');
    });
  }

  // Close menu when clicking on a link
  mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      mobileMenuOverlay.classList.remove('open');
    });
  });
}

// ===========================
// SMOOTH SCROLL
// ===========================

function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      
      // Check if it's a hash link on the same page
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
      // Check if it's a hash link to another page
      else if (href && href.includes('#')) {
        const [page, hash] = href.split('#');
        const currentPage = window.location.pathname;
        
        // If we're on the target page, scroll to section
        if (currentPage.endsWith(page) || (page === '/' && currentPage.endsWith('index.html'))) {
          e.preventDefault();
          const targetElement = document.getElementById(hash);
          if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    });
  });

  // Handle hash on page load
  if (window.location.hash) {
    setTimeout(() => {
      const targetElement = document.getElementById(window.location.hash.substring(1));
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  }
}

// ===========================
// ACCORDION
// ===========================

function initAccordion() {
  const accordionButtons = document.querySelectorAll('.accordion-button');

  accordionButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      const content = button.nextElementSibling;
      const isOpen = content.classList.contains('open');

      // Close all accordions
      document.querySelectorAll('.accordion-content').forEach(item => {
        item.classList.remove('open');
      });

      // Toggle current accordion
      if (!isOpen) {
        content.classList.add('open');
      }
    });
  });
}

// ===========================
// CAROUSEL / SLIDER
// ===========================

function initCarousel() {
  const carouselTrack = document.querySelector('.carousel-track');
  const carouselSlides = document.querySelectorAll('.carousel-slide');
  const prevButton = document.querySelector('.carousel-button.prev');
  const nextButton = document.querySelector('.carousel-button.next');
  const indicators = document.querySelectorAll('.carousel-indicator');

  if (!carouselTrack || carouselSlides.length === 0) return;

  let currentSlide = 0;
  const totalSlides = Math.max(1, carouselSlides.length - 3); // Show 4 at a time

  function updateCarousel() {
    const slideWidth = 25; // 25% for 4 slides
    carouselTrack.style.transform = `translateX(-${currentSlide * slideWidth}%)`;

    // Update indicators
    indicators.forEach((indicator, index) => {
      if (index === currentSlide) {
        indicator.classList.add('active');
      } else {
        indicator.classList.remove('active');
      }
    });
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarousel();
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateCarousel();
  }

  if (nextButton) {
    nextButton.addEventListener('click', nextSlide);
  }

  if (prevButton) {
    prevButton.addEventListener('click', prevSlide);
  }

  // Indicator clicks
  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      currentSlide = index;
      updateCarousel();
    });
  });

  // Auto-slide every 3 seconds
  let autoSlideInterval = setInterval(nextSlide, 3000);

  // Pause auto-slide on hover
  if (carouselTrack) {
    carouselTrack.addEventListener('mouseenter', () => {
      clearInterval(autoSlideInterval);
    });

    carouselTrack.addEventListener('mouseleave', () => {
      autoSlideInterval = setInterval(nextSlide, 3000);
    });
  }
}

// ===========================
// SCROLL ANIMATIONS (FADE-IN)
// ===========================

function initScrollAnimations() {
  const fadeElements = document.querySelectorAll('.fade-in');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  fadeElements.forEach(element => {
    observer.observe(element);
  });
}

// ===========================
// NEWSLETTER FORM
// ===========================

function initNewsletterForm() {
  const form = document.querySelector('.newsletter-form');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = form.querySelector('input[type="email"]');
      const email = emailInput.value;

      // Simple validation
      if (email && email.includes('@')) {
        alert('Thank you for subscribing! We\'ll keep you updated with our latest design insights.');
        emailInput.value = '';
      } else {
        alert('Please enter a valid email address.');
      }
    });
  }
}

// ===========================
// INITIALIZE ALL
// ===========================

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initSmoothScroll();
  initAccordion();
  initCarousel();
  initScrollAnimations();
  initNewsletterForm();
});

// ===========================
// LUCIDE ICONS REPLACEMENT
// ===========================

// Simple SVG icon generator for common icons
const icons = {
  menu: '<svg class="icon" viewBox="0 0 24 24"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>',
  
  x: '<svg class="icon" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
  
  lightbulb: '<svg class="icon icon-lg" viewBox="0 0 24 24"><path d="M9 18h6"></path><path d="M10 22h4"></path><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1.33.47 2.48 1.5 3.5.76.76 1.23 1.52 1.41 2.5"></path></svg>',
  
  home: '<svg class="icon icon-lg" viewBox="0 0 24 24"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
  
  trees: '<svg class="icon icon-lg" viewBox="0 0 24 24"><path d="M12 13v8"></path><path d="m12 3-4 4h8z"></path><path d="m12 8-3 3h6z"></path></svg>',
  
  chevronDown: '<svg class="icon" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>',
  
  chevronUp: '<svg class="icon" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"></polyline></svg>',
  
  chevronLeft: '<svg class="icon" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"></polyline></svg>',
  
  chevronRight: '<svg class="icon" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"></polyline></svg>',
  
  star: '<svg class="icon icon-sm" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
  
  facebook: '<svg class="icon" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>',
  
  instagram: '<svg class="icon" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>',
  
  linkedin: '<svg class="icon" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>',
  
  twitter: '<svg class="icon" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>',
  
  mail: '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>',
  
  phone: '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>',
  
  mapPin: '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>'
};

// Function to replace icon placeholders with SVG
function loadIcons() {
  document.querySelectorAll('[data-icon]').forEach(element => {
    const iconName = element.getAttribute('data-icon');
    if (icons[iconName]) {
      element.innerHTML = icons[iconName];
    }
  });
}

// Load icons when DOM is ready
document.addEventListener('DOMContentLoaded', loadIcons);
