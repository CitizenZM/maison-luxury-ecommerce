/* ============================================================
   MAISON — Theme JS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── HEADER SCROLL ──────────────────────────────────────────
  const header = document.querySelector('.site-header');
  const promoBar = document.querySelector('.announcement-bar');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 80) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // ── ANNOUNCEMENT BAR ROTATOR ───────────────────────────────
  const mobilePromos = document.querySelectorAll('.promo-rotate-item');
  if (mobilePromos.length > 1) {
    let current = 0;
    setInterval(() => {
      mobilePromos[current].style.opacity = '0';
      current = (current + 1) % mobilePromos.length;
      mobilePromos[current].style.opacity = '1';
    }, 3500);
  }

  // ── MEGA MENU ──────────────────────────────────────────────
  const megaTrigger = document.querySelector('[data-mega-trigger]');
  const megaMenu = document.querySelector('.mega-menu');
  if (megaTrigger && megaMenu) {
    let megaTimeout;
    const openMega = () => { clearTimeout(megaTimeout); megaMenu.classList.add('is-open'); };
    const closeMega = () => { megaTimeout = setTimeout(() => megaMenu.classList.remove('is-open'), 150); };
    megaTrigger.parentElement.addEventListener('mouseenter', openMega);
    megaTrigger.parentElement.addEventListener('mouseleave', closeMega);
    megaMenu.addEventListener('mouseenter', openMega);
    megaMenu.addEventListener('mouseleave', closeMega);
  }

  // ── MOBILE MENU ────────────────────────────────────────────
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileClose = document.querySelector('.mobile-menu__close');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => mobileMenu.classList.add('is-open'));
    mobileClose?.addEventListener('click', () => mobileMenu.classList.remove('is-open'));
  }

  // ── SEARCH MODAL ───────────────────────────────────────────
  const searchBtns = document.querySelectorAll('[data-search-open]');
  const searchModal = document.querySelector('.search-modal');
  const searchClose = document.querySelector('.search-modal__close');
  const searchInput = document.querySelector('.search-modal__input');
  searchBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      searchModal?.classList.add('is-open');
      setTimeout(() => searchInput?.focus(), 100);
    });
  });
  searchClose?.addEventListener('click', () => searchModal?.classList.remove('is-open'));
  searchModal?.addEventListener('click', (e) => { if (e.target === searchModal) searchModal.classList.remove('is-open'); });

  // ── CART DRAWER ────────────────────────────────────────────
  const cartBtns = document.querySelectorAll('[data-cart-open]');
  const cartDrawer = document.querySelector('.cart-drawer');
  const cartOverlay = document.querySelector('.cart-drawer__overlay');
  const cartClose = document.querySelector('.cart-drawer__close');
  const openCart = () => { cartDrawer?.classList.add('is-open'); cartOverlay?.classList.add('is-open'); };
  const closeCart = () => { cartDrawer?.classList.remove('is-open'); cartOverlay?.classList.remove('is-open'); };
  cartBtns.forEach(btn => btn.addEventListener('click', openCart));
  cartClose?.addEventListener('click', closeCart);
  cartOverlay?.addEventListener('click', closeCart);

  // ── FADE UP SCROLL OBSERVER ────────────────────────────────
  const fadeEls = document.querySelectorAll('.fade-up');
  if (fadeEls.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    fadeEls.forEach(el => observer.observe(el));
  }

  // ── PRODUCT GALLERY THUMBS ─────────────────────────────────
  const thumbs = document.querySelectorAll('.product-gallery__thumb');
  const mainImg = document.querySelector('.product-gallery__main img');
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('is-active'));
      thumb.classList.add('is-active');
      if (mainImg) mainImg.src = thumb.querySelector('img')?.src || mainImg.src;
    });
  });

  // ── VARIANT BUTTONS ────────────────────────────────────────
  const variantBtns = document.querySelectorAll('.variant-btn');
  variantBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.variant-options');
      group?.querySelectorAll('.variant-btn').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  // ── ACCORDION ──────────────────────────────────────────────
  const accordionTriggers = document.querySelectorAll('.accordion-trigger');
  accordionTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const content = trigger.nextElementSibling;
      const isOpen = trigger.classList.contains('is-open');
      trigger.classList.toggle('is-open', !isOpen);
      content?.classList.toggle('is-open', !isOpen);
    });
  });

  // ── FILTER TABS ────────────────────────────────────────────
  const filterTabs = document.querySelectorAll('.filter-tab');
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const filter = tab.dataset.filter;
      document.querySelectorAll('.product-card-wrap').forEach(card => {
        if (filter === 'all' || card.dataset.type === filter) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ── STICKY ADD TO CART (mobile) ────────────────────────────
  const stickyCart = document.querySelector('.sticky-add-to-cart');
  const productActions = document.querySelector('.product-info__actions');
  if (stickyCart && productActions) {
    const observer2 = new IntersectionObserver((entries) => {
      stickyCart.style.display = entries[0].isIntersecting ? 'none' : 'flex';
    }, { threshold: 0 });
    observer2.observe(productActions);
  }

  // ── GIFT CARD AMOUNT SELECTOR ──────────────────────────────
  const amountBtns = document.querySelectorAll('.gift-card-amount-btn');
  const amountPreview = document.querySelector('.gift-card-preview__amount');
  const customInput = document.querySelector('.gift-card-custom-input');
  amountBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      amountBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (amountPreview) amountPreview.textContent = btn.dataset.amount;
      if (customInput) customInput.value = '';
    });
  });
  customInput?.addEventListener('input', (e) => {
    if (amountPreview) amountPreview.textContent = '$' + (e.target.value || '0');
    amountBtns.forEach(b => b.classList.remove('is-active'));
  });

  // ── ADD TO CART AJAX ───────────────────────────────────────
  document.querySelectorAll('.product-card__quick-add, [data-add-to-cart]').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const variantId = btn.dataset.variantId || btn.closest('[data-variant-id]')?.dataset.variantId;
      if (!variantId) return;
      btn.textContent = 'Adding...';
      try {
        await fetch('/cart/add.js', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: variantId, quantity: 1 })
        });
        openCart();
        updateCartCount();
        btn.textContent = 'Added ✓';
        setTimeout(() => btn.textContent = 'Quick Add', 1500);
      } catch {
        btn.textContent = 'Error — retry';
      }
    });
  });

  // ── CART COUNT UPDATE ──────────────────────────────────────
  async function updateCartCount() {
    try {
      const res = await fetch('/cart.js');
      const cart = await res.json();
      document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = cart.item_count;
        el.style.display = cart.item_count > 0 ? '' : 'none';
      });
    } catch {}
  }
  updateCartCount();

  // ── ESCAPE KEY HANDLER ─────────────────────────────────────
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      mobileMenu?.classList.remove('is-open');
      searchModal?.classList.remove('is-open');
      closeCart();
    }
  });

});
