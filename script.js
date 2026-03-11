/* =============================================
   EventNest — script.js
   ITM Skills University | B.Tech CSE 2025-29
   ============================================= */

'use strict';

/* ─── Sample Event Data ─────────────────────── */
const EVENTS_DATA = [
  {
    id: 'EVT001',
    title: 'Indie Music Night',
    category: 'music',
    date: '2025-08-15',
    time: '19:00',
    venue: 'The Rooftop Stage, Mumbai',
    description: 'An evening of soulful indie artists performing live. Enjoy amazing music under the open sky with food stalls and drinks.',
    guestCap: 120,
    rsvpCount: 87,
    emoji: '🎵',
    color: '#a855f7',
    bgColor: 'rgba(168,85,247,0.18)',
    promoted: true,
    organizer: 'MumbaiBeats'
  },
  {
    id: 'EVT002',
    title: 'React & Node Workshop',
    category: 'tech',
    date: '2025-08-22',
    time: '10:00',
    venue: 'Innovation Hub, Pune',
    description: 'Full-day hands-on workshop covering React 18 and Node.js backend development. Bring your laptop!',
    guestCap: 50,
    rsvpCount: 50,
    emoji: '💻',
    color: '#3b82f6',
    bgColor: 'rgba(59,130,246,0.18)',
    promoted: false,
    organizer: 'TechPune'
  },
  {
    id: 'EVT003',
    title: 'Morning Yoga & Meditation',
    category: 'sports',
    date: '2025-08-10',
    time: '06:30',
    venue: 'Bandstand Park, Bandra',
    description: 'Start your weekend with a refreshing yoga session. All levels welcome. Mats provided.',
    guestCap: 60,
    rsvpCount: 34,
    emoji: '🧘',
    color: '#22c55e',
    bgColor: 'rgba(34,197,94,0.18)',
    promoted: false,
    organizer: 'ZenLife'
  },
  {
    id: 'EVT004',
    title: 'Street Food Festival',
    category: 'food',
    date: '2025-08-28',
    time: '12:00',
    venue: 'Carter Road Promenade',
    description: 'Celebrate the diverse street food culture with 40+ stalls from across Maharashtra.',
    guestCap: 300,
    rsvpCount: 214,
    emoji: '🍜',
    color: '#ec4899',
    bgColor: 'rgba(236,72,153,0.18)',
    promoted: true,
    organizer: 'FoodLovers Collective'
  },
  {
    id: 'EVT005',
    title: 'Community Clean Drive',
    category: 'community',
    date: '2025-08-09',
    time: '07:00',
    venue: 'Juhu Beach, Mumbai',
    description: 'Join hands for a beach clean-up initiative. Gloves and bags provided. Let\'s keep our beach clean!',
    guestCap: 200,
    rsvpCount: 63,
    emoji: '🌊',
    color: '#06b6d4',
    bgColor: 'rgba(6,182,212,0.18)',
    promoted: false,
    organizer: 'GreenCity NGO'
  },
  {
    id: 'EVT006',
    title: 'Photography Masterclass',
    category: 'workshop',
    date: '2025-08-18',
    time: '14:00',
    venue: 'Creative Studio, Andheri',
    description: 'Learn composition, lighting and post-processing from professional photographers.',
    guestCap: 30,
    rsvpCount: 22,
    emoji: '📸',
    color: '#f97316',
    bgColor: 'rgba(249,115,22,0.18)',
    promoted: true,
    organizer: 'LensCraft'
  }
];

/* ─── Utility Functions ─────────────────────── */

/**
 * Format a date string to readable format
 * @param {string} dateStr - YYYY-MM-DD
 * @returns {string} formatted date
 */
function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
}

/**
 * Format time string to 12-hr format
 * @param {string} timeStr - HH:MM
 * @returns {string}
 */
function formatTime(timeStr) {
  const [h, m] = timeStr.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;
  return `${hour}:${m.toString().padStart(2, '0')} ${ampm}`;
}

/**
 * Generate a unique alphanumeric pass ID
 * @param {string} eventId
 * @returns {string}
 */
function generatePassId(eventId) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let random = '';
  for (let i = 0; i < 8; i++) {
    random += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `EN-${eventId}-${random}`;
}

/**
 * Get days until event
 * @param {string} dateStr
 * @returns {number}
 */
function daysUntil(dateStr) {
  const eventDate = new Date(dateStr);
  const today = new Date();
  const diff = eventDate - today;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

/**
 * Get capacity percentage
 * @param {number} current
 * @param {number} cap
 * @returns {number}
 */
function getCapacityPct(current, cap) {
  return Math.min(100, Math.round((current / cap) * 100));
}

/**
 * Get capacity color class
 * @param {number} pct
 * @returns {string}
 */
function getCapacityClass(pct) {
  if (pct >= 100) return 'full';
  if (pct >= 70)  return 'high';
  if (pct >= 40)  return 'medium';
  return 'low';
}

/* ─── Toast System ──────────────────────────── */
let toastContainer;

function initToasts() {
  toastContainer = document.createElement('div');
  toastContainer.className = 'toast-container';
  document.body.appendChild(toastContainer);
}

/**
 * Show a toast notification
 * @param {string} message
 * @param {'success'|'error'|'info'} type
 * @param {number} duration - ms
 */
function showToast(message, type = 'info', duration = 3500) {
  if (!toastContainer) initToasts();
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = '0.3s ease';
    setTimeout(() => toast.remove(), 350);
  }, duration);
}

/* ─── Navbar ────────────────────────────────── */
function initNavbar() {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      hamburger.classList.toggle('active');
      if (hamburger.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });
    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
        mobileNav.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });
  }

  // Mark active nav link based on current page
  const links = document.querySelectorAll('.nav-links a, .mobile-nav a');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ─── Event Card Builder ─────────────────────── */
/**
 * Build HTML for a single event card
 * @param {Object} event
 * @returns {string}
 */
function buildEventCard(event) {
  const pct = getCapacityPct(event.rsvpCount, event.guestCap);
  const capClass = getCapacityClass(pct);
  const isFull = event.rsvpCount >= event.guestCap;
  const days = daysUntil(event.date);

  return `
    <article class="event-card" data-category="${event.category}" data-id="${event.id}">
      <div class="card-thumb" style="background:${event.bgColor}">
        <span>${event.emoji}</span>
        <div class="card-meta-top">
          <span class="badge badge-${event.category}">${event.category}</span>
          ${event.promoted ? '<span class="badge badge-promoted">⭐ Promoted</span>' : ''}
          ${isFull ? '<span class="badge" style="background:rgba(255,107,107,0.2);color:#ff6b6b;">Full</span>' : ''}
        </div>
      </div>
      <div class="card-body">
        <h3 class="card-title">${event.title}</h3>
        <div class="card-info">
          <div class="card-info-item"><span class="icon">📅</span> ${formatDate(event.date)}</div>
          <div class="card-info-item"><span class="icon">🕐</span> ${formatTime(event.time)}</div>
          <div class="card-info-item"><span class="icon">📍</span> ${event.venue}</div>
        </div>
        <div class="capacity-bar">
          <div class="capacity-fill ${capClass}" style="width:${pct}%"></div>
        </div>
      </div>
      <div class="card-footer">
        <div class="rsvp-count">
          <strong>${event.rsvpCount}</strong> / ${event.guestCap} attending
        </div>
        <a href="details.html?id=${event.id}" class="btn btn-primary btn-sm">
          ${isFull ? 'View' : 'RSVP'}
        </a>
      </div>
    </article>
  `;
}

/* ─── INDEX PAGE ─────────────────────────────── */
function initIndexPage() {
  const featuredGrid = document.getElementById('featured-events-grid');
  if (!featuredGrid) return;

  // Show first 3 promoted or latest events
  const featured = EVENTS_DATA.filter(e => e.promoted).slice(0, 3);
  if (featured.length < 3) {
    const extra = EVENTS_DATA.filter(e => !e.promoted).slice(0, 3 - featured.length);
    featured.push(...extra);
  }
  featuredGrid.innerHTML = featured.map(buildEventCard).join('');

  // Category link counts
  const categoryCounts = {};
  EVENTS_DATA.forEach(e => {
    categoryCounts[e.category] = (categoryCounts[e.category] || 0) + 1;
  });
  Object.entries(categoryCounts).forEach(([cat, count]) => {
    const el = document.getElementById(`cat-count-${cat}`);
    if (el) el.textContent = `${count} event${count > 1 ? 's' : ''}`;
  });

  // Animate stats counter
  const statEls = document.querySelectorAll('[data-count]');
  statEls.forEach(el => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString() + (el.dataset.suffix || '');
      if (current >= target) clearInterval(timer);
    }, 25);
  });
}

/* ─── EVENTS PAGE ────────────────────────────── */
function initEventsPage() {
  const grid = document.getElementById('events-grid');
  const countEl = document.getElementById('events-count');
  if (!grid) return;

  let currentCategory = 'all';
  let currentSearch = '';
  let currentSort = 'date';

  function renderEvents() {
    let filtered = [...EVENTS_DATA];

    // Category filter
    if (currentCategory !== 'all') {
      filtered = filtered.filter(e => e.category === currentCategory);
    }

    // Search filter
    if (currentSearch.trim()) {
      const q = currentSearch.toLowerCase();
      filtered = filtered.filter(e =>
        e.title.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q)
      );
    }

    // Sort
    if (currentSort === 'date') {
      filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (currentSort === 'popular') {
      filtered.sort((a, b) => b.rsvpCount - a.rsvpCount);
    } else if (currentSort === 'name') {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    if (countEl) {
      countEl.innerHTML = `Showing <strong>${filtered.length}</strong> of <strong>${EVENTS_DATA.length}</strong> events`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:80px 20px;color:var(--text-muted)">
          <div style="font-size:3rem;margin-bottom:16px">🔍</div>
          <h3 style="font-family:'Syne',sans-serif;margin-bottom:8px">No events found</h3>
          <p>Try a different category or search term</p>
        </div>`;
    } else {
      grid.innerHTML = filtered.map(buildEventCard).join('');
    }
  }

  // Category filter pills
  document.querySelectorAll('.filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentCategory = pill.getAttribute('data-filter') || 'all';
      renderEvents();
    });
  });

  // Search
  const searchInput = document.getElementById('event-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value;
      renderEvents();
    });
  }

  // Sort
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderEvents();
    });
  }

  renderEvents();
}

/* ─── CREATE PAGE ────────────────────────────── */
function initCreatePage() {
  const form = document.getElementById('create-event-form');
  if (!form) return;

  // Character counter for description
  const descTextarea = document.getElementById('event-desc');
  const descCount = document.getElementById('desc-count');
  if (descTextarea && descCount) {
    descTextarea.addEventListener('input', () => {
      descCount.textContent = descTextarea.value.length;
      if (descTextarea.value.length > 450) descCount.style.color = 'var(--accent)';
      else descCount.style.color = '';
    });
  }

  // Category color preview
  const categorySelect = document.getElementById('event-category');
  const categoryIndicator = document.getElementById('category-indicator');
  if (categorySelect && categoryIndicator) {
    const colorMap = {
      music: 'var(--music)', tech: 'var(--tech)', sports: 'var(--sports)',
      community: 'var(--community)', food: 'var(--food)', workshop: 'var(--workshop)'
    };
    categorySelect.addEventListener('change', () => {
      const color = colorMap[categorySelect.value] || 'var(--text-dim)';
      categoryIndicator.style.borderColor = color;
      categoryIndicator.style.boxShadow = `0 0 0 3px ${color}33`;
    });
  }

  // Guest cap slider display
  const guestCapInput = document.getElementById('event-guestcap');
  const guestCapDisplay = document.getElementById('guestcap-display');
  if (guestCapInput && guestCapDisplay) {
    guestCapInput.addEventListener('input', () => {
      guestCapDisplay.textContent = guestCapInput.value;
    });
  }

  // Live preview
  const titleInput = document.getElementById('event-title');
  const previewTitle = document.getElementById('preview-title');
  const previewDate = document.getElementById('preview-date');
  const previewVenue = document.getElementById('preview-venue');
  const previewCat = document.getElementById('preview-cat');

  function updatePreview() {
    if (previewTitle && titleInput) {
      previewTitle.textContent = titleInput.value || 'Your Event Title';
    }
    const dateInput = document.getElementById('event-date');
    if (previewDate && dateInput && dateInput.value) {
      previewDate.textContent = formatDate(dateInput.value);
    }
    const venueInput = document.getElementById('event-venue');
    if (previewVenue && venueInput) {
      previewVenue.textContent = venueInput.value || 'Venue';
    }
    if (previewCat && categorySelect) {
      previewCat.textContent = categorySelect.value || 'category';
      previewCat.className = `badge badge-${categorySelect.value}`;
    }
  }

  [titleInput, document.getElementById('event-date'), document.getElementById('event-venue'), categorySelect]
    .filter(Boolean)
    .forEach(el => el.addEventListener('input', updatePreview));

  // Form validation & submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic validation
    const required = form.querySelectorAll('[required]');
    let valid = true;
    required.forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = 'var(--accent)';
        field.style.boxShadow = '0 0 0 3px rgba(255,107,107,0.15)';
        valid = false;
        setTimeout(() => {
          field.style.borderColor = '';
          field.style.boxShadow = '';
        }, 2500);
      }
    });

    if (!valid) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    // Date validation — must be in the future
    const dateVal = document.getElementById('event-date')?.value;
    if (dateVal && new Date(dateVal) < new Date()) {
      showToast('Event date must be in the future.', 'error');
      return;
    }

    // Simulate submission
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '⏳ Publishing...';

    setTimeout(() => {
      showToast('🎉 Event published successfully!', 'success');
      submitBtn.innerHTML = '✅ Published!';
      submitBtn.style.background = 'var(--sports)';
      // Optionally redirect: window.location.href = 'events.html';
    }, 1800);
  });

  // Draft save
  const draftBtn = document.getElementById('save-draft-btn');
  if (draftBtn) {
    draftBtn.addEventListener('click', () => {
      const data = {};
      new FormData(form).forEach((v, k) => data[k] = v);
      // In a real app: localStorage.setItem('eventDraft', JSON.stringify(data));
      showToast('Draft saved locally.', 'info');
    });
  }
}

/* ─── DETAILS PAGE ───────────────────────────── */
function initDetailsPage() {
  // Get event ID from URL
  const params = new URLSearchParams(window.location.search);
  const eventId = params.get('id') || 'EVT001';
  const event = EVENTS_DATA.find(e => e.id === eventId) || EVENTS_DATA[0];

  if (!event) return;

  // Populate event details
  const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  const setHTML = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  const setAttr = (id, attr, val) => { const el = document.getElementById(id); if (el) el.setAttribute(attr, val); };

  setEl('detail-title', event.title);
  setEl('detail-date', formatDate(event.date));
  setEl('detail-time', formatTime(event.time));
  setEl('detail-venue', event.venue);
  setEl('detail-desc', event.description);
  setEl('detail-organizer', event.organizer);
  setEl('detail-guestcap', event.guestCap);

  const bannerEl = document.getElementById('event-banner');
  if (bannerEl) {
    bannerEl.style.background = event.bgColor;
    bannerEl.innerHTML = `<span style="font-size:5rem;filter:drop-shadow(0 4px 12px rgba(0,0,0,0.4))">${event.emoji}</span>`;
  }

  const catBadge = document.getElementById('detail-category-badge');
  if (catBadge) {
    catBadge.className = `badge badge-${event.category}`;
    catBadge.textContent = event.category;
  }

  // Promoted badge
  if (event.promoted) {
    const promoEl = document.getElementById('promoted-badge');
    if (promoEl) promoEl.style.display = 'inline-flex';
  }

  // ── RSVP Counter ──
  let rsvpCount = event.rsvpCount;
  const guestCap = event.guestCap;
  let hasRSVPed = false;

  const rsvpNumEl = document.getElementById('rsvp-number');
  const rsvpCapEl = document.getElementById('rsvp-cap');
  const rsvpBarEl = document.getElementById('rsvp-bar');
  const rsvpBtn   = document.getElementById('rsvp-btn');
  const fullMsg   = document.getElementById('event-full-msg');
  const passSection = document.getElementById('pass-section');

  function updateRSVPDisplay() {
    const pct = getCapacityPct(rsvpCount, guestCap);
    const capClass = getCapacityClass(pct);

    if (rsvpNumEl) rsvpNumEl.textContent = rsvpCount;
    if (rsvpCapEl) rsvpCapEl.textContent = guestCap;
    if (rsvpBarEl) {
      rsvpBarEl.style.width = pct + '%';
      rsvpBarEl.className = `capacity-fill ${capClass}`;
    }
    const spotsLeft = guestCap - rsvpCount;
    const spotsEl = document.getElementById('spots-left');
    if (spotsEl) {
      if (spotsLeft <= 0) {
        spotsEl.textContent = 'No spots left';
        spotsEl.style.color = 'var(--accent)';
      } else if (spotsLeft <= 5) {
        spotsEl.textContent = `⚠️ Only ${spotsLeft} spots left!`;
        spotsEl.style.color = 'var(--gold)';
      } else {
        spotsEl.textContent = `${spotsLeft} spots available`;
        spotsEl.style.color = 'var(--text-muted)';
      }
    }
  }

  function checkCapacity() {
    if (rsvpCount >= guestCap) {
      if (rsvpBtn) { rsvpBtn.disabled = true; rsvpBtn.textContent = '😔 Event Full'; rsvpBtn.style.background = 'var(--text-dim)'; }
      if (fullMsg) fullMsg.style.display = 'block';
    }
  }

  if (rsvpBtn) {
    rsvpBtn.addEventListener('click', () => {
      if (rsvpCount >= guestCap || hasRSVPed) return;

      hasRSVPed = true;
      rsvpCount++;
      updateRSVPDisplay();
      checkCapacity();

      rsvpBtn.textContent = '✅ You\'re In!';
      rsvpBtn.style.background = 'var(--sports)';
      rsvpBtn.disabled = true;

      // Generate and show pass
      const passId = generatePassId(event.id);
      showPass(passId, event);
      showToast(`🎉 RSVP confirmed! Your pass ID: ${passId}`, 'success', 5000);
    });
  }

  updateRSVPDisplay();
  checkCapacity();

  // ── QR Pass Generator ──
  function showPass(passId, evt) {
    if (!passSection) return;
    passSection.style.display = 'block';
    const passIdEl = document.getElementById('pass-id');
    const passEventEl = document.getElementById('pass-event');
    const passDateEl = document.getElementById('pass-date');
    if (passIdEl) passIdEl.textContent = passId;
    if (passEventEl) passEventEl.textContent = evt.title;
    if (passDateEl) passDateEl.textContent = formatDate(evt.date) + ' at ' + formatTime(evt.time);
    renderQRGrid(document.getElementById('qr-grid-container'), passId);
    passSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // ── Reminder Logic ──
  const reminderBtn = document.getElementById('set-reminder-btn');
  if (reminderBtn) {
    reminderBtn.addEventListener('click', () => {
      const days = daysUntil(event.date);
      if (days < 0) {
        showToast('This event has already passed.', 'error');
        return;
      }
      reminderBtn.textContent = '🔔 Reminder Set!';
      reminderBtn.classList.remove('btn-outline');
      reminderBtn.classList.add('btn-ghost');
      reminderBtn.disabled = true;

      if (days <= 1) {
        showToast(`⏰ Event is tomorrow! Don't forget!`, 'info', 5000);
      } else {
        showToast(`🔔 Reminder set! Event is in ${days} days.`, 'success', 4000);
      }

      // Simulate a reminder banner
      const banner = document.getElementById('reminder-banner');
      if (banner) {
        banner.style.display = 'flex';
        document.getElementById('reminder-days').textContent =
          days <= 0 ? 'Today!' : `in ${days} day${days > 1 ? 's' : ''}`;
      }
    });
  }

  // Days until display
  setEl('days-until', (() => {
    const d = daysUntil(event.date);
    if (d < 0) return 'Past event';
    if (d === 0) return 'Today!';
    return `${d} days away`;
  })());
}

/* ─── QR Code Generator (CSS Grid Simulation) ── */
function renderQRGrid(container, passId) {
  if (!container) return;
  // Deterministic pseudo-QR based on pass ID characters
  const seed = passId.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const SIZE = 11;
  let html = '<div class="qr-grid" style="display:grid;grid-template-columns:repeat(' + SIZE + ',1fr);gap:1px;width:100%;">';
  // Corner markers
  const isCorner = (r, c) => {
    if (r < 3 && c < 3) return true;
    if (r < 3 && c >= SIZE - 3) return true;
    if (r >= SIZE - 3 && c < 3) return true;
    return false;
  };
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const isBlack = isCorner(r, c)
        ? ((r === 0 || r === 2 || c === 0 || c === 2) ? true : (r === 1 && c === 1))
        : ((seed * (r + 1) * (c + 2) + r * 13 + c * 7) % 3 === 0);
      html += `<div style="aspect-ratio:1;background:${isBlack ? '#111' : '#fff'};border-radius:1px"></div>`;
    }
  }
  html += '</div>';
  container.innerHTML = html;
}

/* ─── PRICING PAGE ───────────────────────────── */
function initPricingPage() {
  const planBtns = document.querySelectorAll('.plan-select-btn');
  planBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const plan = btn.getAttribute('data-plan');
      if (plan === 'free') {
        showToast('🎉 You\'re on the Free plan! Start creating events.', 'success');
        setTimeout(() => { window.location.href = 'create.html'; }, 1500);
      } else {
        showToast('✨ Redirecting to Promoted plan checkout…', 'info');
        setTimeout(() => showToast('💳 Payment gateway integration coming soon!', 'info'), 2000);
      }
    });
  });

  // Toggle annual/monthly
  const toggle = document.getElementById('billing-toggle');
  const priceEls = document.querySelectorAll('[data-monthly][data-annual]');
  if (toggle) {
    toggle.addEventListener('change', () => {
      const isAnnual = toggle.checked;
      priceEls.forEach(el => {
        el.textContent = isAnnual ? el.dataset.annual : el.dataset.monthly;
      });
      const label = document.getElementById('billing-label');
      if (label) label.textContent = isAnnual ? 'Annual (Save 20%)' : 'Monthly';
    });
  }
}

/* ─── Init on DOM Ready ─────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initToasts();
  initNavbar();

  const body = document.body;
  const page = body.getAttribute('data-page');

  if (page === 'index')   initIndexPage();
  if (page === 'events')  initEventsPage();
  if (page === 'create')  initCreatePage();
  if (page === 'details') initDetailsPage();
  if (page === 'pricing') initPricingPage();

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
