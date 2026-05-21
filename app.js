document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================================================
     1. Scroll-Activated Header Styling
     ========================================================================== */
  const header = document.getElementById('mainHeader');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* ==========================================================================
     2. Responsive Mobile Navigation Menu
     ========================================================================== */
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close mobile menu when a nav-link is clicked, and update active state
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileToggle.classList.remove('active');
      navMenu.classList.remove('active');
      
      // Update active nav item
      navLinks.forEach(nav => nav.classList.remove('active'));
      link.classList.add('active');
    });
  });

  /* ==========================================================================
     3. Light / Dark Theme Switching
     ========================================================================== */
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  
  // Check local storage for preference
  const savedTheme = localStorage.getItem('theme') || 'light';
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
  } else {
    document.body.classList.add('light-mode');
    document.body.classList.remove('dark-mode');
  }

  themeToggleBtn.addEventListener('click', () => {
    if (document.body.classList.contains('light-mode')) {
      document.body.classList.replace('light-mode', 'dark-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.replace('dark-mode', 'light-mode');
      localStorage.setItem('theme', 'light');
    }
  });

  /* ==========================================================================
     4. Dynamic Scroll Entrance Animations (Intersection Observer)
     ========================================================================== */
  const revealElements = document.querySelectorAll(
    '.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-up'
  );

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Unobserve once revealed to keep layout performant
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15, // Trigger when 15% of the element is visible
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  /* ==========================================================================
     5. Animated Stats Counter (Triggered when scrolled into view)
     ========================================================================== */
  const statNumbers = document.querySelectorAll('.stat-num');
  let statsTriggered = false;

  const animateStats = () => {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      const duration = 2000; // 2 seconds animation
      const increment = target / (duration / 16); // ~60fps
      let current = 0;

      const updateCount = () => {
        current += increment;
        if (current < target) {
          stat.innerText = Math.floor(current) + (target === 98 ? '%' : '+');
          requestAnimationFrame(updateCount);
        } else {
          stat.innerText = target + (target === 98 ? '%' : '+');
        }
      };
      
      updateCount();
    });
  };

  const statsSection = document.querySelector('.stats-banner');
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsTriggered) {
        statsTriggered = true;
        animateStats();
        statsObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5
  });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  /* ==========================================================================
     6. Academics Tabs Switcher
     ========================================================================== */
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTabId = btn.getAttribute('data-tab');
      
      // Update buttons active class
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Update contents active class
      tabContents.forEach(content => {
        if (content.id === targetTabId) {
          content.classList.add('active');
        } else {
          content.classList.remove('active');
        }
      });
    });
  });

  /* ==========================================================================
     7. Gallery Lightbox Modal
     ========================================================================== */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('galleryLightbox');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  const lightboxVisual = document.getElementById('lightboxVisual');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const title = item.getAttribute('data-title');
      const desc = item.getAttribute('data-desc');
      
      // Clone the visual placeholder inside gallery item to maintain theme visual styling
      const innerPlaceholder = item.querySelector('.gallery-placeholder').cloneNode(true);
      
      // Clear overlay and keep only SVGs for lightbox representation
      const overlayInClone = innerPlaceholder.querySelector('.gallery-overlay');
      if (overlayInClone) {
        innerPlaceholder.removeChild(overlayInClone);
      }
      
      lightboxVisual.innerHTML = '';
      lightboxVisual.appendChild(innerPlaceholder);
      
      lightboxTitle.innerText = title;
      lightboxDesc.innerText = desc;
      
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden'; // Lock background scroll
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Release background scroll
  };

  lightboxCloseBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Close lightbox on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });

  /* ==========================================================================
     8. Testimonials Interactive Slider (Carousel)
     ========================================================================== */
  const sliderContainer = document.getElementById('sliderContainer');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsContainer = document.getElementById('sliderDotsContainer');
  const prevBtn = document.getElementById('sliderPrevBtn');
  const nextBtn = document.getElementById('sliderNextBtn');
  
  let currentSlideIndex = 0;
  const totalSlides = slides.length;

  const updateSlider = (index) => {
    currentSlideIndex = (index + totalSlides) % totalSlides;
    
    // Slide transition
    sliderContainer.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
    
    // Update slides active state
    slides.forEach((slide, i) => {
      if (i === currentSlideIndex) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });
    
    // Update dots active class
    const dots = dotsContainer.querySelectorAll('.slider-dot');
    dots.forEach((dot, i) => {
      if (i === currentSlideIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };

  nextBtn.addEventListener('click', () => {
    updateSlider(currentSlideIndex + 1);
  });

  prevBtn.addEventListener('click', () => {
    updateSlider(currentSlideIndex - 1);
  });

  // Add click support to dots
  const dots = dotsContainer.querySelectorAll('.slider-dot');
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const targetIndex = parseInt(dot.getAttribute('data-index'), 10);
      updateSlider(targetIndex);
    });
  });

  // Optional: Auto play carousel every 6 seconds
  let autoPlayInterval = setInterval(() => {
    updateSlider(currentSlideIndex + 1);
  }, 6000);

  // Reset autoplay timer on click controls
  const resetAutoplay = () => {
    clearInterval(autoPlayInterval);
    autoPlayInterval = setInterval(() => {
      updateSlider(currentSlideIndex + 1);
    }, 6000);
  };

  prevBtn.addEventListener('click', resetAutoplay);
  nextBtn.addEventListener('click', resetAutoplay);
  dots.forEach(dot => dot.addEventListener('click', resetAutoplay));

  /* ==========================================================================
     9. FAQ Accordions Handler
     ========================================================================== */
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const currentItem = header.parentElement;
      const isAlreadyActive = currentItem.classList.contains('active');
      
      // Close all accordion items
      document.querySelectorAll('.accordion-item').forEach(item => {
        item.classList.remove('active');
        item.querySelector('.accordion-body').style.maxHeight = null;
      });
      
      // If the clicked one wasn't active, activate it
      if (!isAlreadyActive) {
        currentItem.classList.add('active');
        const bodyContent = currentItem.querySelector('.accordion-body');
        // Set dynamic maxHeight based on child height for smooth rendering
        bodyContent.style.maxHeight = bodyContent.scrollHeight + 'px';
      }
    });
  });

  /* ==========================================================================
     10. Admissions Enquiry Form Submission Handling (Mock API)
     ========================================================================== */
  const enquiryForm = document.getElementById('enquiryForm');
  const formStatusMsg = document.getElementById('formStatusMsg');
  const formSubmitBtn = document.getElementById('formSubmitBtn');

  enquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Gather form inputs
    const parentName = document.getElementById('parentName').value.trim();
    const studentName = document.getElementById('studentName').value.trim();
    const studentGrade = document.getElementById('studentGrade').value;
    const parentEmail = document.getElementById('parentEmail').value.trim();
    const contactNumber = document.getElementById('contactNumber').value.trim();

    // Verification check
    if (!parentName || !studentName || !studentGrade || !parentEmail || !contactNumber) {
      formStatusMsg.className = 'form-status-msg error';
      formStatusMsg.innerText = 'Please complete all required fields (*).';
      return;
    }

    // Set loading submit state
    formSubmitBtn.disabled = true;
    formSubmitBtn.innerText = 'Submitting Enquiry...';
    formStatusMsg.innerText = '';

    // Mock network call timeout
    setTimeout(() => {
      formSubmitBtn.disabled = false;
      formSubmitBtn.innerText = 'Submit Enquiry';
      
      formStatusMsg.className = 'form-status-msg success';
      formStatusMsg.innerHTML = `Success! Thank you, <strong>${parentName}</strong>. The admissions team will contact you regarding class entry for <strong>${studentName}</strong> (${studentGrade}) shortly.`;
      
      // Clear inputs
      enquiryForm.reset();
    }, 1500);
  });

});
