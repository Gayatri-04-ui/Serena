/* ============================================
   SERALINE BAY — data (stand-in for API calls)
   In the real app these arrays are replaced by
   fetch() calls to your Express endpoints, e.g.
   GET /api/events, GET /api/bookings, etc.
   ============================================ */

const pastEvents = [
  { name:"Meera & Arjun's Wedding", type:"Marriage", date:"Nov 2025", rating:4.9,
    img:"https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=500&auto=format&fit=crop" },
  { name:"Riya's Proposal Sunset", type:"Proposal", date:"Dec 2025", rating:5.0,
    img:"https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=500&auto=format&fit=crop" },
  { name:"Founders' Anniversary Gala", type:"Party", date:"Jan 2026", rating:4.7,
    img:"https://images.unsplash.com/photo-1478147427282-58a87a120781?q=80&w=500&auto=format&fit=crop" },
  { name:"Karan's 30th Birthday", type:"Birthday", date:"Feb 2026", rating:4.8,
    img:"https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=500&auto=format&fit=crop" },
];

const upcomingEvents = [
  { name:"Sana & Vihaan's Engagement", type:"Engagement", date:"Aug 14, 2026", price:"₹2,400 / guest",
    img:"https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=500&auto=format&fit=crop" },
  { name:"Full Moon Beach Pub Night", type:"Pub", date:"Aug 22, 2026", price:"₹900 / guest",
    img:"https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=500&auto=format&fit=crop" },
  { name:"Aarav's Proposal Setup", type:"Proposal", date:"Sep 2, 2026", price:"₹18,000 flat",
    img:"https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=500&auto=format&fit=crop" },
  { name:"Diya's Birthday Brunch", type:"Birthday", date:"Sep 9, 2026", price:"₹1,600 / guest",
    img:"https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=500&auto=format&fit=crop" },
  { name:"Kabir & Naina's Wedding", type:"Marriage", date:"Oct 4, 2026", price:"₹3,200 / guest",
    img:"https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=500&auto=format&fit=crop" },
  { name:"Late Summer Rooftop Party", type:"Party", date:"Oct 11, 2026", price:"₹1,100 / guest",
    img:"https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=500&auto=format&fit=crop" },
];

const stats = [
  { number:"186+", label:"Events Hosted" },
  { number:"4.8 / 5", label:"Average Guest Rating" },
  { number:"32", label:"Cuisines Available" },
];

const filterTypes = ["Marriage","Engagement","Pub","Birthday","Proposal","Party"];

const themesByType = {
  Marriage:  [{icon:"🏰", name:"Royal Palace"}, {icon:"🌊", name:"Ocean Vows"}, {icon:"🌸", name:"Floral Pastel"}],
  Engagement:[{icon:"💍", name:"Golden Hour"}, {icon:"🕊️", name:"Soft Ivory"}, {icon:"✨", name:"Starlit Terrace"}],
  Pub:       [{icon:"🍻", name:"Tropical Tiki"}, {icon:"🎸", name:"Live Lounge"}, {icon:"🌴", name:"Beach Bonfire"}],
  Birthday:  [{icon:"🎈", name:"Pastel Balloons"}, {icon:"🎂", name:"Vintage Garden"}, {icon:"🌈", name:"Retro Sunset"}],
  Proposal:  [{icon:"💐", name:"Candlelight Shore"}, {icon:"🌅", name:"Sunrise Surprise"}, {icon:"🕯️", name:"Fairy-lit Cove"}],
  Party:     [{icon:"🎉", name:"Neon Nights"}, {icon:"🥂", name:"Rooftop Chic"}, {icon:"🎶", name:"Silent Disco"}],
};

const foodItems = [
  { name:"Coastal Seafood Platter", price:"₹650 / serving", note:"Grilled prawns, fish, calamari" },
  { name:"Odia Thali", price:"₹350 / serving", note:"Dalma, saga bhaja, kheeri" },
  { name:"Continental Grill", price:"₹520 / serving", note:"Chicken, veg skewers, sauces" },
  { name:"Live Pasta Counter", price:"₹480 / serving", note:"Chef-tossed, 3 sauce choices" },
  { name:"Odia-Chinese Fusion", price:"₹400 / serving", note:"Momos, chowmein, manchurian" },
  { name:"Dessert Table", price:"₹280 / serving", note:"Rasgulla, pastries, chocolate fountain" },
];
const drinkItems = [
  { name:"Signature Mocktails", price:"₹180 / serving", note:"4 rotating beach-themed flavours" },
  { name:"Craft Beer Station", price:"₹250 / serving", note:"Local & imported taps" },
  { name:"Sparkling Toast", price:"₹320 / serving", note:"For proposals & anniversaries" },
  { name:"Fresh Coconut Bar", price:"₹120 / serving", note:"Served straight on the shore" },
  { name:"Coffee & Chai Cart", price:"₹90 / serving", note:"Filter coffee, masala chai" },
  { name:"Signature Cocktails", price:"₹300 / serving", note:"Bartender-crafted, 6 recipes" },
];
const themeItems = [
  { name:"Royal Palace", price:"₹45,000 flat", note:"Arches, drapes, gold accents" },
  { name:"Ocean Vows", price:"₹38,000 flat", note:"White fabric, seashell decor" },
  { name:"Neon Nights", price:"₹32,000 flat", note:"LED, DJ booth, dance floor" },
  { name:"Fairy-lit Cove", price:"₹28,000 flat", note:"Candles, string lights, florals" },
  { name:"Vintage Garden", price:"₹34,000 flat", note:"Pastel linens, botanical props" },
  { name:"Custom Build", price:"Quote on request", note:"Tell us your vision" },
];

const managers = [
  { name:"Ananya Roy", rating:4.9, specialty:"Weddings & Engagements", avatar:"https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop" },
  { name:"Vikram Das", rating:4.8, specialty:"Beach Parties & Pub Nights", avatar:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop" },
  { name:"Ishita Nair", rating:5.0, specialty:"Proposals & Intimate Events", avatar:"https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?q=80&w=200&auto=format&fit=crop" },
  { name:"Rohan Mehta", rating:4.7, specialty:"Birthdays & Family Events", avatar:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop" },
  { name:"Sneha Patnaik", rating:4.9, specialty:"Corporate & Anniversary", avatar:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop" },
  { name:"Aditya Kumar", rating:4.6, specialty:"Themed & Custom Builds", avatar:"https://images.unsplash.com/photo-1500468756762-a401b6f17b46?q=80&w=200&auto=format&fit=crop" },
];

const myBookings = [
  { name:"Sana & Vihaan's Engagement", date:"Aug 14, 2026", status:"Confirmed" },
  { name:"Diya's Birthday Brunch", date:"Sep 9, 2026", status:"Pending" },
];

const adminEvents = [
  { name:"Sana & Vihaan's Engagement", type:"Engagement", date:"Aug 14, 2026", bookings:42 },
  { name:"Full Moon Beach Pub Night", type:"Pub", date:"Aug 22, 2026", bookings:70 },
  { name:"Kabir & Naina's Wedding", type:"Marriage", date:"Oct 4, 2026", bookings:120 },
];
const adminPendingBookings = [
  { user:"Ritika Sen", event:"Diya's Birthday Brunch", guests:3 },
  { user:"Farhan Ali", event:"Full Moon Beach Pub Night", guests:2 },
];

/* ============================================
   STATE
   ============================================ */
let currentRole = null;     // null | "user" | "admin"
let bookTab = "food";
let selectedFilter = null;

/* ============================================
   RENDER FUNCTIONS
   ============================================ */
function renderGallery(){
  const grid = document.getElementById('pastEventsGrid');
  grid.innerHTML = pastEvents.map(ev => `
    <div class="gallery-card">
      <img src="${ev.img}" alt="${ev.name}">
      <div class="gallery-card-body">
        <h4>${ev.name}</h4>
        <div class="gallery-card-meta">
          <span class="tag">${ev.type}</span>
          <span>★ ${ev.rating} · ${ev.date}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function renderStats(){
  const row = document.getElementById('statsRow');
  row.innerHTML = stats.map(s => `
    <div class="stat-card">
      <div class="stat-number">${s.number}</div>
      <div class="stat-label">${s.label}</div>
    </div>
  `).join('');
}

function renderQuickAccess(){
  const grid = document.getElementById('quickGrid');
  const userCards = [
    { icon:"📊", title:"Dashboard", desc:"See your activity at a glance", nav:"dashboard" },
    { icon:"🗓️", title:"My Bookings", desc:"View or cancel a reservation", nav:"mybookings" },
    { icon:"🔍", title:"Search Events", desc:"Browse upcoming occasions", nav:"search" },
    { icon:"👤", title:"Profile", desc:"Update your details", nav:"profile" },
  ];
  const adminCards = [
    { icon:"🛠️", title:"Manage Events", desc:"Add, edit or remove listings", nav:"admin" },
    { icon:"📋", title:"All Bookings", desc:"Review every registration", nav:"admin" },
    { icon:"✅", title:"Approvals", desc:"Approve or reject requests", nav:"admin" },
    { icon:"👥", title:"Manage Users", desc:"Oversee guest accounts", nav:"admin" },
  ];
  const cards = currentRole === "admin" ? adminCards : userCards;
  grid.innerHTML = cards.map(c => `
    <div class="quick-card ${currentRole === 'admin' ? 'admin-card' : ''}" data-nav="${c.nav}">
      <div class="quick-round">${c.icon}</div>
      <h4>${c.title}</h4>
      <p>${c.desc}</p>
    </div>
  `).join('');
  grid.querySelectorAll('[data-nav]').forEach(el => el.addEventListener('click', () => goTo(el.dataset.nav)));
}

function renderFilterChips(){
  const row = document.getElementById('filterChipRow');
  row.innerHTML = `<button class="filter-chip ${!selectedFilter ? 'selected':''}" data-type="">All</button>` +
    filterTypes.map(t => `<button class="filter-chip ${selectedFilter===t?'selected':''}" data-type="${t}">${t}</button>`).join('');
  row.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      selectedFilter = chip.dataset.type || null;
      renderFilterChips();
      if(selectedFilter){
        openThemeModal(selectedFilter);
      }
      renderEventList();
    });
  });
}

function renderEventList(){
  const grid = document.getElementById('eventListGrid');
  const query = (document.getElementById('eventSearchInput').value || "").toLowerCase();
  const filtered = upcomingEvents.filter(ev =>
    (!selectedFilter || ev.type === selectedFilter) &&
    ev.name.toLowerCase().includes(query)
  );
  grid.innerHTML = filtered.length ? filtered.map(ev => `
    <div class="event-card" data-type="${ev.type}">
      <img src="${ev.img}" alt="${ev.name}">
      <div class="event-card-body">
        <span class="tag">${ev.type}</span>
        <h4>${ev.name}</h4>
        <div class="event-card-meta">
          <span>${ev.date}</span>
          <span class="event-card-price">${ev.price}</span>
        </div>
      </div>
    </div>
  `).join('') : `<p style="grid-column:1/-1; text-align:center;">No events match yet — try a different search or filter.</p>`;

  grid.querySelectorAll('.event-card').forEach(card => {
    card.addEventListener('click', () => openThemeModal(card.dataset.type));
  });
}

function renderBookPanel(){
  const grid = document.getElementById('bookPanelGrid');
  const data = bookTab === "food" ? foodItems : bookTab === "drinks" ? drinkItems : themeItems;
  grid.innerHTML = data.map(item => `
    <div class="item-card">
      <div class="item-card-top">
        <h4>${item.name}</h4>
        <span class="item-price">${item.price}</span>
      </div>
      <p>${item.note}</p>
    </div>
  `).join('');
}

function renderManagers(){
  const grid = document.getElementById('managerGrid');
  grid.innerHTML = managers.map(m => `
    <div class="manager-card">
      <img class="manager-avatar" src="${m.avatar}" alt="${m.name}">
      <h4>${m.name}</h4>
      <div class="manager-rating">★ ${m.rating}</div>
      <p class="manager-specialty">${m.specialty}</p>
      <button class="btn btn-outline btn-small">Contact ${m.name.split(' ')[0]}</button>
    </div>
  `).join('');
}

function renderDashboard(){
  const grid = document.getElementById('userDashGrid');
  const cards = [
    { icon:"🗓️", title:"Upcoming Bookings", value: myBookings.length },
    { icon:"✅", title:"Confirmed", value: myBookings.filter(b=>b.status==="Confirmed").length },
    { icon:"⏳", title:"Pending Approval", value: myBookings.filter(b=>b.status==="Pending").length },
    { icon:"★", title:"Events Attended", value: 6 },
  ];
  grid.innerHTML = cards.map(c => `
    <div class="quick-card">
      <div class="quick-round">${c.icon}</div>
      <h4>${c.value}</h4>
      <p>${c.title}</p>
    </div>
  `).join('');
}

function renderMyBookings(){
  const list = document.getElementById('myBookingsList');
  list.innerHTML = myBookings.map((b, i) => `
    <div class="booking-row">
      <div class="booking-row-info">
        <h4>${b.name}</h4>
        <span>${b.date}</span>
      </div>
      <div>
        <span class="status-pill ${b.status==='Confirmed'?'status-confirmed':'status-pending'}">${b.status}</span>
        <button class="cancel-link" data-i="${i}">Cancel</button>
      </div>
    </div>
  `).join('');
  list.querySelectorAll('.cancel-link').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.i);
      if(confirm(`Cancel your booking for "${myBookings[i].name}"?`)){
        myBookings.splice(i, 1);
        renderMyBookings();
        renderDashboard();
      }
    });
  });
}

function renderAdmin(){
  const statsRow = document.getElementById('adminStatsRow');
  statsRow.innerHTML = `
    <div class="stat-card"><div class="stat-number">${adminEvents.length}</div><div class="stat-label">Total Events</div></div>
    <div class="stat-card"><div class="stat-number">1,204</div><div class="stat-label">Total Users</div></div>
    <div class="stat-card"><div class="stat-number">${adminEvents.reduce((s,e)=>s+e.bookings,0)}</div><div class="stat-label">Total Bookings</div></div>
  `;

  const eventsTable = document.getElementById('adminEventsTable');
  eventsTable.innerHTML = `
    <tr><th>Event</th><th>Category</th><th>Date</th><th>Bookings</th><th>Actions</th></tr>
    ${adminEvents.map(e => `
      <tr>
        <td>${e.name}</td><td>${e.type}</td><td>${e.date}</td><td>${e.bookings}</td>
        <td class="admin-actions">
          <button class="edit">Edit</button><button class="delete">Delete</button>
        </td>
      </tr>
    `).join('')}
  `;

  const bookingsTable = document.getElementById('adminBookingsTable');
  bookingsTable.innerHTML = `
    <tr><th>Guest</th><th>Event</th><th>Guests</th><th>Actions</th></tr>
    ${adminPendingBookings.map(b => `
      <tr>
        <td>${b.user}</td><td>${b.event}</td><td>${b.guests}</td>
        <td class="admin-actions">
          <button class="approve">Approve</button><button class="reject">Reject</button>
        </td>
      </tr>
    `).join('')}
  `;
}

/* ============================================
   NAVIGATION (SPA-style, no reload)
   ============================================ */
function goTo(pageId){
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(`page-${pageId}`);
  if(target) target.classList.add('active');

  document.querySelectorAll('.nav-link[data-nav]').forEach(l => l.classList.toggle('active', l.dataset.nav === pageId));
  document.getElementById('profileMenu')?.classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // guard admin page for non-admins
  if(pageId === 'admin' && currentRole !== 'admin'){
    goTo('home');
    return;
  }
}

document.querySelectorAll('[data-nav]').forEach(el => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    goTo(el.dataset.nav);
  });
});

/* ============================================
   NAVBAR: dropdown "book" links -> also set tab
   ============================================ */
document.querySelectorAll('.dd-item').forEach(btn => {
  btn.addEventListener('click', () => {
    bookTab = btn.dataset.booktab;
    goTo('book');
    setBookTab(bookTab);
  });
});

function setBookTab(tab){
  bookTab = tab;
  document.querySelectorAll('.book-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  renderBookPanel();
}
document.querySelectorAll('.book-tab').forEach(t => t.addEventListener('click', () => setBookTab(t.dataset.tab)));

/* ============================================
   MOBILE NAV TOGGLE
   ============================================ */
document.getElementById('mobileToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('mobile-open');
});

/* ============================================
   PROFILE MENU
   ============================================ */
const profileToggle = document.getElementById('profileToggle');
const profileMenu = document.getElementById('profileMenu');
profileToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  profileMenu.classList.toggle('open');
});
document.addEventListener('click', (e) => {
  if(!profileMenu.contains(e.target) && e.target !== profileToggle){
    profileMenu.classList.remove('open');
  }
});

/* ============================================
   LOGIN MODAL + ROLE SWITCH
   ============================================ */
const loginOverlay = document.getElementById('loginOverlay');
let pendingRole = "user";

document.getElementById('loginOpenBtn').addEventListener('click', () => loginOverlay.classList.add('open'));
document.getElementById('loginCloseBtn').addEventListener('click', () => loginOverlay.classList.remove('open'));
loginOverlay.addEventListener('click', (e) => { if(e.target === loginOverlay) loginOverlay.classList.remove('open'); });

document.querySelectorAll('.role-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.role-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    pendingRole = tab.dataset.role;
  });
});

document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  logIn(pendingRole);
  loginOverlay.classList.remove('open');
});

function logIn(role){
  currentRole = role;
  document.getElementById('loginOpenBtn').classList.add('hidden');
  document.getElementById('profileWrap').classList.remove('hidden');
  document.getElementById('adminMenuSection').classList.toggle('hidden', role !== 'admin');
  document.getElementById('profileName').textContent = role === 'admin' ? 'Admin' : 'Gayatri';
  document.getElementById('dashboardGreeting').textContent = role === 'admin' ? 'Admin overview' : 'Your dashboard';
  renderQuickAccess();
  if(role === 'admin') renderAdmin();
}

document.getElementById('logoutBtn').addEventListener('click', () => {
  currentRole = null;
  document.getElementById('loginOpenBtn').classList.remove('hidden');
  document.getElementById('profileWrap').classList.add('hidden');
  profileMenu.classList.remove('open');
  renderQuickAccess();
  goTo('home');
});

/* ============================================
   THEME / EVENT-TYPE MODAL
   ============================================ */
const themeOverlay = document.getElementById('themeOverlay');
document.getElementById('themeCloseBtn').addEventListener('click', () => themeOverlay.classList.remove('open'));
themeOverlay.addEventListener('click', (e) => { if(e.target === themeOverlay) themeOverlay.classList.remove('open'); });

function openThemeModal(type){
  const themes = themesByType[type] || themesByType.Party;
  document.getElementById('themeModalEyebrow').textContent = type;
  document.getElementById('themeModalTitle').textContent = `${type} themes`;
  document.getElementById('themeGrid').innerHTML = themes.map(t => `
    <div class="theme-tile">
      <span class="theme-icon">${t.icon}</span>${t.name}
    </div>
  `).join('');
  themeOverlay.classList.add('open');
}
document.getElementById('customThemeBtn').addEventListener('click', () => {
  themeOverlay.classList.remove('open');
  bookTab = 'themes';
  goTo('book');
  setBookTab('themes');
});

/* ============================================
   SEARCH
   ============================================ */
document.getElementById('eventSearchInput').addEventListener('input', renderEventList);
document.getElementById('searchToggle').addEventListener('click', () => goTo('search'));

/* ============================================
   PROFILE FORM (demo save)
   ============================================ */
document.getElementById('profileForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('profileName').textContent = document.getElementById('pfName').value.split(' ')[0];
  alert('Profile updated.');
});

/* ============================================
   ADD EVENT (admin demo)
   ============================================ */
document.getElementById('addEventBtn').addEventListener('click', () => {
  const name = prompt("Event name?");
  if(!name) return;
  const type = prompt("Category? (Marriage / Engagement / Pub / Birthday / Proposal / Party)", "Party") || "Party";
  const date = prompt("Date?", "TBD") || "TBD";
  adminEvents.push({ name, type, date, bookings: 0 });
  renderAdmin();
});

/* ============================================
   INIT
   ============================================ */
renderGallery();
renderStats();
renderQuickAccess();
renderFilterChips();
renderEventList();
renderBookPanel();
renderManagers();
renderDashboard();
renderMyBookings();
goTo('home');