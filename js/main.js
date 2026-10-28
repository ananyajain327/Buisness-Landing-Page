/**
 * NexusAI - Interactive Frontend Logic
 * Features: Dynamic Navbar Scroll, Pricing Plan Switcher, Form Toast Feedback,
 * Interactive Counters, Demo Video Modal, Back-to-Top Navigation.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // -------------------------------------------------------------------------
  // 1. Sticky Navbar on Scroll
  // -------------------------------------------------------------------------
  const navbar = document.querySelector('.navbar-custom');
  const backToTopBtn = document.getElementById('backToTopBtn');

  const handleScrollEffects = () => {
    const scrollPos = window.scrollY;

    // Navbar background blur/shadow elevation
    if (navbar) {
      if (scrollPos > 30) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // Back to top button visibility
    if (backToTopBtn) {
      if (scrollPos > 350) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }
  };

  window.addEventListener('scroll', handleScrollEffects, { passive: true });
  handleScrollEffects(); // Initial check on load

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // -------------------------------------------------------------------------
  // 2. Pricing Plan Switcher (Monthly vs Annual)
  // -------------------------------------------------------------------------
  const billingToggle = document.getElementById('billingToggle');
  const priceStarter = document.getElementById('priceStarter');
  const pricePro = document.getElementById('pricePro');
  const priceEnterprise = document.getElementById('priceEnterprise');
  const periodLabels = document.querySelectorAll('.pricing-duration');

  const pricingData = {
    monthly: {
      starter: '$29',
      pro: '$79',
      enterprise: '$199',
      suffix: '/month'
    },
    annual: {
      starter: '$23',
      pro: '$63',
      enterprise: '$159',
      suffix: '/month, billed yearly'
    }
  };

  if (billingToggle) {
    billingToggle.addEventListener('change', () => {
      const mode = billingToggle.checked ? 'annual' : 'monthly';
      const data = pricingData[mode];

      // Subtle fade animation
      [priceStarter, pricePro, priceEnterprise].forEach(elem => {
        if (elem) {
          elem.style.opacity = '0';
          elem.style.transform = 'translateY(-6px)';
        }
      });

      setTimeout(() => {
        if (priceStarter) priceStarter.textContent = data.starter;
        if (pricePro) pricePro.textContent = data.pro;
        if (priceEnterprise) priceEnterprise.textContent = data.enterprise;

        periodLabels.forEach(label => {
          label.textContent = data.suffix;
        });

        [priceStarter, pricePro, priceEnterprise].forEach(elem => {
          if (elem) {
            elem.style.opacity = '1';
            elem.style.transform = 'translateY(0)';
          }
        });
      }, 180);
    });
  }

  // -------------------------------------------------------------------------
  // 3. Animated Metric Counters
  // -------------------------------------------------------------------------
  const counters = document.querySelectorAll('.counter-val');
  let countersAnimated = false;

  const runCounterAnimation = () => {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const suffix = counter.getAttribute('data-suffix') || '';
      const prefix = counter.getAttribute('data-prefix') || '';
      const duration = 1800; // ms
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        // Ease out quadratic
        const easeOutVal = 1 - (1 - progress) * (1 - progress);
        const currentCount = Math.floor(easeOutVal * target);

        counter.innerText = `${prefix}${currentCount.toLocaleString()}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          counter.innerText = `${prefix}${target.toLocaleString()}${suffix}`;
        }
      };

      requestAnimationFrame(updateCount);
    });
  };

  // IntersectionObserver to animate stats only when in view
  const statsSection = document.querySelector('.stats-container');
  if (statsSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          runCounterAnimation();
        }
      });
    }, { threshold: 0.3 });

    observer.observe(statsSection);
  } else {
    // Fallback if observer not supported
    runCounterAnimation();
  }

  // -------------------------------------------------------------------------
  // 4. Toast Feedback Notification Handler
  // -------------------------------------------------------------------------
  const toastElement = document.getElementById('nexusToast');
  const toastMessage = document.getElementById('toastMessage');
  const toastTitle = document.getElementById('toastTitle');
  let bsToast = null;

  if (toastElement && window.bootstrap) {
    bsToast = new bootstrap.Toast(toastElement, { delay: 4500 });
  }

  const showToast = (title, message, isSuccess = true) => {
    if (toastElement && bsToast) {
      if (toastTitle) toastTitle.textContent = title;
      if (toastMessage) toastMessage.textContent = message;

      const toastHeader = toastElement.querySelector('.toast-header i');
      if (toastHeader) {
        toastHeader.className = isSuccess
          ? 'bi bi-check-circle-fill text-success me-2'
          : 'bi bi-exclamation-triangle-fill text-warning me-2';
      }

      bsToast.show();
    } else {
      alert(`${title}: ${message}`);
    }
  };

  // Newsletter Form
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      if (emailInput && emailInput.value.trim() !== '') {
        const email = emailInput.value.trim();
        showToast(
          'Subscription Confirmed! 🎉',
          `Thank you for joining our AI developer community. We've sent a confirmation link to ${email}.`
        );
        newsletterForm.reset();
      }
    });
  }

  // Hero / CTA Banner Quick Trial Form
  const ctaTrialForm = document.getElementById('ctaTrialForm');
  if (ctaTrialForm) {
    ctaTrialForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const ctaEmail = document.getElementById('ctaEmail');
      if (ctaEmail && ctaEmail.value.trim() !== '') {
        showToast(
          'Instant Access Granted! 🚀',
          `Your 14-day Enterprise trial workspace for ${ctaEmail.value.trim()} is being generated right now.`
        );
        ctaTrialForm.reset();
      }
    });
  }

  // Contact / Demo Modal Form
  const demoRequestForm = document.getElementById('demoRequestForm');
  if (demoRequestForm) {
    demoRequestForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const modalEl = document.getElementById('demoModal');
      if (modalEl && window.bootstrap) {
        const modalInstance = bootstrap.Modal.getInstance(modalEl);
        if (modalInstance) modalInstance.hide();
      }
      showToast(
        'Demo Request Received! 📅',
        'Our Solutions Architect will connect with you within 2 business hours for a tailored live session.'
      );
      demoRequestForm.reset();
    });
  }

  // -------------------------------------------------------------------------
  // 5. Close Mobile Nav on Link Click
  // -------------------------------------------------------------------------
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const navbarCollapse = document.getElementById('navbarNav');
  if (navbarCollapse && window.bootstrap) {
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navbarCollapse.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
          if (bsCollapse) bsCollapse.hide();
        }
      });
    });
  }

  // -------------------------------------------------------------------------
  // 6. Interactive Live Agent Simulation in Showcase
  // -------------------------------------------------------------------------
  const liveLogStream = document.getElementById('liveLogStream');
  if (liveLogStream) {
    const sampleEvents = [
      { text: 'Syncing sales pipeline data from Salesforce API v59...', badge: 'INFO', color: 'primary' },
      { text: 'Optimizing lead scoring weights with neural agent cluster...', badge: 'AI MODEL', color: 'info' },
      { text: 'Automated 1,420 email triage tasks with 99.8% precision.', badge: 'SUCCESS', color: 'success' },
      { text: 'Triggering webhook dispatch to Slack #revenue-alerts.', badge: 'DISPATCH', color: 'secondary' },
      { text: 'Detected 2 anomaly patterns in inbound customer requests.', badge: 'RESOLVED', color: 'warning' }
    ];

    let eventIdx = 0;
    setInterval(() => {
      const event = sampleEvents[eventIdx % sampleEvents.length];
      const logItem = document.createElement('div');
      logItem.className = 'd-flex align-items-center justify-content-between p-2 rounded mb-2 bg-dark bg-opacity-50 border border-secondary border-opacity-25 animate-fadeIn';
      logItem.innerHTML = `
        <span class="small font-monospace text-light"><i class="bi bi-terminal me-2 text-primary"></i>${event.text}</span>
        <span class="badge bg-${event.color} bg-opacity-75 font-monospace">${event.badge}</span>
      `;

      if (liveLogStream.children.length >= 4) {
        liveLogStream.removeChild(liveLogStream.firstChild);
      }
      liveLogStream.appendChild(logItem);
      eventIdx++;
    }, 3800);
  }
});
