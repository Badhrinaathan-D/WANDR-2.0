const app = document.querySelector('#app');
const headerMeta = document.querySelector('#header-meta');
const heroSlot = document.querySelector('#hero-slot');
const toastContainer = document.querySelector('#toast-container');

let role = '';
let userEmail = '';
let activeBusinessId = '';
let editingOfferId = '';
let view = 'Explore';
let lang = 'English';
let searchQuery = '';
let crowdFilter = 'All';
let serviceTab = 'All';
let stateFilter = 'All';
let heatFilter = 'All';
let heroSlideIndex = 0;

const heroSlides = [
    {
        image: 'images/varkala.jpg',
        kicker: '50 Curated South India Destinations',
        title: 'DISCOVER',
        script: 'South India'
    },
    {
        image: 'images/munnar.jpg',
        kicker: 'Tea Valleys, Eco Stays & Low-Crowd Trails',
        title: 'EXPLORE',
        script: 'the hills'
    },
    {
        image: 'images/alleppey.jpg',
        kicker: 'Verified Local Partners & Live Offers',
        title: 'WANDER',
        script: 'responsibly'
    }
];
const AI_PROXY_URL = '';
const getGroqKey = () => localStorage.getItem('wandr_groq_key') || '';
let isAiLoading = false;
let chatHistory = [];

const places = [
    'Ooty',
    'Coimbatore',
    'Valparai',
    'Pollachi',
    'Topslip',
    'Coonoor',
    'Kotagiri',
    'Yercaud',
    'Kodaikanal',
    'Munnar',
    'Kochi',
    'Thekkady',
    'Wayanad',
    'Mysuru',
    'Madurai',
    'Dindigul',
    'Thanjavur',
    'Rameswaram',
    'Kanyakumari',
    'Tiruchirappalli',
    'Chennai',
    'Puducherry',
    'Hampi',
    'Bengaluru',
    'Mahabalipuram',
    'Kanchipuram',
    'Yelagiri',
    'Hogenakkal',
    'Courtallam',
    'Chettinad',
    'Tranquebar',
    'Kolli Hills',
    'Dhanushkodi',
    'Vellore',
    'Alleppey',
    'Kumarakom',
    'Kovalam',
    'Varkala',
    'Vagamon',
    'Athirappilly',
    'Bekal',
    'Coorg',
    'Chikmagalur',
    'Gokarna',
    'Udupi',
    'Badami',
    'Kabini',
    'Bandipur',
    'Tirupati',
    'Araku Valley'
];

const placeDetails = {
    Ooty: { state: 'Tamil Nadu', bestTime: 'Oct–Jun', summary: 'Queen of the Nilgiris with botanical gardens, misty lakes, and heritage mountain rail.' },
    Coimbatore: { state: 'Tamil Nadu', bestTime: 'Sep–Mar', summary: 'Gateway to the Western Ghats, Siruvani waterfalls, and vibrant Kongu culture.' },
    Valparai: { state: 'Tamil Nadu', bestTime: 'Sep–May', summary: 'Quiet tea-covered plateau in the Anamalais known for rainforest trails and wildlife.' },
    Pollachi: { state: 'Tamil Nadu', bestTime: 'Oct–Mar', summary: 'Lush coconut groves, Aliyar reservoir views, and peaceful rural farmstays.' },
    Topslip: { state: 'Tamil Nadu', bestTime: 'Oct–May', summary: 'Eco-tourism hub inside Anamalai Tiger Reserve with bamboo groves and forest safaris.' },
    Coonoor: { state: 'Tamil Nadu', bestTime: 'Oct–May', summary: 'Scenic tea valleys, Sim’s Park, and panoramic Nilgiri viewpoints like Dolphin’s Nose.' },
    Kotagiri: { state: 'Tamil Nadu', bestTime: 'Oct–May', summary: 'Serene Nilgiri hill town famous for Catherine Falls, shola treks, and tea estates.' },
    Yercaud: { state: 'Tamil Nadu', bestTime: 'Oct–Jun', summary: 'Shevaroy Hills retreat featuring Emerald Lake, coffee plantations, and cool pine walks.' },
    Kodaikanal: { state: 'Tamil Nadu', bestTime: 'Oct–Jun', summary: 'Misty star-shaped lake, pine forests, Coaker’s Walk, and tranquil Mannavanur meadows.' },
    Munnar: { state: 'Kerala', bestTime: 'Sep–May', summary: 'Rolling emerald tea gardens, Eravikulam National Park, and cool mountain passes.' },
    Kochi: { state: 'Kerala', bestTime: 'Oct–Mar', summary: 'Historic spice port blending Fort Kochi art lanes, Chinese fishing nets, and backwaters.' },
    Thekkady: { state: 'Kerala', bestTime: 'Sep–Apr', summary: 'Periyar wildlife sanctuary boat cruises, spice plantations, and guided forest treks.' },
    Wayanad: { state: 'Kerala', bestTime: 'Oct–May', summary: 'Lush rainforests, Edakkal Caves, waterfalls, and bamboo eco-lodges.' },
    Mysuru: { state: 'Karnataka', bestTime: 'Oct–Mar', summary: 'Royal palaces, Chamundi Hills, silk markets, and well-preserved heritage boulevards.' },
    Madurai: { state: 'Tamil Nadu', bestTime: 'Oct–Mar', summary: 'Ancient temple city anchored by the towering Meenakshi Amman complex and street food.' },
    Dindigul: { state: 'Tamil Nadu', bestTime: 'Oct–Mar', summary: 'Historic rock-fort town near Sirumalai hills, famous for forts and culinary heritage.' },
    Thanjavur: { state: 'Tamil Nadu', bestTime: 'Oct–Mar', summary: 'Chola cultural capital home to Brihadeeswarar Temple, bronzes, and classical arts.' },
    Rameswaram: { state: 'Tamil Nadu', bestTime: 'Oct–Apr', summary: 'Sacred island connected by Pamban Bridge, serene beaches, and Ramanathaswamy corridors.' },
    Kanyakumari: { state: 'Tamil Nadu', bestTime: 'Oct–Mar', summary: 'India’s southern tip where three seas meet, famed for Vivekananda Rock and sunrises.' },
    Tiruchirappalli: { state: 'Tamil Nadu', bestTime: 'Nov–Feb', summary: 'Kaveri river city crowned by the dramatic Rockfort Temple and Srirangam island.' },
    Chennai: { state: 'Tamil Nadu', bestTime: 'Nov–Feb', summary: 'Coastal metropolis of Marina Beach, Mylapore heritage, Carnatic music, and filter coffee.' },
    Puducherry: { state: 'Puducherry', bestTime: 'Oct–Mar', summary: 'French-quarter pastel streets, seaside promenade, Auroville, and calm cafes.' },
    Hampi: { state: 'Karnataka', bestTime: 'Oct–Feb', summary: 'UNESCO boulder-strewn Vijayanagara ruins, riverside coracles, and Virupaksha Temple.' },
    Bengaluru: { state: 'Karnataka', bestTime: 'Oct–Feb', summary: 'Garden city of Cubbon Park, Lalbagh botanical walks, museums, and craft cafes.' },
    Mahabalipuram: { state: 'Tamil Nadu', bestTime: 'Nov–Feb', summary: 'UNESCO Shore Temple, rock-cut Pancha Rathas, and breezy Bay of Bengal beaches.' },
    Kanchipuram: { state: 'Tamil Nadu', bestTime: 'Oct–Mar', summary: 'City of thousand temples renowned for Pallava stonework and handloom silk sarees.' },
    Yelagiri: { state: 'Tamil Nadu', bestTime: 'Nov–Feb', summary: 'Quiet hill getaway with Punganoor Lake, nature parks, and Swamimalai trekking trails.' },
    Hogenakkal: { state: 'Tamil Nadu', bestTime: 'Oct–Feb', summary: 'Dramatic Kaveri river gorge cascades explored on traditional bamboo coracle rides.' },
    Courtallam: { state: 'Tamil Nadu', bestTime: 'Jun–Sep', summary: 'Western Ghats spa-town celebrated for medicinal waterfalls and lush misty foothills.' },
    Chettinad: { state: 'Tamil Nadu', bestTime: 'Oct–Mar', summary: 'Palatial Athangudi-tiled mansions, antique markets, and aromatic Chettinad cuisine.' },
    Tranquebar: { state: 'Tamil Nadu', bestTime: 'Nov–Feb', summary: 'Quiet coastal heritage village featuring 17th-century Fort Dansborg and sea breezes.' },
    'Kolli Hills': { state: 'Tamil Nadu', bestTime: 'Sep–Feb', summary: '70-hairpin-bend mountain sanctuary with Agaya Gangai waterfalls and spice farms.' },
    Dhanushkodi: { state: 'Tamil Nadu', bestTime: 'Oct–Mar', summary: 'Scenic sandbar ghost-town peninsula flanked by calm turquoise waters and sea winds.' },
    Vellore: { state: 'Tamil Nadu', bestTime: 'Oct–Mar', summary: '16th-century granite Vellore Fort, Jalakandeswarar Temple, and nearby Javadi Hills.' },
    Alleppey: { state: 'Kerala', bestTime: 'Nov–Feb', summary: 'Tranquil network of palm-lined canals, eco houseboats, and Kuttanad paddy fields.' },
    Kumarakom: { state: 'Kerala', bestTime: 'Sep–Mar', summary: 'Vembanad Lake backwater village with bird sanctuary walks and serene lakeside resorts.' },
    Kovalam: { state: 'Kerala', bestTime: 'Sep–Mar', summary: 'Crescent-shaped Arabian Sea coves, iconic red-and-white lighthouse, and coastal stays.' },
    Varkala: { state: 'Kerala', bestTime: 'Oct–Mar', summary: 'Dramatic red laterite sea cliffs overlooking Papanasam Beach and cliffside cafes.' },
    Vagamon: { state: 'Kerala', bestTime: 'Sep–May', summary: 'Rolling green meadows, pine valleys, and peaceful paragliding ridges.' },
    Athirappilly: { state: 'Kerala', bestTime: 'Sep–Jan', summary: 'Majestic 80-foot Chalakudy River waterfall surrounded by dense Sholayar rainforest.' },
    Bekal: { state: 'Kerala', bestTime: 'Oct–Mar', summary: 'Sweeping sea-facing keyhole fort overlooking quiet golden beaches in Kasaragod.' },
    Coorg: { state: 'Karnataka', bestTime: 'Oct–Mar', summary: 'Misty coffee-scented hills, Abbey Falls, and Kodava plantation homestays.' },
    Chikmagalur: { state: 'Karnataka', bestTime: 'Sep–May', summary: 'Birthplace of Indian coffee beneath Mullayanagiri peak and Bababudangiri trails.' },
    Gokarna: { state: 'Karnataka', bestTime: 'Oct–Mar', summary: 'Laid-back coastal temple town linked by scenic cliff trails to Om and Kudle beaches.' },
    Udupi: { state: 'Karnataka', bestTime: 'Oct–Mar', summary: 'Coastal town famed for Krishna Matha, pristine Kaup beach, and iconic vegetarian cuisine.' },
    Badami: { state: 'Karnataka', bestTime: 'Oct–Feb', summary: 'Red sandstone canyon housing 6th-century Chalukya rock-cut cave temples.' },
    Kabini: { state: 'Karnataka', bestTime: 'Oct–May', summary: 'Lush riverine wildlife corridor adjoining Nagarhole, famed for boat safaris and elephants.' },
    Bandipur: { state: 'Karnataka', bestTime: 'Oct–May', summary: 'Protected Nilgiri biosphere reserve offering responsible dawn wildlife safaris.' },
    Tirupati: { state: 'Andhra Pradesh', bestTime: 'Sep–Mar', summary: 'Sacred Tirumala hill shrines surrounded by Seshachalam forest trails and waterfalls.' },
    'Araku Valley': { state: 'Andhra Pradesh', bestTime: 'Oct–Mar', summary: 'Eastern Ghats coffee valley of tribal museums, misty hills, and Borra limestone caves.' }
};

const serviceTypes = ['Homestay', 'Local guide', 'Cab service', 'Small hotel'];
const crowdLevels = ['Low', 'Moderate', 'High'];

const DEFAULT_BUSINESSES = [
    {
        id: 'biz-ooty-mist',
        name: 'Nilgiri Mist Homestay',
        place: 'Ooty',
        category: 'Homestay',
        ownerEmail: 'owner@nilgirimist.in',
        specialties: ['Solar-heated cottages', 'Organic estate breakfast', 'Zero-plastic stay'],
        recommendation: 'Walk the Doddabetta shola pine trail before 8:30 AM to skip weekend traffic.',
        offers: [
            { id: 'off-1', title: '20% Off Midweek Eco Stay', discount: '20% OFF', price: 1100, code: 'MIST20', validTill: '31 Dec', active: true },
            { id: 'off-2', title: 'Complimentary Estate Tea Tasting', discount: 'FREEBIE', price: 950, code: 'TEATIME', validTill: '15 Jan', active: true }
        ]
    },
    {
        id: 'biz-kovai-walks',
        name: 'Kovai Eco Walks & Guides',
        place: 'Coimbatore',
        category: 'Local guide',
        ownerEmail: 'guides@kovaieco.in',
        specialties: ['Siruvani rainforest trails', 'Textile heritage walks', 'Small groups (max 6)'],
        recommendation: 'Pair a morning Marudhamalai ridge walk with a farm-fresh Kongu lunch.',
        offers: [
            { id: 'off-3', title: 'Early Bird Nature Guide Pass', discount: '15% OFF', price: 975, code: 'KOVAI15', validTill: '30 Dec', active: true }
        ]
    },
    {
        id: 'biz-valparai-canopy',
        name: 'Valparai Canopy Cab & Stays',
        place: 'Valparai',
        category: 'Cab service',
        ownerEmail: 'ride@valparaicanopy.in',
        specialties: ['Hybrid hill cabs', 'Lion-tailed macaque trail', 'Rainwater-harvested lodge'],
        recommendation: 'Start the 40 hairpin bends by 7 AM for misty valley views and wildlife sightings.',
        offers: [
            { id: 'off-4', title: 'Tea Estate Safari Cab Bundle', discount: '₹300 OFF', price: 1250, code: 'CANOPY300', validTill: '20 Jan', active: true }
        ]
    },
    {
        id: 'biz-pollachi-grove',
        name: 'Pollachi Coconut Grove Stay',
        place: 'Pollachi',
        category: 'Small hotel',
        ownerEmail: 'stay@coconutgrove.in',
        specialties: ['Farm-to-table meals', 'Village bicycle trail', 'Pottery workshop'],
        recommendation: 'Watch sunrise at Aliyar Dam and cycle the Sethumadai coconut groves at dusk.',
        offers: [
            { id: 'off-5', title: '2-Night Farmstay Escape', discount: '25% OFF', price: 1350, code: 'GROVE25', validTill: '31 Jan', active: true }
        ]
    },
    {
        id: 'biz-munnar-cloud',
        name: 'Munnar Cloud Tea Trails',
        place: 'Munnar',
        category: 'Local guide',
        ownerEmail: 'hello@munnarcloud.in',
        specialties: ['Kolukkumalai dawn trek', 'Organic spice garden tour', 'Multilingual guides'],
        recommendation: 'Book Eravikulam slots ahead and explore quiet Chinnar trails in the afternoon.',
        offers: [
            { id: 'off-6', title: 'Sunrise Spice Trail Deal', discount: '18% OFF', price: 1450, code: 'MUNNAR18', validTill: '10 Feb', active: true }
        ]
    },
    {
        id: 'biz-kodai-pine',
        name: 'Kodaikanal Pine & Lake Cabins',
        place: 'Kodaikanal',
        category: 'Homestay',
        ownerEmail: 'cabins@kodaipine.in',
        specialties: ['Timber eco cabins', 'Permaculture garden', 'Night stargazing deck'],
        recommendation: 'Head to Mannavanur Lake and Poombarai terraces instead of crowded town viewpoints.',
        offers: [
            { id: 'off-7', title: 'Winter Stargazing Stay', discount: '20% OFF', price: 1500, code: 'PINE20', validTill: '28 Feb', active: true }
        ]
    },
    {
        id: 'biz-wayanad-bamboo',
        name: 'Wayanad Bamboo River Lodge',
        place: 'Wayanad',
        category: 'Homestay',
        ownerEmail: 'bamboo@wayanadlodge.in',
        specialties: ['Zero-concrete bamboo villas', 'Kabini kayak tours', 'Tribal craft co-op'],
        recommendation: 'Take an early bamboo raft ride at Kuruva Island and visit local coffee roasters.',
        offers: [
            { id: 'off-8', title: 'Kayak + Eco Villa Combo', discount: '₹400 OFF', price: 1650, code: 'BAMBOO400', validTill: '15 Feb', active: true }
        ]
    },
    {
        id: 'biz-hampi-heritage',
        name: 'Hampi Boulders Heritage Walks',
        place: 'Hampi',
        category: 'Local guide',
        ownerEmail: 'walks@hampiboulders.in',
        specialties: ['UNESCO sunrise walks', 'Coracle river crossing', 'Certified historians'],
        recommendation: 'Start at Hemakuta Hill at 6 AM and cross the Tungabhadra to quiet Anegundi.',
        offers: [
            { id: 'off-9', title: 'Dawn Heritage Walk Pass', discount: '15% OFF', price: 1200, code: 'HAMPI15', validTill: '31 Jan', active: true }
        ]
    }
];

const DEFAULT_BOOKINGS = [
    'Ooty — Nilgiri Mist Homestay (20% Off Midweek Eco Stay · ₹1100)',
    'Munnar — Munnar Cloud Tea Trails (Sunrise Spice Trail Deal · ₹1450)',
    'Valparai — Valparai Canopy Cab & Stays (Tea Estate Safari Cab Bundle · ₹1250)'
];

const DEFAULT_ALERTS = [
    'Diversion alert issued for Coonoor (High crowd)',
    'Diversion alert issued for Kochi (Moderate crowd)'
];

function loadJson(key, fallback) {
    const raw = localStorage.getItem(key);
    if (raw === null) return JSON.parse(JSON.stringify(fallback));
    try {
        return JSON.parse(raw);
    } catch {
        return JSON.parse(JSON.stringify(fallback));
    }
}

let bookings = loadJson('wandrbook', DEFAULT_BOOKINGS);
let alerts = loadJson('wandralert', DEFAULT_ALERTS);
let offers = loadJson('wandroffers', []);
let businesses = loadJson('wandr_businesses', DEFAULT_BUSINESSES);

function save() {
    localStorage.setItem('wandrbook', JSON.stringify(bookings));
    localStorage.setItem('wandralert', JSON.stringify(alerts));
    localStorage.setItem('wandroffers', JSON.stringify(offers));
    localStorage.setItem('wandr_businesses', JSON.stringify(businesses));
}

function getAllActiveOffersCount() {
    return businesses.reduce((sum, b) => sum + b.offers.filter((o) => o.active).length, 0);
}

function getActiveBusiness() {
    return businesses.find((b) => b.id === activeBusinessId) || businesses[0];
}

function getPlacePhoto(name) {
    return `images/${name.toLowerCase().replace(/\s+/g, '-')}.jpg`;
}

function getPlaceData(name, index) {
    const service = serviceTypes[index % 4];
    const crowd = crowdLevels[index % 3];
    const eco = 65 + (index % 30);
    const trust = 75 + (index % 20);
    const price = 900 + (index % 16) * 75;
    const photo = getPlacePhoto(name);
    const detail = placeDetails[name] || {
        state: 'South India',
        bestTime: 'Oct–Mar',
        summary: 'Scenic eco-friendly destination with local stays and guided experiences.'
    };
    return {
        index,
        name,
        service,
        crowd,
        eco,
        trust,
        price,
        photo,
        state: detail.state,
        bestTime: detail.bestTime,
        summary: detail.summary
    };
}

function esc(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function crowdClass(crowd) {
    return crowd === 'Low' ? 'badge-low' : crowd === 'Moderate' ? 'badge-moderate' : 'badge-high';
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function updateHeaderMeta() {
    if (!role) {
        headerMeta.innerHTML = `<span class="header-pill">${places.length} Destinations</span>`;
        return;
    }
    let extra = `Alerts: ${alerts.length}`;
    if (role === 'Tourist') {
        extra = `Bookings: ${bookings.length} · Live Offers: ${getAllActiveOffersCount()}`;
    } else if (role === 'Business') {
        const biz = getActiveBusiness();
        const activeCount = biz ? biz.offers.filter((o) => o.active).length : 0;
        extra = `${biz ? biz.name : 'Business'} · Offers: ${activeCount}`;
    }
    headerMeta.innerHTML = `
    <span class="header-pill">${role} Portal</span>
    <span class="header-pill">${esc(extra)}</span>
  `;
}

function selectRole(selected) {
    const selectEl = document.getElementById('r');
    if (selectEl) {
        selectEl.value = selected;
    }
    document.querySelectorAll('.role-pill').forEach((pill) => {
        pill.classList.toggle('active', pill.dataset.role === selected);
    });
    const bizGroup = document.getElementById('biz-login-group');
    if (bizGroup) {
        bizGroup.style.display = selected === 'Business' ? 'flex' : 'none';
    }
}

function fillDemo() {
    const emailEl = document.getElementById('email');
    const passEl = document.getElementById('pass');
    const selectedRole = document.getElementById('r')?.value || 'Tourist';
    const bizInput = document.getElementById('biz-name');

    if (passEl) passEl.value = 'wandr2026';

    if (selectedRole === 'Business') {
        if (emailEl) emailEl.value = 'owner@nilgirimist.in';
        if (bizInput) bizInput.value = businesses[0]?.name || 'Nilgiri Mist Homestay';
    } else if (selectedRole === 'Board') {
        if (emailEl) emailEl.value = 'board@wandr.in';
    } else {
        if (emailEl) emailEl.value = 'traveler@wandr.in';
    }
}

function setHeroSlide(idx) {
    heroSlideIndex = (idx + heroSlides.length) % heroSlides.length;
    renderHero();
}

function nextHeroSlide() {
    setHeroSlide(heroSlideIndex + 1);
}

function prevHeroSlide() {
    setHeroSlide(heroSlideIndex - 1);
}

function handleHeroCta() {
    if (!role) {
        document.querySelector('#app')?.scrollIntoView({ behavior: 'smooth' });
        document.getElementById('email')?.focus();
        return;
    }
    view = 'Planner';
    render();
}

function selectServiceTab(tab) {
    if (tab === 'Low Crowd') {
        crowdFilter = 'Low';
    } else if (serviceTab === 'Low Crowd') {
        crowdFilter = 'All';
    }
    serviceTab = tab;
    if (!role) {
        renderHero();
        document.querySelector('#app')?.scrollIntoView({ behavior: 'smooth' });
        showToast('Sign in or click Use Demo to browse ' + tab);
        return;
    }
    renderHero();
    renderExploreCards();
}

function handleGradientSearch() {
    const qInput = document.getElementById('search');
    const cSelect = document.getElementById('crowd-select');
    const sSelect = document.getElementById('state-select');
    if (qInput) searchQuery = qInput.value;
    if (cSelect) crowdFilter = cSelect.value;
    if (sSelect) stateFilter = sSelect.value;

    if (!role) {
        document.querySelector('#app')?.scrollIntoView({ behavior: 'smooth' });
        document.getElementById('email')?.focus();
        showToast('Sign in (or click Use Demo) to view matching destinations');
        return;
    }
    renderExploreCards();
    document.querySelector('#content')?.scrollIntoView({ behavior: 'smooth' });
}

function renderHero() {
    if (!heroSlot) return;
    if (role && !(role === 'Tourist' && view === 'Explore')) {
        heroSlot.innerHTML = '';
        return;
    }

    const slide = heroSlides[heroSlideIndex];
    const tabs = [
        { id: 'All', icon: '✦', label: 'All Trips' },
        { id: 'Homestay', icon: '🏡', label: 'Homestays' },
        { id: 'Local guide', icon: '🧭', label: 'Local Guides' },
        { id: 'Cab service', icon: '🚕', label: 'Cab Rentals' },
        { id: 'Small hotel', icon: '🏨', label: 'Eco Hotels' },
        { id: 'Low Crowd', icon: '🌿', label: 'Low Crowd' }
    ];
    const states = ['All', 'Tamil Nadu', 'Kerala', 'Karnataka', 'Andhra Pradesh', 'Puducherry'];

    heroSlot.innerHTML = `
    <section class="hero-banner" style="background-image:url('${slide.image}'); border:none; border-radius:0; box-shadow:none;">
      <button type="button" class="hero-arrow prev" aria-label="Previous slide" onclick="prevHeroSlide()">‹</button>
      <button type="button" class="hero-arrow next" aria-label="Next slide" onclick="nextHeroSlide()">›</button>

      <div class="hero-content">
        <span class="hero-kicker">${esc(slide.kicker)}</span>
        <h2 class="hero-title">${esc(slide.title)}</h2>
        <p class="hero-script">${esc(slide.script)}</p>
        <button type="button" class="hero-cta" onclick="handleHeroCta()">
          ${role ? 'Plan Eco Trip •••' : 'Explore Now •••'}
        </button>
      </div>

      <div class="hero-slide-dots">
        ${heroSlides
            .map(
                (_, i) =>
                    `<button type="button" class="hero-dot ${i === heroSlideIndex ? 'active' : ''}" onclick="setHeroSlide(${i})">0${i + 1}.</button>`
            )
            .join('')}
      </div>

      <div class="hero-tabs-wrap">
        <div class="hero-tabs">
          ${tabs
              .map(
                  (t) => `
              <button type="button" class="hero-tab ${serviceTab === t.id ? 'active' : ''}" onclick="selectServiceTab('${t.id}')">
                <span class="hero-tab-icon">${t.icon}</span>
                <span>${t.label}</span>
              </button>
            `
              )
              .join('')}
        </div>
      </div>
    </section>

    <div class="gradient-search-strip">
      <div class="gradient-search-inner">
        <div class="gradient-field">
          <label for="search">Destination / Business</label>
          <input id="search" type="search" value="${esc(searchQuery)}" placeholder="Search Munnar, Ooty, Homestay, or Offer...">
        </div>
        <div class="gradient-field">
          <label for="crowd-select">Crowd Level</label>
          <select id="crowd-select" onchange="crowdFilter=this.value; if(role) renderExploreCards();">
            ${['All', 'Low', 'Moderate', 'High']
                .map((lvl) => `<option value="${lvl}" ${crowdFilter === lvl ? 'selected' : ''}>${lvl === 'All' ? 'Any Crowd' : lvl + ' Crowd'}</option>`)
                .join('')}
          </select>
        </div>
        <div class="gradient-field">
          <label for="state-select">Region / State</label>
          <select id="state-select" onchange="stateFilter=this.value; if(role) renderExploreCards();">
            ${states
                .map((st) => `<option value="${st}" ${stateFilter === st ? 'selected' : ''}>${st === 'All' ? 'All States' : st}</option>`)
                .join('')}
          </select>
        </div>
        <div>
          <button type="button" class="search-dark-btn" onclick="handleGradientSearch()">Search •••</button>
        </div>
      </div>
    </div>
  `;

    const searchInput = document.getElementById('search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            if (role && view === 'Explore') {
                renderExploreCards();
            }
        });
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') handleGradientSearch();
        });
    }
}

function login() {
    role = '';
    userEmail = '';
    activeBusinessId = '';
    editingOfferId = '';
    updateHeaderMeta();
    renderHero();

    app.innerHTML = `
    <div class="login-wrap">
      <div class="login-hero">
        <div>
          <h2>Discover South India, Responsibly.</h2>
          <p>Connecting mindful travelers, verified local businesses, and regional tourism boards in one unified platform.</p>
        </div>
        <div class="hero-highlights">
          <div class="hero-item">
            <strong>For Tourists</strong>
            Compare crowd levels, eco scores, local business specialties, and live offers.
          </div>
          <div class="hero-item">
            <strong>For Local Businesses</strong>
            Customize your specialties, local recommendations, and editable promotional offers.
          </div>
          <div class="hero-item">
            <strong>For Tourism Boards</strong>
            Monitor destination crowd heatmaps and dispatch diversion alerts.
          </div>
        </div>
      </div>

      <div class="login-form-pane">
        <div>
          <h2>Welcome back</h2>
          <p class="muted">Sign in to access your portal</p>
        </div>

        <div id="login-error" class="error-banner" role="alert"></div>

        <div class="field-group">
          <label for="email">Email address</label>
          <input id="email" type="email" placeholder="you@example.com" autocomplete="email">
        </div>

        <div class="field-group">
          <label for="pass">Password</label>
          <input id="pass" type="password" placeholder="At least 4 characters" autocomplete="current-password">
        </div>

        <div class="field-group">
          <label>Select portal</label>
          <div class="role-pills">
            <button type="button" class="role-pill active" data-role="Tourist" onclick="selectRole('Tourist')">Tourist</button>
            <button type="button" class="role-pill" data-role="Business" onclick="selectRole('Business')">Business</button>
            <button type="button" class="role-pill" data-role="Board" onclick="selectRole('Board')">Board</button>
          </div>
          <select id="r" class="sr-only-select" aria-label="Portal role">
            <option value="Tourist">Tourist</option>
            <option value="Business">Business</option>
            <option value="Board">Board</option>
          </select>
        </div>

        <div id="biz-login-group" class="field-group" style="display:none; gap:8px;">
          <label for="biz-name">Business name</label>
          <input id="biz-name" placeholder="Enter your business name">
        </div>

        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" style="flex:1;" onclick="enter()">Sign in</button>
          <button type="button" class="btn-secondary" onclick="fillDemo()">Use Demo</button>
        </div>

        <div class="hint-box">
          Use any valid email containing <b>@</b> and a password of at least <b>4 characters</b>.
        </div>
      </div>
    </div>
  `;

    const passInput = document.getElementById('pass');
    const emailInput = document.getElementById('email');
    const bizInput = document.getElementById('biz-name');
    [emailInput, passInput, bizInput].forEach((input) => {
        if (!input) return;
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') enter();
        });
    });
}

function enter() {
    const email = document.getElementById('email').value.trim();
    const pass = document.getElementById('pass').value;
    const errorBox = document.getElementById('login-error');

    if (!email.includes('@') || pass.length < 4) {
        if (errorBox) {
            errorBox.textContent = 'Please enter a valid email with "@" and a password of at least 4 characters.';
            errorBox.classList.add('visible');
        } else {
            alert('Enter valid credentials');
        }
        return;
    }

    userEmail = email;
    role = document.getElementById('r').value;

    if (role === 'Business') {
        const rawBiz = (document.getElementById('biz-name')?.value || '').trim();
        const fallbackName = email
            .split('@')[0]
            .replace(/[._-]+/g, ' ')
            .replace(/\b\w/g, (ch) => ch.toUpperCase()) + ' Eco Stays';
        const bizName = rawBiz || fallbackName;

        let existing = businesses.find((b) => b.name.toLowerCase() === bizName.toLowerCase());
        if (!existing) {
            const idx = businesses.length % places.length;
            existing = {
                id: 'biz-' + Date.now(),
                name: bizName,
                place: places[idx],
                category: serviceTypes[idx % 4],
                ownerEmail: email,
                specialties: ['Verified eco partner', 'Local sustainable experiences', 'Flexible check-in'],
                recommendation: `Explore ${places[idx]} early morning for peaceful views and authentic local cuisine.`,
                offers: [
                    {
                        id: 'off-' + Date.now(),
                        title: 'Welcome Traveler Special',
                        discount: '15% OFF',
                        price: 900 + idx * 75,
                        code: 'WANDR15',
                        validTill: '31 Jan',
                        active: true
                    }
                ]
            };
            businesses.unshift(existing);
            save();
        }
        activeBusinessId = existing.id;
        showToast(`Signed in as ${existing.name}`);
    } else {
        showToast(`Signed in to ${role} portal`);
    }

    view = role === 'Tourist' ? 'Explore' : role === 'Business' ? 'Dashboard' : 'Heatmap';
    render();
}

function signOut() {
    role = '';
    userEmail = '';
    activeBusinessId = '';
    editingOfferId = '';
    searchQuery = '';
    crowdFilter = 'All';
    serviceTab = 'All';
    stateFilter = 'All';
    heatFilter = 'All';
    chatHistory = [];
    isAiLoading = false;
    showToast('Signed out');
    login();
}

function renderBusinessShowcase() {
    const bizGrid = document.getElementById('biz-showcase-grid');
    const bizCountEl = document.getElementById('biz-count');
    if (!bizGrid) return;

    const q = searchQuery.trim().toLowerCase();
    const filteredBiz = businesses.filter((b) => {
        const matchesTab =
            serviceTab === 'All' ||
            serviceTab === 'Low Crowd' ||
            b.category === serviceTab;
        const placeMeta = placeDetails[b.place];
        const matchesState = stateFilter === 'All' || (placeMeta && placeMeta.state === stateFilter);
        const matchesQuery =
            !q ||
            b.name.toLowerCase().includes(q) ||
            b.place.toLowerCase().includes(q) ||
            b.category.toLowerCase().includes(q) ||
            b.specialties.some((s) => s.toLowerCase().includes(q)) ||
            b.offers.some((o) => o.active && o.title.toLowerCase().includes(q));
        return matchesTab && matchesState && matchesQuery;
    });

    if (bizCountEl) {
        bizCountEl.textContent = `${filteredBiz.length} businesses · ${getAllActiveOffersCount()} live offers`;
    }

    if (filteredBiz.length === 0) {
        bizGrid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;">No local business offers match "${esc(searchQuery)}".</div>`;
        return;
    }

    bizGrid.innerHTML = filteredBiz
        .map((biz) => {
            const activeOffers = biz.offers.filter((o) => o.active);
            const photo = getPlacePhoto(biz.place);
            const offersHtml = activeOffers.length
                ? activeOffers
                    .map(
                        (off) => `
                  <div class="biz-offer-row">
                    <div>
                      <strong>${esc(off.title)}</strong>
                      <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap; margin-top:4px;">
                        <span class="badge badge-low">${esc(off.discount)}</span>
                        <span class="promo-code">${esc(off.code)}</span>
                        <small class="muted">Valid till ${esc(off.validTill)}</small>
                      </div>
                    </div>
                    <div style="display:flex; align-items:center; gap:10px;">
                      <div class="price" style="font-size:15px;">₹${off.price}</div>
                      <button type="button" onclick="bookBusinessOffer('${esc(biz.id)}', '${esc(off.id)}')">Book offer</button>
                    </div>
                  </div>
                `
                    )
                    .join('')
                : `<div class="empty-state" style="padding:12px;">No active offers right now.</div>`;

            return `
          <article class="biz-card">
            <div class="card-media" style="height:145px;">
              <img class="card-photo" src="${photo}" alt="${esc(biz.place)}" loading="lazy">
              <div class="card-media-top">
                <span class="badge badge-low">${activeOffers.length} ${activeOffers.length === 1 ? 'Offer' : 'Offers'}</span>
              </div>
              <div class="card-media-title">
                <span class="card-service">${esc(biz.place)} • ${esc(biz.category)}</span>
                <h3>${esc(biz.name)}</h3>
              </div>
            </div>
            <div class="card-body">
              <div>
                <small class="muted" style="font-weight:700; text-transform:uppercase; letter-spacing:0.4px;">Featured Specialties</small>
                <div class="specialty-tags" style="margin-top:6px; margin-bottom:0;">
                  ${biz.specialties.map((s) => `<span class="specialty-tag">${esc(s)}</span>`).join('')}
                </div>
              </div>
              <div class="rec-box">
                <strong>Owner Recommendation:</strong> ${esc(biz.recommendation)}
              </div>
              <div class="list-stack">
                ${offersHtml}
              </div>
            </div>
          </article>
        `;
        })
        .join('');
}

function renderExploreCards() {
    const grid = document.getElementById('explore-grid');
    const countEl = document.getElementById('explore-count');
    if (!grid) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = places
        .map((p, i) => getPlaceData(p, i))
        .filter((item) => {
            const matchesQuery =
                !q ||
                item.name.toLowerCase().includes(q) ||
                item.service.toLowerCase().includes(q) ||
                item.state.toLowerCase().includes(q) ||
                item.summary.toLowerCase().includes(q);
            const matchesCrowd = crowdFilter === 'All' || item.crowd === crowdFilter;
            const matchesTab =
                serviceTab === 'All' ||
                (serviceTab === 'Low Crowd' ? item.crowd === 'Low' : item.service === serviceTab);
            const matchesState = stateFilter === 'All' || item.state === stateFilter;
            return matchesQuery && matchesCrowd && matchesTab && matchesState;
        });

    if (countEl) {
        countEl.textContent = `${filtered.length} of ${places.length} destinations`;
    }

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;">No destinations match "${esc(searchQuery)}". Try another keyword or crowd filter.</div>`;
    } else {
        grid.innerHTML = filtered
            .map((item) => {
                const localBiz = businesses.filter((b) => b.place === item.name);
                const bizOffers = localBiz.reduce((sum, b) => sum + b.offers.filter((o) => o.active).length, 0);
                const bizLine = localBiz.length
                    ? `<div class="card-biz-pill"><strong>${esc(localBiz[0].name)}</strong>${localBiz.length > 1 ? ` +${localBiz.length - 1} more` : ''} • ${bizOffers} live ${bizOffers === 1 ? 'offer' : 'offers'}</div>`
                    : '';
                return `
        <article class="card">
          <div class="card-media">
            <img class="card-photo" src="${item.photo}" alt="${esc(item.name)}" loading="lazy">
            <div class="card-media-top">
              <span class="badge ${crowdClass(item.crowd)}">${item.crowd} Crowd</span>
            </div>
            <div class="card-media-title">
              <span class="card-service">${item.service}</span>
              <h3>${item.name}</h3>
            </div>
          </div>
          <div class="card-body">
            <div class="place-meta">
              <span>${esc(item.state)}</span>
              <span>Best: ${esc(item.bestTime)}</span>
            </div>
            <p class="place-desc">${esc(item.summary)}</p>
            ${bizLine}
            <div class="metrics">
              <div class="metric-row">
                <span>Eco</span>
                <div class="meter"><div class="meter-fill" style="width:${item.eco}%"></div></div>
                <strong>${item.eco}/100</strong>
              </div>
              <div class="metric-row">
                <span>Trust</span>
                <div class="meter"><div class="meter-fill trust" style="width:${item.trust}%"></div></div>
                <strong>${item.trust}/100</strong>
              </div>
            </div>
            <div class="card-footer">
              <div class="price">₹${item.price}<span>per service</span></div>
              <button type="button" onclick="book(${item.index})">Book now</button>
            </div>
          </div>
        </article>
      `;
            })
            .join('');
    }

    renderBusinessShowcase();
}

function setCrowdFilter(level) {
    crowdFilter = level;
    document.querySelectorAll('.explore-filter').forEach((btnEl) => {
        btnEl.classList.toggle('active', btnEl.dataset.filter === level);
    });
    renderExploreCards();
}

function setHeatFilter(level) {
    heatFilter = level;
    render();
}

function render() {
    updateHeaderMeta();
    renderHero();

    const allowedTabs = ['Explore', 'Planner', 'Assistant', 'Dashboard', 'Heatmap'].filter((x) =>
        role === 'Tourist'
            ? ['Explore', 'Planner', 'Assistant'].includes(x)
            : role === 'Business'
                ? x === 'Dashboard'
                : x === 'Heatmap'
    );

    const navButtons = allowedTabs
        .map(
            (x) =>
                `<button type="button" class="nav-tab ${view === x ? 'active' : ''}" onclick="view='${x}';render()">${x}</button>`
        )
        .join('');

    const identityLabel =
        role === 'Business'
            ? `${getActiveBusiness().name} • ${userEmail}`
            : userEmail || role + ' portal';

    app.innerHTML = `
    <div class="portal-bar">
      <nav class="portal-nav" aria-label="Portal navigation">
        ${navButtons}
      </nav>
      <div class="portal-actions">
        <span class="role-badge">${esc(identityLabel)}</span>
        <button type="button" class="btn-ghost" onclick="signOut()">Sign out</button>
      </div>
    </div>
    <div id="content"></div>
  `;

    const c = document.querySelector('#content');

    if (view === 'Explore') {
        const bookingsHtml =
            bookings.length > 0
                ? `<div class="list-stack">
            ${bookings
                    .map(
                        (b, idx) => `
                  <div class="list-item">
                    <span>${esc(b)}</span>
                    <button type="button" class="btn-danger" onclick="removeBooking(${idx})">Cancel</button>
                  </div>
                `
                    )
                    .join('')}
          </div>`
                : `<div class="empty-state">No bookings yet. Choose any destination card above to book a local service.</div>`;

        c.innerHTML = `
      <section class="panel">
        <div class="panel-header">
          <div>
            <h2>Local Business Partners &amp; Offers</h2>
            <p class="muted">Verified local businesses, featured specialties, owner recommendations, and live deals</p>
          </div>
          <span id="biz-count" class="role-badge"></span>
        </div>

        <div id="biz-showcase-grid" class="biz-showcase-grid"></div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h2>Explore destinations</h2>
            <p class="muted">Compare eco ratings, local trust scores, and live crowd status</p>
          </div>
          <span id="explore-count" class="role-badge"></span>
        </div>

        <div id="explore-grid" class="grid"></div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h3>Your bookings (${bookings.length})</h3>
            <p class="muted">Saved locally in your browser</p>
          </div>
          ${bookings.length ? `<button type="button" class="btn-ghost" onclick="clearBookings()">Clear all</button>` : ''}
        </div>
        ${bookingsHtml}
      </section>
    `;

        renderExploreCards();
    }

    if (view === 'Planner') {
        c.innerHTML = `
      <section class="panel">
        <div class="panel-header">
          <div>
            <h2>Budget-fit itinerary</h2>
            <p class="muted">Generate an eco-conscious day-by-day route tailored to your budget</p>
          </div>
        </div>

        <div class="form-grid">
          <div class="field-group">
            <label for="budget">Total budget (₹)</label>
            <input id="budget" type="number" min="500" step="500" value="5000">
          </div>
          <div class="field-group">
            <label for="days">Trip duration (1–10 days)</label>
            <input id="days" type="number" min="1" max="10" value="3">
          </div>
          <div class="field-group">
            <label for="interest">Primary interest</label>
            <input id="interest" value="nature" placeholder="e.g., nature, heritage, hills">
          </div>
          <div>
            <button type="button" style="width:100%;" onclick="plan()">Generate plan</button>
          </div>
        </div>

        <div id="result"></div>
      </section>
    `;
        plan();
    }

    if (view === 'Assistant') {
        c.innerHTML = `
      <section class="panel">
        <div class="panel-header">
          <div>
            <h2>WANDR assistant</h2>
            <p class="muted">Personalized South India travel guidance, eco stays, and route tips</p>
          </div>
          <div>
            ${chatHistory.length ? `<button type="button" class="btn-ghost" onclick="clearChat()">Clear chat</button>` : ''}
          </div>
        </div>

        <div class="assistant-box">
          <div id="chat-feed" class="chat-feed"></div>

          <div class="quick-prompts">
            <button type="button" class="chip-btn" onclick="quickAsk('Suggest low-crowd destinations for this weekend')">Low-crowd destinations</button>
            <button type="button" class="chip-btn" onclick="quickAsk('Best eco-friendly stays under ₹1500')">Eco stays under ₹1500</button>
            <button type="button" class="chip-btn" onclick="quickAsk('Plan a relaxing 3-day hill station trip')">3-day hill trip</button>
          </div>

          <div class="form-grid" style="margin-bottom:0;">
            <div class="field-group">
              <label for="lang">Reply language</label>
              <select id="lang" onchange="lang=this.value">
                ${['English', 'Tamil', 'Hindi', 'Malayalam', 'Telugu', 'Kannada']
                .map((l) => `<option value="${l}" ${lang === l ? 'selected' : ''}>${l}</option>`)
                .join('')}
              </select>
            </div>
            <div class="field-group" style="grid-column: span 2;">
              <label for="q">Ask anything about South India travel</label>
              <input id="q" placeholder="Ask about destinations, crowd levels, stays, or itineraries...">
            </div>
            <div>
              <button id="ask-btn" type="button" style="width:100%;" onclick="answer()" ${isAiLoading ? 'disabled' : ''}>
                ${isAiLoading ? 'Thinking...' : 'Send'}
              </button>
            </div>
          </div>
        </div>
      </section>
    `;

        renderChatFeed();

        document.getElementById('q').addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !isAiLoading) answer();
        });
    }

    if (view === 'Dashboard') {
        const biz = getActiveBusiness();
        const bizPhoto = getPlacePhoto(biz.place);
        const activeOfferCount = biz.offers.filter((o) => o.active).length;
        const bizBookings = bookings.filter(
            (b) => b.toLowerCase().includes(biz.name.toLowerCase()) || b.toLowerCase().includes(biz.place.toLowerCase())
        );

        const forecastPlaces = places.slice(0, 10);
        const trendTags = ['Peak +22%', 'Eco Rising', 'High Demand', 'Weekend Surge', 'Steady +9%'];
        const forecastRows = forecastPlaces
            .map((p, i) => {
                const demand = 54 + ((i * 7) % 41);
                const suggestedPrice = 1050 + i * 95;
                const hasOffer = biz.offers.some((o) => o.title.toLowerCase().includes(p.toLowerCase()) || (o.place && o.place === p));
                const photo = getPlacePhoto(p);
                return `
          <div class="list-item">
            <div class="timeline-left" style="flex:1; min-width:220px;">
              <img class="timeline-thumb" src="${photo}" alt="${esc(p)}" loading="lazy">
              <div style="flex:1;">
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                  <strong>${p}</strong>
                  <span class="badge badge-low">${trendTags[i % trendTags.length]}</span>
                </div>
                <div class="metric-row" style="margin-top:6px; grid-template-columns: 64px 1fr 48px;">
                  <span>Demand</span>
                  <div class="meter"><div class="meter-fill demand" style="width:${demand}%"></div></div>
                  <strong>${demand}%</strong>
                </div>
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:12px;">
              <div class="price" style="font-size:16px;">₹${suggestedPrice}<span>suggested</span></div>
              <button type="button" class="${hasOffer ? 'btn-secondary' : ''}" onclick="createOffer('${p}', ${suggestedPrice})">
                ${hasOffer ? 'Offer added ✓' : 'Launch offer'}
              </button>
            </div>
          </div>
        `;
            })
            .join('');

        const offersHtml = biz.offers.length
            ? `<div class="offer-grid">
          ${biz.offers
                .map((off) => {
                    if (editingOfferId === off.id) {
                        return `
                  <div class="offer-card">
                    <div class="field-group">
                      <label>Offer title</label>
                      <input id="edit-off-title" value="${esc(off.title)}">
                    </div>
                    <div class="form-grid" style="grid-template-columns: 1fr 1fr; gap:8px; margin-bottom:0;">
                      <div class="field-group">
                        <label>Discount label</label>
                        <input id="edit-off-discount" value="${esc(off.discount)}">
                      </div>
                      <div class="field-group">
                        <label>Price (₹)</label>
                        <input id="edit-off-price" type="number" min="100" value="${off.price}">
                      </div>
                      <div class="field-group">
                        <label>Promo code</label>
                        <input id="edit-off-code" value="${esc(off.code)}">
                      </div>
                      <div class="field-group">
                        <label>Valid till</label>
                        <input id="edit-off-valid" value="${esc(off.validTill)}">
                      </div>
                    </div>
                    <div style="display:flex; gap:8px; margin-top:6px;">
                      <button type="button" onclick="saveEditOffer('${esc(off.id)}')">Save</button>
                      <button type="button" class="btn-ghost" onclick="cancelEditOffer()">Cancel</button>
                    </div>
                  </div>
                `;
                    }
                    return `
                <div class="offer-card ${off.active ? '' : 'paused'}">
                  <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                    <strong>${esc(off.title)}</strong>
                    <span class="badge ${off.active ? 'badge-low' : 'badge-moderate'}">${off.active ? 'Active' : 'Paused'}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <span class="badge badge-low">${esc(off.discount)}</span>
                    <span class="promo-code">${esc(off.code)}</span>
                    <small class="muted">Valid till ${esc(off.validTill)}</small>
                  </div>
                  <div class="price">₹${off.price}<span>tourist offer price</span></div>
                  <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:auto;">
                    <button type="button" class="btn-secondary" onclick="startEditOffer('${esc(off.id)}')">Edit</button>
                    <button type="button" class="btn-ghost" onclick="toggleOfferActive('${esc(off.id)}')">${off.active ? 'Pause' : 'Activate'}</button>
                    <button type="button" class="btn-danger" onclick="deleteOffer('${esc(off.id)}')">Delete</button>
                  </div>
                </div>
              `;
                })
                .join('')}
        </div>`
            : `<div class="empty-state">No offers added yet. Create one below so tourists see it under ${esc(biz.name)}.</div>`;

        c.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Active Business</div>
          <div class="kpi-value" style="font-size:20px;">${esc(biz.name)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Featured Specialties</div>
          <div class="kpi-value">${biz.specialties.length}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Live Offers</div>
          <div class="kpi-value">${activeOfferCount}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Matching Bookings</div>
          <div class="kpi-value">${bizBookings.length}</div>
        </div>
      </div>

      <section class="panel">
        <div class="panel-header">
          <div class="timeline-left">
            <img class="timeline-thumb" src="${bizPhoto}" alt="${esc(biz.place)}">
            <div>
              <h2>Business profile &amp; visibility</h2>
              <p class="muted">Shown directly to tourists under <strong>${esc(biz.name)}</strong></p>
            </div>
          </div>
        </div>

        <div class="form-grid" style="margin-bottom:0;">
          <div class="field-group">
            <label for="edit-biz-name">Business name</label>
            <input id="edit-biz-name" value="${esc(biz.name)}">
          </div>
          <div class="field-group">
            <label for="edit-biz-place">Destination</label>
            <select id="edit-biz-place">
              ${places.map((p) => `<option value="${p}" ${biz.place === p ? 'selected' : ''}>${p}</option>`).join('')}
            </select>
          </div>
          <div class="field-group">
            <label for="edit-biz-cat">Service category</label>
            <select id="edit-biz-cat">
              ${serviceTypes.map((s) => `<option value="${s}" ${biz.category === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </div>
          <div>
            <button type="button" style="width:100%;" onclick="saveBizProfile()">Save profile</button>
          </div>
        </div>
      </section>

      <div class="split-grid">
        <section class="panel" style="margin-bottom:0;">
          <div class="panel-header">
            <div>
              <h3>Featured specialties</h3>
              <p class="muted">Highlights shown on your Tourist portal card</p>
            </div>
          </div>

          <div class="specialty-tags">
            ${biz.specialties
                .map(
                    (s, idx) => `
                  <span class="specialty-tag">
                    ${esc(s)}
                    <button type="button" class="tag-remove" title="Remove" onclick="removeSpecialty(${idx})">×</button>
                  </span>
                `
                )
                .join('')}
          </div>

          <div class="inline-add-row">
            <input id="new-specialty" placeholder="Add specialty (e.g., Organic estate meals)">
            <button type="button" onclick="addSpecialty()">Add specialty</button>
          </div>
        </section>

        <section class="panel" style="margin-bottom:0;">
          <div class="panel-header">
            <div>
              <h3>Owner recommendation</h3>
              <p class="muted">Local insider tip displayed to travelers</p>
            </div>
          </div>

          <div class="field-group">
            <textarea id="edit-biz-rec" placeholder="Share a local recommendation for visitors...">${esc(biz.recommendation)}</textarea>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-top:10px; flex-wrap:wrap;">
            <small class="muted">Updates live in Tourist Explore view</small>
            <button type="button" onclick="saveBizRecommendation()">Save recommendation</button>
          </div>
        </section>
      </div>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h2>Promotional offers</h2>
            <p class="muted">Tourists see all active offers alongside <strong>${esc(biz.name)}</strong></p>
          </div>
        </div>

        ${offersHtml}

        <div style="margin-top:18px; padding-top:16px; border-top:1px solid var(--border);">
          <h3>Add new offer</h3>
          <div class="form-grid" style="margin-top:10px; margin-bottom:0;">
            <div class="field-group">
              <label for="new-offer-title">Offer title</label>
              <input id="new-offer-title" placeholder="e.g., Weekend Eco Retreat">
            </div>
            <div class="field-group">
              <label for="new-offer-discount">Discount badge</label>
              <input id="new-offer-discount" value="20% OFF" placeholder="e.g., 20% OFF">
            </div>
            <div class="field-group">
              <label for="new-offer-price">Offer price (₹)</label>
              <input id="new-offer-price" type="number" min="100" value="1200">
            </div>
            <div class="field-group">
              <label for="new-offer-code">Promo code</label>
              <input id="new-offer-code" value="ECO20" placeholder="e.g., ECO20">
            </div>
            <div class="field-group">
              <label for="new-offer-valid">Valid till</label>
              <input id="new-offer-valid" value="31 Jan" placeholder="e.g., 31 Jan">
            </div>
            <div>
              <button type="button" style="width:100%;" onclick="addBizOffer()">Add offer</button>
            </div>
          </div>
        </div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h2>30–90 day demand forecast</h2>
            <p class="muted">Sample demand insights across 10 destinations · One-click offer launch</p>
          </div>
        </div>
        <div class="list-stack">${forecastRows}</div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h3>Customer bookings (${bookings.length})</h3>
            <p class="muted">Live feed from tourist reservations</p>
          </div>
        </div>
        ${bookings.length
                ? `<div class="list-stack">${bookings.map((b) => `<div class="list-item"><span>${esc(b)}</span><span class="badge badge-low">Confirmed</span></div>`).join('')}</div>`
                : `<div class="empty-state">No customer bookings recorded yet.</div>`
            }
      </section>
    `;
    }

    if (view === 'Heatmap') {
        const allData = places.map((p, i) => getPlaceData(p, i));
        const lowCount = allData.filter((d) => d.crowd === 'Low').length;
        const modCount = allData.filter((d) => d.crowd === 'Moderate').length;
        const highCount = allData.filter((d) => d.crowd === 'High').length;
        const visibleTiles =
            heatFilter === 'All' ? allData : allData.filter((d) => d.crowd === heatFilter);

        c.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Low Crowd Zones</div>
          <div class="kpi-value" style="color:var(--crowd-low-fg);">${lowCount}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Moderate Zones</div>
          <div class="kpi-value" style="color:var(--crowd-mod-fg);">${modCount}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">High Density Zones</div>
          <div class="kpi-value" style="color:var(--crowd-high-fg);">${highCount}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Alerts Dispatched</div>
          <div class="kpi-value">${alerts.length}</div>
        </div>
      </div>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h2>Tourism board heatmap</h2>
            <p class="muted">Monitor real-time tourist flow and dispatch crowd diversion alerts</p>
          </div>
          <div class="filter-pills">
            ${['All', 'Low', 'Moderate', 'High']
                .map(
                    (lvl) =>
                        `<button type="button" class="filter-pill ${heatFilter === lvl ? 'active' : ''}" onclick="setHeatFilter('${lvl}')">${lvl}</button>`
                )
                .join('')}
          </div>
        </div>

        <div class="heatmap-grid">
          ${visibleTiles
                .map(
                    (item) => `
                <div class="heat-tile ${item.crowd.toLowerCase()}">
                  <img class="heat-photo" src="${item.photo}" alt="${esc(item.name)}" loading="lazy">
                  <div class="heat-top">
                    <strong>${item.name}</strong>
                    <span class="badge ${crowdClass(item.crowd)}">${item.crowd}</span>
                  </div>
                  <small class="muted">${esc(item.state)} · Eco ${item.eco}/100 · Trust ${item.trust}/100</small>
                  <button type="button" class="btn-secondary" onclick="send(${item.index})">Send diversion alert</button>
                </div>
              `
                )
                .join('')}
        </div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h3>Dispatched alerts (${alerts.length})</h3>
            <p class="muted">Active advisories sent to travelers</p>
          </div>
          ${alerts.length ? `<button type="button" class="btn-ghost" onclick="clearAlerts()">Clear alerts</button>` : ''}
        </div>
        ${alerts.length
                ? `<div class="list-stack">${alerts.map((a) => `<div class="list-item"><span>${a}</span><span class="badge badge-moderate">Active</span></div>`).join('')}</div>`
                : `<div class="empty-state">No diversion alerts dispatched yet.</div>`
            }
      </section>
    `;
    }
}

function book(i) {
    const item = getPlaceData(places[i], i);
    const entry = `${item.name} — ${item.service} booked (₹${item.price})`;
    bookings.push(entry);
    save();
    showToast(`Booked ${item.name} (${item.service})`);
    render();
}

function removeBooking(idx) {
    const removed = bookings.splice(idx, 1);
    save();
    showToast(`Cancelled: ${removed[0]}`);
    render();
}

function clearBookings() {
    bookings = [];
    save();
    showToast('All bookings cleared');
    render();
}

function bookBusinessOffer(bizId, offerId) {
    const biz = businesses.find((b) => b.id === bizId);
    const off = biz?.offers.find((o) => o.id === offerId);
    if (!biz || !off) return;
    bookings.unshift(`${biz.place} — ${biz.name} (${off.title} · ₹${off.price})`);
    save();
    showToast(`Booked ${off.title} with ${biz.name}`);
    render();
}

function saveBizProfile() {
    const biz = getActiveBusiness();
    const newName = (document.getElementById('edit-biz-name')?.value || '').trim();
    const newPlace = document.getElementById('edit-biz-place')?.value || biz.place;
    const newCat = document.getElementById('edit-biz-cat')?.value || biz.category;
    if (!newName) {
        showToast('Business name cannot be empty');
        return;
    }
    biz.name = newName;
    biz.place = newPlace;
    biz.category = newCat;
    save();
    showToast('Business profile updated');
    render();
}

function addSpecialty() {
    const biz = getActiveBusiness();
    const input = document.getElementById('new-specialty');
    const val = (input?.value || '').trim();
    if (!val) {
        showToast('Enter a specialty to add');
        return;
    }
    biz.specialties.push(val);
    save();
    showToast('Specialty added');
    render();
}

function removeSpecialty(idx) {
    const biz = getActiveBusiness();
    biz.specialties.splice(idx, 1);
    save();
    showToast('Specialty removed');
    render();
}

function saveBizRecommendation() {
    const biz = getActiveBusiness();
    const val = (document.getElementById('edit-biz-rec')?.value || '').trim();
    if (!val) {
        showToast('Recommendation cannot be empty');
        return;
    }
    biz.recommendation = val;
    save();
    showToast('Recommendation updated');
    render();
}

function addBizOffer() {
    const biz = getActiveBusiness();
    const title = (document.getElementById('new-offer-title')?.value || '').trim();
    const discount = (document.getElementById('new-offer-discount')?.value || '15% OFF').trim();
    const price = Math.max(100, +document.getElementById('new-offer-price')?.value || 1000);
    const code = (document.getElementById('new-offer-code')?.value || 'WANDR').trim().toUpperCase();
    const validTill = (document.getElementById('new-offer-valid')?.value || '31 Jan').trim();

    if (!title) {
        showToast('Enter an offer title');
        return;
    }

    biz.offers.unshift({
        id: 'off-' + Date.now(),
        title,
        discount,
        price,
        code,
        validTill,
        active: true
    });
    save();
    showToast(`Offer "${title}" added to ${biz.name}`);
    render();
}

function startEditOffer(offerId) {
    editingOfferId = offerId;
    render();
}

function cancelEditOffer() {
    editingOfferId = '';
    render();
}

function saveEditOffer(offerId) {
    const biz = getActiveBusiness();
    const off = biz.offers.find((o) => o.id === offerId);
    if (!off) return;

    const title = (document.getElementById('edit-off-title')?.value || '').trim();
    const discount = (document.getElementById('edit-off-discount')?.value || '').trim();
    const price = Math.max(100, +document.getElementById('edit-off-price')?.value || off.price);
    const code = (document.getElementById('edit-off-code')?.value || '').trim().toUpperCase();
    const validTill = (document.getElementById('edit-off-valid')?.value || '').trim();

    if (!title) {
        showToast('Offer title cannot be empty');
        return;
    }

    off.title = title;
    off.discount = discount || off.discount;
    off.price = price;
    off.code = code || off.code;
    off.validTill = validTill || off.validTill;
    editingOfferId = '';
    save();
    showToast('Offer updated');
    render();
}

function toggleOfferActive(offerId) {
    const biz = getActiveBusiness();
    const off = biz.offers.find((o) => o.id === offerId);
    if (!off) return;
    off.active = !off.active;
    save();
    showToast(off.active ? 'Offer activated' : 'Offer paused');
    render();
}

function deleteOffer(offerId) {
    const biz = getActiveBusiness();
    biz.offers = biz.offers.filter((o) => o.id !== offerId);
    if (editingOfferId === offerId) editingOfferId = '';
    save();
    showToast('Offer deleted');
    render();
}

function createOffer(place, price) {
    const biz = getActiveBusiness();
    const title = `${place} Seasonal Eco Offer`;
    const exists = biz.offers.some((o) => o.title.toLowerCase() === title.toLowerCase());
    if (!exists) {
        biz.offers.unshift({
            id: 'off-' + Date.now(),
            place,
            title,
            discount: '15% OFF',
            price,
            code: place.slice(0, 5).toUpperCase() + '15',
            validTill: '28 Feb',
            active: true
        });
        save();
        showToast(`Offer launched for ${place} under ${biz.name}`);
        render();
    } else {
        showToast(`Offer already added for ${place}`);
    }
}

function plan() {
    const n = Math.max(1, Math.min(10, +document.getElementById('days').value || 1));
    const b = Math.max(0, +document.getElementById('budget').value || 0);
    const interest = esc((document.getElementById('interest').value || 'nature').trim());
    const daily = Math.floor(b / n);
    const stops = places.slice(0, n);
    const resultEl = document.getElementById('result');

    resultEl.innerHTML = `
    <div class="itinerary-summary">
      <div>
        <strong>${n}-day ${interest} itinerary</strong>
        <p class="muted">${stops.join(' → ')}</p>
      </div>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <span class="badge badge-low">Eco score 82/100</span>
        <span class="role-badge">Total ₹${b} · ₹${daily}/day</span>
      </div>
    </div>
    <div class="timeline">
        ${stops
            .map((stop, idx) => {
                const d = getPlaceData(stop, idx);
                return `
            <div class="timeline-day">
              <div class="timeline-left">
                <img class="timeline-thumb" src="${d.photo}" alt="${esc(stop)}" loading="lazy">
                <div>
                  <strong>Day ${idx + 1}: ${stop} (${esc(d.state)})</strong>
                  <p class="muted">Focus: ${interest} • ${d.service} · Best: ${esc(d.bestTime)} · ${esc(d.summary)}</p>
                </div>
              </div>
              <span class="role-badge">~₹${daily}</span>
            </div>
          `;
            })
            .join('')}
    </div>
  `;
}

function clearChat() {
    chatHistory = [];
    render();
}

function formatMessageText(text) {
    const cleaned = String(text)
        .replace(/^\|[\s:-]+\|.*$/gm, '')
        .replace(/^\s*[-*_]{3,}\s*$/gm, '');

    return esc(cleaned)
        .replace(/^#{1,6}\s+(.+)$/gm, '<strong>$1</strong>')
        .replace(/^\s*[-*]\s+/gm, '• ')
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n{3,}/g, '\n\n')
        .replace(/\n/g, '<br>');
}

function renderChatFeed() {
    const feed = document.getElementById('chat-feed');
    if (!feed) return;

    if (chatHistory.length === 0 && !isAiLoading) {
        feed.innerHTML = `
      <div class="empty-state" style="margin:auto;">
        Ask me about destinations, low-crowd spots, eco stays, or budget plans across South India.
      </div>
    `;
        return;
    }

    const bubbles = chatHistory
        .map((msg) => {
            if (msg.role === 'user') {
                return `<div class="chat-msg user">${formatMessageText(msg.text)}</div>`;
            }
            return `
        <div class="chat-msg model">
          <div class="chat-meta">
            <strong>WANDR Assistant</strong>
            <span class="badge badge-low">${esc(msg.lang)}</span>
          </div>
          <div>${formatMessageText(msg.text)}</div>
        </div>
      `;
        })
        .join('');

    const loadingBubble = isAiLoading
        ? `<div class="chat-msg model"><span class="muted">WANDR Assistant is replying...</span></div>`
        : '';

    feed.innerHTML = bubbles + loadingBubble;
    feed.scrollTop = feed.scrollHeight;
}

function quickAsk(text) {
    const qEl = document.getElementById('q');
    if (qEl && !isAiLoading) {
        qEl.value = text;
        answer();
    }
}

function getFallbackReply(question) {
    const q = question.toLowerCase().trim();

    if (/^(hi+|hello+|hey+|hlo+|good\s*(morning|afternoon|evening)|how are you)[!?. ]*$/i.test(q)) {
        return 'Hello! I am your WANDR travel assistant. Ask me about any of our 50 South India destinations, low-crowd spots, eco stays, local business offers, or trip budgets.';
    }

    const matchedPlaceIndex = places.findIndex((p) => q.includes(p.toLowerCase()));
    if (matchedPlaceIndex !== -1) {
        const d = getPlaceData(places[matchedPlaceIndex], matchedPlaceIndex);
        const localBiz = businesses.filter((b) => b.place.toLowerCase() === d.name.toLowerCase());
        const bizInfo = localBiz.length
            ? localBiz
                  .map((b) => {
                      const active = b.offers.filter((o) => o.active);
                      const offerStr = active.length
                          ? active.map((o) => `${o.title} (${o.discount}, ₹${o.price}, code ${o.code})`).join('; ')
                          : 'Standard bookings available';
                      return `\n• Partner: **${b.name}** (${b.category}) — ${b.recommendation}\n• Offers: ${offerStr}`;
                  })
                  .join('')
            : '';

        return `**${d.name}** (${d.state}) — Best time: ${d.bestTime}\n• ${d.summary}\n• Service: ${d.service} · Crowd: ${d.crowd} · Eco ${d.eco}/100 · Trust ${d.trust}/100 · From ₹${d.price}${bizInfo}`;
    }

    const allData = places.map((p, i) => getPlaceData(p, i));

    const matchedState = ['Tamil Nadu', 'Kerala', 'Karnataka', 'Andhra Pradesh', 'Puducherry'].find((st) =>
        q.includes(st.toLowerCase())
    );
    if (matchedState) {
        const stateSpots = allData
            .filter((d) => d.state === matchedState)
            .slice(0, 6)
            .map((d) => `• **${d.name}**: ${d.summary} (${d.crowd} crowd · From ₹${d.price})`)
            .join('\n');
        return `**Top Destinations in ${matchedState}:**\n${stateSpots}`;
    }

    if (q.includes('booking')) {
        return bookings.length
            ? `**Your Current Bookings:**\n${bookings.map((b) => `• ${b}`).join('\n')}`
            : 'You do not have any bookings yet. Open the **Explore** tab to book a destination or local business offer.';
    }

    if (q.includes('offer') || q.includes('deal') || q.includes('business')) {
        const activeBiz = businesses
            .filter((b) => b.offers.some((o) => o.active))
            .slice(0, 5)
            .map((b) => {
                const off = b.offers.find((o) => o.active);
                return `• **${b.name}** (${b.place}): ${off.title} — ₹${off.price} (Code: ${off.code})`;
            })
            .join('\n');
        if (activeBiz) return `**Live Local Business Offers:**\n${activeBiz}`;
    }

    if (q.includes('stay') || q.includes('1500') || q.includes('budget') || q.includes('cheap')) {
        const budgetSpots = allData
            .filter((d) => d.price <= 1500)
            .slice(0, 5)
            .map((d) => `• **${d.name}** (${d.state}): ${d.service} — ₹${d.price} (${d.crowd} crowd, Eco ${d.eco}/100)`)
            .join('\n');
        return `**Budget-Friendly Eco Stays & Services (Under ₹1500):**\n${budgetSpots}`;
    }

    if (q.includes('3-day') || q.includes('plan') || q.includes('trip') || q.includes('itinerary')) {
        return 'A relaxing 3-day eco route of **Ooty → Valparai → Munnar** offers cool tea valleys and low-to-moderate crowds within ₹5,000 (~₹1,666/day). Switch to the **Planner** tab to customize days and budget.';
    }

    const topicMatches = allData
        .filter((d) =>
            q
                .split(/\s+/)
                .some((word) => word.length > 3 && (d.summary.toLowerCase().includes(word) || d.service.toLowerCase().includes(word)))
        )
        .slice(0, 5);
    if (topicMatches.length) {
        return `**Matching WANDR Destinations:**\n${topicMatches
            .map((d) => `• **${d.name}** (${d.state}): ${d.summary} (${d.crowd} crowd · From ₹${d.price})`)
            .join('\n')}`;
    }

    const isTravelQuery =
        /travel|trip|tour|place|visit|stay|hotel|homestay|guide|cab|crowd|eco|budget|plan|itinerary|hill|beach|temple|waterfall|wildlife|forest|fort|south india|destination|suggest|recommend/i.test(
            q
        );

    if (isTravelQuery) {
        const lowCrowdSpots = allData
            .filter((d) => d.crowd === 'Low')
            .slice(0, 8)
            .map((d) => d.name)
            .join(', ');
        return `Suggested low-crowd destinations across South India: **${lowCrowdSpots}**. Ask me about any specific destination (like Munnar, Hampi, Alleppey, or Coorg) or check the **Planner** tab for a day-by-day budget breakdown.`;
    }

    return 'The public AI service is briefly busy (rate-limited to 1 request every 45s without a Groq key/proxy). Please wait a few seconds and send your question again.';
}

function buildAppContext(selectedLang, question = '') {
    const q = question.toLowerCase();
    const compactPlaces = places
        .map((p, i) => {
            const d = getPlaceData(p, i);
            return `${d.name} (${d.state}, ${d.crowd} crowd, Eco ${d.eco}, ₹${d.price})`;
        })
        .join(', ');

    const matchedPlaces = places
        .map((p, i) => getPlaceData(p, i))
        .filter((d) => q.includes(d.name.toLowerCase()) || q.includes(d.state.toLowerCase()))
        .slice(0, 4)
        .map((d) => `${d.name} [${d.state}, Best: ${d.bestTime}, ${d.service}, Crowd: ${d.crowd}, Eco: ${d.eco}/100, Trust: ${d.trust}/100, Price: ₹${d.price}]: ${d.summary}`)
        .join(' | ');

    const businessSummary = businesses
        .slice(0, 10)
        .map((b) => {
            const activeOffers = b.offers
                .filter((o) => o.active)
                .map((o) => `${o.title} (${o.discount}, ₹${o.price}, code ${o.code})`)
                .join(', ');
            return `${b.name} (${b.place}, ${b.category}) — Tip: ${b.recommendation}; Offers: ${activeOffers || 'None'}`;
        })
        .join(' | ');

    return `You are WANDR Assistant, a smart, friendly AI assistant inside the WANDR web app.
Answer ANY question the user asks—whether general conversation, general knowledge, advice, or travel planning—directly, accurately, and naturally in ${selectedLang}.
Never mention external AI APIs, keys, or backend services.
Use concise paragraphs and bullet points (•), avoiding markdown # headings or wide tables.
Whenever the user asks about South India travel, destinations, prices (₹), crowd levels, or offers, use the live WANDR app data below.
${matchedPlaces ? `\nMatched Destination Details: ${matchedPlaces}` : ''}
All 50 Destinations: ${compactPlaces}
Local Business Partners & Offers: ${businessSummary}
User Bookings: ${bookings.length ? bookings.join(', ') : 'None yet'}`;
}

async function callProxyAi(messages) {
    const response = await fetch(AI_PROXY_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ messages })
    });

    const data = await response.json();
    if (!response.ok) {
        throw new Error(data?.error?.message || `HTTP ${response.status}`);
    }

    return (data?.choices?.[0]?.message?.content || data?.reply || '').trim();
}

async function callGroq(messages, model, apiKey) {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model,
            messages,
            temperature: 0.7,
            max_tokens: 1500
        })
    });

    const data = await response.json();
    if (!response.ok) {
        throw new Error(data?.error?.message || `HTTP ${response.status}`);
    }

    return (data?.choices?.[0]?.message?.content || '').trim();
}

async function callPublicAi(messages) {
    const response = await fetch('https://text.pollinations.ai/openai', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: 'openai',
            messages
        })
    });

    const data = await response.json();
    if (!response.ok) {
        throw new Error(data?.error?.message || `HTTP ${response.status}`);
    }

    return (data?.choices?.[0]?.message?.content || '').trim();
}

async function answer() {
    const qEl = document.getElementById('q');
    const askBtn = document.getElementById('ask-btn');
    const selectedLang = document.getElementById('lang')?.value || lang;
    const question = (qEl?.value || '').trim();

    if (!question || isAiLoading) return;

    chatHistory.push({ role: 'user', text: question });
    if (qEl) qEl.value = '';

    isAiLoading = true;
    if (askBtn) {
        askBtn.disabled = true;
        askBtn.textContent = 'Thinking...';
    }
    renderChatFeed();

    try {
        const messages = [
            { role: 'system', content: buildAppContext(selectedLang, question) },
            ...chatHistory.map((m) => ({
                role: m.role === 'model' ? 'assistant' : 'user',
                content: m.text
            }))
        ];

        let replyText = '';
        const apiKey = getGroqKey();

        if (AI_PROXY_URL) {
            replyText = await callProxyAi(messages);
        }

        if (!replyText && apiKey) {
            const modelsToTry = ['openai/gpt-oss-120b', 'openai/gpt-oss-20b', 'qwen/qwen3.8-27b'];
            for (const model of modelsToTry) {
                try {
                    replyText = await callGroq(messages, model, apiKey);
                    if (replyText) break;
                } catch (modelErr) {
                    console.warn(`Model ${model} failed:`, modelErr);
                }
            }
        }

        if (!replyText) {
            replyText = await callPublicAi(messages);
        }

        if (!replyText) {
            throw new Error('Empty response from assistant service');
        }

        chatHistory.push({
            role: 'model',
            text: replyText,
            lang: selectedLang
        });
    } catch (err) {
        console.error('Assistant request error:', err);
        chatHistory.push({
            role: 'model',
            text: getFallbackReply(question),
            lang: selectedLang
        });
    } finally {
        isAiLoading = false;
        if (askBtn) {
            askBtn.disabled = false;
            askBtn.textContent = 'Send';
        }
        renderChatFeed();
    }
}

function send(i) {
    alerts.push(`Diversion alert issued for ${places[i]} (${crowdLevels[i % 3]} crowd)`);
    save();
    showToast(`Diversion alert sent for ${places[i]}`);
    render();
}

function clearAlerts() {
    alerts = [];
    save();
    showToast('Alerts cleared');
    render();
}

login();
