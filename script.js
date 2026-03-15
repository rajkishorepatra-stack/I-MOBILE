/* ═══════════════════════════════════════════════════════════
   I-MOBILE — PREMIUM iPHONE STORE
   script.js  |  All JavaScript Interactions & Animations
═══════════════════════════════════════════════════════════ */

/* ────────────────────────────────────────────────────────
   1. PAGE LOADER
──────────────────────────────────────────────────────── */
const loader     = document.getElementById('loader');
const loaderFill = document.getElementById('loaderFill');
let loadPct = 0;

const loadInterval = setInterval(() => {
  loadPct += Math.random() * 18 + 6;
  if (loadPct >= 100) {
    loadPct = 100;
    clearInterval(loadInterval);
    loaderFill.style.width = '100%';
    setTimeout(() => {
      loader.classList.add('out');
      initReveal();
      animateHeroNums();
    }, 400);
  }
  loaderFill.style.width = loadPct + '%';
}, 80);

/* ────────────────────────────────────────────────────────
   2. CUSTOM CURSOR
──────────────────────────────────────────────────────── */
const cursor      = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');
let mx = 0, my = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});

(function trailLoop() {
  tx += (mx - tx) * 0.1;
  ty += (my - ty) * 0.1;
  cursorTrail.style.left = tx + 'px';
  cursorTrail.style.top  = ty + 'px';
  requestAnimationFrame(trailLoop);
})();

const interactiveEls = document.querySelectorAll(
  'a, button, .product-card, .feat-card, .rev-card, input, select, .cc, .stor'
);
interactiveEls.forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.classList.add('hov'); cursorTrail.classList.add('hov'); });
  el.addEventListener('mouseleave', () => { cursor.classList.remove('hov'); cursorTrail.classList.remove('hov'); });
});

/* ────────────────────────────────────────────────────────
   3. NAVBAR: SCROLL + ACTIVE LINKS
──────────────────────────────────────────────────────── */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  highlightNavLink();
});

function highlightNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollMid = window.scrollY + window.innerHeight / 3;
  sections.forEach(sec => {
    const link = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
    if (!link) return;
    const top = sec.offsetTop;
    const btm = top + sec.offsetHeight;
    link.classList.toggle('active-link', scrollMid >= top && scrollMid < btm);
  });
}

/* ────────────────────────────────────────────────────────
   4. HAMBURGER / MOBILE MENU
──────────────────────────────────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.m-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* ────────────────────────────────────────────────────────
   5. SEARCH OVERLAY
──────────────────────────────────────────────────────── */
const navSearch     = document.getElementById('navSearch');
const searchOverlay = document.getElementById('searchOverlay');
const searchClose   = document.getElementById('searchClose');
const searchInput   = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

// Build search data from product cards
const searchData = [
  { name: 'iPhone 16 Pro Max', price: '$1,199', id: 1 },
  { name: 'iPhone 16 Pro',     price: '$999',   id: 2 },
  { name: 'iPhone 16 Plus',    price: '$899',   id: 3 },
  { name: 'iPhone 16',         price: '$799',   id: 4 },
  { name: 'iPhone 15 Pro Max', price: '$1,099', id: 5 },
  { name: 'iPhone 15',         price: '$699',   id: 6 },
  { name: 'iPhone 14 Pro',     price: '$799',   id: 7 },
  { name: 'iPhone SE (3rd Gen)', price: '$429', id: 8 },
];

navSearch.addEventListener('click', () => {
  searchOverlay.classList.add('open');
  setTimeout(() => searchInput.focus(), 100);
});
searchClose.addEventListener('click', closeSearch);
searchOverlay.addEventListener('click', e => { if (e.target === searchOverlay) closeSearch(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); });

function closeSearch() {
  searchOverlay.classList.remove('open');
  searchInput.value = '';
  searchResults.innerHTML = '';
}

searchInput.addEventListener('input', () => {
  const q = searchInput.value.toLowerCase().trim();
  searchResults.innerHTML = '';
  if (!q) return;
  const matches = searchData.filter(p => p.name.toLowerCase().includes(q));
  if (!matches.length) {
    searchResults.innerHTML = `<p style="color:var(--white3);text-align:center;font-size:.85rem;padding:12px;">No iPhones found for "${q}"</p>`;
    return;
  }
  matches.forEach(p => {
    const div = document.createElement('div');
    div.className = 'sr-item';
    div.innerHTML = `<span class="sr-name">${p.name}</span><span class="sr-price">${p.price}</span>`;
    div.addEventListener('click', () => {
      closeSearch();
      document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
    searchResults.appendChild(div);
  });
});

/* ────────────────────────────────────────────────────────
   6. CART STATE
──────────────────────────────────────────────────────── */
let cart = JSON.parse(localStorage.getItem('imobile-cart') || '[]');

function saveCart() {
  localStorage.setItem('imobile-cart', JSON.stringify(cart));
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function updateCartBadge() {
  const badge    = document.getElementById('cartBadge');
  const count    = cart.reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = count;
  badge.classList.toggle('show', count > 0);
  document.getElementById('cartCount').textContent = `(${count})`;
}

function renderCart() {
  const cartItems  = document.getElementById('cartItems');
  const cartEmpty  = document.getElementById('cartEmpty');
  const cartFooter = document.getElementById('cartFooter');
  const cartTotal  = document.getElementById('cartTotal');

  cartItems.innerHTML = '';

  if (!cart.length) {
    cartItems.appendChild(cartEmpty);
    cartFooter.hidden = true;
    return;
  }

  cartFooter.hidden = false;
  cart.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <div class="ci-thumb">📱</div>
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-stor">${item.stor}GB</div>
        <div class="ci-price">$${item.price.toLocaleString()}</div>
        <div class="ci-qty">
          <button class="ci-qty-btn" data-action="dec" data-idx="${idx}">−</button>
          <span class="ci-qty-num">${item.qty}</span>
          <button class="ci-qty-btn" data-action="inc" data-idx="${idx}">+</button>
          <button class="ci-remove" data-idx="${idx}">✕</button>
        </div>
      </div>
    `;
    cartItems.appendChild(div);
  });

  cartTotal.textContent = '$' + getCartTotal().toLocaleString();

  // Qty controls
  cartItems.querySelectorAll('.ci-qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx    = parseInt(btn.dataset.idx);
      const action = btn.dataset.action;
      if (action === 'inc') {
        cart[idx].qty++;
      } else {
        cart[idx].qty--;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
      }
      saveCart();
      renderCart();
      updateCartBadge();
    });
  });
  cartItems.querySelectorAll('.ci-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      cart.splice(parseInt(btn.dataset.idx), 1);
      saveCart();
      renderCart();
      updateCartBadge();
    });
  });
}

function addToCart(name, price, id) {
  const storBtns    = document.querySelectorAll(`.product-card[data-id="${id}"] .stor.active, article[data-id="${id}"] .stor.active`);
  // Find active stor on the matching card
  let storLabel = '128';
  document.querySelectorAll('article.product-card, div.product-card').forEach(card => {
    const addBtn = card.querySelector(`.add-btn[data-id="${id}"], .pc-add-btn[data-id="${id}"]`);
    if (addBtn) {
      const activeStor = card.querySelector('.stor.active');
      if (activeStor) { storLabel = activeStor.dataset.stor; price = parseInt(activeStor.dataset.price); }
    }
  });

  const existing = cart.find(c => c.id === id && c.stor === storLabel);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, name, price, stor: storLabel, qty: 1 });
  }
  saveCart();
  renderCart();
  updateCartBadge();
  showToast(`${name} added to cart!`);
}

// Init cart from storage
renderCart();
updateCartBadge();

/* ────────────────────────────────────────────────────────
   7. CART SIDEBAR OPEN/CLOSE
──────────────────────────────────────────────────────── */
const navCart       = document.getElementById('navCart');
const cartSidebar   = document.getElementById('cartSidebar');
const cartOverlay   = document.getElementById('cartOverlay');
const cartCloseBtn  = document.getElementById('cartCloseBtn');

navCart.addEventListener('click',     openCart);
cartCloseBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click',  closeCart);

function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('open');
  renderCart();
}
function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('open');
}

/* ────────────────────────────────────────────────────────
   8. ADD TO CART BUTTONS (product grid + compare table)
──────────────────────────────────────────────────────── */
function bindAddButtons() {
  document.querySelectorAll('.add-btn, .cmp-add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const name  = btn.dataset.product;
      const price = parseInt(btn.dataset.price);
      const id    = parseInt(btn.dataset.id);
      addToCart(name, price, id);

      // Add success animation
      const orig = btn.innerHTML;
      btn.innerHTML = '✓ Added!';
      btn.classList.add('added');
      setTimeout(() => {
        btn.innerHTML = orig;
        btn.classList.remove('added');
      }, 1500);
    });
  });
}
bindAddButtons();

/* ────────────────────────────────────────────────────────
   9. STORAGE SELECTOR (updates price on card)
──────────────────────────────────────────────────────── */
document.querySelectorAll('.product-card, article.product-card').forEach(card => {
  card.querySelectorAll('.stor').forEach(btn => {
    btn.addEventListener('click', () => {
      card.querySelectorAll('.stor').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const newPrice = parseInt(btn.dataset.price);
      const priceEl  = card.querySelector('.pc-price');
      if (priceEl) {
        priceEl.textContent = '$' + newPrice.toLocaleString();
        // Animate price change
        priceEl.style.transform = 'scale(1.2)';
        priceEl.style.color     = 'var(--blue-l)';
        setTimeout(() => {
          priceEl.style.transform = '';
          priceEl.style.color     = '';
        }, 300);
      }
      // Update add btn price
      const addBtn = card.querySelector('.add-btn');
      if (addBtn) addBtn.dataset.price = newPrice;
    });
  });
});

/* ────────────────────────────────────────────────────────
   10. WISHLIST TOGGLE
──────────────────────────────────────────────────────── */
let wishlist = JSON.parse(localStorage.getItem('imobile-wish') || '[]');

document.querySelectorAll('.pc-wish').forEach(btn => {
  const id = parseInt(btn.dataset.id);
  if (wishlist.includes(id)) btn.classList.add('active');

  btn.addEventListener('click', () => {
    const idx = wishlist.indexOf(id);
    if (idx > -1) {
      wishlist.splice(idx, 1);
      btn.classList.remove('active');
      showToast('Removed from wishlist');
    } else {
      wishlist.push(id);
      btn.classList.add('active');
      showToast('Added to wishlist ♥');
    }
    localStorage.setItem('imobile-wish', JSON.stringify(wishlist));
  });
});

/* ────────────────────────────────────────────────────────
   11. PRODUCT FILTER + SORT
──────────────────────────────────────────────────────── */
const filterBtns  = document.querySelectorAll('.f-btn');
const sortSelect  = document.getElementById('sortSelect');
const productGrid = document.getElementById('productGrid');
let activeFilter  = 'all';

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    applyFilterSort();
  });
});

sortSelect.addEventListener('change', applyFilterSort);

function applyFilterSort() {
  const cards = [...productGrid.querySelectorAll('article')];
  const sort  = sortSelect.value;

  // Filter
  cards.forEach(card => {
    const cat   = card.dataset.category;
    const show  = activeFilter === 'all' || cat === activeFilter;
    card.classList.toggle('hidden', !show);
    if (show) {
      card.style.animation = 'fadeCardIn .35s var(--spring) both';
      setTimeout(() => { card.style.animation = ''; }, 400);
    }
  });

  // Sort visible cards
  const visible = cards.filter(c => !c.classList.contains('hidden'));
  visible.sort((a, b) => {
    if (sort === 'price-asc')  return parseInt(a.dataset.price) - parseInt(b.dataset.price);
    if (sort === 'price-desc') return parseInt(b.dataset.price) - parseInt(a.dataset.price);
    if (sort === 'name')       return a.dataset.name.localeCompare(b.dataset.name);
    return 0;
  });
  visible.forEach((card, i) => {
    card.style.order = i;
    card.style.animationDelay = (i * 60) + 'ms';
  });
}

// Inject card animation keyframe
const styleEl = document.createElement('style');
styleEl.textContent = `
  @keyframes fadeCardIn {
    from { opacity:0; transform:translateY(24px) scale(.95); }
    to   { opacity:1; transform:none; }
  }
`;
document.head.appendChild(styleEl);

/* ────────────────────────────────────────────────────────
   12. SCROLL REVEAL (custom AOS)
──────────────────────────────────────────────────────── */
function initReveal() {
  const els = document.querySelectorAll('[data-reveal]');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el    = entry.target;
      const delay = parseInt(el.dataset.delay || 0);
      setTimeout(() => el.classList.add('revealed'), delay);
      obs.unobserve(el);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  els.forEach(el => obs.observe(el));
}

/* ────────────────────────────────────────────────────────
   13. HERO STATS NUMBER ANIMATION
──────────────────────────────────────────────────────── */
function animateHeroNums() {
  // Nothing needs counting here — values are static display labels
  // But animate them in with a stagger
  document.querySelectorAll('.hs').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
    setTimeout(() => {
      el.style.transition = 'opacity .5s ease, transform .5s cubic-bezier(.34,1.56,.64,1)';
      el.style.opacity = '';
      el.style.transform = '';
    }, 800 + i * 120);
  });
}

/* ────────────────────────────────────────────────────────
   14. TOAST NOTIFICATION
──────────────────────────────────────────────────────── */
const toast    = document.getElementById('toast');
const toastMsg = document.getElementById('toastMsg');
let toastTimer;

function showToast(msg) {
  toastMsg.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ────────────────────────────────────────────────────────
   15. CHECKOUT MODAL
──────────────────────────────────────────────────────── */
const checkoutBtn   = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const modalOverlay  = document.getElementById('modalOverlay');
const modalClose    = document.getElementById('modalClose');
const checkoutForm  = document.getElementById('checkoutForm');
const cmPayBtn      = document.getElementById('cmPayBtn');
const cmPayText     = document.getElementById('cmPayText');
const cmLoader      = document.getElementById('cmLoader');
const cmTotal       = document.getElementById('cmTotal');
const cmSummary     = document.getElementById('cmSummary');
const cmSuccess     = document.getElementById('cmSuccess');
const cmSuccessClose = document.getElementById('cmSuccessClose');

checkoutBtn.addEventListener('click', openModal);
modalOverlay.addEventListener('click', closeModal);
modalClose.addEventListener('click', closeModal);

function openModal() {
  if (!cart.length) { showToast('Your cart is empty!'); return; }
  closeCart();

  // Build summary
  cmSummary.innerHTML = '';
  cart.forEach(item => {
    const row = document.createElement('div');
    row.className = 'cos-item';
    row.innerHTML = `<span>${item.name} (${item.stor}GB) × ${item.qty}</span><span>$${(item.price * item.qty).toLocaleString()}</span>`;
    cmSummary.appendChild(row);
  });
  const totalRow = document.createElement('div');
  totalRow.className = 'cos-total';
  totalRow.innerHTML = `<span>Total</span><span>$${getCartTotal().toLocaleString()}</span>`;
  cmSummary.appendChild(totalRow);
  cmTotal.textContent = '$' + getCartTotal().toLocaleString();

  checkoutModal.classList.add('open');
  modalOverlay.classList.add('open');
  checkoutForm.hidden = false;
  cmSuccess.hidden    = true;
}

window.closeModal = function() {
  checkoutModal.classList.remove('open');
  modalOverlay.classList.remove('open');
};

// Card number formatting
const cardNumInput = document.getElementById('cardNumInput');
if (cardNumInput) {
  cardNumInput.addEventListener('input', () => {
    let v = cardNumInput.value.replace(/\D/g, '').slice(0, 16);
    cardNumInput.value = v.match(/.{1,4}/g)?.join(' ') || v;
  });
}

checkoutForm.addEventListener('submit', e => {
  e.preventDefault();
  const inputs = checkoutForm.querySelectorAll('input[required]');
  let valid = true;
  inputs.forEach(inp => {
    if (!inp.value.trim()) { inp.style.borderColor = 'var(--red)'; valid = false; }
    else inp.style.borderColor = '';
  });
  if (!valid) { showToast('Please fill all required fields'); return; }

  // Processing animation
  cmPayText.hidden = true;
  cmLoader.hidden  = false;
  cmPayBtn.disabled = true;
  cmPayBtn.style.opacity = '.7';

  setTimeout(() => {
    checkoutForm.hidden = true;
    cmSuccess.hidden    = false;
    cmPayText.hidden    = false;
    cmLoader.hidden     = true;
    cmPayBtn.disabled   = false;
    cmPayBtn.style.opacity = '';
  }, 2000);
});

window.clearCart = function() {
  cart = [];
  saveCart();
  renderCart();
  updateCartBadge();
  closeModal();
};

cmSuccessClose.addEventListener('click', () => {
  window.clearCart();
});

/* ────────────────────────────────────────────────────────
   16. COLOR DOT HOVER — show color name tooltip
──────────────────────────────────────────────────────── */
document.querySelectorAll('.cc').forEach(dot => {
  dot.addEventListener('click', () => {
    const card = dot.closest('.product-card');
    card.querySelectorAll('.cc').forEach(d => d.classList.remove('active'));
    dot.classList.add('active');

    // Update phone frame color hint (visual only)
    const iphone = card.querySelector('.pc-iphone');
    if (iphone) {
      iphone.style.transform = 'scale(1.05) translateY(-4px)';
      setTimeout(() => { iphone.style.transform = ''; }, 300);
    }
  });

  // Tooltip
  dot.setAttribute('title', dot.title);
});

/* ────────────────────────────────────────────────────────
   17. PRODUCT CARD 3D TILT
──────────────────────────────────────────────────────── */
document.querySelectorAll('article.product-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x    = ((e.clientX - rect.left) / rect.width  - 0.5) * 10;
    const y    = ((e.clientY - rect.top)  / rect.height - 0.5) * 10;
    card.style.transform = `translateY(-12px) scale(1.01) rotateX(${-y}deg) rotateY(${x}deg)`;
    card.style.transition = 'transform .06s linear';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform .4s cubic-bezier(.34,1.56,.64,1)';
    card.style.transform  = '';
  });
});

/* ────────────────────────────────────────────────────────
   18. FEAT CARD ICON ANIMATION
──────────────────────────────────────────────────────── */
document.querySelectorAll('.feat-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    const icon = card.querySelector('.fi');
    icon.style.animation = 'none';
    void icon.offsetWidth; // reflow
    icon.style.animation = 'iconBounce .4s cubic-bezier(.34,1.56,.64,1)';
  });
});

const iconStyle = document.createElement('style');
iconStyle.textContent = `
  @keyframes iconBounce {
    0%   { transform:scale(1) rotate(0deg); }
    40%  { transform:scale(1.25) rotate(-8deg); }
    70%  { transform:scale(1.1) rotate(5deg); }
    100% { transform:scale(1.1) rotate(5deg); }
  }
`;
document.head.appendChild(iconStyle);

/* ────────────────────────────────────────────────────────
   19. RIPPLE EFFECT ON BUTTONS
──────────────────────────────────────────────────────── */
document.querySelectorAll('.btn-primary, .add-btn, .checkout-btn, .cm-pay-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const rect   = btn.getBoundingClientRect();
    const size   = Math.max(rect.width, rect.height) * 2;
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute; border-radius:50%; pointer-events:none;
      background:rgba(255,255,255,0.2);
      width:${size}px; height:${size}px;
      left:${e.clientX - rect.left - size/2}px;
      top:${e.clientY - rect.top - size/2}px;
      transform:scale(0);
      animation:ripple .55s ease-out forwards;
    `;
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `@keyframes ripple { to { transform:scale(1); opacity:0; } }`;
document.head.appendChild(rippleStyle);

/* ────────────────────────────────────────────────────────
   20. SMOOTH ANCHOR NAVIGATION
──────────────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 72;
    const top    = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ────────────────────────────────────────────────────────
   21. NEWSLETTER FORM
──────────────────────────────────────────────────────── */
document.getElementById('nlForm').addEventListener('submit', e => {
  e.preventDefault();
  const input = e.target.querySelector('input');
  showToast(`✓ Subscribed with ${input.value}`);
  input.value = '';
});

/* ────────────────────────────────────────────────────────
   22. COMPARE TABLE ADD BUTTONS
──────────────────────────────────────────────────────── */
document.querySelectorAll('.cmp-add-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const name  = btn.dataset.product;
    const price = parseInt(btn.dataset.price);
    const id    = parseInt(btn.dataset.id);
    cart.push({ id, name, price, stor: '128', qty: 1 });
    saveCart();
    renderCart();
    updateCartBadge();
    showToast(`${name} added to cart!`);
  });
});

/* ────────────────────────────────────────────────────────
   23. REVIEWS DRAG SCROLL
──────────────────────────────────────────────────────── */
const revTrack = document.getElementById('revTrack');
if (revTrack) {
  let dragging = false, sx = 0, sl = 0;
  revTrack.addEventListener('mousedown',  e => { dragging = true; sx = e.pageX - revTrack.offsetLeft; sl = revTrack.scrollLeft; revTrack.style.animationPlayState = 'paused'; });
  revTrack.addEventListener('mouseleave', () => { dragging = false; revTrack.style.animationPlayState = ''; });
  revTrack.addEventListener('mouseup',    () => { dragging = false; revTrack.style.animationPlayState = ''; });
  revTrack.addEventListener('mousemove',  e => {
    if (!dragging) return;
    e.preventDefault();
    revTrack.scrollLeft = sl - (e.pageX - revTrack.offsetLeft - sx) * 1.5;
  });
}

/* ────────────────────────────────────────────────────────
   24. HERO PHONE PARALLAX ON MOUSE
──────────────────────────────────────────────────────── */
const heroSection = document.getElementById('home');
const heroPhone   = document.querySelector('.hero-phone-wrap');

if (heroSection && heroPhone) {
  heroSection.addEventListener('mousemove', e => {
    const rect = heroSection.getBoundingClientRect();
    const x    = (e.clientX - rect.left - rect.width  / 2) / rect.width;
    const y    = (e.clientY - rect.top  - rect.height / 2) / rect.height;
    heroPhone.style.transform = `translateY(${y * -15}px) translateX(${x * 10}px) rotate(${x * 3 - 2}deg)`;
  });
  heroSection.addEventListener('mouseleave', () => {
    heroPhone.style.transform = '';
    heroPhone.style.transition = 'transform .8s cubic-bezier(.34,1.56,.64,1)';
    setTimeout(() => { heroPhone.style.transition = ''; }, 800);
  });
}

/* ────────────────────────────────────────────────────────
   25. COMPARE TABLE ROW HOVER HIGHLIGHT
──────────────────────────────────────────────────────── */
document.querySelectorAll('.cmp-table tbody tr').forEach(row => {
  row.addEventListener('mouseenter', () => {
    row.style.background = 'rgba(10,132,255,0.03)';
  });
  row.addEventListener('mouseleave', () => {
    row.style.background = '';
  });
});

/* ────────────────────────────────────────────────────────
   26. DYNAMIC ISLAND CLICK ANIMATION
──────────────────────────────────────────────────────── */
const islandEl = document.querySelector('.iph-island');
if (islandEl) {
  setInterval(() => {
    islandEl.style.width    = '120px';
    islandEl.style.height   = '34px';
    islandEl.style.borderRadius = '20px';
    islandEl.style.transition   = 'all .4s cubic-bezier(.34,1.56,.64,1)';
    setTimeout(() => {
      islandEl.style.width    = '80px';
      islandEl.style.height   = '22px';
    }, 1200);
  }, 4000);
}

/* ────────────────────────────────────────────────────────
   27. FLOATING BADGE PARALLAX ON SCROLL
──────────────────────────────────────────────────────── */
const floatingBadges = document.querySelectorAll('.hv-badge');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  floatingBadges.forEach((badge, i) => {
    const speed = (i + 1) * 0.04;
    badge.style.transform = `translateY(${scrollY * speed}px)`;
  });
});

/* ────────────────────────────────────────────────────────
   28. PROMO BANNER PHONE STACK HOVER
──────────────────────────────────────────────────────── */
const pbPhones = document.querySelectorAll('.pbp');
pbPhones.forEach((ph, i) => {
  ph.addEventListener('mouseenter', () => {
    ph.style.transform = `translateY(-16px) rotate(${(i-1)*8}deg) scale(1.1)`;
    ph.style.transition = 'transform .3s cubic-bezier(.34,1.56,.64,1)';
  });
  ph.addEventListener('mouseleave', () => {
    ph.style.transform = '';
  });
});

/* ────────────────────────────────────────────────────────
   CONSOLE SIGNATURE
──────────────────────────────────────────────────────── */
console.log(
  '%c 📱 I-Mobile ',
  'background:linear-gradient(135deg,#0A84FF,#BF5AF2);color:white;font-size:14px;font-weight:900;padding:8px 16px;border-radius:8px;',
  '\nPremium iPhone Store — Built with HTML, CSS & JavaScript'
);
