// ============================================================
//  components.js  —  Render collections & products from data
// ============================================================

function renderCollections(containerId, data = COLLECTIONS) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = data.map(col => `
    <div class="col-card reveal">
      <div class="col-img-placeholder">
        <img src="${col.img}" alt="${col.name}"
             onerror="this.style.display='none'; this.parentElement.querySelector('.ph-text') && (this.parentElement.querySelector('.ph-text').style.display='block')"
        />
        <span class="ph-text" style="display:none">${col.placeholder}</span>
      </div>
      <div class="col-card-overlay"></div>
      <div class="col-card-body">
        <div class="col-card-name">${col.name}</div>
        <div class="col-card-sub">${col.sub}</div>
        <a href="${col.href}" class="col-card-link">EXPLORE <span>→</span></a>
      </div>
    </div>
  `).join('');

  // Re-observe new reveal elements
  observeReveals(container);
}


function renderProducts(containerId, data = PRODUCTS) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = data.map(p => `
    <div class="prod-card reveal" data-id="${p.id}">
      <div class="prod-img">
        ${p.tag ? `<span class="prod-tag ${p.tag}">${p.tagLabel}</span>` : ''}
        <img src="${p.img}" alt="${p.name}"
             onerror="this.style.display='none'; this.parentElement.querySelector('.ph-text') && (this.parentElement.querySelector('.ph-text').style.display='flex')"
        />
        <span class="ph-text" style="display:flex; align-items:center; justify-content:center; width:100%; height:100%;">${p.placeholder}</span>
      </div>
      <div class="prod-info">
        <div class="prod-name">${p.name}</div>
        <div class="prod-price">${p.price}</div>
      </div>
      <button class="prod-add-btn" data-id="${p.id}" data-name="${p.name}">ADD TO BAG</button>
    </div>
  `).join('');

  // Attach cart listeners
  container.querySelectorAll('.prod-add-btn').forEach(btn => {
    btn.addEventListener('click', () => addToBag(btn));
  });

  observeReveals(container);
}


function observeReveals(parent) {
  const els = parent.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}
