/**
 * Loads all 11 section HTML files and injects them into index.html.
 * Dispatches 'sectionsLoaded' when done so script.js can initialize.
 */
(function () {
  'use strict';

  var sections = [
    { id: 'section-hero', url: 'sections/hero.html' },
    { id: 'section-specs', url: 'sections/specs.html' },
    { id: 'section-features', url: 'sections/features.html' },
    { id: 'section-portfolio', url: 'sections/portfolio.html' },
    { id: 'section-manufacturing', url: 'sections/manufacturing.html' },
    { id: 'section-testimonials', url: 'sections/testimonials.html' },
    { id: 'section-resources', url: 'sections/resources.html' },
    { id: 'section-contact', url: 'sections/contact.html' },
    { id: 'section-faq', url: 'sections/faq.html' },
    { id: 'section-catalogue', url: 'sections/catalogue.html' },
    { id: 'section-applications', url: 'sections/applications.html' }
  ];

  function loadSection(entry) {
    return fetch(entry.url)
      .then(function (res) { return res.text(); })
      .then(function (html) {
        var el = document.getElementById(entry.id);
        if (el) el.innerHTML = html.trim();
      })
      .catch(function (err) {
        console.warn('Could not load ' + entry.url + ':', err);
      });
  }

  function loadAll() {
    return Promise.all(sections.map(loadSection));
  }

  function onReady() {
    loadAll().then(function () {
      document.dispatchEvent(new CustomEvent('sectionsLoaded'));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady);
  } else {
    onReady();
  }
})();
