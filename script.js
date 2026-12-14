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
      'Our debut hand-poured candle in pastel periwinkle wax, crowned with a sculpted pale lavender wax daisy. Calming, cozy, and gift-ready.',
    priceLabel: 'DM for Price',
    image: 'assets/images/lavender-dream-detail.jpg',
    imageAlt: 'Velmira Lavender Dream candle with sculpted wax daisy topper',
    glow: 'rgba(168, 155, 201, 0.24)',
    ctaLabel: 'DM to Order',
  },
  {
    id: 'sandalwood-bloom',
    name: 'Sandalwood Bloom',
    status: 'upcoming',
    badge: 'Launching Soon',
    scentProfile: 'Warm Sandalwood · Blush Floral · Soft Musk',
    description:
      'Hand-poured blush-pink wax crowned with a sculpted pink wax bloom. Warm, woody, and floral—launching soon from Velmira.',
    priceLabel: 'Pre-Order via DM',
    image: 'assets/images/sandalwood-bloom.jpg',
    imageAlt: 'Velmira Sandalwood Bloom candle in a clear glass jar with blush-pink wax and a sculpted pink floral topper',
    glow: 'rgba(232, 165, 178, 0.24)',
    ctaLabel: 'Reserve via DM',
  },
  {
    id: 'assam-tea-cedar',
    name: 'Assam Tea & Cedar',
    status: 'upcoming',
    badge: 'Upcoming Edition',
    scentProfile: 'Black Tea Leaf · Smoked Cedar · Bergamot',
    description:
      'Inspired by misty Assam mornings—earthy tea leaves balanced with warm cedarwood and a crisp citrus top note.',
    priceLabel: 'Pre-Order via DM',
    image: null,
    glow: 'rgba(212, 175, 99, 0.16)',
    ctaLabel: 'Reserve via DM',
  },
  {
    id: 'midnight-oud-amber',
    name: 'Midnight Oud & Amber',
    status: 'upcoming',
    badge: 'Upcoming Edition',
    scentProfile: 'Golden Resin · Sandalwood · Spiced Cardamom',
    description:
      'Deep, velvet evening warmth crafted for quiet nights—rich golden amber layered with soft sandalwood and aromatic spice.',
    priceLabel: 'Pre-Order via DM',
    image: null,
    glow: 'rgba(212, 175, 99, 0.2)',
    ctaLabel: 'Reserve via DM',
  },
  {
    id: 'ivory-vanilla-jasmine',
    name: 'Ivory Vanilla & Jasmine',
    status: 'upcoming',
    badge: 'Upcoming Edition',
    scentProfile: 'Night Jasmine · Vanilla Bean · Soft Cashmere',
    description:
      'Delicate white florals wrapped in creamy Madagascar vanilla—gentle, romantic, and comforting on any bedside table.',
    priceLabel: 'Pre-Order via DM',
    image: null,
    glow: 'rgba(238, 214, 161, 0.16)',
    ctaLabel: 'Reserve via DM',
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

      return `
        <article class="candle-card">
          <div class="candle-visual">
            ${visual}
            <span class="status-badge ${badgeClass}">${candle.badge}</span>
          </div>
          <div class="candle-head">
            <p class="candle-scent">${candle.scentProfile}</p>
            <h3>${candle.name}</h3>
          </div>
          <p class="candle-body">${candle.description}</p>
          <div class="candle-foot">
            <span class="candle-price">${candle.priceLabel}</span>
            <button type="button" class="btn btn-outline btn-sm" data-open-order="${candle.name}">
              ${candle.ctaLabel}
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

function populateCandleSelect() {
  candleSelect.innerHTML = CANDLES.map(
    (c) => `<option value="${c.name}">${c.name} (${c.badge})</option>`
  ).join('');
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

// Delegated order trigger
document.addEventListener('click', (event) => {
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
