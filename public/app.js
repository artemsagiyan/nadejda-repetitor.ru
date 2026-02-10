// Mobile menu toggle
function initMobileMenu() {
  const menuBtn = document.querySelector('[data-menu-btn]');
  const nav = document.querySelector('[data-nav]');
  const header = document.querySelector('[data-header]');

  if (!menuBtn || !nav) return;

  function toggleMenu() {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', !isExpanded);
    nav.classList.toggle('siteNav--open', !isExpanded);
  }

  menuBtn.addEventListener('click', toggleMenu);

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!header.contains(e.target) && nav.classList.contains('siteNav--open')) {
      toggleMenu();
    }
  });

  // Close menu on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('siteNav--open')) {
      toggleMenu();
    }
  });
}

// Photo toggle functionality
function initPhotoToggle() {
  const profile = document.querySelector('.profile');
  const photo = document.querySelector('[data-photo]');

  if (!profile || !photo) return;

  photo.addEventListener('click', () => {
    profile.toggleAttribute('data-photo-expanded');
  });

  photo.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      profile.toggleAttribute('data-photo-expanded');
    }
  });
}

// Form handling
function initContactForm() {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const formHint = document.getElementById('formHint');

  if (!form || !submitBtn || !formHint) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    // Update UI
    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправка...';
    formHint.textContent = '';

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.ok) {
        formHint.textContent = 'Заявка отправлена! Я свяжусь с вами в течение дня.';
        formHint.style.color = '#059669';
        form.reset();
      } else {
        throw new Error(result.error || 'Неизвестная ошибка');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      formHint.textContent = 'Ошибка отправки. Попробуйте позже или свяжитесь напрямую.';
      formHint.style.color = '#dc2626';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Отправить заявку';
    }
  });
}

// Set current year in footer
function setCurrentYear() {
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initPhotoToggle();
  initContactForm();
  setCurrentYear();
  initSmoothScrolling();
});