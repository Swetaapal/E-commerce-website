/**
 * Bazaarly - Hero, product grids, cart, wishlist, login required, currency, language
 */

function toggleMenu() {
  document.querySelector('.navbar')?.classList.toggle('active');
}

function showToast(message) {
  let toast = document.querySelector('.toast-message');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-message';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('visible');
  setTimeout(() => {
    toast.classList.remove('visible');
  }, 2000);
}

function updateCartCount() {
  document.querySelectorAll('.cart-count').forEach(el => {
    const n = typeof getCartCount === 'function' ? getCartCount() : 0;
    el.textContent = n;
    el.classList.toggle('empty', n === 0);
  });
}

function updateWishlistCount() {
  document.querySelectorAll('.wishlist-count').forEach(el => {
    const n = typeof getWishlistCount === 'function' ? getWishlistCount() : 0;
    el.textContent = n;
    el.classList.toggle('empty', n === 0);
  });
}

// ——— Return URL for login redirect (include query string so product.html?id=5 works) ———
function getReturnUrl() {
  const base = window.location.pathname.replace(/.*\//, '') || 'index.html';
  const full = base + (window.location.search || '');
  return encodeURIComponent(full);
}

// ——— Login modal ———
function createLoginModal() {
  if (document.getElementById('loginModal')) return;
  const returnUrl = getReturnUrl();
  const overlay = document.createElement('div');
  overlay.className = 'login-modal-overlay hidden';
  overlay.id = 'loginModal';
  overlay.innerHTML = `
    <div class="login-modal">
      <button type="button" class="login-modal-close" aria-label="Close">&times;</button>
      <h3 data-i18n="loginRequired">Login required</h3>
      <p data-i18n="loginRequiredMessage">Please log in to add items to your cart or wishlist.</p>
      <div class="login-modal-actions">
        <a href="login.html?return=${returnUrl}" class="btn btn-primary" data-i18n="login">Login</a>
        <a href="login.html?return=${returnUrl}&signup=1" class="btn btn-secondary" data-i18n="signUp">Sign Up</a>
      </div>
    </div>`;
  overlay.addEventListener('click', (e) => { if (e.target === overlay) hideLoginModal(); });
  overlay.querySelector('.login-modal-close').addEventListener('click', hideLoginModal);
  document.body.appendChild(overlay);
}

function showLoginModal() {
  const returnUrl = getReturnUrl();
  const modal = document.getElementById('loginModal');
  if (!modal) return;
  modal.querySelector('a[href^="login.html"]').href = `login.html?return=${returnUrl}`;
  modal.querySelector('a[href*="signup=1"]').href = `login.html?return=${returnUrl}&signup=1`;
  modal.classList.remove('hidden');
}

function hideLoginModal() {
  document.getElementById('loginModal')?.classList.add('hidden');
}

// ——— Require login for cart/wishlist ———
function tryAddToCart(productId, quantity) {
  if (!getCurrentUser()) {
    showLoginModal();
    return;
  }
  addToCart(productId, quantity);
  updateCartCount();
  showToast('Item added to cart');
}

function tryToggleWishlist(productId) {
  if (!getCurrentUser()) {
    showLoginModal();
    return;
  }
  if (isInWishlist(productId)) removeFromWishlist(productId);
  else addToWishlist(productId);
  updateWishlistCount();
  const btn = document.querySelector(`.wishlist-btn[data-id="${productId}"]`);
  if (btn) btn.classList.toggle('active', isInWishlist(productId));
}

// ——— Top bar: currency & language (2 options each), live update ———
function initTopBar() {
  const currencySelect = document.getElementById('currencySelect');
  const languageSelect = document.getElementById('languageSelect');
  if (currencySelect) {
    const cur = getPreferredCurrency();
    if (CURRENCIES[cur]) currencySelect.value = cur;
    currencySelect.addEventListener('change', () => {
      setPreferredCurrency(currencySelect.value);
      document.dispatchEvent(new CustomEvent('currencyChange'));
    });
  }
  if (languageSelect) {
    languageSelect.value = getPreferredLanguage();
    languageSelect.addEventListener('change', () => {
      setPreferredLanguage(languageSelect.value);
      updatePageLanguage();
      onCurrencyChange();
      document.dispatchEvent(new CustomEvent('languageChange'));
    });
  }
}

// ——— Language: update all [data-i18n] text ———
function updatePageLanguage() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key && typeof t === 'function') el.textContent = t(key);
  });
  document.documentElement.lang = getPreferredLanguage() === 'hi' ? 'hi' : 'en';
}

// ——— Category counts: match actual product count per category ———
function initCategoryCounts() {
  document.querySelectorAll('.category-card[data-category]').forEach(card => {
    const slug = card.getAttribute('data-category');
    const count = typeof getCategoryProductCount === 'function' ? getCategoryProductCount(slug) : 0;
    const countEl = card.querySelector('.cat-count');
    if (countEl) countEl.textContent = '(' + count + ')';
  });
}

// ——— Hero slider ———
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dotsContainer = document.getElementById('heroDots');
  if (!slides.length || !dotsContainer) return;
  slides.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.setAttribute('role', 'button');
    dot.setAttribute('aria-label', 'Slide ' + (i + 1));
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => setSlide(i));
    dotsContainer.appendChild(dot);
  });
  let current = 0;
  function setSlide(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, j) => s.classList.toggle('active', j === current));
    dotsContainer.querySelectorAll('span').forEach((d, j) => d.classList.toggle('active', j === current));
  }
  setInterval(() => setSlide(current + 1), 5000);
  slides.forEach(slide => {
    slide.addEventListener('click', (e) => {
      if (e.target.closest('a,button')) return;
      const link = slide.getAttribute('data-link');
      if (link) window.location.href = link;
    });
  });
}

// ——— Product card (with wishlist heart, formatPrice) ———
function productCard(product, options = {}) {
  const { badge = '', showAdd = true } = options;
  const priceStr = typeof formatPrice === 'function' ? formatPrice(product.price) : '$' + (typeof product.price === 'number' ? product.price.toFixed(2) : product.price);
  const oldPriceStr = product.oldPrice != null && typeof formatPrice === 'function' ? formatPrice(product.oldPrice) : (product.oldPrice != null ? '$' + (typeof product.oldPrice === 'number' ? product.oldPrice.toFixed(2) : product.oldPrice) : null);
  const inWishlist = typeof isInWishlist === 'function' && isInWishlist(product.id);
  const badgeEl = badge ? `<span class="product-badge ${badge === 'sale' ? 'sale' : ''}">${badge}</span>` : '';
  return `
    <div class="product-card" data-id="${product.id}">
      ${badgeEl}
      <button type="button" class="wishlist-btn ${inWishlist ? 'active' : ''}" data-id="${product.id}" aria-label="Add to wishlist"><i class="fa-heart ${inWishlist ? 'fa-solid' : 'fa-regular'}"></i></button>
      <a href="product.html?id=${product.id}" class="product-card-link">
        <div class="product-card-img"><img src="${product.image || 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80'}" alt="${product.name}" loading="lazy"></div>
        <div class="product-card-body">
          <p class="product-category">${product.category || 'Tech'}</p>
          <h3>${product.name}</h3>
          <div class="price-wrap">
            <span class="price">${priceStr}</span>
            ${oldPriceStr ? `<span class="price-old">${oldPriceStr}</span>` : ''}
          </div>
        </div>
      </a>
      ${showAdd ? `<button type="button" class="add-to-cart-btn" data-id="${product.id}">${typeof t === 'function' ? t('btnAddToCart') : 'Add to Cart'}</button>` : ''}
    </div>`;
}

// ——— Deal card ———
function dealCard(product) {
  const priceStr = typeof formatPrice === 'function' ? formatPrice(product.price) : '$' + (typeof product.price === 'number' ? product.price.toFixed(2) : product.price);
  const oldPriceStr = product.oldPrice != null && typeof formatPrice === 'function' ? formatPrice(product.oldPrice) : (product.oldPrice != null ? '$' + (typeof product.oldPrice === 'number' ? product.oldPrice.toFixed(2) : product.oldPrice) : '');
  return `
    <div class="deal-card">
      <div class="deal-img"><img src="${product.image || 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80'}" alt="${product.name}" loading="lazy"></div>
      <div>
        <h3>${product.name}</h3>
        <p class="deal-desc">Lorem ipsum dolor sit amet consectetur.</p>
        <div class="price-wrap"><span class="price">${priceStr}</span> <span class="price-old">${oldPriceStr}</span></div>
        <p class="deal-meta">already sold: 20 &nbsp; available: 40</p>
        <div class="deal-countdown">
          <div class="count-box"><span>360</span><small>Days</small></div>
          <div class="count-box"><span>24</span><small>Hours</small></div>
          <div class="count-box"><span>59</span><small>Min</small></div>
          <div class="count-box"><span>00</span><small>Sec</small></div>
        </div>
        <button type="button" class="btn add-to-cart-btn" data-id="${product.id}">${typeof t === 'function' ? t('btnAddToCart') : 'Add to cart'}</button>
      </div>
    </div>`;
}

function bindAddToCart(container) {
  if (!container) return;
  container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      tryAddToCart(btn.dataset.id, 1);
    });
  });
}

function bindWishlist(container) {
  if (!container) return;
  container.querySelectorAll('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      tryToggleWishlist(btn.dataset.id);
      const icon = btn.querySelector('i.fa-heart');
      if (icon) {
        icon.classList.toggle('fa-regular', !isInWishlist(btn.dataset.id));
        icon.classList.toggle('fa-solid', isInWishlist(btn.dataset.id));
      }
      btn.classList.toggle('active', isInWishlist(btn.dataset.id));
    });
  });
}

// ——— Home page ———
function initHomePage() {
  initHeroSlider();
  const all = getAllProducts();
  const newArrivals = all.slice(0, 8);
  const trending = all.slice(4, 12);
  const dealProducts = all.slice(0, 2);
  const newProducts = all.slice(0, 12);
  const badges = ['15%', 'sale', '', 'new', 'casual', 'sale', '', 'sale', '', '', 'sale', 'sale'];

  const newArrivalsGrid = document.getElementById('newArrivalsGrid');
  const trendingGrid = document.getElementById('trendingGrid');
  const dealGrid = document.getElementById('dealGrid');
  const newProductsGrid = document.getElementById('newProductsGrid');
  if (newArrivalsGrid) {
    newArrivalsGrid.innerHTML = newArrivals.map(p => productCard(p)).join('');
    bindAddToCart(newArrivalsGrid);
    bindWishlist(newArrivalsGrid);
  }
  if (trendingGrid) {
    trendingGrid.innerHTML = trending.map(p => productCard(p)).join('');
    bindAddToCart(trendingGrid);
    bindWishlist(trendingGrid);
  }
  if (dealGrid) {
    dealGrid.innerHTML = dealProducts.map(p => dealCard(p)).join('');
    bindAddToCart(dealGrid);
  }
  if (newProductsGrid) {
    newProductsGrid.innerHTML = newProducts.map((p, i) => productCard(p, { badge: badges[i] || '' })).join('');
    bindAddToCart(newProductsGrid);
    bindWishlist(newProductsGrid);
  }
  initCategoryCounts();
}

// ——— Shop page ———
function initShopPage() {
  const grid = document.querySelector('.products-grid');
  const titleEl = document.getElementById('shopSectionTitle');
  const viewAllEl = document.getElementById('shopViewAll');
  if (!grid) return;
  const params = new URLSearchParams(window.location.search);
  const categorySlug = params.get('category');
  const products = categorySlug && typeof getProductsByCategory === 'function'
    ? getProductsByCategory(categorySlug)
    : getAllProducts();
  const title = categorySlug && typeof getCategoryLabel === 'function'
    ? getCategoryLabel(categorySlug)
    : (typeof t === 'function' ? t('sectionAllProducts') : 'All Products');
  if (titleEl) titleEl.textContent = title;
  if (viewAllEl) {
    viewAllEl.style.display = categorySlug ? 'block' : 'none';
    const link = viewAllEl.querySelector('a');
    if (link && typeof t === 'function') link.textContent = t('viewAllProducts');
  }
  const noProductsMsg = typeof t === 'function' ? t('noProductsInCategory') : 'No products in this category yet.';
  grid.innerHTML = products.length ? products.map(p => productCard(p)).join('') : '<p class="no-products">' + noProductsMsg + '</p>';
  bindAddToCart(grid);
  bindWishlist(grid);
}

// ——— Product detail ———
function initProductPage() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const container = document.querySelector('.product-detail-content');
  if (!container || !id) return;
  const product = getProductById(id);
  if (!product) {
    container.innerHTML = '<p>Product not found.</p><a href="shop.html" class="btn">Back to Shop</a>';
    return;
  }
  const priceStr = typeof formatPrice === 'function' ? formatPrice(product.price) : '$' + (typeof product.price === 'number' ? product.price.toFixed(2) : product.price);
  const details = typeof getProductDisplayDetails === 'function' ? getProductDisplayDetails(product) : { description: product.description || product.category || '', features: [], materials: '', specifications: '' };
  const featuresHtml = details.features && details.features.length
    ? '<div class="product-detail-features"><h4>Features</h4><ul>' + details.features.map(f => '<li>' + f + '</li>').join('') + '</ul></div>'
    : '';
  const materialsHtml = details.materials ? '<div class="product-detail-materials"><h4>Materials</h4><p>' + details.materials + '</p></div>' : '';
  const specsHtml = details.specifications ? '<div class="product-detail-specs"><h4>Specifications</h4><p>' + details.specifications + '</p></div>' : '';
  const descBlock = details.description ? '<div class="product-detail-description"><h4>Description</h4><p>' + details.description + '</p></div>' : '';
  const productDescSection = (descBlock || featuresHtml || materialsHtml || specsHtml)
    ? '<div class="product-detail-description-section">' + descBlock + featuresHtml + materialsHtml + specsHtml + '</div>'
    : '';
  container.innerHTML = `
    <div class="product-detail-image"><img src="${product.image || 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80'}" alt="${product.name}" loading="lazy"></div>
    <div class="product-detail-info">
      <h1>${product.name}</h1>
      <p class="product-detail-price">${priceStr}</p>
      <div class="product-detail-actions">
        <label>Qty: <input type="number" class="product-qty-input" min="1" value="1"></label>
        <button type="button" class="btn add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
      </div>
      ${productDescSection}
    </div>`;
  container.querySelector('.add-to-cart-btn')?.addEventListener('click', () => {
    const qty = parseInt(container.querySelector('.product-qty-input').value, 10) || 1;
    tryAddToCart(product.id, qty);
  });
}

// ——— Cart page ———
function renderCartItem(item, product) {
  if (!product) return '';
  const price = typeof product.price === 'number' ? product.price : parseFloat(product.price) || 0;
  const subtotal = (price * (item.quantity || 0));
  const subtotalStr = typeof formatPrice === 'function' ? formatPrice(subtotal) : '$' + subtotal.toFixed(2);
  return `
    <div class="cart-item" data-id="${product.id}">
      <div class="cart-item-img"><img src="${product.image || 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=200&q=80'}" alt="${product.name}" loading="lazy"></div>
      <div class="cart-item-info">
        <h4>${product.name}</h4>
        <p class="cart-item-price">${typeof formatPrice === 'function' ? formatPrice(price) : '$' + price.toFixed(2)} each</p>
        <div class="cart-item-qty">
          <button type="button" class="qty-btn" data-id="${product.id}" data-delta="-1">−</button>
          <span class="qty-value">${item.quantity}</span>
          <button type="button" class="qty-btn" data-id="${product.id}" data-delta="1">+</button>
        </div>
      </div>
      <div class="cart-item-subtotal">${subtotalStr}</div>
      <button type="button" class="cart-item-remove" data-id="${product.id}" aria-label="Remove">×</button>
    </div>`;
}

function initCartPage() {
  const emptyEl = document.querySelector('.cart-empty');
  const listEl = document.querySelector('.cart-list');
  const totalEl = document.querySelector('.cart-total');
  const checkoutBtn = document.querySelector('.checkout-btn');
  const successMsg = document.querySelector('.checkout-success');
  const addressListEl = document.getElementById('addressList');
  const addressForm = document.getElementById('addressForm');
  const couponInput = document.getElementById('couponCode');
  const applyCouponBtn = document.getElementById('applyCouponBtn');
  const couponMsg = document.getElementById('couponMessage');

  let appliedCoupon = null;
  let paymentMethod = 'card';

  function renderAddresses(selectedId) {
    if (!addressListEl) return;
    const addresses = typeof getAddresses === 'function' ? getAddresses() : [];
    if (!addresses.length) {
      addressListEl.innerHTML = '<p style="font-size:0.9rem;color:#777;">No saved addresses yet. Add one below.</p>';
      return;
    }
    addressListEl.innerHTML = addresses.map((a, index) => `
      <div class="address-list-item">
        <input type="radio" name="address" id="addr_${index}" value="${index}" ${String(selectedId) === String(index) ? 'checked' : ''}>
        <label for="addr_${index}">
          <strong>${a.name} (${a.phone})</strong>
          <small>${a.address}, ${a.city}, ${a.state} - ${a.postal}, ${a.country || 'India'}</small>
        </label>
      </div>`).join('');
  }

  function refresh() {
    const cart = getCart();
    const products = getAllProducts();
    const items = cart.map(item => ({ item, product: products.find(p => String(p.id) === String(item.id)) })).filter(x => x.product);
    updateCartCount();
    if (emptyEl) emptyEl.classList.toggle('hidden', items.length > 0);
    if (listEl) listEl.classList.toggle('hidden', items.length === 0);
    if (listEl) {
      listEl.innerHTML = items.map(({ item, product }) => renderCartItem(item, product)).join('');
      listEl.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.id;
          const delta = parseInt(btn.dataset.delta, 10);
          const item = getCart().find(i => String(i.id) === id);
          if (item) updateCartItemQuantity(id, item.quantity + delta);
          refresh();
        });
      });
      listEl.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => {
          removeFromCart(btn.dataset.id);
          refresh();
        });
      });
    }
    const total = items.reduce((sum, { item, product }) => sum + (product.price || 0) * (item.quantity || 0), 0);
    const delivery = total >= 999 ? 0 : (items.length ? 49 : 0);
    let discount = 0;
    if (appliedCoupon && total > 0) {
      if (appliedCoupon.type === 'percent') {
        discount = Math.round(total * (appliedCoupon.value / 100));
      } else if (appliedCoupon.type === 'flat' && total >= (appliedCoupon.minTotal || 0)) {
        discount = appliedCoupon.value;
      }
    }
    const baseTotal = Math.max(0, total - discount);
    const paymentFee = paymentMethod === 'cod' ? 30 : 0;
    const grandTotal = baseTotal + delivery + paymentFee;
    const subtotalEl = document.querySelector('.summary-subtotal');
    const deliveryEl = document.querySelector('.summary-delivery');
    const grandTotalEl = document.querySelector('.summary-total');
    const feeEl = document.querySelector('.summary-fee');
    const discountEl = document.querySelector('.summary-discount');
    if (subtotalEl) subtotalEl.textContent = typeof formatPrice === 'function' ? formatPrice(total) : total.toFixed(2);
    if (deliveryEl) deliveryEl.textContent = typeof formatPrice === 'function' ? formatPrice(delivery) : delivery.toFixed(2);
    if (discountEl) discountEl.textContent = (discount > 0 ? '− ' : '') + (typeof formatPrice === 'function' ? formatPrice(discount) : discount.toFixed(2));
    if (feeEl) feeEl.textContent = typeof formatPrice === 'function' ? formatPrice(paymentFee) : paymentFee.toFixed(2);
    if (grandTotalEl) grandTotalEl.textContent = typeof formatPrice === 'function' ? formatPrice(grandTotal) : grandTotal.toFixed(2);
    if (totalEl) totalEl.textContent = typeof formatPrice === 'function' ? formatPrice(grandTotal) : grandTotal.toFixed(2);
    if (checkoutBtn) {
      checkoutBtn.disabled = items.length === 0;
      checkoutBtn.onclick = () => {
        if (items.length === 0) return;
        const addrRadios = document.querySelectorAll('input[name="address"]');
        const selected = Array.from(addrRadios).find(r => r.checked);
        const addresses = typeof getAddresses === 'function' ? getAddresses() : [];
        const address = selected ? addresses[parseInt(selected.value, 10)] : null;
        if (!address) {
          alert('Please select or add a delivery address before checkout.');
          return;
        }
        const orderPayload = {
          items: items.map(({ item, product }) => ({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: item.quantity
          })),
          totals: {
            subtotal: total,
            discount,
            delivery,
            paymentFee,
            total: grandTotal
          },
          address,
          paymentMethod
        };
        if (typeof addOrder === 'function') {
          addOrder(orderPayload);
        }
        clearCart();
        refresh();
        if (successMsg) { successMsg.classList.remove('hidden'); successMsg.focus(); }
        checkoutBtn.disabled = true;
      };
    }
  }
  if (successMsg) successMsg.classList.add('hidden');
  if (applyCouponBtn && couponInput) {
    applyCouponBtn.addEventListener('click', () => {
      const code = couponInput.value.trim().toUpperCase();
      if (!code) return;
      if (code === 'SAVE10') {
        appliedCoupon = { type: 'percent', value: 10 };
        if (couponMsg) couponMsg.textContent = 'Coupon SAVE10 applied – 10% off subtotal.';
      } else if (code === 'FLAT100') {
        appliedCoupon = { type: 'flat', value: 100, minTotal: 999 };
        if (couponMsg) couponMsg.textContent = 'Coupon FLAT100 applied – ₹100 off orders above ₹999.';
      } else {
        appliedCoupon = null;
        if (couponMsg) couponMsg.textContent = 'Invalid coupon code.';
      }
      refresh();
    });
  }
  document.querySelectorAll('#paymentOptions input[name="payment"]').forEach(input => {
    input.addEventListener('change', () => {
      paymentMethod = input.value;
      refresh();
    });
  });
  renderAddresses(0);
  if (addressForm) {
    addressForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('addrName')?.value.trim();
      const phone = document.getElementById('addrPhone')?.value.trim();
      const address = document.getElementById('addrLine')?.value.trim();
      const city = document.getElementById('addrCity')?.value.trim();
      const state = document.getElementById('addrState')?.value.trim();
      const postal = document.getElementById('addrPostal')?.value.trim();
      const country = document.getElementById('addrCountry')?.value.trim() || 'India';
      if (!name || !phone || !address || !city || !state || !postal) return;
      const list = typeof getAddresses === 'function' ? getAddresses() : [];
      list.push({ name, phone, address, city, state, postal, country });
      if (typeof saveAddresses === 'function') saveAddresses(list);
      addressForm.reset();
      document.getElementById('addrCountry').value = 'India';
      renderAddresses(list.length - 1);
    });
  }
  refresh();
}

// ——— Wishlist page ———
function initWishlistPage() {
  const emptyEl = document.querySelector('.wishlist-empty');
  const grid = document.querySelector('.wishlist-grid');
  if (!grid) return;
  function refresh() {
    const ids = getWishlist();
    const products = getAllProducts();
    const list = ids.map(id => products.find(p => String(p.id) === id)).filter(Boolean);
    updateWishlistCount();
    if (emptyEl) emptyEl.classList.toggle('hidden', list.length > 0);
    grid.classList.toggle('hidden', list.length === 0);
    grid.innerHTML = list.map(p => productCard(p)).join('');
    bindAddToCart(grid);
    bindWishlist(grid);
    grid.querySelectorAll('.wishlist-btn').forEach(btn => {
      btn.classList.add('active');
      btn.querySelector('i.fa-heart')?.classList.add('fa-solid')?.classList.remove('fa-regular');
    });
  }
  refresh();
}

// ——— Login (with return URL) ———
function initLoginPage() {
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.auth-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.querySelector(`.auth-panel[data-tab="${target}"]`);
      if (panel) panel.classList.add('active');
    });
  });
  const params = new URLSearchParams(window.location.search);
  const returnPage = params.get('return') ? decodeURIComponent(params.get('return')) : null;
  const openSignup = params.get('signup') === '1';
  if (openSignup) {
    document.querySelector('.auth-tab[data-tab="signup"]')?.click();
  }
  const redirectTo = returnPage || 'index.html';
  const loginForm = document.querySelector('form.login-form');
  const signupForm = document.querySelector('form.signup-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = loginForm.querySelector('input[type="email"]')?.value;
      const role = document.querySelector('#loginRole')?.value || 'buyer';
      setCurrentUser({ email, role });
      window.location.href = role === 'shopkeeper' ? 'admin.html' : redirectTo;
    });
  }
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = signupForm.querySelector('input[type="email"]')?.value;
      const role = document.querySelector('#signupRole')?.value || 'buyer';
      setCurrentUser({ email, role });
      window.location.href = role === 'shopkeeper' ? 'admin.html' : redirectTo;
    });
  }
}

// ——— Enquiry page ———
function initEnquiryPage() {
  document.querySelector('.enquiry-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('enqName')?.value;
    if (name) alert('Thank you, ' + name + '. We will get back to you soon.');
    e.target.reset();
  });
}

// ——— Orders page ———
function initOrdersPage() {
  const listEl = document.getElementById('ordersList');
  if (!listEl || typeof getOrders !== 'function') return;
  const orders = getOrders();
  if (!orders.length) {
    listEl.innerHTML = '<p style="color:#777;">You have not placed any orders yet.</p>';
    return;
  }
  listEl.innerHTML = orders.map(order => {
    const totalStr = typeof formatPrice === 'function' ? formatPrice(order.totals?.total || 0) : (order.totals?.total || 0);
    const created = order.createdAt ? new Date(order.createdAt).toLocaleString() : '';
    const addr = order.address || {};
    const steps = order.steps || [];
    const currentIndex = typeof order.currentStepIndex === 'number' ? order.currentStepIndex : 1;
    const timeline = steps.map((step, idx) => `<span class="order-step ${idx <= currentIndex ? 'active' : ''}">${step}</span>`).join('');
    const itemsHtml = (order.items || []).map(i => `<li>${i.name} × ${i.quantity}</li>`).join('');
    return `
      <article class="order-card">
        <div class="order-card-header">
          <div><strong>${order.id}</strong><br><small>${created}</small></div>
          <div><span>Amount:</span> <strong>${totalStr}</strong></div>
        </div>
        <div class="order-address">
          <strong>Deliver to:</strong><br>
          ${addr.name || ''} (${addr.phone || ''})<br>
          ${addr.address || ''}, ${addr.city || ''}, ${addr.state || ''} - ${addr.postal || ''}, ${addr.country || ''}
        </div>
        <div class="order-timeline">
          ${timeline}
        </div>
        <div class="order-items">
          <strong>Items:</strong>
          <ul>${itemsHtml}</ul>
        </div>
      </article>`;
  }).join('');
}

// ——— Admin / Seller dashboard ———
function initAdminPage() {
  const sellerCta = document.getElementById('sellerCta');
  const adminDashboard = document.getElementById('adminDashboard');
  const user = getCurrentUser();
  const isShopkeeper = user && user.role === 'shopkeeper';
  if (sellerCta) sellerCta.classList.toggle('hidden', isShopkeeper);
  if (adminDashboard) adminDashboard.classList.toggle('hidden', !isShopkeeper);
  if (!isShopkeeper) return;
  const form = document.querySelector('.admin-add-form');
  const list = document.querySelector('.admin-products-list');
  const noProductsMsg = typeof t === 'function' ? t('noProductsYet') : 'No products added yet. Add one below.';
  const removeLabel = typeof t === 'function' ? t('remove') : 'Remove';
  function renderList() {
    const admin = getAdminProducts();
    if (!list) return;
    if (admin.length === 0) {
      list.innerHTML = '<p class="admin-empty">' + noProductsMsg + '</p>';
      return;
    }
    list.innerHTML = admin.map(p => `
      <div class="admin-product-item">
        <img src="${p.image || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&q=80'}" alt="" loading="lazy">
        <div><strong>${p.name}</strong> — ${typeof formatPrice === 'function' ? formatPrice(p.price) : '₹' + p.price}</div>
        <button type="button" class="btn-danger admin-remove-btn" data-id="${p.id}">${removeLabel}</button>
      </div>`).join('');
    list.querySelectorAll('.admin-remove-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        removeAdminProduct(btn.dataset.id);
        renderList();
      });
    });
  }
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#productName')?.value?.trim();
      const price = parseFloat(form.querySelector('#productPrice')?.value);
      const description = form.querySelector('#productDescription')?.value?.trim() || '';
      const image = form.querySelector('#productImage')?.value?.trim() || '';
      if (!name || isNaN(price)) return;
      addAdminProduct({ name, price, description, image: image || undefined });
      form.reset();
      renderList();
    });
  }
  renderList();
}

// ——— Nav: "For Sellers" always visible ———
function initNav() {}

// ——— Currency change: re-render prices on current page ———
function onCurrencyChange() {
  const path = window.location.pathname.replace(/.*\//, '') || 'index.html';
  if (path === 'cart.html') initCartPage();
  else if (path === 'shop.html') initShopPage();
  else if (path === 'product.html') initProductPage();
  else if (path === 'index.html') initHomePage();
  else if (path === 'wishlist.html') initWishlistPage();
  else if (path === 'admin.html') initAdminPage();
}

// ——— Init ———
document.addEventListener('DOMContentLoaded', () => {
  createLoginModal();
  initTopBar();
  updatePageLanguage();
  updateCartCount();
  updateWishlistCount();
  initNav();
  const path = window.location.pathname.replace(/.*\//, '') || 'index.html';
  if (path === 'cart.html') initCartPage();
  else if (path === 'product.html') initProductPage();
  else if (path === 'shop.html') initShopPage();
  else if (path === 'index.html') initHomePage();
  else if (path === 'admin.html') initAdminPage();
  else if (path === 'login.html') initLoginPage();
  else if (path === 'wishlist.html') initWishlistPage();
  else if (path === 'enquiry.html') initEnquiryPage();
  else if (path === 'orders.html') initOrdersPage();
  document.addEventListener('currencyChange', onCurrencyChange);
});
