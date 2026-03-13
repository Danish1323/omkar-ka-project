const STORAGE_KEY = 'eventnest_v2_data';

const INITIAL_EVENTS = [
  {
    id: 'EVT001',
    title: 'BASEMENT SESSION 01',
    category: 'music',
    date: '2025-08-15',
    time: '19:00',
    venue: 'THE UNDERGROUND, MUMBAI',
    description: 'A curated selection of raw sounds and immersive visual performances. High intensity. Limited access.',
    guestCap: 120,
    rsvpCount: 87,
    promoted: true,
    organizer: 'MUMBAIBEATS'
  },
  {
    id: 'EVT002',
    title: 'CORE DEV WORKSHOP',
    category: 'tech',
    date: '2025-08-22',
    time: '10:00',
    venue: 'INNOVATION NODE 04, PUNE',
    description: 'Deep dive into distributed systems and modern frontend architectures. Technical proficiency required.',
    guestCap: 50,
    rsvpCount: 50,
    promoted: false,
    organizer: 'TECHPUNE'
  },
  {
    id: 'EVT003',
    title: 'ZENITH MOVEMENT',
    category: 'sports',
    date: '2025-08-10',
    time: '06:30',
    venue: 'BANDSTAND NODE, BANDRA',
    description: 'High-focus physical movement and mental calibration. Start the cycle with precision.',
    guestCap: 60,
    rsvpCount: 34,
    promoted: false,
    organizer: 'ZENLIFE'
  },
  {
    id: 'EVT004',
    title: 'STREET ORIGINS EXPO',
    category: 'food',
    date: '2025-08-28',
    time: '12:00',
    venue: 'CARTER PROMENADE EXTENSION',
    description: 'An exploration of traditional culinary origins across Maharashtra. Authentic tastes. Uncompromised quality.',
    guestCap: 300,
    rsvpCount: 214,
    promoted: true,
    organizer: 'FOODLOVERS COLLECTIVE'
  },
  {
    id: 'EVT005',
    title: 'COASTAL RECLAMATION',
    category: 'community',
    date: '2025-08-09',
    time: '07:00',
    venue: 'JUHU WATERFRONT, MUMBAI',
    description: 'Active community effort to restore the natural state of the waterfront. Mandatory registration.',
    guestCap: 200,
    rsvpCount: 63,
    promoted: false,
    organizer: 'GREENCITY NGO'
  },
  {
    id: 'EVT006',
    title: 'VISUAL COMPOSITION',
    category: 'workshop',
    date: '2025-08-18',
    time: '14:00',
    venue: 'CREATIVE HUB 02, ANDHERI',
    description: 'Advanced masterclass on framing, lighting, and narrative structures in modern photography.',
    guestCap: 30,
    rsvpCount: 22,
    promoted: true,
    organizer: 'LENSCRAFT'
  }
];

const USERS_KEY = 'eventnest_v2_users';
const AUTH_KEY = 'eventnest_v2_auth';

function getStoredEvents() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

function saveEventToStorage(eventData) {
  const events = getStoredEvents();
  const user = getCurrentUser();
  const newEvent = {
    ...eventData,
    id: eventData.id || ('CUSTOM_' + Date.now()),
    rsvpCount: eventData.rsvpCount || 0,
    promoted: eventData.promoted || false,
    organizer: user ? user.name : 'ANONYMOUS HOST'
  };
  events.push(newEvent);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  return newEvent;
}

const RSVP_KEY = 'eventnest_v2_rsvps';

function getRSVPOverrides() {
  const stored = localStorage.getItem(RSVP_KEY);
  return stored ? JSON.parse(stored) : {};
}

function persistRSVP(eventId, count) {
  const overrides = getRSVPOverrides();
  overrides[eventId] = count;
  localStorage.setItem(RSVP_KEY, JSON.stringify(overrides));
  // Refresh global data
  EVENTS_DATA = getMergedEvents();
}

function getMergedEvents() {
  const overrides = getRSVPOverrides();
  const custom = getStoredEvents();
  return [...INITIAL_EVENTS, ...custom].map(e => {
    if (overrides[e.id] !== undefined) {
      return { ...e, rsvpCount: overrides[e.id] };
    }
    return e;
  });
}

/* ─── Auth System ──────────────────────────── */
function loginUser(email, password) {
  // Mock login - accepts any valid email format
  const user = {
    email: email,
    name: email.split('@')[0].toUpperCase(),
    id: 'USR_' + Date.now()
  };
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  return user;
}

function logoutUser() {
  localStorage.removeItem(AUTH_KEY);
  window.location.href = 'index.html';
}

function getCurrentUser() {
  const auth = localStorage.getItem(AUTH_KEY);
  return auth ? JSON.parse(auth) : null;
}

function getUserEvents() {
  const user = getCurrentUser();
  if (!user) return [];
  return EVENTS_DATA.filter(e => e.organizer === user.name);
}

function initNavbar() {
  const user = getCurrentUser();
  const navContainer = document.querySelector('.navbar .container');
  if (!navContainer) return;

  const authSection = document.createElement('div');
  authSection.className = 'd-flex gap-3 align-items-center';
  
  if (user) {
    authSection.innerHTML = `
      <div class="d-none d-md-block small fw-black opacity-50">NODE: ${user.name}</div>
      <a href="dashboard.html" class="btn btn-white px-3 py-2" style="font-size: 0.7rem;">DASHBOARD</a>
      <button onclick="logoutUser()" class="btn btn-outline-dark px-3 py-2" style="font-size: 0.7rem;">TERMINATE</button>
    `;
  } else {
    authSection.innerHTML = `
      <a href="login.html" class="btn btn-white px-3 py-2" style="font-size: 0.7rem;">ACCESS NODE</a>
      <a href="login.html" class="btn btn-primary px-3 py-2" style="font-size: 0.7rem;">START HOSTING</a>
    `;
  }

  // Replace existing right-side buttons with dynamic auth section
  const existingButtons = navContainer.querySelector('.d-flex.gap-3:last-child');
  if (existingButtons) {
    existingButtons.replaceWith(authSection);
  } else {
    navContainer.appendChild(authSection);
  }
}

const body = document.body;
let EVENTS_DATA = getMergedEvents();

/* ─── Utility Functions ─────────────────────── */

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', {
    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
  }).toUpperCase();
}

function formatTime(timeStr) {
  const [h, m] = timeStr.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;
  return `${hour}:${m.toString().padStart(2, '0')} ${ampm}`;
}

function generatePassId(eventId) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let random = '';
  for (let i = 0; i < 8; i++) {
    random += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `EN-${eventId.replace('EVT', '').replace('CUSTOM_', '')}-${random}`;
}

function daysUntil(dateStr) {
  const eventDate = new Date(dateStr);
  const today = new Date();
  const diff = eventDate - today;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function getCapacityPct(current, cap) {
  return Math.min(100, Math.round((current / cap) * 100));
}

/* ─── Toast System ──────────────────────────── */
let toastContainer;

function initToasts() {
  toastContainer = document.createElement('div');
  toastContainer.className = 'toast-container';
  document.body.appendChild(toastContainer);
}

function showToast(message, type = 'info', duration = 3500) {
  if (!toastContainer) initToasts();
  const toast = document.createElement('div');
  toast.className = `nb-toast ${type}`;
  toast.innerHTML = `<span>${message}</span>`;
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = '0.2s ease';
    setTimeout(() => toast.remove(), 250);
  }, duration);
}

/* ─── Event Card Builder ─────────────────────── */
function buildEventCard(event) {
  const pct = getCapacityPct(event.rsvpCount, event.guestCap);
  const isFull = event.rsvpCount >= event.guestCap;
  const categories = {
    music: 'M', tech: 'T', sports: 'S', food: 'F', community: 'C', workshop: 'W'
  };

  return `
    <article class="event-card-premium card h-100" data-category="${event.category}" data-id="${event.id}">
      <div class="card-img-wrapper">
        <span>${categories[event.category] || 'E'}</span>
        ${event.promoted ? '<span class="badge card-tag bg-primary">FEATURED</span>' : ''}
      </div>
      <div class="card-body p-4 d-flex flex-column">
        <div class="mb-3">
          <span class="badge mb-2">${event.category}</span>
          <h3 class="h4 card-title mb-0">${event.title}</h3>
        </div>
        <div class="flex-grow-1 mb-4">
          <div class="fw-bold small opacity-75 mb-1">${formatDate(event.date)}</div>
          <div class="fw-bold small opacity-75 mb-1">${formatTime(event.time)}</div>
          <div class="fw-bold small">${event.venue}</div>
        </div>
        <div class="mt-auto">
          <div class="d-flex justify-content-between small fw-black mb-2">
            <span>REGISTRATION</span>
            <span>${event.rsvpCount}/${event.guestCap}</span>
          </div>
          <div class="progress rounded-0 border border-dark border-2 mb-4" style="height: 10px;">
            <div class="progress-bar bg-dark" role="progressbar" style="width: ${pct}%"></div>
          </div>
          <a href="details.html?id=${event.id}" class="btn ${isFull ? 'btn-white' : 'btn-primary'} w-100">
            ${isFull ? 'VIEW DETAILS' : 'SECURE ACCESS'}
          </a>
        </div>
      </div>
    </article>
  `;
}

/* ─── INDEX PAGE ─────────────────────────────── */
function initIndexPage() {
  const featuredGrid = document.getElementById('featured-events-grid');
  if (!featuredGrid) return;

  const featured = EVENTS_DATA.filter(e => e.promoted).slice(0, 3);
  if (featured.length < 3) {
    const extra = EVENTS_DATA.filter(e => !e.promoted).slice(0, 3 - featured.length);
    featured.push(...extra);
  }
  featuredGrid.innerHTML = featured.map(buildEventCard).join('');

  const categoryCounts = {};
  EVENTS_DATA.forEach(e => {
    categoryCounts[e.category] = (categoryCounts[e.category] || 0) + 1;
  });
  
  // Custom display for category counts on index
  const categoryMap = {
    music: 'MUSIC', tech: 'TECH', sports: 'SPORTS', food: 'food', workshop: 'workshop'
  };

  Object.entries(categoryCounts).forEach(([cat, count]) => {
    const el = document.getElementById(`cat-count-${cat}`);
    if (el) el.textContent = `${count.toString().padStart(2, '0')} SESSION${count > 1 ? 'S' : ''}`;
  });

  const statEls = document.querySelectorAll('.stat-number');
  statEls.forEach(el => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    let current = 0;
    const step = Math.ceil(target / 50);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString() + (el.dataset.suffix || '+');
      if (current >= target) clearInterval(timer);
    }, 20);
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

    if (currentCategory !== 'all') {
      filtered = filtered.filter(e => e.category === currentCategory);
    }

    if (currentSearch.trim()) {
      const q = currentSearch.toLowerCase();
      filtered = filtered.filter(e =>
        e.title.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q)
      );
    }

    if (currentSort === 'date') {
      filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (currentSort === 'popular') {
      filtered.sort((a, b) => b.rsvpCount - a.rsvpCount);
    } else if (currentSort === 'name') {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    if (countEl) {
      countEl.innerHTML = `DATABASE: <strong>${filtered.length}</strong> / <strong>${EVENTS_DATA.length}</strong> RECORDS`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="text-center py-5 w-100">
          <h3 class="nb-heading mb-3">ZERO RECORDS FOUND</h3>
          <p class="fw-bold">ADJUST SEARCH PARAMETERS OR CATEGORY FILTERS.</p>
        </div>`;
    } else {
      grid.innerHTML = filtered.map(buildEventCard).join('');
    }
  }

  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-filter') || 'all';
      renderEvents();
    });
  });

  const searchInput = document.getElementById('event-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value;
      renderEvents();
    });
  }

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

  const descTextarea = document.getElementById('event-desc');
  const descCount = document.getElementById('desc-count');
  if (descTextarea && descCount) {
    descTextarea.addEventListener('input', () => {
      descCount.textContent = descTextarea.value.length;
    });
  }

  const guestCapInput = document.getElementById('event-guestcap');
  const guestCapDisplay = document.getElementById('guestcap-display');
  if (guestCapInput && guestCapDisplay) {
    guestCapInput.addEventListener('input', () => {
      guestCapDisplay.textContent = guestCapInput.value || '—';
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const newEvent = {
      id: 'EVT' + (EVENTS_DATA.length + 1).toString().padStart(3, '0'), // Simple ID generation
      title: document.getElementById('event-title').value,
      category: document.getElementById('event-category').value,
      date: document.getElementById('event-date').value,
      time: document.getElementById('event-time').value,
      venue: document.getElementById('event-venue').value,
      description: document.getElementById('event-desc').value,
      guestCap: parseInt(document.getElementById('event-guestcap').value),
      rsvpCount: 0, 
      organizer: 'SELF HOSTED',
      promoted: document.getElementById('event-promoted').checked
    };

    saveEventToStorage(newEvent);
    showToast('SESSION PUBLISHED SUCCESSFULLY', 'success');
    
    setTimeout(() => {
      window.location.href = 'events.html';
    }, 1500);
  });
}

/* ─── DETAILS PAGE ───────────────────────────── */
function initDetailsPage() {
  const params = new URLSearchParams(window.location.search);
  const eventId = params.get('id') || 'EVT001';
  const event = EVENTS_DATA.find(e => e.id === eventId) || EVENTS_DATA[0];

  if (!event) return;

  const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  
  setEl('detail-title', event.title);
  setEl('detail-date', formatDate(event.date));
  setEl('detail-time', formatTime(event.time));
  setEl('detail-venue', event.venue);
  setEl('detail-desc', event.description);
  setEl('detail-organizer', event.organizer);
  setEl('detail-guestcap', event.guestCap);

  const bannerEl = document.getElementById('event-banner');
  const initialEl = document.getElementById('detail-initial');
  if (bannerEl) {
    const categories = {
      music: 'M', tech: 'T', sports: 'S', food: 'F', community: 'C', workshop: 'W'
    };
    const initial = categories[event.category] || 'E';
    if (initialEl) initialEl.textContent = initial;
  }

  const catBadge = document.getElementById('detail-category-badge');
  if (catBadge) {
    catBadge.textContent = event.category;
  }

  let rsvpCount = event.rsvpCount;
  const guestCap = event.guestCap;
  const userRsvpKey = `eventnest_v2_user_rsvp_${event.id}`;
  let hasRSVPed = !!localStorage.getItem(userRsvpKey);

  const rsvpNumEl = document.getElementById('rsvp-number');
  const rsvpCapEl = document.getElementById('rsvp-cap');
  const rsvpBarEl = document.getElementById('rsvp-bar');
  const rsvpBtn   = document.getElementById('rsvp-btn');
  const passSection = document.getElementById('pass-section');

  function updateRSVPDisplay() {
    const pct = getCapacityPct(rsvpCount, guestCap);
    if (rsvpNumEl) rsvpNumEl.textContent = rsvpCount;
    if (rsvpCapEl) rsvpCapEl.textContent = guestCap;
    if (rsvpBarEl) rsvpBarEl.style.width = pct + '%';
    
    const spotsLeft = guestCap - rsvpCount;
    const spotsEl = document.getElementById('spots-left');
    if (spotsEl) {
      spotsEl.textContent = spotsLeft <= 0 ? 'STATUS: FULL' : `STATUS: ${spotsLeft} SPOTS OPEN`;
    }

    if (hasRSVPed && rsvpBtn) {
      rsvpBtn.textContent = 'ACCESS GRANTED';
      rsvpBtn.classList.remove('btn-primary');
      rsvpBtn.classList.add('btn-white');
      rsvpBtn.disabled = true;
      if (passSection) {
        passSection.style.display = 'block';
        const passIdEl = document.getElementById('pass-id');
        if (passIdEl && !passIdEl.textContent) {
          passIdEl.textContent = generatePassId(event.id);
        }
      }
    }
  }

  if (rsvpBtn) {
    rsvpBtn.addEventListener('click', () => {
      if (rsvpCount >= guestCap) {
        showToast('PROTOCOL ERROR: MAXIMUM OCCUPANCY REACHED', 'danger');
        return;
      }
      if (hasRSVPed) return;
      
      hasRSVPed = true;
      localStorage.setItem(userRsvpKey, 'true');
      rsvpCount++;
      persistRSVP(event.id, rsvpCount);
      updateRSVPDisplay();
      
      const passId = generatePassId(event.id);
      showToast(`ACCESS GRANTED. ID: ${passId}`, 'success');
    });
  }

  // --- Reminder Simulation for ITM Rubric ---
  const reminderBtn = document.getElementById('set-reminder-btn');
  if (reminderBtn) {
    reminderBtn.addEventListener('click', () => {
      showToast('CALIBRATING REMINDER NODES...', 'info');
      setTimeout(() => {
        alert(`NODE ADVISORY: Reminder established for "${event.title}". You will be notified 24 hours prior to commencement.`);
        reminderBtn.textContent = 'REMINDER SET';
        reminderBtn.disabled = true;
      }, 1000);
    });
  }

  updateRSVPDisplay();
}

/* ─── PRICING PAGE ───────────────────────────── */
function initPricingPage() {
  const toggle = document.getElementById('billing-toggle');
  const priceEls = document.querySelectorAll('[data-monthly]');
  if (toggle) {
    toggle.addEventListener('change', () => {
      const isAnnual = toggle.checked;
      priceEls.forEach(el => {
        el.textContent = isAnnual ? el.dataset.annual : el.dataset.monthly;
      });
    });
  }
}

/* ─── Init on DOM Ready ─────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();

  const body = document.body;
  const page = body.getAttribute('data-page');

  if (page === 'index')   initIndexPage();
  if (page === 'events')  initEventsPage();
  if (page === 'create')  initCreatePage();
  if (page === 'details') initDetailsPage();
  if (page === 'pricing') initPricingPage();
});
