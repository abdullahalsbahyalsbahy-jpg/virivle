// ============================================================
//  cart.js  —  Simple bag / cart logic
// ============================================================

let cart = JSON.parse(localStorage.getItem('virile-cart') || '[]');

function saveCart() {
  localStorage.setItem('virile-cart', JSON.stringify(cart));
}

function updateBagCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('#bag-count').forEach(el => el.textContent = count);
}

function addToBag(btn) {
  const id   = parseInt(btn.dataset.id);
  const name = btn.dataset.name;

  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    const product = PRODUCTS.find(p => p.id === id);
    cart.push({ id, name, price: product?.price || '', qty: 1 });
  }

  saveCart();
  updateBagCount();

  // Visual feedback
  btn.textContent = 'ADDED ✓';
  btn.classList.add('added');
  setTimeout(() => {
    btn.textContent = 'ADD TO BAG';
    btn.classList.remove('added');
  }, 1800);
}

// Init count on load
document.addEventListener('DOMContentLoaded', updateBagCount);
