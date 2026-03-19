/* ── Navbar scroll effect ── */
(function () {
  var navbar = document.getElementById('navbar');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
})();

/* ── Mobile menu toggle ── */
(function () {
  var toggle = document.getElementById('mobile-toggle');
  var menu = document.getElementById('mobile-menu');
  var icon = toggle.querySelector('svg');

  toggle.addEventListener('click', function () {
    var isOpen = menu.classList.toggle('open');
    icon.innerHTML = isOpen
      ? '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>'
      : '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>';
  });

  // Close menu on link click
  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      menu.classList.remove('open');
      icon.innerHTML = '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>';
    });
  });
})();

/* ── FAQ Accordion ── */
(function () {
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var wasOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item').forEach(function (el) {
        el.classList.remove('open');
      });
      // Toggle clicked
      if (!wasOpen) item.classList.add('open');
    });
  });
})();

/* ── Contact form submit ── */
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Sending...';

    setTimeout(function () {
      btn.disabled = false;
      btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Book Free Consultation';
      form.reset();
      showToast("Thank you! We'll get back to you shortly.");
    }, 1000);
  });
})();

/* ── Toast ── */
function showToast(msg) {
  var toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(function () {
    toast.classList.remove('show');
  }, 3000);
}

/* ── Scroll reveal animations ── */
(function () {
  var elements = document.querySelectorAll('.fade-up, .fade-left, .fade-right');
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(function (el) { observer.observe(el); });
})();

/* ── Peekaboo Image Scroll Reveal ── */
(function () {
  var peekabooImage = document.getElementById('peekaboo-image');
  if (!peekabooImage) return;

  // Create observer for scroll-triggered reveal
  var peekabooObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        // Add delay for smoother reveal after main image is visible
        setTimeout(function () {
          peekabooImage.classList.add('visible');
        }, 600);
        peekabooObserver.unobserve(entry.target);
      }
    });
  }, { 
    threshold: 0.3,
    rootMargin: '0px 0px -100px 0px'
  });

  // Also add hover effect for desktop
  var heroImagesContainer = document.querySelector('.hero-images-container');
  if (heroImagesContainer && window.innerWidth >= 768) {
    heroImagesContainer.addEventListener('mouseenter', function () {
      peekabooImage.classList.add('visible');
    });
  }

  peekabooObserver.observe(peekabooImage);
})();

/* ── Package Card Hover Enhancement ── */
(function () {
  var packageCards = document.querySelectorAll('.package-card');
  packageCards.forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      // Add subtle animation on hover
      this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
  });
})();

/* ── Lazy Loading for Images ── */
(function () {
  if ('loading' in HTMLImageElement.prototype) {
    // Browser supports native lazy loading
    var lazyImages = document.querySelectorAll('img[loading="lazy"]');
    lazyImages.forEach(function (img) {
      img.src = img.src;
    });
  } else {
    // Fallback for older browsers
    var lazyImageObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var lazyImage = entry.target;
          lazyImage.src = lazyImage.dataset.src || lazyImage.src;
          lazyImage.classList.remove('lazy');
          lazyImageObserver.unobserve(lazyImage);
        }
      });
    });

    var lazyImages = document.querySelectorAll('img[loading="lazy"]');
    lazyImages.forEach(function (img) {
      lazyImageObserver.observe(img);
    });
  }
})();
