// Slider Variables
let currentSlideIndex = 0;
const autoSlideInterval = 8000; // Auto-slide every 8 seconds
let slideTimer;

// Slider Functions
function changeSlide(direction) {
  showSlide(currentSlideIndex += direction);
}

function currentSlide(index) {
  showSlide(currentSlideIndex = index);
}

function showSlide(index) {
  const slides = document.querySelectorAll('.slide');
  const indicators = document.querySelectorAll('.indicator');
  
  // Wrap around
  if (index >= slides.length) currentSlideIndex = 0;
  if (index < 0) currentSlideIndex = slides.length - 1;
  
  // Hide all slides
  slides.forEach(slide => slide.classList.remove('active'));
  indicators.forEach(indicator => indicator.classList.remove('active'));
  
  // Show current slide
  if (slides[currentSlideIndex]) {
    slides[currentSlideIndex].classList.add('active');
  }
  if (indicators[currentSlideIndex]) {
    indicators[currentSlideIndex].classList.add('active');
  }
  
  // Reset auto-slide timer
  clearTimeout(slideTimer);
  slideTimer = setTimeout(autoSlideNext, autoSlideInterval);
}

function autoSlideNext() {
  changeSlide(1);
}

// Dropdown Menu Functions
function toggleDropdown(event) {
  const dropdown = event.target.closest('.nav-dropdown');
  const menu = dropdown?.querySelector('.dropdown-menu');
  
  if (menu) {
    menu.classList.toggle('active');
  }
}

// Close dropdowns when clicking outside
document.addEventListener('click', (event) => {
  if (!event.target.closest('.nav-dropdown')) {
    document.querySelectorAll('.dropdown-menu').forEach(menu => {
      menu.classList.remove('active');
    });
  }
});


function updateSEOMetaTags(pageElement) {
  if (!pageElement) return;

  // Get SEO data from page attributes
  const title = pageElement.dataset.seoTitle || 'WebPro Design Services';
  const description = pageElement.dataset.seoDescription || '';
  const keywords = pageElement.dataset.seoKeywords || '';
  const canonical = pageElement.dataset.canonical || 'https://webprodesign.com/';

  // Update Title
  document.title = title;
  document.getElementById('page-title').textContent = title;
  document.getElementById('meta-title').setAttribute('content', title);
  document.getElementById('og-title').setAttribute('content', title);
  document.getElementById('twitter-title').setAttribute('content', title);

  // Update Description
  document.getElementById('meta-description').setAttribute('content', description);
  document.getElementById('og-description').setAttribute('content', description);
  document.getElementById('twitter-description').setAttribute('content', description);

  // Update Keywords
  document.getElementById('meta-keywords').setAttribute('content', keywords);

  // Update Canonical
  document.getElementById('canonical').setAttribute('href', canonical);

  // Update Schema.org structured data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": title,
    "description": description,
    "url": canonical,
    "publisher": {
      "@type": "Organization",
      "name": "WebPro Design Services",
      "url": "https://webprodesign.com"
    }
  };
  
  document.getElementById('schema-org').textContent = JSON.stringify(schemaData);
}

// Page Navigation with smooth transitions
function showPage(pageName, event) {
  event.preventDefault();
  
  // Hide all pages
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => {
    page.classList.remove('active');
  });

  // Show selected page
  const selectedPage = document.getElementById(pageName + '-page');
  if (selectedPage) {
    selectedPage.classList.add('active');
    
    // Update SEO meta tags for the new page
    updateSEOMetaTags(selectedPage);
  }

  // Update active nav item
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => item.classList.remove('active'));
  event.target.classList.add('active');

  // Smooth scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = `fadeIn 0.6s ease-out forwards`;
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all cards for animation
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.feature-card, .service-card, .pricing-card');
  cards.forEach(card => {
    observer.observe(card);
  });

  // Add hover effect to nav items
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navItems.forEach(nav => nav.classList.remove('active'));
      item.classList.add('active');
    });
  });

  // Set home as active page initially
  document.getElementById('home-page').classList.add('active');
  
  // Initialize slider
  showSlide(0);
});

// Smooth scroll for internal links
document.addEventListener('click', (e) => {
  if (e.target.matches('.nav-item')) {
    e.preventDefault();
  }
});
