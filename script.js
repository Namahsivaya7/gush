/**
 * Gushwork Assignment - Main JavaScript
 * Handles: sticky header, product image carousel with zoom, FAQ accordion,
 * applications carousel navigation, catalogue form.
 * Runs after sections are loaded (sectionsLoaded event from sections-loader.js).
 */

(function () {
  'use strict';

  function init() {
  // --- Sticky header: show when scrolled past first fold, hide when back at top ---
  var stickyHeader = document.getElementById('stickyHeader');
  var firstFoldHeight = typeof window.innerHeight === 'number' ? window.innerHeight : 600;

  function updateStickyHeader() {
    if (!stickyHeader) return;
    var scrollY = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollY > firstFoldHeight * 0.8) {
      stickyHeader.classList.add('visible');
      stickyHeader.setAttribute('aria-hidden', 'false');
    } else {
      stickyHeader.classList.remove('visible');
      stickyHeader.setAttribute('aria-hidden', 'true');
    }
  }

  window.addEventListener('scroll', function () {
    requestAnimationFrame(updateStickyHeader);
  }, { passive: true });
  updateStickyHeader();

  // --- Product image carousel with thumbnails and hover zoom ---
  var carouselMain = document.getElementById('carouselMain');
  var carouselThumbnails = document.getElementById('carouselThumbnails');
  var zoomLens = document.getElementById('zoomLens');
  var images = carouselMain ? carouselMain.querySelectorAll('.carousel-image') : [];
  var thumbs = carouselThumbnails ? carouselThumbnails.querySelectorAll('.thumb') : [];
  var prevBtn = document.querySelector('.carousel-btn-prev');
  var nextBtn = document.querySelector('.carousel-btn-next');
  var currentIndex = 0;
  var zoomEnabled = true;
  var lensSize = 120;
  var zoomScale = 2;

  function setCarouselIndex(index) {
    var n = images.length;
    if (n === 0) return;
    currentIndex = ((index % n) + n) % n;

    images.forEach(function (img, i) {
      img.classList.toggle('active', i === currentIndex);
    });
    thumbs.forEach(function (thumb, i) {
      thumb.classList.toggle('active', i === currentIndex);
      thumb.setAttribute('aria-selected', i === currentIndex);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      setCarouselIndex(currentIndex - 1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      setCarouselIndex(currentIndex + 1);
    });
  }

  thumbs.forEach(function (thumb, i) {
    thumb.addEventListener('click', function () {
      setCarouselIndex(i);
    });
  });

  // Zoom on hover: show lens and magnified preview
  if (carouselMain && zoomLens && images.length) {
    var activeImg = function () {
      return carouselMain.querySelector('.carousel-image.active');
    };

    carouselMain.addEventListener('mouseenter', function () {
      if (!activeImg()) return;
      carouselMain.classList.add('zoom-active');
    });

    carouselMain.addEventListener('mouseleave', function () {
      carouselMain.classList.remove('zoom-active');
      zoomLens.style.display = 'none';
    });

    carouselMain.addEventListener('mousemove', function (e) {
      var img = activeImg();
      if (!img || !zoomEnabled) return;

      var rect = carouselMain.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;

      // Keep lens within bounds
      var half = lensSize / 2;
      var left = Math.max(half, Math.min(rect.width - half, x));
      var top = Math.max(half, Math.min(rect.height - half, y));

      zoomLens.style.width = lensSize + 'px';
      zoomLens.style.height = lensSize + 'px';
      zoomLens.style.left = (left - half) + 'px';
      zoomLens.style.top = (top - half) + 'px';
      zoomLens.style.display = 'block';

      // Show zoomed region inside lens via background-image
      var imgRect = img.getBoundingClientRect();
      var imgLeft = imgRect.left - rect.left;
      var imgTop = imgRect.top - rect.top;
      var relX = x - imgLeft;
      var relY = y - imgTop;
      var src = img.currentSrc || img.src;
      zoomLens.style.backgroundImage = 'url(' + src + ')';
      zoomLens.style.backgroundSize = (imgRect.width * zoomScale) + 'px ' + (imgRect.height * zoomScale) + 'px';
      zoomLens.style.backgroundPosition = (-(left - half - imgLeft) * zoomScale + (half * zoomScale) - half) + 'px ' + (-(top - half - imgTop) * zoomScale + (half * zoomScale) - half) + 'px';
      zoomLens.style.backgroundRepeat = 'no-repeat';
    });
  }

  // --- FAQ accordion ---
  var faqItems = document.querySelectorAll('[data-faq]');

  faqItems.forEach(function (item) {
    var btn = item.querySelector('.faq-question');
    var answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    var isExpanded = item.getAttribute('data-expanded') === 'true' || !answer.hasAttribute('hidden');

    function setExpanded(expanded) {
      isExpanded = expanded;
      item.setAttribute('data-expanded', expanded ? 'true' : 'false');
      btn.setAttribute('aria-expanded', expanded);
      var icon = btn.querySelector('.faq-icon');
      if (icon) icon.textContent = expanded ? '^' : 'v';
      if (expanded) {
        answer.removeAttribute('hidden');
      } else {
        answer.setAttribute('hidden', '');
      }
    }

    if (!item.hasAttribute('data-expanded')) {
      setExpanded(isExpanded);
    }

    btn.addEventListener('click', function () {
      setExpanded(!isExpanded);
    });
  });

  // --- Applications carousel navigation ---
  var applicationsCarousel = document.getElementById('applicationsCarousel');
  var prevAppBtn = document.querySelector('.prev-app');
  var nextAppBtn = document.querySelector('.next-app');

  if (applicationsCarousel && prevAppBtn && nextAppBtn) {
    var cardWidth = 320 + 24; // card width + gap
    prevAppBtn.addEventListener('click', function () {
      applicationsCarousel.scrollBy({ left: -cardWidth, behavior: 'smooth' });
    });
    nextAppBtn.addEventListener('click', function () {
      applicationsCarousel.scrollBy({ left: cardWidth, behavior: 'smooth' });
    });
  }

  // --- Catalogue form: prevent default and optional feedback ---
  var catalogueForm = document.getElementById('catalogueForm');
  if (catalogueForm) {
    catalogueForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var emailInput = document.getElementById('catalogue-email');
      var email = emailInput && emailInput.value ? emailInput.value.trim() : '';
      if (email) {
        console.log('Catalogue requested for:', email);
        if (emailInput) emailInput.value = '';
      }
    });
  }

  // --- Manufacturing tabs: switch panel on tab click ---
  var manufacturingTabs = document.querySelectorAll('.manufacturing-tab');
  var manufacturingPanels = document.querySelectorAll('.manufacturing-panel');
  manufacturingTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var tabId = tab.getAttribute('data-tab');
      if (!tabId) return;
      manufacturingTabs.forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      var panelId = 'panel-' + tabId;
      manufacturingPanels.forEach(function (panel) {
        if (panel.id === panelId) {
          panel.removeAttribute('hidden');
        } else {
          panel.setAttribute('hidden', '');
        }
      });
    });
  });

  // --- Contact form: prevent default submit ---
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      console.log('Contact form submitted');
    });
  }

  // --- Global section dots: scroll to section on click ---
  var globalDots = document.getElementById('globalDots');
  if (globalDots) {
    var sections = ['product', 'specs', 'features', 'applications', 'faq'];
    globalDots.querySelectorAll('.dot').forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        globalDots.querySelectorAll('.dot').forEach(function (d) {
          d.classList.remove('active');
          d.setAttribute('aria-selected', 'false');
        });
        dot.classList.add('active');
        dot.setAttribute('aria-selected', 'true');
        var id = sections[i];
        if (id) {
          var el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }
  } // end init()

  // Run init after section HTML is injected
  document.addEventListener('sectionsLoaded', init);
})();
