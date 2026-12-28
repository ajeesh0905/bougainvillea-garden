/* ==========================================================================
   Bougainvillea Garden — Café & Bakes
   Interactive Menu (no ₹ in menu prices), Garden Pause, Petal Card, Bookings
   ========================================================================== */

(() => {
  'use strict';

  const MENU_SECTIONS = {
    sip: {
      title: 'Sip · Coffee & Tea',
      note: 'Proper filter coffee and steady espresso, poured warm to order.',
      items: [
        { id: 'sip-pink-petal', name: 'Pink Petal Latte', price: 165, desc: 'Espresso, steamed milk, and house rose-and-beetroot syrup in a clear glass with a dried petal.', signature: true, kind: 'drink' },
        { id: 'sip-jaggery-filter', name: 'Kollengode Jaggery Filter', price: 80, desc: 'South Indian filter coffee sweetened with local jaggery, served in a steel tumbler and dabara.', signature: true, kind: 'drink' },
        { id: 'sip-filter', name: 'Filter Coffee', price: 65, desc: 'Honest morning decoction brewed fresh in small batches — steady, warm, and unhurried.', signature: false, kind: 'drink' },
        { id: 'sip-garden-latte', name: 'Garden Latte', price: 145, desc: 'Balanced double espresso folded into velvet steamed milk in speckled stoneware.', signature: false, kind: 'drink' },
        { id: 'sip-espresso', name: 'Classic Espresso', price: 110, desc: 'Clean double pull with toasted nut and gentle cocoa sweetness.', signature: false, kind: 'drink' },
        { id: 'sip-cappuccino', name: 'Cappuccino', price: 140, desc: 'Rich espresso beneath airy steamed microfoam.', signature: false, kind: 'drink' },
        { id: 'sip-chai', name: 'Masala Chai', price: 70, desc: 'Slow-simmered Assam tea with crushed ginger and green cardamom.', signature: false, kind: 'drink' },
        { id: 'sip-tisane', name: 'Hibiscus & Lemongrass Tisane', price: 95, desc: 'Caffeine-free garden infusion steeped bright and gently floral.', signature: false, kind: 'drink' }
      ]
    },
    cool: {
      title: 'Cool · Garden Coolers',
      note: 'Chilled sips for bright Kollengode afternoons and long garden hours.',
      items: [
        { id: 'cool-paddy', name: 'Paddy Cold Brew', price: 195, desc: 'Slow-steeped cold brew with jaggery and cardamom, finished with a tender-coconut float and green straw.', signature: true, kind: 'drink' },
        { id: 'cool-rose-hibiscus', name: 'Rose & Hibiscus Cooler', price: 160, desc: 'Chilled floral steep layered over clear ice with fresh garden lime.', signature: false, kind: 'drink' },
        { id: 'cool-cold-brew', name: 'Classic Cold Brew', price: 165, desc: '18-hour cold steep, smooth and naturally sweet with cocoa notes.', signature: false, kind: 'drink' },
        { id: 'cool-iced-petal', name: 'Iced Pink Petal Latte', price: 185, desc: 'Our signature rose-and-beetroot espresso pour over ice with a dried petal.', signature: false, kind: 'drink' },
        { id: 'cool-lime-mint', name: 'Garden Lime & Mint', price: 120, desc: 'Fresh-pressed local lime, muddled mint leaves, crisp chilled soda.', signature: false, kind: 'drink' },
        { id: 'cool-juice', name: 'Seasonal Orchard Juice', price: 140, desc: 'Freshly pressed each morning from neighbouring Palakkad farms.', signature: false, kind: 'drink' }
      ]
    },
    bake: {
      title: 'Bake · The Bakehouse',
      note: 'Baked here daily in small batches. Fresh trays arrive warm from 9 AM.',
      items: [
        { id: 'bake-bun', name: 'The Bougainvillea Bun', price: 130, desc: 'Soft cardamom bun glazed with pale pink fruit icing, baked warm in a paper-lined tin.', signature: true, kind: 'bake' },
        { id: 'bake-rose-cake', name: 'Rose Tea Cake', price: 125, desc: 'Tender loaf slice perfumed softly with rose petals and freshly ground cardamom.', signature: false, kind: 'bake' },
        { id: 'bake-loaf', name: 'Garden Loaf of the Day', price: 180, desc: 'Rotating seasonal loaf sold sliced or whole in kraft wrap with a pink paper band.', signature: false, kind: 'bake' },
        { id: 'bake-tart', name: 'Seasonal Fruit Tart', price: 150, desc: 'Crisp butter shell filled with gentle vanilla custard and ripe orchard fruit.', signature: false, kind: 'bake' },
        { id: 'bake-croissant', name: 'Plain Butter Croissant', price: 110, desc: 'Golden, flaky, honeycombed layers straight from our morning oven.', signature: false, kind: 'bake' },
        { id: 'bake-brownie', name: 'Dark Chocolate Brownie', price: 135, desc: 'Deeply fudgy cocoa square with a paper-thin crackled top.', signature: false, kind: 'bake' },
        { id: 'bake-cookie', name: 'Cardamom Butter Cookie', price: 70, desc: 'Lightly spiced biscuit tucked beside your coffee saucer or wrapped to go.', signature: false, kind: 'bake' }
      ]
    },
    plate: {
      title: 'Plate · Light Plates',
      note: 'Unfussy savoury plates meant to be lingered over on the verandah.',
      items: [
        { id: 'plate-toastie', name: 'Clay-Tile Toastie', price: 210, desc: 'Sourdough toastie grilled golden in a press with melted cheese and garden herbs, cut diagonal on a board.', signature: true, kind: 'plate' },
        { id: 'plate-veg-sourdough', name: 'Roasted Veg Sourdough', price: 220, desc: 'Seasonal farm vegetables and herbed cream spread on warm toasted loaf.', signature: false, kind: 'plate' },
        { id: 'plate-egg', name: 'Garden Herb & Egg Sandwich', price: 190, desc: 'Soft scrambled farm eggs, cracked pepper, and greens on country toast.', signature: false, kind: 'plate' },
        { id: 'plate-kerala', name: 'Warm Banana Fritters', price: 150, desc: 'Crisp Kerala-style pazham pori served warm with a light jaggery drizzle.', signature: false, kind: 'plate' },
        { id: 'plate-soup', name: 'Tomato & Basil Bowl', price: 240, desc: 'Comforting slow-simmered bowl served alongside toasted Garden Loaf.', signature: false, kind: 'plate' },
        { id: 'plate-paneer', name: 'Spiced Paneer Press', price: 260, desc: 'Gentle herb-marinated paneer, pickled onion, and mint chutney on grilled bread.', signature: false, kind: 'plate' }
      ]
    },
    pause: {
      title: 'Pause · Pause Sets & Cakes',
      note: 'Our signature unhurried ritual, gift boxes, and whole cakes by pre-order.',
      items: [
        { id: 'pause-garden', name: 'The Garden Pause', price: 340, desc: 'Wooden tray with filter coffee or a signature drink, one warm bake, seasonal fruit or sweet, a fresh bloom, and a brass bell.', signature: true, kind: 'set' },
        { id: 'pause-duo', name: 'Garden Pause for Two', price: 640, desc: 'Two drinks, two warm bakes, one Clay-Tile Toastie to share, and blooms at your table.', signature: false, kind: 'set' },
        { id: 'pause-kids', name: 'Little Gardeners Set', price: 240, desc: 'Warm milk or fresh lime, one soft cardamom bun, and sliced seasonal fruit.', signature: false, kind: 'set' },
        { id: 'pause-giftbox', name: 'Garden Gift Box (6 Bakes)', price: 680, desc: 'White-paper bakery box with pink lid band, dried flower sprig, and twine.', signature: false, kind: 'set' },
        { id: 'pause-whole-cake', name: 'Whole Celebration Cake', price: 950, desc: 'Rose cardamom, orchard fruit, or dark cocoa — freshly baked to pre-order.', signature: false, kind: 'set' }
      ]
    }
  };

  let activeSection = 'sip';
  let signatureOnly = false;
  let bag = [];
  let guests = 2;
  let selectedSlot = '10:00 AM';
  let selectedZone = 'Garden Tables';
  let stampedPetals = 4;
  let toastTimer = null;

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const formatINR = (n) => '₹' + Number(n).toLocaleString('en-IN');

  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  // Live Open / Closed Status (IST, 9:00 AM – 8:30 PM daily)
  function updateOpenStatus() {
    const dot = $('#statusDot');
    const text = $('#openStatusText');
    if (!dot || !text) return;
    try {
      const now = new Date();
      const ist = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
      const mins = ist.getHours() * 60 + ist.getMinutes();
      const open = mins >= 540 && mins < 1230;
      dot.classList.toggle('closed', !open);
      text.textContent = open
        ? 'Open now · 9:00 AM – 8:30 PM'
        : 'Opens at 9:00 AM · Kollengode';
    } catch {
      text.textContent = 'Open daily · 9:00 AM – 8:30 PM';
    }
  }

  // Header & Mobile Navigation
  function initHeader() {
    const header = $('#siteHeader');
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 44);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const toggle = $('#mobileMenuToggle');
    const closeBtn = $('#mobileMenuClose');
    const nav = $('#mobileNav');

    const closeNav = () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('no-scroll');
    };

    toggle.addEventListener('click', () => {
      nav.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('no-scroll');
    });

    closeBtn.addEventListener('click', closeNav);
    $$('#mobileNav a').forEach((a) => a.addEventListener('click', closeNav));
  }

  // Menu Rendering (Brand rule: NO currency symbol in price column!)
  function renderMenu() {
    const section = MENU_SECTIONS[activeSection];
    const grid = $('#menuGrid');
    $('#menuSheetTitle').textContent = section.title;
    $('#menuSheetNote').textContent = section.note;

    const list = signatureOnly ? section.items.filter((i) => i.signature) : section.items;

    if (list.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:2.5rem 1rem;color:var(--cocoa-muted);">No signature item under this filter — toggle off <strong>Signatures only</strong> to view the full sheet.</div>`;
      return;
    }

    grid.innerHTML = list.map((item) => `
      <article class="menu-item ${item.signature ? 'signature' : ''}">
        <div class="menu-item-main">
          <div class="menu-item-head">
            <h3 class="menu-item-name">${item.name}</h3>
            ${item.signature ? '<span class="sig-mark">Signature</span>' : ''}
          </div>
          <p class="menu-item-desc">${item.desc}</p>
        </div>
        <div class="menu-item-side">
          <span class="menu-item-price" aria-label="${item.price} rupees">${item.price}</span>
          <button
            type="button"
            class="add-btn"
            data-id="${item.id}"
            data-name="${item.name}"
            data-price="${item.price}"
            data-kind="${item.kind}"
            aria-label="Add ${item.name} to bag"
          >+ Add</button>
        </div>
      </article>
    `).join('');

    grid.style.animation = 'none';
    void grid.offsetWidth;
    grid.style.animation = 'fadeSlide 0.32s cubic-bezier(0.22, 1, 0.36, 1)';

    grid.querySelectorAll('.add-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        addToBag({
          id: btn.dataset.id,
          name: btn.dataset.name,
          price: Number(btn.dataset.price),
          kind: btn.dataset.kind,
          meta: 'Takeaway or table order'
        });
        btn.classList.add('added');
        btn.textContent = '✓ Added';
        setTimeout(() => {
          btn.classList.remove('added');
          btn.textContent = '+ Add';
        }, 900);
      });
    });
  }

  function initMenuControls() {
    $$('.menu-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeSection = tab.dataset.section;
        $$('.menu-tab').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderMenu();
      });
    });

    const sigBtn = $('#sigOnlyToggle');
    sigBtn.addEventListener('click', () => {
      signatureOnly = !signatureOnly;
      sigBtn.classList.toggle('active', signatureOnly);
      sigBtn.setAttribute('aria-pressed', String(signatureOnly));
      renderMenu();
    });

    const addPauseBtn = $('#addGardenPauseBtn');
    if (addPauseBtn) {
      addPauseBtn.addEventListener('click', () => {
        addToBag({
          id: 'pause-garden',
          name: 'The Garden Pause',
          price: 340,
          kind: 'set',
          meta: 'Wooden tray · Filter/Signature + Bake + Fruit + Bloom'
        });
        openDrawer();
      });
    }

    renderMenu();
  }

  // Interactive 7-Petal Loyalty Stamp Card
  function initPetalCard() {
    const container = $('#petalStamps');
    const status = $('#petalStatus');
    if (!container || !status) return;

    const petalSVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c2.8 0 5 3.6 5 7.4C17 14 14.8 18 12 20c-2.8-2-5-6-5-9.6C7 6.6 9.2 3 12 3z"/></svg>`;

    const draw = () => {
      container.innerHTML = Array.from({ length: 7 }, (_, i) => {
        const stamped = i < stampedPetals;
        return `<button type="button" class="petal-stamp ${stamped ? 'stamped' : ''}" data-petal="${i + 1}" aria-label="Stamp petal ${i + 1}">${stamped ? petalSVG : i + 1}</button>`;
      }).join('');

      if (stampedPetals >= 7) {
        status.textContent = '7 / 7 · Your next filter coffee is on us!';
      } else {
        status.textContent = `${stampedPetals} / 7 petals · ${7 - stampedPetals} away from a free filter coffee`;
      }

      container.querySelectorAll('.petal-stamp').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = Number(btn.dataset.petal);
          stampedPetals = val === stampedPetals ? val - 1 : val;
          draw();
        });
      });
    };
    draw();
  }

  // Order Bag Drawer (with automatic drink + bake ₹25 bundle discount!)
  function openDrawer() {
    $('#bagDrawer').classList.add('open');
    $('#drawerBackdrop').classList.add('open');
    $('#bagDrawer').setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeDrawer() {
    $('#bagDrawer').classList.remove('open');
    $('#drawerBackdrop').classList.remove('open');
    $('#bagDrawer').setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  function addToBag(entry) {
    const existing = bag.find((item) => item.id === entry.id);
    if (existing) existing.qty += 1;
    else bag.push({ ...entry, qty: 1 });
    updateBagUI();
    const btn = $('#bagToggle');
    btn.classList.remove('bump');
    void btn.offsetWidth;
    btn.classList.add('bump');
    showToast(`Added ${entry.name}`);
  }

  function updateBagUI() {
    const totalCount = bag.reduce((s, i) => s + i.qty, 0);
    $('#bagCount').textContent = totalCount;

    const body = $('#drawerBody');
    const footer = $('#drawerFooter');

    if (bag.length === 0) {
      body.innerHTML = `
        <div class="bag-empty">
          <h4>Your tray is empty</h4>
          <p>Add a Pink Petal Latte, warm Bougainvillea Bun, or The Garden Pause tray to prepare your visit or takeaway.</p>
        </div>
      `;
      footer.style.display = 'none';
      return;
    }

    footer.style.display = 'block';
    body.innerHTML = bag.map((item) => `
      <div class="bag-item">
        <div>
          <div class="bag-item-title">${item.name}</div>
          <div class="bag-item-meta">${item.meta} · ${formatINR(item.price)} each</div>
          <div class="bag-item-controls">
            <div class="qty-pill">
              <button type="button" data-dec="${item.id}" aria-label="Decrease quantity of ${item.name}">−</button>
              <span>${item.qty}</span>
              <button type="button" data-inc="${item.id}" aria-label="Increase quantity of ${item.name}">+</button>
            </div>
            <button type="button" class="remove-btn" data-rem="${item.id}">Remove</button>
          </div>
        </div>
        <div class="bag-item-total">${formatINR(item.price * item.qty)}</div>
      </div>
    `).join('');

    const subtotal = bag.reduce((s, i) => s + i.price * i.qty, 0);
    const drinkCount = bag.filter((i) => i.kind === 'drink').reduce((s, i) => s + i.qty, 0);
    const bakeCount = bag.filter((i) => i.kind === 'bake').reduce((s, i) => s + i.qty, 0);
    const bundles = Math.min(drinkCount, bakeCount);
    const discount = bundles * 25;
    const total = subtotal - discount;

    const bundleEl = $('#bundleSavings');
    const discRow = $('#discountRow');
    if (bundles > 0) {
      bundleEl.style.display = 'block';
      bundleEl.textContent = `Drink + bake pairing applied: saved ${formatINR(discount)}`;
      discRow.style.display = 'flex';
      $('#bagDiscount').textContent = '−' + formatINR(discount);
    } else {
      bundleEl.style.display = 'none';
      discRow.style.display = 'none';
    }

    $('#bagSubtotal').textContent = formatINR(subtotal);
    $('#bagTotal').textContent = formatINR(total);

    body.querySelectorAll('[data-inc]').forEach((b) => {
      b.addEventListener('click', () => {
        const item = bag.find((i) => i.id === b.dataset.inc);
        if (item) { item.qty += 1; updateBagUI(); }
      });
    });

    body.querySelectorAll('[data-dec]').forEach((b) => {
      b.addEventListener('click', () => {
        const idx = bag.findIndex((i) => i.id === b.dataset.dec);
        if (idx === -1) return;
        if (bag[idx].qty > 1) bag[idx].qty -= 1;
        else bag.splice(idx, 1);
        updateBagUI();
      });
    });

    body.querySelectorAll('[data-rem]').forEach((b) => {
      b.addEventListener('click', () => {
        bag = bag.filter((i) => i.id !== b.dataset.rem);
        updateBagUI();
      });
    });
  }

  function initBagDrawer() {
    $('#bagToggle').addEventListener('click', openDrawer);
    $('#drawerClose').addEventListener('click', closeDrawer);
    $('#drawerBackdrop').addEventListener('click', closeDrawer);

    $('#placeOrderBtn').addEventListener('click', () => {
      const pickup = $('#pickupWindow').value;
      const totalStr = $('#bagTotal').textContent;
      const ref = 'BG-' + Math.floor(1000 + Math.random() * 9000);
      bag = [];
      $('#bagCount').textContent = '0';
      $('#drawerFooter').style.display = 'none';
      $('#drawerBody').innerHTML = `
        <div class="confirm-box">
          <div class="confirm-circle">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
          <h4 style="font-size:1.7rem;margin-bottom:0.4rem;">Stay a little longer.</h4>
          <p style="font-size:0.88rem;color:var(--cocoa);margin:0;">We’ve noted your order for <strong>${pickup}</strong>, wrapped fresh at the bakery counter.</p>
          <div class="confirm-ref">${ref} · ${totalStr}</div>
          <p style="font-size:0.78rem;color:var(--cocoa-muted);margin:0 0 1.4rem;">Demo preview — settle at the counter when you arrive under the arch.</p>
          <button type="button" class="btn btn--green btn--sm" id="bagDoneBtn">Done</button>
        </div>
      `;
      $('#bagDoneBtn').addEventListener('click', () => {
        closeDrawer();
        setTimeout(updateBagUI, 350);
      });
    });

    updateBagUI();
  }

  // Dual Booking Form (Reserve a Table / Cake & Occasion Pre-Order)
  function initBookingCard() {
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
    const today = new Date().toISOString().split('T')[0];
    ['#resDate', '#cakeDate'].forEach((sel) => {
      const input = $(sel);
      if (input) { input.value = tomorrow; input.min = today; }
    });

    // Mode tabs
    $$('.booking-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const mode = tab.dataset.mode;
        $$('.booking-tab').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        $('#tableFormPanel').style.display = mode === 'table' ? 'block' : 'none';
        $('#cakeFormPanel').style.display = mode === 'cake' ? 'block' : 'none';
        $('#bookingConfirm').style.display = 'none';
      });
    });

    // Guests stepper
    const valEl = $('#guestCountVal');
    $('#guestDec').addEventListener('click', () => {
      if (guests > 1) { guests -= 1; valEl.textContent = guests; }
    });
    $('#guestInc').addEventListener('click', () => {
      if (guests < 12) { guests += 1; valEl.textContent = guests; }
    });

    // Slot & Zone selectors
    $$('[data-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSlot = btn.dataset.slot;
        $$('[data-slot]').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    $$('[data-zone]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedZone = btn.dataset.zone;
        $$('[data-zone]').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    const showConfirm = (title, summary, ref, subnote) => {
      $('#tableFormPanel').style.display = 'none';
      $('#cakeFormPanel').style.display = 'none';
      $('#confirmHeading').textContent = title;
      $('#confirmDetails').textContent = summary;
      $('#confirmRefCode').textContent = ref;
      $('#confirmSubnote').textContent = subnote;
      $('#bookingConfirm').style.display = 'block';
    };

    // Table reservation submit
    $('#tableForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const err = $('#tableError');
      err.textContent = '';
      const name = $('#resName').value.trim();
      const contact = $('#resContact').value.trim();
      const date = $('#resDate').value;
      const includePause = $('#resPauseCheck').checked;

      if (!name) { err.textContent = 'Please add your name so we can greet you at the arch.'; $('#resName').focus(); return; }
      if (!contact || contact.length < 5) { err.textContent = 'Please share a phone number or email address.'; $('#resContact').focus(); return; }

      const fmt = new Date(date + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
      const pauseNote = includePause ? ' · Garden Pause reserved' : '';
      showConfirm(
        'We’ll save your table',
        `${guests} guest${guests > 1 ? 's' : ''} · ${fmt} at ${selectedSlot} · ${selectedZone}${pauseNote}`,
        'BG-' + Math.floor(1000 + Math.random() * 9000),
        'Demo reservation preview. No WhatsApp or email message was sent.'
      );
      showToast(`Table held for ${name}`);
    });

    // Cake & Occasion pre-order submit
    $('#cakeForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const err = $('#cakeError');
      err.textContent = '';
      const item = $('#cakeItem').value;
      const date = $('#cakeDate').value;
      const name = $('#cakeName').value.trim();
      const contact = $('#cakeContact').value.trim();

      if (!name) { err.textContent = 'Please share your name for the bakery tag.'; $('#cakeName').focus(); return; }
      if (!contact || contact.length < 5) { err.textContent = 'Please add your WhatsApp number or email.'; $('#cakeContact').focus(); return; }

      const fmt = new Date(date + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
      showConfirm(
        'Noted in the bake ledger',
        `${item} for ${fmt} · under ${name}`,
        'BAKE-' + Math.floor(1000 + Math.random() * 9000),
        'Demo pre-order preview. In production, our team confirms via WhatsApp within 2 hours.'
      );
      showToast('Pre-order request noted');
    });

    $('#newBookingBtn').addEventListener('click', () => {
      $('#bookingConfirm').style.display = 'none';
      const activeMode = $('.booking-tab.active').dataset.mode;
      $('#tableFormPanel').style.display = activeMode === 'table' ? 'block' : 'none';
      $('#cakeFormPanel').style.display = activeMode === 'cake' ? 'block' : 'none';
    });
  }

  // Copy Address & WhatsApp/Journal signup
  function initUtilities() {
    $('#copyAddrBtn').addEventListener('click', async () => {
      const addr = 'Bougainvillea Garden Café & Bakes, Kollengode, Palakkad, Kerala 678506';
      try {
        await navigator.clipboard.writeText(addr);
        showToast('Address copied to clipboard');
      } catch {
        showToast('Kollengode, Palakkad, Kerala');
      }
    });

    $('#newsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('#newsInput');
      const msg = $('#newsMsg');
      const val = input.value.trim();
      if (!val || val.length < 5) {
        msg.style.color = '#f0b6c6';
        msg.textContent = 'Please enter a valid email or WhatsApp number.';
        return;
      }
      msg.style.color = '#c7dac4';
      msg.textContent = 'Thank you — we’ll share bakes and Garden Saturday notes warmly.';
      input.value = '';
    });
  }

  // Gallery Lightbox
  function initLightbox() {
    const lb = $('#lightbox');
    const lbImg = $('#lightboxImg');
    const lbCap = $('#lightboxCaption');

    const close = () => {
      lb.classList.remove('open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
    };

    $$('.gallery-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        const img = tile.querySelector('img');
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lbCap.textContent = tile.dataset.caption || '';
        lb.classList.add('open');
        lb.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll');
      });
    });

    $('#lightboxClose').addEventListener('click', close);
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        close();
        closeDrawer();
        $('#mobileNav').classList.remove('open');
        document.body.classList.remove('no-scroll');
      }
    });
  }

  // Scroll Reveal
  function initReveals() {
    const nodes = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );
    nodes.forEach((n) => io.observe(n));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const hero = $('#hero');
    if (hero) requestAnimationFrame(() => hero.classList.add('loaded'));
    updateOpenStatus();
    initHeader();
    initMenuControls();
    initPetalCard();
    initBagDrawer();
    initBookingCard();
    initUtilities();
    initLightbox();
    initReveals();
  });
})();
