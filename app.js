/**
 * DR. DRIFT - Main Application Script
 * ====================================
 * Handles all interactivity, animations, and dynamic content
 */

// ============================================
// STATE MANAGEMENT
// ============================================
const state = {
  currentProductIndex: 0,
  isLoading: true,
  isTransitioning: false,
  currentTheme: CONFIG.theme.defaultMode,
  scrollY: 0,
};

// ============================================
// DOM ELEMENTS
// ============================================
const DOM = {
  // Loader
  loader: document.getElementById('loader'),
  loaderBrand: document.getElementById('loader-brand'),
  loaderProgressBar: document.getElementById('loader-progress-bar'),
  loaderPercentage: document.getElementById('loader-percentage'),
  
  // Navbar
  navbar: document.getElementById('navbar'),
  navbarBrand: document.getElementById('navbar-brand'),
  navbarLinks: document.getElementById('navbar-links'),
  themeToggle: document.getElementById('theme-toggle'),
  
  // Mobile Menu
  mobileMenuBtn: document.getElementById('mobile-menu-btn'),
  mobileMenu: document.getElementById('mobile-menu'),
  mobileMenuLinks: document.getElementById('mobile-menu-links'),
  mobileMenuSocial: document.getElementById('mobile-menu-social'),
  
  // Hero
  heroWebp: document.getElementById('hero-webp'),
  heroBadge: document.getElementById('hero-badge'),
  heroTitle: document.getElementById('hero-title'),
  heroSubtitle: document.getElementById('hero-subtitle'),
  heroDescription: document.getElementById('hero-description'),
  heroNavIndex: document.getElementById('hero-nav-index'),
  heroNavLoader: document.getElementById('hero-nav-loader'),
  heroSocial: document.getElementById('hero-social'),
  prevProduct: document.getElementById('prev-product'),
  nextProduct: document.getElementById('next-product'),
  
  // Sections
  productsGrid: document.getElementById('products-grid'),
  ingredientsGrid: document.getElementById('ingredients-grid'),
  safetyGrid: document.getElementById('safety-grid'),
  reviewsTrack: document.getElementById('reviews-track'),
  faqList: document.getElementById('faq-list'),
  
  // Footer
  footerLinks: document.getElementById('footer-links'),
  footerSocial: document.getElementById('footer-social'),
  footerLogo: document.getElementById('footer-logo'),
  footerTagline: document.getElementById('footer-tagline'),
  footerCopyright: document.getElementById('footer-copyright'),
  
  // Contact
  contactTitle: document.getElementById('contact-title'),
  contactSubtitle: document.getElementById('contact-subtitle'),
  contactEmail: document.getElementById('contact-email'),
  contactPhone: document.getElementById('contact-phone'),
  contactAddress: document.getElementById('contact-address'),
  contactForm: document.getElementById('contact-form'),
};

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', init);

function init() {
  // Set initial theme
  setTheme(CONFIG.theme.defaultMode);
  
  // Populate static content
  populateNavigation();
  populateSocialIcons();
  populateProducts();
  populateIngredients();
  populateSafety();
  populateReviews();
  populateFAQ();
  populateFooter();
  populateContact();
  
  // Set brand names
  DOM.loaderBrand.textContent = CONFIG.brand.name;
  DOM.navbarBrand.querySelector('.brand-text').textContent = CONFIG.brand.name;
  DOM.heroBadge.textContent = CONFIG.brand.name;
  DOM.footerLogo.textContent = CONFIG.brand.name;
  
  // Load first product
  loadProduct(0, false);
  
  // Setup event listeners
  setupEventListeners();
  
  // Initialize GSAP animations (with delay to ensure DOM is ready)
  requestAnimationFrame(() => {
    initGSAP();
  });
  
  // Start loading
  startLoading();
}

// ============================================
// LOADING EXPERIENCE
// ============================================
function startLoading() {
  const product = CONFIG.products[0];
  const img = new Image();
  let progress = 0;
  
  // Simulate progress while loading
  const progressInterval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress > 90) progress = 90;
    updateProgress(progress);
  }, 100);
  
  img.onload = () => {
    clearInterval(progressInterval);
    updateProgress(100);
    
    setTimeout(() => {
      DOM.loader.classList.add('hidden');
      state.isLoading = false;
      animateHeroEntrance();
    }, 500);
  };
  
  img.onerror = () => {
    clearInterval(progressInterval);
    updateProgress(100);
    DOM.loader.classList.add('hidden');
    state.isLoading = false;
  };
  
  img.src = product.animatedWebpUrl;
}

function updateProgress(value) {
  DOM.loaderProgressBar.style.width = `${value}%`;
  DOM.loaderPercentage.textContent = `${Math.round(value)}%`;
}

// ============================================
// HERO ENTRANCE ANIMATION
// ============================================
function animateHeroEntrance() {
  if (typeof gsap === 'undefined') return;
  
  const tl = gsap.timeline({ 
    defaults: { 
      ease: 'expo.out',
      clearProps: 'all' 
    } 
  });
  
  tl.fromTo(DOM.heroBadge, 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.8 })
    .fromTo(DOM.heroTitle, 
      { opacity: 0, y: 50 }, 
      { opacity: 1, y: 0, duration: 1 }, '-=0.5')
    .fromTo(DOM.heroSubtitle, 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 0.8 }, '-=0.7')
    .fromTo(DOM.heroDescription, 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
    .fromTo('.hero-cta-group', 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
    .fromTo('.hero-nav', 
      { opacity: 0, x: 50 }, 
      { opacity: 1, x: 0, duration: 0.8 }, '-=0.6')
    .fromTo('.hero-social', 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
    .fromTo('.scroll-indicator', 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.6 }, '-=0.4');
}

// ============================================
// PRODUCT SWITCHING
// ============================================
function loadProduct(index, animate = true) {
  if (state.isTransitioning) return;
  
  const products = CONFIG.products;
  const product = products[index];
  
  if (!product) return;
  
  if (animate) {
    state.isTransitioning = true;
    DOM.heroNavLoader.classList.add('visible');
    
    // Fade out current content
    gsap.to([DOM.heroTitle, DOM.heroSubtitle, DOM.heroDescription], {
      opacity: 0,
      y: -20,
      duration: 0.3,
      stagger: 0.05,
      ease: 'power2.in',
      onComplete: () => {
        updateProductContent(product, index);
        preloadAndSwitchImage(product);
      }
    });
  } else {
    updateProductContent(product, index);
    DOM.heroWebp.src = product.animatedWebpUrl;
  }
}

function updateProductContent(product, index) {
  // Update text content
  DOM.heroTitle.textContent = product.name.toUpperCase();
  DOM.heroSubtitle.textContent = product.subtitle;
  DOM.heroDescription.textContent = product.description;
  DOM.heroNavIndex.textContent = String(index + 1).padStart(2, '0');
  
  // Update theme color
  updateAccentColor(product.themeColor);
  
  // Update theme mode if specified
  if (product.mode && product.mode !== 'inherit') {
    setTheme(product.mode);
  }
}

function preloadAndSwitchImage(product) {
  const img = new Image();
  
  img.onload = () => {
    DOM.heroWebp.classList.add('loading');
    
    setTimeout(() => {
      DOM.heroWebp.src = product.animatedWebpUrl;
      DOM.heroWebp.classList.remove('loading');
      
      // Fade in content
      gsap.fromTo([DOM.heroTitle, DOM.heroSubtitle, DOM.heroDescription], 
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'all',
          onComplete: () => {
            state.isTransitioning = false;
            DOM.heroNavLoader.classList.remove('visible');
          }
        }
      );
    }, 200);
  };
  
  img.onerror = () => {
    // Still show content even if image fails
    gsap.fromTo([DOM.heroTitle, DOM.heroSubtitle, DOM.heroDescription], 
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'all',
      }
    );
    state.isTransitioning = false;
    DOM.heroNavLoader.classList.remove('visible');
  };
  
  img.src = product.animatedWebpUrl;
}

function nextProduct() {
  const newIndex = (state.currentProductIndex + 1) % CONFIG.products.length;
  state.currentProductIndex = newIndex;
  loadProduct(newIndex);
}

function prevProduct() {
  const newIndex = state.currentProductIndex === 0 
    ? CONFIG.products.length - 1 
    : state.currentProductIndex - 1;
  state.currentProductIndex = newIndex;
  loadProduct(newIndex);
}

// ============================================
// THEME MANAGEMENT
// ============================================
function setTheme(theme) {
  state.currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('drdrift-theme', theme);
}

function toggleTheme() {
  const newTheme = state.currentTheme === 'dark' ? 'light' : 'dark';
  setTheme(newTheme);
}

function updateAccentColor(color) {
  document.documentElement.style.setProperty('--accent', color);
  
  // Convert hex to RGB for rgba usage
  const rgb = hexToRgb(color);
  if (rgb) {
    document.documentElement.style.setProperty('--accent-rgb', `${rgb.r}, ${rgb.g}, ${rgb.b}`);
  }
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

// ============================================
// GSAP ANIMATIONS
// ============================================
function initGSAP() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    console.warn('GSAP not loaded, skipping animations');
    return;
  }
  
  gsap.registerPlugin(ScrollTrigger);
  
  // Set GSAP defaults for better performance and cleanup
  gsap.defaults({
    ease: 'power2.out',
    overwrite: 'auto'
  });
  
  // Hero parallax effect
  gsap.to('.hero-webp', {
    scale: 1.1,
    yPercent: 10,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
    }
  });
  
  // Navbar scroll effect
  ScrollTrigger.create({
    trigger: '.hero',
    start: 'top top',
    end: '100px top',
    onLeave: () => DOM.navbar.classList.add('scrolled'),
    onEnterBack: () => DOM.navbar.classList.remove('scrolled'),
  });
  
  // Section fade-in animations using fromTo for more reliability
  gsap.utils.toArray('.section').forEach(section => {
    const header = section.querySelector('.section-header');
    const cards = section.querySelectorAll('.product-card, .ingredient-card, .safety-card, .faq-item');
    
    if (header && header.children.length > 0) {
      gsap.fromTo(header.children, 
        { 
          opacity: 0, 
          y: 40 
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          clearProps: 'all',
          scrollTrigger: {
            trigger: header,
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );
    }
    
    if (cards.length > 0) {
      gsap.fromTo(cards, 
        { 
          opacity: 0, 
          y: 40 
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          clearProps: 'all',
          scrollTrigger: {
            trigger: cards[0],
            start: 'top 90%',
            toggleActions: 'play none none none',
          }
        }
      );
    }
  });
  
  // CTA section animation
  const ctaContent = document.querySelector('.cta-content');
  if (ctaContent) {
    gsap.fromTo(ctaContent, 
      { 
        opacity: 0, 
        y: 60 
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        clearProps: 'all',
        scrollTrigger: {
          trigger: '.section-cta',
          start: 'top 75%',
          toggleActions: 'play none none none',
        }
      }
    );
  }
  
  // Refresh ScrollTrigger after all animations are set up
  ScrollTrigger.refresh();
}

// ============================================
// NAVIGATION
// ============================================
function populateNavigation() {
  const links = CONFIG.navigation.map(item => 
    `<a href="${item.href}" data-section="${item.href.replace('#', '')}">${item.label}</a>`
  ).join('');
  
  DOM.navbarLinks.innerHTML = links;
  
  // Populate mobile menu links
  const mobileLinks = CONFIG.navigation.map(item => 
    `<a href="${item.href}" data-section="${item.href.replace('#', '')}">${item.label}</a>`
  ).join('');
  
  DOM.mobileMenuLinks.innerHTML = mobileLinks;
  
  // Populate mobile menu social
  DOM.mobileMenuSocial.innerHTML = getSocialIconsHTML();
}

// ============================================
// MOBILE MENU
// ============================================
function toggleMobileMenu() {
  const isActive = DOM.mobileMenu.classList.contains('active');
  
  if (isActive) {
    closeMobileMenu();
  } else {
    openMobileMenu();
  }
}

function openMobileMenu() {
  DOM.mobileMenuBtn.classList.add('active');
  DOM.mobileMenu.classList.add('active');
  document.body.classList.add('menu-open');
}

function closeMobileMenu() {
  DOM.mobileMenuBtn.classList.remove('active');
  DOM.mobileMenu.classList.remove('active');
  document.body.classList.remove('menu-open');
}

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = DOM.navbarLinks.querySelectorAll('a');
  const scrollPos = window.scrollY + window.innerHeight / 3;
  
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    
    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === id) {
          link.classList.add('active');
        }
      });
    }
  });
}

// ============================================
// SOCIAL ICONS
// ============================================
function populateSocialIcons() {
  const socialHTML = getSocialIconsHTML();
  DOM.heroSocial.innerHTML = socialHTML;
  DOM.footerSocial.innerHTML = socialHTML;
}

function getSocialIconsHTML() {
  const icons = {
    instagram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>`,
    twitter: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
    </svg>`,
    facebook: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>`,
    youtube: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
    </svg>`
  };
  
  return Object.entries(CONFIG.social)
    .map(([platform, url]) => `<a href="${url}" target="_blank" rel="noopener" aria-label="${platform}">${icons[platform] || ''}</a>`)
    .join('');
}

// ============================================
// PRODUCTS SECTION
// ============================================
function populateProducts() {
  DOM.productsGrid.innerHTML = CONFIG.products.map((product, index) => `
    <article class="product-card" data-product-index="${index}">
      <div class="product-card-image">
        <img src="${product.productImageUrl}" alt="${product.name}" loading="lazy">
      </div>
      <h3 class="product-card-name">${product.name}</h3>
      <p class="product-card-subtitle">
        <span class="product-card-color" style="background-color: ${product.themeColor}"></span>
        ${product.subtitle}
      </p>
    </article>
  `).join('');
  
  // Add click handlers to product cards
  DOM.productsGrid.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
      const index = parseInt(card.dataset.productIndex);
      state.currentProductIndex = index;
      loadProduct(index);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

// ============================================
// INGREDIENTS SECTION
// ============================================
function populateIngredients() {
  // Update titles
  document.getElementById('ingredients-title').textContent = CONFIG.ingredients.title;
  document.getElementById('ingredients-subtitle').textContent = CONFIG.ingredients.subtitle;
  
  DOM.ingredientsGrid.innerHTML = CONFIG.ingredients.items.map(item => `
    <article class="ingredient-card">
      <div class="ingredient-icon">${item.icon}</div>
      <div class="ingredient-content">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
      </div>
    </article>
  `).join('');
}

// ============================================
// SAFETY SECTION
// ============================================
function populateSafety() {
  // Update titles
  document.getElementById('safety-title').textContent = CONFIG.safety.title;
  document.getElementById('safety-subtitle').textContent = CONFIG.safety.subtitle;
  
  DOM.safetyGrid.innerHTML = CONFIG.safety.cards.map(card => `
    <article class="safety-card">
      <p class="safety-card-title">${card.title}</p>
      <p class="safety-card-value">${card.value}</p>
      <p class="safety-card-desc">${card.description}</p>
    </article>
  `).join('');
}

// ============================================
// REVIEWS SECTION
// ============================================
function populateReviews() {
  // Update titles
  document.getElementById('reviews-title').textContent = CONFIG.reviews.title;
  document.getElementById('reviews-subtitle').textContent = CONFIG.reviews.subtitle;
  
  const reviewsHTML = CONFIG.reviews.items.map(review => `
    <article class="review-card">
      <div class="review-header">
        <img class="review-avatar" src="${review.avatar}" alt="${review.name}" loading="lazy">
        <div class="review-author">
          <h4>${review.name}</h4>
          <span>${review.role}</span>
        </div>
      </div>
      <div class="review-rating">
        ${Array(review.rating).fill('<span>★</span>').join('')}
      </div>
      <p class="review-text">"${review.text}"</p>
    </article>
  `).join('');
  
  // Duplicate for infinite scroll effect
  DOM.reviewsTrack.innerHTML = reviewsHTML + reviewsHTML;
}

// ============================================
// FAQ SECTION
// ============================================
function populateFAQ() {
  // Update titles
  document.getElementById('faq-title').textContent = CONFIG.faq.title;
  document.getElementById('faq-subtitle').textContent = CONFIG.faq.subtitle;
  
  DOM.faqList.innerHTML = CONFIG.faq.items.map((item, index) => `
    <div class="faq-item" data-faq="${index}">
      <button class="faq-question">
        <span>${item.question}</span>
        <span class="faq-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </span>
      </button>
      <div class="faq-answer">
        <p>${item.answer}</p>
      </div>
    </div>
  `).join('');
  
  // Add click handlers
  DOM.faqList.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      // Close other items
      DOM.faqList.querySelectorAll('.faq-item.active').forEach(activeItem => {
        if (activeItem !== item) activeItem.classList.remove('active');
      });
      // Toggle current item
      item.classList.toggle('active');
    });
  });
}

// ============================================
// CONTACT SECTION
// ============================================
function populateContact() {
  DOM.contactTitle.textContent = CONFIG.contact.title;
  DOM.contactSubtitle.textContent = CONFIG.contact.subtitle;
  DOM.contactEmail.textContent = CONFIG.contact.email;
  DOM.contactEmail.href = `mailto:${CONFIG.contact.email}`;
  DOM.contactPhone.textContent = CONFIG.contact.phone;
  DOM.contactAddress.innerHTML = CONFIG.contact.address.replace('\n', '<br>');
}

// ============================================
// FOOTER
// ============================================
function populateFooter() {
  DOM.footerTagline.textContent = CONFIG.footer.tagline;
  DOM.footerCopyright.textContent = CONFIG.footer.copyright;
  
  DOM.footerLinks.innerHTML = CONFIG.footer.links.map(link => 
    `<a href="${link.href}">${link.label}</a>`
  ).join('');
}

// ============================================
// EVENT LISTENERS
// ============================================
function setupEventListeners() {
  // Theme toggle
  DOM.themeToggle.addEventListener('click', toggleTheme);
  
  // Mobile menu toggle
  DOM.mobileMenuBtn.addEventListener('click', toggleMobileMenu);
  
  // Close mobile menu when clicking a link (using event delegation)
  DOM.mobileMenuLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      closeMobileMenu();
    }
  });
  
  // Close mobile menu on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && DOM.mobileMenu.classList.contains('active')) {
      closeMobileMenu();
    }
  });
  
  // Close mobile menu on resize to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && DOM.mobileMenu.classList.contains('active')) {
      closeMobileMenu();
    }
  });
  
  // Product navigation
  DOM.prevProduct.addEventListener('click', prevProduct);
  DOM.nextProduct.addEventListener('click', nextProduct);
  
  // Keyboard navigation for products
  document.addEventListener('keydown', (e) => {
    if (state.isLoading) return;
    
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      prevProduct();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      nextProduct();
    }
  });
  
  // Scroll events
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        state.scrollY = window.scrollY;
        updateActiveNav();
        ticking = false;
      });
      ticking = true;
    }
  });
  
  // Smooth scroll for nav links (including mobile menu)
  document.addEventListener('click', function(e) {
    const anchor = e.target.closest('a[href^="#"]');
    if (anchor) {
      e.preventDefault();
      const targetId = anchor.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        const offset = target.offsetTop - 80;
        window.scrollTo({
          top: offset,
          behavior: 'smooth'
        });
        
        // Close mobile menu if open
        if (DOM.mobileMenu.classList.contains('active')) {
          closeMobileMenu();
        }
      }
    }
  });
  
  // Contact form (frontend only - just show success message)
  DOM.contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const btn = DOM.contactForm.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    
    btn.textContent = 'Sending...';
    btn.disabled = true;
    
    setTimeout(() => {
      btn.textContent = 'Message Sent!';
      btn.style.background = '#00D4AA';
      
      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
        btn.style.background = '';
        DOM.contactForm.reset();
      }, 2000);
    }, 1000);
  });
  
  // Touch/swipe support for mobile
  let touchStartY = 0;
  let touchEndY = 0;
  
  const heroSection = document.querySelector('.hero');
  
  heroSection.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });
  
  heroSection.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
  }, { passive: true });
  
  function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        nextProduct();
      } else {
        prevProduct();
      }
    }
  }
}

// ============================================
// UTILITY: Check for saved theme preference
// ============================================
(function checkSavedTheme() {
  const savedTheme = localStorage.getItem('drdrift-theme');
  if (savedTheme) {
    CONFIG.theme.defaultMode = savedTheme;
  }
})();

