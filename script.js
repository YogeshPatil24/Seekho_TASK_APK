document.addEventListener('DOMContentLoaded', () => {
  // ===== NAVIGATION SCROLL EFFECT =====
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Show/hide scroll to top button
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    if (scrollToTopBtn) {
      if (window.scrollY > 300) {
        scrollToTopBtn.classList.add('visible');
      } else {
        scrollToTopBtn.classList.remove('visible');
      }
    }

    // Update active nav link based on scroll position
    updateActiveNavLink();
    
    // Check timeline visibility
    checkTimelineVisibility();
  });

  // ===== UPDATE ACTIVE NAV LINK =====
  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        document.querySelectorAll('.nav-link').forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // ===== SMOOTH SCROLLING =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const offset = 80;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        this.classList.add('active');

        // Close mobile menu if open
        closeMobileMenu();
      }
    });
  });

  // ===== TYPING ANIMATION =====
  function initTypingAnimation() {
    const typingElement = document.querySelector('.typing-text');
    if (!typingElement) return;

    const phrases = [
      'Mobile Applications',
      'Android Apps',
      'React Native Apps',
      'Cross-Platform Solutions',
      'User Experiences'
    ];

    let phraseIndex = 0;
    let letterIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
      const currentPhrase = phrases[phraseIndex];

      if (!isDeleting) {
        typingElement.textContent = currentPhrase.substring(0, letterIndex + 1);
        letterIndex++;
        typingSpeed = 100;

        if (letterIndex === currentPhrase.length) {
          isDeleting = true;
          typingSpeed = 1500;
        }
      } else {
        typingElement.textContent = currentPhrase.substring(0, letterIndex - 1);
        letterIndex--;
        typingSpeed = 50;

        if (letterIndex === 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          typingSpeed = 500;
        }
      }

      setTimeout(type, typingSpeed);
    }

    // Start typing after 1 second
    setTimeout(type, 1000);
  }

  // ===== COUNTER ANIMATION =====
  function initCounters() {
    const counters = document.querySelectorAll('.counter, .stat-number');
    if (!counters.length) return;

    counters.forEach(counter => {
      const target = +counter.getAttribute('data-count');
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;
      let hasAnimated = false;

      const updateCounter = () => {
        current += increment;
        if (current < target) {
          counter.textContent = Math.floor(current);
          setTimeout(updateCounter, 16);
        } else {
          counter.textContent = target + '+';
        }
      };

      // Start counter when in view
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !hasAnimated) {
            updateCounter();
            hasAnimated = true;
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
      });

      observer.observe(counter);
    });
  }

  // ===== TIMELINE VISIBILITY =====
  function checkTimelineVisibility() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineSection = document.getElementById('experience');
    
    if (!timelineSection) return;
    
    const sectionTop = timelineSection.offsetTop;
    const sectionHeight = timelineSection.clientHeight;
    const scrollPos = window.scrollY;
    const windowHeight = window.innerHeight;
    
    // Check if timeline section is in view
    if (scrollPos > sectionTop - windowHeight && scrollPos < sectionTop + sectionHeight) {
      timelineItems.forEach((item, index) => {
        setTimeout(() => {
          item.classList.add('visible');
        }, index * 300);
      });
    }
  }

  // ===== FLOATING TECH BUBBLES =====
  function initFloatingTech() {
    const floatingTech = document.querySelector('.floating-tech');
    if (!floatingTech) return;

    const bubbles = document.querySelectorAll('.tech-bubble');

    // Add floating animation
    bubbles.forEach((bubble, index) => {
      bubble.style.animation = `floatBubble 3s ease-in-out infinite ${index * 0.3}s`;

      // Add click event to show tooltip
      bubble.addEventListener('click', () => {
        const tooltip = bubble.querySelector('.tech-tooltip');
        if (tooltip) {
          tooltip.style.opacity = '1';
          tooltip.style.transform = 'translateX(0)';

          setTimeout(() => {
            tooltip.style.opacity = '0';
            tooltip.style.transform = 'translateX(10px)';
          }, 2000);
        }
      });
    });

    // Add CSS for animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes floatBubble {
        0%, 100% { transform: translateY(0) rotate(0deg); }
        50% { transform: translateY(-15px) rotate(5deg); }
      }
    `;
    document.head.appendChild(style);
  }

  // ===== SCROLL TO TOP BUTTON =====
  function initScrollToTop() {
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    if (!scrollToTopBtn) return;

    scrollToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });

      // Add click effect
      scrollToTopBtn.classList.add('clicked');
      setTimeout(() => scrollToTopBtn.classList.remove('clicked'), 300);
    });

    // Add CSS for clicked effect
    const style = document.createElement('style');
    style.textContent = `
      .scroll-to-top.clicked {
        transform: scale(0.9);
        background: linear-gradient(135deg, var(--secondary), var(--primary)) !important;
      }
    `;
    document.head.appendChild(style);
  }

  // ===== ANIMATE SKILL BARS =====
  function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    if (!skillBars.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const skillBar = entry.target;
          const width = skillBar.getAttribute('data-width') + '%';

          // Reset width to 0 then animate
          skillBar.style.width = '0%';

          setTimeout(() => {
            skillBar.style.width = width;
            skillBar.style.transition = 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
          }, 300);

          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.5,
      rootMargin: '0px 0px -100px 0px'
    });

    skillBars.forEach(bar => observer.observe(bar));
  }

  // ===== FORM SUBMISSION =====
  function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      const originalBackground = submitBtn.style.background;

      // Show loading state
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
      submitBtn.disabled = true;

      // Simulate API call
      setTimeout(() => {
        // Success animation
        submitBtn.innerHTML = '<i class="fas fa-check me-2"></i>Message Sent!';
        submitBtn.style.background = 'linear-gradient(135deg, #059669, #10b981)';

        // Show success message
        showSuccessMessage();

        // Reset form after 3 seconds
        setTimeout(() => {
          contactForm.reset();
          submitBtn.innerHTML = originalText;
          submitBtn.style.background = originalBackground;
          submitBtn.disabled = false;
        }, 3000);
      }, 2000);
    });
  }

  // ===== SHOW SUCCESS MESSAGE =====
  function showSuccessMessage() {
    // Create success message element
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
      <div class="success-content">
        <i class="fas fa-check-circle"></i>
        <div>
          <h4>Message Sent Successfully!</h4>
          <p>I'll get back to you within 24 hours.</p>
        </div>
      </div>
    `;

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
      .success-message {
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        padding: 20px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        border-left: 4px solid #059669;
        z-index: 9999;
        animation: slideInRight 0.3s ease-out;
        max-width: 350px;
      }
      
      .success-content {
        display: flex;
        align-items: flex-start;
        gap: 15px;
      }
      
      .success-content i {
        color: #059669;
        font-size: 1.5rem;
        margin-top: 2px;
      }
      
      .success-content h4 {
        margin: 0 0 5px 0;
        color: #111827;
      }
      
      .success-content p {
        margin: 0;
        color: #6b7280;
        font-size: 0.9rem;
      }
      
      @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
    `;
    document.head.appendChild(style);

    document.body.appendChild(successMessage);

    // Remove message after 5 seconds
    setTimeout(() => {
      successMessage.style.animation = 'slideOutRight 0.3s ease-out forwards';
      setTimeout(() => {
        if (successMessage.parentNode) {
          successMessage.parentNode.removeChild(successMessage);
        }
      }, 300);
    }, 5000);
  }

  // ===== MOBILE MENU HANDLING =====
  function initMobileMenu() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!navbarToggler || !navbarCollapse) return;

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navbarToggler.contains(e.target) && !navbarCollapse.contains(e.target)) {
        if (navbarCollapse.classList.contains('show')) {
          navbarCollapse.classList.remove('show');
        }
      }
    });

    // Close menu when clicking a nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navbarCollapse.classList.contains('show')) {
          navbarCollapse.classList.remove('show');
        }
      });
    });
  }

  // ===== CLOSE MOBILE MENU =====
  function closeMobileMenu() {
    const navbarCollapse = document.querySelector('.navbar-collapse');
    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
      navbarCollapse.classList.remove('show');
    }
  }

  // ===== INITIALIZE EVERYTHING =====
  function init() {
    initTypingAnimation();
    initCounters();
    initFloatingTech();
    initScrollToTop();
    initSkillBars();
    initContactForm();
    initMobileMenu();
    
    // Initial active nav link
    updateActiveNavLink();
    
    // Initial timeline check
    checkTimelineVisibility();

    console.log('Portfolio initialized successfully! 🚀');
  }

  // Start everything
  init();
});