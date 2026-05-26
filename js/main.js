// ============================================================
//  main.js  —  Navbar scroll, reveal observer, newsletter
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ----- Render dynamic sections -----
  if (document.getElementById('collections-grid')) {
    renderCollections('collections-grid');
  }
  if (document.getElementById('products-grid')) {
    renderProducts('products-grid');
  }

  // ----- Navbar scroll effect -----
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  // ----- Global scroll reveal -----
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => observer.observe(el));

  // ----- Newsletter form -----
  const form = document.getElementById('newsletter-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      const btn   = form.querySelector('button');
      if (input.value) {
        btn.textContent = 'SUBSCRIBED ✓';
        input.value = '';
        setTimeout(() => btn.textContent = 'SUBSCRIBE', 2500);
      }
    });
  }

});
