// ============================================================
// MAIN — site-wide bootstrap (year, smooth scroll)
// ============================================================

(function () {
  document.addEventListener('DOMContentLoaded', function () {
    // Inject current year
    const years = document.querySelectorAll('[data-year]');
    const y = new Date().getFullYear();
    years.forEach((el) => (el.textContent = y));

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        const id = link.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  });
})();
