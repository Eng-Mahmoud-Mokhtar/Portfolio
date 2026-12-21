// ========================================
// Mahmoud Mokhtar, Portfolio
// ========================================

'use strict';

// ----------------------------------------
// Projects data
// status: 'live' = delivered, 'grad' = graduation project
// category: mobile | backend | ai | commerce | business | lifestyle
// ----------------------------------------
const projects = [
    {
        title: 'HULK FITNESS',
        role: 'My Own Fitness Business · App + Admin Dashboard',
        label: 'Own Product · Full-Stack · Mobile · Backend · AI',
        category: ['mobile', 'backend', 'ai', 'business'],
        status: 'live',
        featured: true,
        image: 'assets/img/hulk-fitness.webp',
        summary: 'My own fitness business, which I own and run. I built the whole product myself: the Flutter app for members, a web admin dashboard to run the business, the FastAPI backend, and the AI features.',
        description: 'HULK FITNESS is my own business. I am its owner, and I designed and built the entire product end to end. Members get a Flutter app that turns their body profile and goal into daily calories and macros, AI food recognition and meal logging, coach-built workout and nutrition plans, a smart training engine, and progress reports. Private memberships are activated with server-verified codes, and Prime plans are billed through Google Play. I run the business from a bilingual (Arabic / English) admin dashboard that I also built: users and memberships, revenue and finance, analytics, ads, referrals and rewards, AI settings, feature access, app content, and system health, all on a FastAPI backend with offline-first sync.',
        contribution: [
            'Business owner: product vision, pricing, and operations',
            'Built the Flutter mobile app for members (Android & iOS)',
            'Built the web admin dashboard I use to run the business',
            'Built the FastAPI backend, database, JWT & OTP authentication, and security',
            'Integrated AI food recognition, meal logging, and an AI assistant',
            'Set up Google Play billing, memberships, and the referral program'
        ],
        features: [
            'Personalized calories and macros (BMR / TDEE)',
            'AI food recognition and meal logging by text or photo',
            'Coach-built workout and nutrition plans',
            'Smart training engine and timed workout sessions',
            'Private memberships and Prime subscriptions (Google Play Billing)',
            'Referral and rewards program',
            'Admin dashboard: users, memberships, finance, and analytics',
            'Admin dashboard: ads, AI settings, feature access, and app content',
            'Offline-first sync across devices',
            'Arabic and English, push notifications'
        ],
        technologies: ['Flutter', 'Dart', 'FastAPI', 'Python', 'MySQL', 'SQLAlchemy', 'Bloc / Cubit', 'Clean Architecture', 'Flutter Web (Admin)', 'JWT & OTP Auth', 'Google Play Billing', 'AI Food Recognition', 'Push Notifications', 'Localization']
    },
    {
        title: 'Manarah',
        role: 'Islamic Lifestyle App',
        label: 'Lifestyle · Islamic Applications',
        category: ['lifestyle', 'mobile'],
        status: 'live',
        image: 'assets/img/manarah.webp',
        playStore: 'https://play.google.com/store/apps/details?id=com.mahmoud.manarah2',
        summary: 'An Islamic lifestyle application featuring offline Quran access, recitations, Azkar, prayer times, and native Android Adhan functionality.',
        description: 'An Islamic app with the full Quran offline, audio recitations, Azkar, prayer times, and prayer tracking. Adhan notifications are built as a native Kotlin module.',
        features: [
            'Full Quran offline with audio recitations',
            'Prayer times with countdown and Qibla compass',
            'Adhan notifications (native Kotlin)',
            'Prayer tracker with missed-prayer management',
            'Azkar library and digital Tasbih',
            'Daily verse reminders'
        ],
        technologies: ['Flutter', 'Dart', 'Kotlin', 'SQLite']
    },
    {
        title: 'My Tasks',
        role: 'Daily Task Manager',
        label: 'Productivity · Published on Google Play',
        category: ['lifestyle', 'mobile'],
        status: 'live',
        image: 'assets/img/my-tasks.webp',
        playStore: 'https://play.google.com/store/apps/details?id=com.mahmoudmokhtar.mytasks',
        summary: 'A simple, ad-free daily task manager with a daily goal progress tracker and light/dark themes. No account needed.',
        description: 'A clean, lightweight app for organizing daily tasks. Add tasks from a quick bottom sheet, check them off, and watch the Today\'s Goal card track your progress. Works fully offline with no sign-up and no ads. Published and live on Google Play.',
        features: [
            'Quick task entry from a bottom sheet',
            'Today\'s Goal progress tracker',
            'Complete and delete tasks',
            'Light and dark themes',
            'Arabic and English task text',
            'No account required, no ads'
        ],
        contribution: [
            'Designed and built the app end to end',
            'Handled the release: signing, AAB build, and the Google Play listing'
        ],
        technologies: ['Flutter', 'Dart', 'Local Storage', 'Material 3']
    },
    {
        title: 'Shakalista',
        role: 'Brand Website & Landing Pages',
        label: 'Web · Landing Page · Live Website',
        category: ['business', 'commerce'],
        status: 'live',
        image: 'assets/img/shakalista.webp',
        website: 'https://shakalista.com/',
        summary: 'A bilingual (Arabic / English) brand website for Shakalista: Egyptian handcrafts, travel experiences across Egypt, and digital marketing services.',
        description: 'A live, multi-page brand website for Shakalista, a brand that brings together authentic Egyptian handcrafts, travel experiences, and digital marketing services. It features a cinematic Nile video hero, smooth scroll animations, an interactive map of Egypt for planning trips, and a full Arabic / English switch with right-to-left support. Contact and trip requests go straight to WhatsApp and email.',
        features: [
            'Landing page with a cinematic video hero',
            'Arabic / English with full RTL support',
            'Interactive Egypt map to explore destinations and plan a trip',
            'Digital marketing services pages',
            'Trip requests and contact via WhatsApp and email',
            'Scroll animations, responsive on every screen size',
            'SEO-ready and optimized images'
        ],
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'SVG Map', 'Responsive Design', 'RTL / i18n']
    },
    {
        title: 'Tawq Al-Najah',
        role: 'Multi-Vendor Marketplace',
        label: 'E-Commerce · Multi-Vendor',
        category: ['commerce', 'mobile'],
        status: 'live',
        image: 'assets/img/tawq-alnajah.webp',
        summary: 'A multi-vendor marketplace supporting vendors, shops, and charities with product listings, inventory, orders, and payment workflows.',
        description: 'A large e-commerce platform for multiple vendors, shops, and charitable organizations, combining a shopping experience for users with management tools for sellers.',
        features: [
            'Multi-vendor storefronts',
            'Charity organization support',
            'Inventory and order management',
            'Vendor-controlled order status updates',
            'Online payments'
        ],
        technologies: ['Flutter', 'Dart', 'Bloc / Cubit', 'Payment Gateway']
    },
    {
        title: 'Kayan & Manager',
        role: 'Sports Business Platform',
        label: 'Business Platform',
        category: ['business', 'mobile'],
        status: 'live',
        image: 'assets/img/kayan-manager.webp',
        summary: 'A sports platform with two apps: Kayan for players and Manager for sports businesses such as gyms, academies, and stores.',
        description: 'A sports platform with two apps. Kayan lets players book football fields, organize challenges, connect with gyms and trainers, and reserve pools. Manager lets sports businesses (gyms, academies, field managers, and sports stores) manage products and sales, promote their business with ads and Reels videos, and withdraw earnings within a network of verified accounts.',
        features: [
            'Football field booking and challenges',
            'Gym, trainer, and pool reservations',
            'Product and sales management',
            'Ads and Reels video promotion',
            'Verified business accounts',
            'Order tracking and earnings reports',
            'Fund withdrawals'
        ],
        technologies: ['Flutter', 'Dart', 'Bloc / Cubit', 'MVVM']
    },
    {
        title: 'OEMDOC',
        role: 'Car Spare Parts Marketplace',
        label: 'E-Commerce · Mobile',
        category: ['commerce', 'mobile'],
        status: 'live',
        image: 'assets/img/oemdoc.webp',
        summary: 'An automotive marketplace for Syria, Lebanon, and Jordan: check cars by chassis number, buy and sell spare parts, and track deliveries.',
        description: 'An automotive marketplace serving Syria, Lebanon, and Jordan. Users check cars by chassis number, find compatible spare parts by make, model, and year, buy and sell parts, and track their deliveries.',
        features: [
            'Car check by chassis number',
            'Search by part name or code',
            'Car selection by make, model, and year',
            'Categories, best sellers and product pages',
            'Cart and checkout',
            'Delivery tracking and order history',
            'Favorites, notifications, and in-app support'
        ],
        technologies: ['Flutter', 'Dart', 'Firebase', 'REST API']
    },
    {
        title: 'BK',
        role: 'Building Knowledge · Real Estate Super App',
        label: 'Real Estate · Business Platform',
        category: ['business', 'mobile'],
        status: 'live',
        image: 'assets/img/bk-real-estate.webp',
        summary: 'A real estate platform connecting customers with brokers and service providers for property buying, selling, renting, and related services.',
        description: 'An all-in-one real estate hub: buy, sell, or rent through brokers; explore compounds; connect with contractors, interior designers, engineers, and workers; and access construction materials and government real estate services.',
        features: [
            'Property listings for sale and rent',
            'Brokers and featured compounds',
            'Marketplace for contractors, designers, and engineers',
            'Construction materials catalog',
            'Government real estate services',
            'Flexible listing subscriptions'
        ],
        technologies: ['Flutter', 'Dart', 'Bloc / Cubit', 'MVVM']
    },
    {
        title: 'Cashier',
        role: 'Café POS & Management System (Desktop)',
        label: 'Desktop · Business Systems · Client Project',
        category: ['business', 'backend'],
        status: 'live',
        image: 'assets/img/cashier.webp',
        summary: 'A complete desktop point-of-sale and management system for cafés: orders, tables, cashier shifts, inventory, receipts, and sales reports in one place.',
        description: 'A desktop system built for a café to run its daily operations from the counter. Staff take dine-in and takeaway orders, follow each table\'s live status, and print receipts, while the owner manages the menu, prices, and inventory and reviews sales through daily and periodic reports. Built with Flutter Desktop for a fast, reliable experience on Windows.',
        features: [
            'Fast order entry for dine-in and takeaway',
            'Live table management and status',
            'Menu, categories, and price management',
            'Inventory tracking',
            'Receipt printing and order history',
            'Daily and periodic sales reports',
            'Cashier shifts and payment tracking'
        ],
        contribution: [
            'Built the desktop application end to end',
            'Designed the POS flow for speed at the counter',
            'Implemented reporting, printing, and inventory modules'
        ],
        technologies: ['Flutter Desktop', 'Dart', 'GetX', 'REST API', 'Windows']
    },
    {
        title: 'YIACO',
        role: 'Valet Parking Platform',
        label: 'Logistics · Business Platform',
        category: ['business', 'mobile'],
        status: 'live',
        image: 'assets/img/yiaco.webp',
        summary: 'A valet parking ecosystem with separate customer and driver experiences, supported by centralized operational management.',
        description: 'A valet parking platform where customers request a driver to pick up, park, and return their car. Customer and valet apps are managed from a central dashboard, and every car is tracked with a unique barcode.',
        features: [
            'Customer app and valet driver app',
            'Central dashboard for requests and assignments',
            'Barcode-based car tracking',
            'Customer ↔ valet messaging',
            'Real-time status updates and notifications'
        ],
        technologies: ['Flutter', 'Dart', 'Bloc / Cubit', 'MVVM']
    },
    {
        title: 'Tamanena',
        role: 'Islamic Lifestyle App',
        label: 'Lifestyle · Islamic Applications',
        category: ['lifestyle', 'mobile'],
        status: 'live',
        image: 'assets/img/tamanena.webp',
        summary: 'An Islamic lifestyle application providing Quran text and audio, prayer times, Hadith, and Azkar.',
        description: 'An Islamic app with the Quran in text and audio, location-based prayer times with reminders, Hadith collections, Azkar, a digital Tasbih, Q&A, and the 99 Names of Allah.',
        features: [
            'Quran text and audio recitations',
            'Location-based prayer times and reminders',
            'Hadith collections and Azkar',
            'Duas and Friday Sunnah'
        ],
        technologies: ['Flutter', 'Dart', 'Quran API', 'Prayer Times API']
    },
    {
        title: 'Skin Scan Tech',
        role: 'AI Skin Analysis · Graduation Project',
        label: 'AI · Healthcare · Graduation Project',
        category: ['ai', 'mobile'],
        status: 'grad',
        image: 'assets/img/skin-scan-tech.webp',
        summary: 'An AI-powered mobile application that analyzes skin images and provides AI-assisted skin condition identification, supported by a medical chatbot.',
        description: 'An AI-powered mobile application designed to analyze skin images and assist in identifying skin conditions, with a medical chatbot and case progress tracking. Graduation project.',
        features: [
            'AI-assisted skin image analysis',
            'Medical chatbot',
            'Case progress and treatment tracking',
            'Firebase-backed accounts'
        ],
        contribution: [
            'Developed the Flutter mobile application',
            'Implemented application interfaces and user flows',
            'Integrated Firebase services',
            'Collaborated with teammates responsible for AI model training and chatbot development'
        ],
        technologies: ['Flutter', 'Dart', 'Firebase', 'Bloc / Cubit']
    },
    {
        title: 'Lumpy Skin Disease',
        role: 'AI Veterinary App · Graduation Project',
        label: 'AI · Healthcare · Veterinary · Graduation Project',
        category: ['ai', 'mobile'],
        status: 'grad',
        image: 'assets/img/lumpy-skin.webp',
        summary: 'An AI-assisted veterinary application designed to help identify potential Lumpy Skin Disease in cattle through image analysis.',
        description: 'An application for veterinarians and livestock owners that supports early detection of skin diseases in animals, especially Lumpy Skin Disease in cattle, through image analysis.',
        features: [
            'AI-assisted image analysis',
            'Veterinary chatbot assistance',
            'Firebase-backed accounts'
        ],
        technologies: ['Flutter', 'Dart', 'Firebase', 'Bloc / Cubit']
    }
];

const WHATSAPP_NUMBER = '201017900067';
const WHATSAPP_MESSAGE = 'Hello Mahmoud, I would like to discuss an opportunity with you.';

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isSmallScreen = window.matchMedia('(max-width: 680px)').matches;

const escapeHTML = (str) => String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

// ----------------------------------------
// Background: starfield (fixed to viewport)
// ----------------------------------------
function initSpaceBackground() {
    const canvas = $('#spaceCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0, h = 0, stars = [], running = true, frame = 0;

    // Pre-rendered glow sprite (avoids creating gradients every frame)
    const glow = document.createElement('canvas');
    glow.width = glow.height = 32;
    const g = glow.getContext('2d');
    const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, 'rgba(232,233,237,1)');
    grad.addColorStop(0.25, 'rgba(201,165,91,0.45)');
    grad.addColorStop(1, 'rgba(201,165,91,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 32, 32);

    function build() {
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.min(220, Math.round((w * h) / 7000));
        stars = Array.from({ length: count }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 1.4 + 0.3,
            a: Math.random() * 0.7 + 0.3,
            s: Math.random() * 0.02 + 0.005,
            o: Math.random() * Math.PI * 2
        }));
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        for (const st of stars) {
            const alpha = reduceMotion ? st.a : st.a * (0.65 + Math.sin(frame * st.s + st.o) * 0.35);
            ctx.globalAlpha = alpha;
            if (st.r > 1.3) {
                const size = st.r * 6;
                ctx.drawImage(glow, st.x - size / 2, st.y - size / 2, size, size);
            } else {
                ctx.fillStyle = '#E8E9ED';
                ctx.fillRect(st.x, st.y, st.r, st.r);
            }
        }
        ctx.globalAlpha = 1;
    }

    function loop() {
        if (!running) return;
        frame++;
        if (frame % 2 === 0) draw(); // ~30fps is plenty for twinkling
        requestAnimationFrame(loop);
    }

    build();
    draw();

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => { build(); draw(); }, 150);
    }, { passive: true });

    if (reduceMotion) return;

    document.addEventListener('visibilitychange', () => {
        running = !document.hidden;
        if (running) requestAnimationFrame(loop);
    });
    requestAnimationFrame(loop);
}

// ----------------------------------------
// Projects grid + filters
// ----------------------------------------
function renderProjects() {
    const grid = $('#projectsGrid');
    if (!grid) return;

    grid.innerHTML = projects.map((p, i) => {
        const shown = p.technologies.slice(0, 4);
        const extra = p.technologies.length - shown.length;
        const badge = statusBadge(p);
        const highlights = p.highlights
            ? `<ul class="project-highlights">${p.highlights.map((h) => `<li>${escapeHTML(h)}</li>`).join('')}</ul>`
            : '';
        return `
        <button type="button" class="project-card reveal${p.featured ? ' featured' : ''}" data-index="${i}" data-category="${p.category.join(' ')}"
                aria-label="${escapeHTML(p.title)}: view details" style="--d:${(i % 3) * 80}ms">
            <div class="project-media">
                <img src="${p.image}" alt="${escapeHTML(p.title)} app screens" loading="lazy" decoding="async" width="960" height="660">
                ${badge}
                <span class="project-open" aria-hidden="true"><svg class="icon-sm"><use href="#i-expand"/></svg></span>
            </div>
            <div class="project-body">
                <h3>${escapeHTML(p.title)}</h3>
                <p class="project-summary">${escapeHTML(p.summary)}</p>
                ${highlights}
                <div class="tags">
                    ${shown.map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join('')}
                    ${extra > 0 ? `<span class="tag more">+${extra}</span>` : ''}
                </div>
            </div>
        </button>`;
    }).join('');

    grid.addEventListener('click', (e) => {
        const card = e.target.closest('.project-card');
        if (card) openProjectModal(Number(card.dataset.index), card);
    });

    // Buttons elsewhere on the page that open a project by title
    $$('[data-project]').forEach((btn) => btn.addEventListener('click', () => {
        const index = projects.findIndex((p) => p.title === btn.dataset.project);
        if (index >= 0) openProjectModal(index, btn);
    }));
}

function statusBadge(p) {
    if (p.status === 'grad') return '<span class="project-badge">Graduation project</span>';
    return '';
}

// ----------------------------------------
// Project modal
// ----------------------------------------
let lastFocused = null;

function openProjectModal(index, trigger) {
    const p = projects[index];
    if (!p) return;
    const modal = $('#projectModal');
    lastFocused = trigger || document.activeElement;


    $('#modalBody').innerHTML = `
        <div class="modal-media">
            <img src="${p.image}" alt="${escapeHTML(p.title)} app screens" decoding="async">
        </div>
        <h2 class="modal-title" id="modalTitle">${escapeHTML(p.title)}</h2>
        <p class="modal-desc">${escapeHTML(p.description)}</p>
        ${p.playStore ? `
        <a class="play-link" href="${escapeHTML(p.playStore)}" target="_blank" rel="noopener noreferrer">
            <svg class="icon-sm"><use href="#i-play"/></svg>
            Get it on Google Play
            <svg class="icon-sm"><use href="#i-arrow"/></svg>
        </a>` : ''}
        ${p.website ? `
        <a class="play-link" href="${escapeHTML(p.website)}" target="_blank" rel="noopener noreferrer">
            Visit the live website
            <svg class="icon-sm"><use href="#i-arrow"/></svg>
        </a>` : ''}

        <h4 class="modal-sub">Key features</h4>
        <ul class="modal-features">
            ${p.features.map((f) => `<li>${escapeHTML(f)}</li>`).join('')}
        </ul>

        ${p.contribution ? `
        <h4 class="modal-sub">My contribution</h4>
        <ul class="modal-features">
            ${p.contribution.map((c) => `<li>${escapeHTML(c)}</li>`).join('')}
        </ul>` : ''}

        <h4 class="modal-sub">Tech stack</h4>
        <div class="tags">
            ${p.technologies.map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join('')}
        </div>
    `;

    modal.hidden = false;
    document.body.classList.add('no-scroll');
    $('.modal-content', modal).scrollTop = 0;
    $('.modal-close', modal).focus();
}

function closeModal() {
    const modal = $('#projectModal');
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('no-scroll');
    if (lastFocused) lastFocused.focus();
}

function initModal() {
    const modal = $('#projectModal');
    if (!modal) return;

    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.closest('[data-close]')) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (modal.hidden) return;
        if (e.key === 'Escape') closeModal();
        if (e.key === 'Tab') {
            // Keep focus inside the dialog
            const focusables = $$('button, a[href], [tabindex]:not([tabindex="-1"])', modal);
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    });
}

// ----------------------------------------
// Reveal on scroll (also triggers skill bars)
// ----------------------------------------
function initReveal() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window) || reduceMotion) {
        items.forEach((el) => el.classList.add('visible'));
        return;
    }
    // Stagger siblings that reveal together (cards in a grid, list items…)
    const groups = new Map();
    items.forEach((el) => {
        if (el.style.getPropertyValue('--d')) return;
        const list = groups.get(el.parentElement) || [];
        list.push(el);
        groups.set(el.parentElement, list);
    });
    groups.forEach((list) => {
        if (list.length > 1) list.forEach((el, i) => el.style.setProperty('--d', `${(i % 4) * 90}ms`));
    });

    const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            el.classList.add('visible');
            io.unobserve(el);
            // Drop the delay once revealed so hover effects respond instantly
            const delay = parseInt(el.style.getPropertyValue('--d'), 10) || 0;
            setTimeout(() => el.style.setProperty('--d', '0ms'), delay + 850);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    items.forEach((el) => io.observe(el));
}

// ----------------------------------------
// Pointer effects: card light + portrait depth
// ----------------------------------------
function initPointerEffects() {
    if (reduceMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const cardSel = '.project-card, .tool-card, .sys-layer, .timeline-card';
    document.addEventListener('pointermove', (e) => {
        const card = e.target.closest && e.target.closest(cardSel);
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }, { passive: true });
}

// ----------------------------------------
// Navbar: scrolled state, active link, mobile menu
// ----------------------------------------
function initNavbar() {
    const navbar = $('#navbar');
    const toggle = $('#navToggle');
    const menu = $('#navMenu');
    const topBtn = $('#scrollTopBtn');
    const links = $$('.nav-links a');

    let ticking = false;
    const onScroll = () => {
        const y = window.scrollY;
        navbar.classList.toggle('scrolled', y > 20);
        topBtn.classList.toggle('visible', y > 600);
        ticking = false;
    };
    window.addEventListener('scroll', () => {
        if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
    }, { passive: true });
    onScroll();

    const setMenu = (open) => {
        menu.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

    // Highlight the section currently in view
    const sections = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
    const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
            }
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
}

// ----------------------------------------
// WhatsApp links: add a prefilled message
// ----------------------------------------
function initWhatsApp() {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
    $$('[data-whatsapp]').forEach((a) => { a.href = url; });
}

// ----------------------------------------
// ----------------------------------------
// ----------------------------------------
// 3D robot: load the Three.js bundle only when About gets close
// ----------------------------------------
function initLazyRobot() {
    const stage = $('#robotStage');
    if (!stage) return;
    const load = () => {
        const s = document.createElement('script');
        s.type = 'module';
        s.src = 'assets/js/robot3d.js';
        document.head.appendChild(s);
    };
    if (!('IntersectionObserver' in window)) { load(); return; }
    const watch = () => {
        const io = new IntersectionObserver((entries) => {
            if (entries.some((e) => e.isIntersecting)) { io.disconnect(); load(); }
        }, { rootMargin: '150px 0px' });
        io.observe(stage);
    };
    // Wait for the page to finish loading so the 3D bundle never competes with first paint
    if (document.readyState === 'complete') watch();
    else window.addEventListener('load', watch, { once: true });
}

// ----------------------------------------
// Init
// ----------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    initModal();
    initReveal();
    initPointerEffects();
    initLazyRobot();
    initNavbar();
    initWhatsApp();

    const year = $('#currentYear');
    if (year) year.textContent = new Date().getFullYear();

    // Start canvases after first paint so they never block content
    const startBackgrounds = () => initSpaceBackground();
    if ('requestIdleCallback' in window) requestIdleCallback(startBackgrounds, { timeout: 600 });
    else setTimeout(startBackgrounds, 200);
});
