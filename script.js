/**
 * VELMIRA — Editable Candle Collection
 * Update, add, or reorder candles here to update the website catalog and DM order modal.
 */
const CANDLES = [
  {
    id: 'lavender-dream',
    name: 'Lavender Dream',
    status: 'available',
    badge: 'Available Now',
    scentProfile: 'Soft Lavender · Chamomile · White Musk',
    description:
      'Our debut hand-poured candle in powder-blue wax, crowned with a sculpted blue-and-white wax daisy. Calming, cozy, and gift-ready.',
    priceLabel: 'DM for Price',
    image: 'assets/images/lavender-dream-detail.jpg',
    imageAlt: 'Velmira Lavender Dream candle with sculpted powder-blue and white wax daisy topper',
    glow: 'rgba(145, 173, 214, 0.24)',
    ctaLabel: 'DM to Order',
  },
  {
    id: 'daisy-daydream',
    name: 'Daisy Daydream',
    status: 'available',
    badge: 'Available Now',
    scentProfile: 'Fresh Lemongrass · Soy & Gel · Botanical Top',
    description:
      'Hand-poured soy & gel candle with vibrant lemongrass fragrance. Available in 100g daisy-topped tumbler, 35g botanical jar, or together as a set.',
    priceLabel: '100g / 35g · DM',
    image: 'assets/images/daisy-daydream-set.jpg',
    imageAlt: 'Velmira Daisy Daydream 100g and 35g lemongrass soy & gel candles together',
    gallery: [
      { label: 'All', src: 'assets/images/daisy-daydream-set.jpg', alt: 'Velmira Daisy Daydream 100g and 35g lemongrass candles together' },
      { label: '100g', src: 'assets/images/daisy-daydream-100g.jpg', alt: 'Velmira Daisy Daydream 100g lemongrass soy & gel candle with white daisy topper' },
      { label: '35g', src: 'assets/images/daisy-daydream-35g.jpg', alt: 'Velmira Daisy Daydream small 35g lemongrass gel candle with teal botanicals' },
    ],
    orderOptions: ['Daisy Daydream (100g)', 'Daisy Daydream (35g)', 'Daisy Daydream (100g + 35g Set)'],
    glow: 'rgba(176, 206, 94, 0.22)',
    ctaLabel: 'DM to Order',
  },
  {
    id: 'sandalwood-bloom',
    name: 'Sandalwood Bloom',
    status: 'available',
    badge: 'Available Now',
    scentProfile: 'Warm Sandalwood · Blush Floral · Soft Musk',
    description:
      'Hand-poured blush-pink wax crowned with a sculpted pink wax bloom. Warm, woody, and floral—ready to bring calm elegance to your space.',
    priceLabel: 'DM for Price',
    image: 'assets/images/sandalwood-bloom.jpg',
    imageAlt: 'Velmira Sandalwood Bloom candle in a clear glass jar with blush-pink wax and a sculpted pink floral topper',
    glow: 'rgba(232, 165, 178, 0.24)',
    ctaLabel: 'DM to Order',
  },
  {
    id: 'floral-tealights',
    name: 'Floral Tealights (3.5g)',
    status: 'available',
    badge: 'Available Now',
    scentProfile: 'Lavender · Lemongrass · Hawaiian Breezes · Sandalwood',
    description:
      'Hand-poured 3.5g floral tealight candles sculpted in delicate rose and hibiscus shapes across pastel pink, peach, yellow, blue, and blush hues. Each assortment blends calming lavender, fresh lemongrass, Hawaiian Breezes, and warm sandalwood—ideal for pooja thalis, festive décor, and gifting.',
    priceLabel: '3.5g each · Set / Singles · DM',
    image: 'assets/images/floral-tealight-trio.jpg',
    imageAlt: 'Yellow, pink, and blue sculpted 3.5g floral tealight candles by Velmira',
    gallery: [
      { label: 'Trio', src: 'assets/images/floral-tealight-trio.jpg', alt: 'Yellow, pink, and blue sculpted hibiscus 3.5g tealight candles' },
      { label: 'Rose', src: 'assets/images/floral-tealight-rose.jpg', alt: 'Pink sculpted rose 3.5g tealight candle with peach and pink floral tealights' },
      { label: 'Festive', src: 'assets/images/floral-tealight-festive.jpg', alt: 'Assorted pastel floral 3.5g tealight candles arranged on a brass tray' },
    ],
    orderOptions: ['Floral Tealights 3.5g (Assorted Set)', 'Floral Tealights 3.5g (Single / Custom Pack)'],
    glow: 'rgba(245, 182, 193, 0.24)',
    ctaLabel: 'DM to Order',
  },
];

const BOTANICAL_SVG = `
  <svg viewBox="0 0 80 80" aria-hidden="true">
    <circle cx="40" cy="40" r="34" fill="none" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.45"/>
    <path d="M40 58V22M40 48c-8-2-13-8-14-15 7 1 12 6 14 15ZM40 40c8-2 13-8 14-15-7 1-12 6-14 15ZM40 31c-6-2-9-6-10-11 5 1 9 5 10 11Z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`;

const gridEl = document.getElementById('candle-grid');
const filterButtons = document.querySelectorAll('.filter-pill');
const orderDialog = document.getElementById('order-dialog');
const candleSelect = document.getElementById('order-candle');
const qtyInput = document.getElementById('order-qty');
const cityInput = document.getElementById('order-city');
const pincodeInput = document.getElementById('order-pincode');
const phoneInput = document.getElementById('order-phone');
const noteInput = document.getElementById('order-note');
const dmPreview = document.getElementById('dm-preview');
const copyBtn = document.getElementById('copy-dm-btn');
const copyStatus = document.getElementById('copy-status');
const emailOrderBtn = document.getElementById('email-order-btn');

function renderCollection(filter = 'all') {
  const visible =
    filter === 'all' ? CANDLES : CANDLES.filter((item) => item.status === filter);

  gridEl.innerHTML = visible
    .map((candle) => {
      const badgeClass =
        candle.status === 'available' ? 'status-available' : 'status-upcoming';

      const visual = candle.image
        ? `<img src="${candle.image}" alt="${candle.imageAlt}" width="800" height="600" loading="lazy" decoding="async">`
        : `<div class="candle-botanical-art" style="--card-glow: ${candle.glow};">${BOTANICAL_SVG}</div>`;

      const gallerySwitcher = candle.gallery
        ? `<div class="gallery-pills" role="group" aria-label="${candle.name} size photos">${candle.gallery
            .map(
              (g, idx) =>
                `<button type="button" class="gallery-pill${idx === 0 ? ' is-active' : ''}" data-gallery-src="${g.src}" data-gallery-alt="${g.alt}">${g.label}</button>`
            )
            .join('')}</div>`
        : '';

      const defaultOrderName = candle.orderOptions ? candle.orderOptions[0] : candle.name;

      return `
        <article class="candle-card">
          <div class="candle-visual">
            ${visual}
            <span class="status-badge ${badgeClass}">${candle.badge}</span>
            ${gallerySwitcher}
          </div>
          <div class="candle-head">
            <p class="candle-scent">${candle.scentProfile}</p>
            <h3>${candle.name}</h3>
          </div>
          <p class="candle-body">${candle.description}</p>
          <div class="candle-foot">
            <span class="candle-price">${candle.priceLabel}</span>
            <button type="button" class="btn btn-outline btn-sm" data-open-order="${defaultOrderName}">
              ${candle.ctaLabel}
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

function populateCandleSelect(filterName) {
  const targetCandle = filterName
    ? CANDLES.find((c) => c.name === filterName || (c.orderOptions && c.orderOptions.includes(filterName)))
    : null;
  const list = targetCandle ? [targetCandle] : CANDLES;

  candleSelect.innerHTML = list.flatMap((c) => {
    const names = c.orderOptions || [c.name];
    return names.map((n) => `<option value="${n}">${n} (${c.badge})</option>`);
  }).join('');
}

function updateDmPreview() {
  const candle = candleSelect.value || 'Lavender Dream';
  const qty = Math.max(1, Number(qtyInput.value) || 1);
  const city = cityInput.value.trim();
  const pincode = pincodeInput.value.trim();
  const phone = phoneInput.value.trim();
  const note = noteInput.value.trim();

  const parts = [
    `Hi Velmira! I'd love to order ${qty}x ${candle}.`,
    city ? `Delivery area: ${city}.` : '',
    pincode ? `PIN Code: ${pincode}.` : '',
    phone ? `Contact: ${phone}.` : '',
    note ? `Note: ${note}.` : '',
    'Please share price & availability!',
  ].filter(Boolean);

  dmPreview.value = parts.join(' ');
  const subject = encodeURIComponent(`Velmira Candle Order: ${qty}x ${candle}`);
  const body = encodeURIComponent(dmPreview.value);
  emailOrderBtn.href = `mailto:queries.velmira@gmail.com?subject=${subject}&body=${body}`;
  copyStatus.textContent = '';
}

function openOrderModal(candleName) {
  populateCandleSelect(candleName);
  if (candleName) {
    candleSelect.value = candleName;
  }
  updateDmPreview();
  orderDialog.showModal();
}

// Filter pills
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => {
      b.classList.remove('is-active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('is-active');
    btn.setAttribute('aria-pressed', 'true');
    renderCollection(btn.dataset.filter);
  });
});

// Delegated order trigger & card gallery switcher
document.addEventListener('click', (event) => {
  const galleryBtn = event.target.closest('[data-gallery-src]');
  if (galleryBtn) {
    const card = galleryBtn.closest('.candle-card');
    const img = card.querySelector('.candle-visual img');
    if (img) {
      img.src = galleryBtn.dataset.gallerySrc;
      img.alt = galleryBtn.dataset.galleryAlt;
    }
    card.querySelectorAll('.gallery-pill').forEach((p) => p.classList.remove('is-active'));
    galleryBtn.classList.add('is-active');
    return;
  }

  const trigger = event.target.closest('[data-open-order]');
  if (!trigger) return;
  openOrderModal(trigger.dataset.openOrder);
});

// Update DM preview on input
[candleSelect, qtyInput, cityInput, pincodeInput, phoneInput, noteInput].forEach((el) => {
  el.addEventListener('input', updateDmPreview);
});

// Copy message
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(dmPreview.value);
    copyStatus.textContent = 'Message copied — paste it into @__velmira__7 DM!';
  } catch {
    dmPreview.select();
    copyStatus.textContent = 'Select and copy the message above to send via DM.';
  }
});

// Fallback for browsers without <dialog closedby="any"> support (e.g. Safari)
if (!('closedBy' in HTMLDialogElement.prototype)) {
  orderDialog.addEventListener('click', (event) => {
    if (event.target !== orderDialog) return;
    const rect = orderDialog.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) {
      orderDialog.close();
    }
  });
}

populateCandleSelect();
renderCollection('all');
