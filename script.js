// ===== PRODUCT DATA (for search) =====
const PRODUCTS = [
  { name: 'Lumière Sérum', category: 'Anti-Aging', price: 89, img: 'https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=200&q=60&auto=format&fit=crop', variant: '30ml · Anti-Aging' },
  { name: 'Velvet Crème', category: 'Hydration', price: 64, img: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=200&q=60&auto=format&fit=crop', variant: '50ml · Moisturizing' },
  { name: 'Radiance Oil', category: 'Brightening', price: 72, img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=200&q=60&auto=format&fit=crop', variant: '30ml · Brightening' },
  { name: 'Calm Balm', category: 'Sensitive', price: 48, img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=60&auto=format&fit=crop', variant: '60ml · Sensitive' },
  { name: 'Eye Élixir', category: 'Anti-Aging', price: 95, img: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=200&q=60&auto=format&fit=crop', variant: '15ml · Eye Care' },
  { name: 'Aqua Mist', category: 'Hydration', price: 38, img: 'https://images.unsplash.com/photo-1617922001439-4a2e6562f328?w=200&q=60&auto=format&fit=crop', variant: '100ml · Hydrating Mist' },
  { name: 'Glow Mask', category: 'Brightening', price: 54, img: 'https://images.unsplash.com/photo-1614875876254-efc78a5e3d4e?w=200&q=60&auto=format&fit=crop', variant: '75ml · Weekly Mask' },
  { name: 'Night Ritual Crème', category: 'Anti-Aging', price: 118, img: 'https://images.unsplash.com/photo-1515688594390-b649af70d282?w=200&q=60&auto=format&fit=crop', variant: '50ml · Night Treatment' },
  { name: 'Pure Cleanse', category: 'Sensitive', price: 42, img: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=200&q=60&auto=format&fit=crop', variant: '150ml · Gentle Cleanser' },
  { name: 'Toning Essence', category: 'Hydration', price: 56, img: 'https://images.unsplash.com/photo-1516726817505-f5ed825624d8?w=200&q=60&auto=format&fit=crop', variant: '120ml · Essence' },
];

// ===== HEADER SCROLL =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== HERO SLIDER =====
const slides = document.querySelectorAll('.slide');
const heroDots = document.querySelectorAll('.hero-dots .dot');
let current = 0, sliderTimer;

function goTo(n) {
  slides[current].classList.remove('active');
  heroDots[current].classList.remove('active');
  current = (n + slides.length) % slides.length;
  slides[current].classList.add('active');
  heroDots[current].classList.add('active');
}
function startHero() { sliderTimer = setInterval(() => goTo(current + 1), 5500); }

document.querySelector('.hero-prev')?.addEventListener('click', () => { clearInterval(sliderTimer); goTo(current - 1); startHero(); });
document.querySelector('.hero-next')?.addEventListener('click', () => { clearInterval(sliderTimer); goTo(current + 1); startHero(); });
heroDots.forEach((d, i) => d.addEventListener('click', () => { clearInterval(sliderTimer); goTo(i); startHero(); }));
startHero();

// ===== TESTIMONIAL SLIDER =====
const tTrack = document.querySelector('.t-track');
const tDots = document.querySelectorAll('.t-dot');
let tCurrent = 0;

function goToT(n) {
  tDots[tCurrent].classList.remove('active');
  tCurrent = (n + tDots.length) % tDots.length;
  tTrack.style.transform = `translateX(-${tCurrent * 100}%)`;
  tDots[tCurrent].classList.add('active');
}
tDots.forEach((d, i) => d.addEventListener('click', () => goToT(i)));
setInterval(() => goToT(tCurrent + 1), 6000);

// ===== PRODUCT FILTER =====
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const filter = this.dataset.filter;
    document.querySelectorAll('.product-card').forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

// ===== CART =====
let cartItems = [];
function getCartCount() { return cartItems.reduce((s, i) => s + i.qty, 0); }
function getCartTotal() { return cartItems.reduce((s, i) => s + i.price * i.qty, 0); }

function updateCartBadge() {
  const count = getCartCount();
  const badge = document.getElementById('cartCount');
  if (badge) { badge.textContent = count || ''; badge.classList.toggle('visible', count > 0); }
}

function renderCart() {
  const body = document.getElementById('cartBody');
  const subtotalEl = document.getElementById('cartSubtotal');
  const headCount = document.getElementById('cartHeadCount');
  if (headCount) headCount.textContent = getCartCount() > 0 ? `(${getCartCount()})` : '';
  if (!cartItems.length) {
    body.innerHTML = `<div class="cart-empty"><div class="cart-empty-icon">🛍️</div><p>Your cart is empty</p></div>`;
    if (subtotalEl) subtotalEl.textContent = '$0.00';
    return;
  }
  body.innerHTML = cartItems.map(item => `
    <div class="cart-item">
      <div class="cart-item-img"><img src="${item.img}" alt="${item.name}"/></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-variant">${item.variant}</div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
          <button class="cart-remove" onclick="removeItem(${item.id})">×</button>
        </div>
      </div>
      <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
    </div>`).join('');
  if (subtotalEl) subtotalEl.textContent = `$${getCartTotal().toFixed(2)}`;
}

function openCart() {
  document.getElementById('cartOverlay').classList.add('open');
  document.getElementById('cartDrawer').classList.add('open');
  document.body.style.overflow = 'hidden';
  renderCart();
}
function closeCart() {
  document.getElementById('cartOverlay').classList.remove('open');
  document.getElementById('cartDrawer').classList.remove('open');
  document.body.style.overflow = '';
}

window.changeQty = function(id, delta) {
  const item = cartItems.find(i => i.id === id);
  if (item) { item.qty = Math.max(1, item.qty + delta); renderCart(); updateCartBadge(); }
};
window.removeItem = function(id) {
  cartItems = cartItems.filter(i => i.id !== id);
  renderCart(); updateCartBadge();
};

function addToCart(name, price, variant, img) {
  const existing = cartItems.find(i => i.name === name);
  if (existing) { existing.qty++; }
  else { cartItems.push({ id: Date.now(), name, price, variant, img: img || '', qty: 1 }); }
  updateCartBadge(); openCart();
}

document.getElementById('cartBtn')?.addEventListener('click', openCart);
document.getElementById('cartOverlay')?.addEventListener('click', closeCart);
document.getElementById('cartClose')?.addEventListener('click', closeCart);
document.getElementById('continueBtn')?.addEventListener('click', closeCart);

// ===== QUICK ADD =====
document.querySelectorAll('.quick-add').forEach(btn => {
  btn.addEventListener('click', function(e) {
    e.stopPropagation();
    const card = this.closest('.product-card');
    const name = this.dataset.name || card.querySelector('.product-name')?.textContent || 'Product';
    const price = parseFloat(this.dataset.price) || 49;
    const variant = this.dataset.variant || 'Standard';
    const img = card.querySelector('img')?.src || '';
    addToCart(name, price, variant, img);
    const orig = this.textContent;
    this.textContent = '✓ Added!';
    this.style.background = '#2d6a4f';
    setTimeout(() => { this.textContent = orig; this.style.background = ''; }, 1500);
  });
});

// ===== WISHLIST =====
document.querySelectorAll('.wishlist-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    e.stopPropagation();
    const isWished = this.textContent === '♥';
    this.textContent = isWished ? '♡' : '♥';
    this.style.color = isWished ? '' : '#c0392b';
  });
});

// ===== CHECKOUT MODAL =====
const modalOverlay = document.getElementById('modalOverlay');

function openModal() {
  closeCart();
  const total = getCartTotal();
  const totalEl = document.getElementById('modalTotal');
  if (totalEl) totalEl.textContent = `$${(total + 8.5).toFixed(2)}`;
  const itemsEl = document.getElementById('modalItems');
  if (itemsEl) {
    itemsEl.innerHTML = cartItems.map(i =>
      `<div class="order-row"><span>${i.name} × ${i.qty}</span><span>$${(i.price*i.qty).toFixed(2)}</span></div>`
    ).join('') || '<div class="order-row" style="color:var(--muted)"><span>No items</span></div>';
  }
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('checkoutBtn')?.addEventListener('click', openModal);
document.getElementById('modalClose')?.addEventListener('click', closeModal);
modalOverlay?.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });

// ===== PAYMENT TABS =====
document.querySelectorAll('.pay-tab').forEach(tab => {
  tab.addEventListener('click', function() {
    document.querySelectorAll('.pay-tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
    const type = this.dataset.type;
    document.getElementById('payCardFields').style.display = type === 'card' ? 'block' : 'none';
    document.getElementById('payPaypalInfo').style.display = type === 'paypal' ? 'block' : 'none';
    document.getElementById('payAppleInfo').style.display = type === 'applepay' ? 'block' : 'none';
    document.getElementById('payKlarnaInfo').style.display = type === 'klarna' ? 'block' : 'none';
  });
});

// Card formatting
document.getElementById('cardNum')?.addEventListener('input', function() {
  let v = this.value.replace(/\D/g,'').substring(0,16);
  this.value = v.replace(/(\d{4})(?=\d)/g,'$1 ');
});
document.getElementById('cardExp')?.addEventListener('input', function() {
  let v = this.value.replace(/\D/g,'').substring(0,4);
  if (v.length >= 2) v = v.slice(0,2) + ' / ' + v.slice(2);
  this.value = v;
});
document.getElementById('cardCvv')?.addEventListener('input', function() {
  this.value = this.value.replace(/\D/g,'').substring(0,4);
});

// Pay Now
document.getElementById('payNowBtn')?.addEventListener('click', function() {
  const btn = this;
  btn.innerHTML = '<span style="display:inline-block;animation:spin 0.8s linear infinite">⟳</span> &nbsp;Processing...';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = '✓ &nbsp;Payment Successful!';
    btn.style.background = '#2d6a4f';
    setTimeout(() => {
      closeModal(); cartItems = []; renderCart(); updateCartBadge();
      btn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Complete Payment';
      btn.style.background = ''; btn.disabled = false;
    }, 2200);
  }, 2000);
});

// ===== SEARCH MODAL =====
const searchOverlay = document.getElementById('searchOverlay');

function openSearch() {
  searchOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('searchInput')?.focus(), 100);
  renderSearchSuggestions('');
}
function closeSearch() {
  searchOverlay.classList.remove('open');
  document.body.style.overflow = '';
  document.getElementById('searchInput').value = '';
  document.getElementById('searchResults').innerHTML = '';
}

function renderSearchSuggestions(query) {
  const resultsEl = document.getElementById('searchResults');
  const suggestEl = document.querySelector('.search-suggestions');
  if (!query.trim()) {
    resultsEl.innerHTML = '';
    if (suggestEl) suggestEl.style.display = 'block';
    return;
  }
  if (suggestEl) suggestEl.style.display = 'none';
  const q = query.toLowerCase();
  const matches = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  );
  if (!matches.length) {
    resultsEl.innerHTML = `<div class="search-no-results">No products found for "<strong>${query}</strong>"</div>`;
    return;
  }
  resultsEl.innerHTML = matches.map(p => `
    <div class="search-result-item" onclick="addToCart('${p.name}',${p.price},'${p.variant}','${p.img}');closeSearch()">
      <div class="search-result-img"><img src="${p.img}" alt="${p.name}"/></div>
      <div class="search-result-info">
        <div class="search-result-name">${p.name}</div>
        <div class="search-result-cat">${p.category}</div>
      </div>
      <div class="search-result-price">$${p.price}.00</div>
    </div>`).join('');
}

window.doSearch = function(term) {
  document.getElementById('searchInput').value = term;
  renderSearchSuggestions(term);
};

document.getElementById('searchBtn')?.addEventListener('click', openSearch);
document.getElementById('searchClose')?.addEventListener('click', closeSearch);
searchOverlay?.addEventListener('click', e => { if (e.target === searchOverlay) closeSearch(); });
document.getElementById('searchInput')?.addEventListener('input', function() {
  renderSearchSuggestions(this.value);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeSearch(); closeAuth(); }
});

// ===== AUTH MODAL (LOGIN / SIGNUP) =====
const authOverlay = document.getElementById('authOverlay');

function openAuth(tab = 'login') {
  authOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  switchAuthTab(tab);
}
function closeAuth() {
  authOverlay?.classList.remove('open');
  document.body.style.overflow = '';
}

window.switchAuthTab = function(tab) {
  document.getElementById('loginForm').style.display = tab === 'login' ? 'block' : 'none';
  document.getElementById('signupForm').style.display = tab === 'signup' ? 'block' : 'none';
  document.getElementById('tabLogin').classList.toggle('active', tab === 'login');
  document.getElementById('tabSignup').classList.toggle('active', tab === 'signup');
};

document.getElementById('accountBtn')?.addEventListener('click', () => openAuth('login'));
document.getElementById('authClose')?.addEventListener('click', closeAuth);
authOverlay?.addEventListener('click', e => { if (e.target === authOverlay) closeAuth(); });
document.getElementById('mobileLoginBtn')?.addEventListener('click', (e) => {
  e.preventDefault(); closeMobileNav(); openAuth('login');
});

// Login button
document.getElementById('loginBtn')?.addEventListener('click', function() {
  const email = document.getElementById('loginEmail')?.value;
  const pass = document.getElementById('loginPassword')?.value;
  if (!email || !pass) { alert('Please fill in all fields.'); return; }
  this.textContent = 'Logging in...';
  this.disabled = true;
  setTimeout(() => {
    this.textContent = '✓ Welcome Back!';
    this.style.background = '#2d6a4f';
    setTimeout(() => {
      closeAuth();
      this.textContent = 'Login to My Account';
      this.style.background = ''; this.disabled = false;
    }, 1800);
  }, 1500);
});

// Signup button
document.getElementById('signupBtn')?.addEventListener('click', function() {
  const agreed = document.getElementById('authAgree')?.checked;
  if (!agreed) { alert('Please agree to the Terms & Privacy Policy.'); return; }
  this.textContent = 'Creating Account...';
  this.disabled = true;
  setTimeout(() => {
    this.textContent = '✓ Account Created!';
    this.style.background = '#2d6a4f';
    setTimeout(() => {
      closeAuth();
      this.textContent = 'Create Account';
      this.style.background = ''; this.disabled = false;
    }, 1800);
  }, 1500);
});

// ===== MOBILE NAV =====
const mobileNav = document.getElementById('mobileNav');
const mobileNavOverlay = document.getElementById('mobileNavOverlay');

function openMobileNav() { mobileNav.classList.add('open'); mobileNavOverlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeMobileNav() { mobileNav.classList.remove('open'); mobileNavOverlay.classList.remove('open'); document.body.style.overflow = ''; }

document.getElementById('hamburger')?.addEventListener('click', openMobileNav);
document.getElementById('mobileNavClose')?.addEventListener('click', closeMobileNav);
mobileNavOverlay?.addEventListener('click', closeMobileNav);
document.querySelectorAll('.mobile-link:not(#mobileLoginBtn)').forEach(a => a.addEventListener('click', closeMobileNav));

// ===== NEWSLETTER =====
document.getElementById('newsletterForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('.nl-btn');
  const orig = btn.textContent;
  btn.textContent = '✓ Subscribed!';
  btn.style.background = '#2d6a4f';
  setTimeout(() => { btn.textContent = orig; btn.style.background = ''; this.reset(); }, 3000);
});

// ===== SCROLL REVEAL =====
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 90);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ===== MOBILE SWIPE — HERO =====
(function() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  let startX = 0;
  hero.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { clearInterval(sliderTimer); goTo(current + (dx < 0 ? 1 : -1)); startHero(); }
  }, { passive: true });
})();

// ===== MOBILE SWIPE — TESTIMONIALS =====
(function() {
  const slider = document.querySelector('.testimonial-slider');
  if (!slider) return;
  let startX = 0;
  slider.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) goToT(tCurrent + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();

// ===== SPINNER + HIDDEN CSS =====
const s = document.createElement('style');
s.textContent = `@keyframes spin { to { transform: rotate(360deg); } } .product-card.hidden { display: none; }`;
document.head.appendChild(s);
// ===== CATEGORIES SCROLL DOTS =====
(function() {
  const grid = document.querySelector('.categories-grid');
  const dots = document.querySelectorAll('.cat-scroll-dot');
  if (!grid || !dots.length) return;

  grid.addEventListener('scroll', () => {
    const cards = grid.querySelectorAll('.cat-card');
    const scrollLeft = grid.scrollLeft;
    const cardWidth = cards[0] ? cards[0].offsetWidth + 12 : 0;
    const activeIndex = Math.round(scrollLeft / cardWidth);
    dots.forEach((d, i) => d.classList.toggle('active', i === activeIndex));
  }, { passive: true });
})();