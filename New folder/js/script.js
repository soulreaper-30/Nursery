/* ============================================
   BETHEL NURSERY & PRIMARY SCHOOL
   JavaScript - Interactions & Functionality
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ---- Sticky Navbar ----
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  let navOverlay = document.querySelector('.nav-overlay');

  // Create overlay if it doesn't exist
  if (!navOverlay) {
    navOverlay = document.createElement('div');
    navOverlay.className = 'nav-overlay';
    document.body.appendChild(navOverlay);
  }

  // Scroll handler for sticky nav
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  });

  // Mobile menu toggle
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
      navOverlay.classList.toggle('active');
      document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
  }

  // Close menu on overlay click
  navOverlay.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  });

  // Close menu on link click (mobile)
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  // ---- Active Nav Link ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ---- Smooth Scroll for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  // ---- Scroll Animations (Intersection Observer) ----
  const animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
  
  if (animatedElements.length > 0) {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animatedElements.forEach((el, index) => {
      el.style.transitionDelay = `${index % 4 * 0.1}s`;
      observer.observe(el);
    });
  }

  // ---- Testimonials Carousel ----
  const testimonialsTrack = document.querySelector('.testimonials-track');
  const testimonialDots = document.querySelectorAll('.testimonial-dot');
  let currentSlide = 0;
  let totalSlides = 0;
  let testimonialInterval;

  if (testimonialsTrack) {
    const slides = testimonialsTrack.querySelectorAll('.testimonial-card');
    totalSlides = slides.length;

    function goToSlide(index) {
      currentSlide = index;
      testimonialsTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
      testimonialDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
      });
    }

    function nextSlide() {
      goToSlide((currentSlide + 1) % totalSlides);
    }

    // Auto-advance every 5 seconds
    function startAutoplay() {
      testimonialInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoplay() {
      clearInterval(testimonialInterval);
    }

    testimonialDots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        stopAutoplay();
        goToSlide(i);
        startAutoplay();
      });
    });

    // Pause on hover
    testimonialsTrack.closest('.testimonials-wrapper')?.addEventListener('mouseenter', stopAutoplay);
    testimonialsTrack.closest('.testimonials-wrapper')?.addEventListener('mouseleave', startAutoplay);

    startAutoplay();
  }

  // ---- Gallery Filters ----
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-full-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      galleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = '';
          item.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // ---- Gallery Lightbox ----
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxPrev = document.querySelector('.lightbox-prev');
  const lightboxNext = document.querySelector('.lightbox-next');
  let lightboxImages = [];
  let lightboxIndex = 0;

  function openLightbox(index) {
    lightboxIndex = index;
    const item = lightboxImages[index];
    if (item) {
      lightboxImg.src = item.src;
      lightboxCaption.textContent = item.caption || '';
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeLightbox() {
    lightbox?.classList.remove('active');
    document.body.style.overflow = '';
  }

  function prevImage() {
    lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
    openLightbox(lightboxIndex);
  }

  function nextImage() {
    lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
    openLightbox(lightboxIndex);
  }

  // Collect gallery images and bind click events
  document.querySelectorAll('.gallery-full-item, .gallery-item').forEach((item, index) => {
    const img = item.querySelector('img');
    const caption = item.querySelector('h4')?.textContent || item.querySelector('.overlay-text span')?.textContent || '';
    if (img) {
      lightboxImages.push({ src: img.src, caption });
      item.addEventListener('click', () => openLightbox(lightboxImages.length - 1 - (document.querySelectorAll('.gallery-full-item, .gallery-item').length - 1 - index)));
    }
  });

  // Re-index after collecting
  lightboxImages = [];
  document.querySelectorAll('.gallery-full-item, .gallery-item').forEach((item) => {
    const img = item.querySelector('img');
    const caption = item.querySelector('h4')?.textContent || item.querySelector('span')?.textContent || '';
    if (img) {
      const idx = lightboxImages.length;
      lightboxImages.push({ src: img.src, caption });
      item.addEventListener('click', () => openLightbox(idx));
    }
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', prevImage);
  if (lightboxNext) lightboxNext.addEventListener('click', nextImage);

  // Close lightbox on background click
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation for lightbox
  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  });

  // ---- Contact Form Handler ----
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData.entries());
      
      // Simple validation
      let isValid = true;
      contactForm.querySelectorAll('[required]').forEach(field => {
        if (!field.value.trim()) {
          field.style.borderColor = '#EF4444';
          isValid = false;
        } else {
          field.style.borderColor = '';
        }
      });

      if (isValid) {
        // Show success message
        const successMsg = document.createElement('div');
        successMsg.className = 'form-success';
        successMsg.innerHTML = `
          <div style="background: #D1FAE5; color: #065F46; padding: 16px 24px; border-radius: 12px; text-align: center; margin-top: 16px; font-weight: 600;">
            ✅ Thank you for your inquiry! We will get back to you shortly.
          </div>
        `;
        
        // Remove existing success message if any
        const existingMsg = contactForm.querySelector('.form-success');
        if (existingMsg) existingMsg.remove();
        
        contactForm.appendChild(successMsg);
        contactForm.reset();

        // Remove message after 5 seconds
        setTimeout(() => successMsg.remove(), 5000);
      }
    });

    // Clear validation styling on input
    contactForm.querySelectorAll('input, select, textarea').forEach(field => {
      field.addEventListener('input', () => {
        field.style.borderColor = '';
      });
    });
  }

  // ---- Counter Animation ----
  const counters = document.querySelectorAll('.stat-num[data-count]');
  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.dataset.count);
          const suffix = entry.target.dataset.suffix || '';
          let current = 0;
          const increment = target / 60;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            entry.target.textContent = Math.floor(current) + suffix;
          }, 20);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
  }
});

// ---- Fade In Up animation for gallery filter ----
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);
