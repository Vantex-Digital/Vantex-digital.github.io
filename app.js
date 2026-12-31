(function () {
  const C = window.STUDIO_CONFIG;
  const IS_SPA = Boolean(window.__VANTEX_SPA__);
  let currentPage = document.body.dataset.page || 'home';
  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const NAV = [
    { key: 'home', label: 'Home', href: 'index.html' },
    { key: 'services', label: 'Services', href: 'services.html' },
    { key: 'work', label: 'Live Work', href: 'work.html' },
    { key: 'process', label: 'Process', href: 'process.html' },
    { key: 'contact', label: 'Claim Slot', href: 'contact.html' }
  ];

  // 8 High-FOMO Industry Profiles (Every single line drives urgency & loss aversion naturally)
  const FIELDS = {
    business: {
      id: "business", short: "Business", icon: "briefcase", sample: "Your Business",
      headline: 'Right now, local buyers are calling your competitor — only because they looked <span class="text-gold">official</span> online.',
      sub: "Nobody calls to tell you why they skipped you. They search your name on their phone, see nothing convincing, and quietly pay the next business that owns a proper website.",
      fomo: "Every week without your own site hands warm referrals directly to competing shops.",
      loss: "Buyers compare 3–4 local options on mobile before calling. Without a crisp website, you look smaller than you are and lose the call before you even know they searched.",
      gain: "Every referral, WhatsApp forward, and Google lookup lands on your own authoritative storefront — zero competitor ads, instant trust, and 24/7 inquiries.",
      recBase: "Authority Business Site (5-Page)", recDays: "5–7 Days", recAddons: ["lead-capture", "mobile-ux", "copy-polish"],
      defaultDaily: 20, defaultVal: 4000
    },
    school: {
      id: "school", short: "School / Academy", icon: "graduation-cap", sample: "Your Academy",
      headline: 'Parents judge your school in <span class="text-gold">3 seconds</span> on their phone — before they ever visit campus.',
      sub: "When families compare schools for admissions, an institution without a fast, dignified official website silently loses trust to campuses that look better organized online.",
      fomo: "Every admission season, undecided parents shortlist the schools that look established online first.",
      loss: "When parents cannot find clear academic wings, notices, or admission details on Google, they assume the management is disorganized and move to the next school.",
      gain: "Command instant parent respect with a calm, fast academic portal showcasing your vision, curriculum, notices, and 1-tap admission inquiry.",
      recBase: "Complete Institute / Custom Portal", recDays: "7–10 Days", recAddons: ["lead-capture", "mobile-ux", "hosting"],
      defaultDaily: 25, defaultVal: 8000
    },
    coaching: {
      id: "coaching", short: "Coaching", icon: "book-open", sample: "Your Coaching Centre",
      headline: 'Students are enrolling at rival coaching centres that simply look <span class="text-gold">more structured</span> online.',
      sub: "Relying only on WhatsApp forwards and pamphlets makes serious parents hesitate. One crisp coaching portal fills seats while competitors are still answering basic questions manually.",
      fomo: "Every new batch season leaves empty seats when parents can't verify your system online.",
      loss: "Students compare batch timings, test schedules, and faculty credibility on their phones. If you're invisible, they book a demo class elsewhere tonight.",
      gain: "Present target batches, weekly test standards, fee clarity, and instant demo-class booking so students arrive ready to enroll.",
      recBase: "Complete Institute / Custom Portal", recDays: "5–7 Days", recAddons: ["lead-capture", "mobile-ux", "calculator"],
      defaultDaily: 30, defaultVal: 5000
    },
    doctor: {
      id: "doctor", short: "Doctor / Clinic", icon: "stethoscope", sample: "Your Clinic",
      headline: 'Patients never risk their family with a doctor they cannot <span class="text-gold">verify</span> online.',
      sub: "When someone searches your name and only finds an outdated directory listing surrounded by rival clinics, doubt kicks in instantly — and they book the doctor with an official site.",
      fomo: "Outdated third-party directories actively show other doctors right next to your name.",
      loss: "Worried families want clear qualifications, specialties, and exact clinic timings immediately. Missing info silently sends new patients to another clinic.",
      gain: "Reassure families before they walk in with a serene, verified clinic website showing your expertise, hours, and direct appointment request.",
      recBase: "Authority Business Site (5-Page)", recDays: "5–7 Days", recAddons: ["lead-capture", "mobile-ux", "theme-switch"],
      defaultDaily: 30, defaultVal: 2000
    },
    freelancer: {
      id: "freelancer", short: "Freelancer", icon: "sparkles", sample: "Your Studio",
      headline: 'Sending a plain social link invites clients to <span class="text-gold">bargain</span>. Your own site commands respect.',
      sub: "When your work lives only inside Instagram or Drive folders, clients treat you like a cheap commodity. Own your domain and clients arrive pre-sold on your rates.",
      fomo: "Every client who compares you on price alone is a sign your presentation needs an upgrade.",
      loss: "High-paying clients rarely hire someone who doesn't have a real website. They quietly award the project to the specialist who looks established.",
      gain: "Position yourself above crowded marketplaces with a sharp personal studio showcasing your best work and direct project brief.",
      recBase: "Personal Identity Site", recDays: "3–4 Days", recAddons: ["lead-capture", "copy-polish", "hosting"],
      defaultDaily: 15, defaultVal: 10000
    },
    personal: {
      id: "personal", short: "Personal Brand", icon: "user-check", sample: "Your Name",
      headline: 'If someone searches your name today and finds <span class="text-gold">nothing</span>, you already lost the room.',
      sub: "Resumes look identical and get skimmed in 6 seconds. One clean website in your own name makes recruiters, partners, and clients remember you long after they close the tab.",
      fomo: "The people getting top offers and partnerships already own their name online.",
      loss: "Without your own link, your reputation is invisible to anyone who hasn't met you face-to-face — costing you opportunities you never even hear about.",
      gain: "Own your digital identity with a refined personal headquarters that speaks for your caliber 24/7.",
      recBase: "Personal Identity Site", recDays: "3–4 Days", recAddons: ["mobile-ux", "hosting"],
      defaultDaily: 10, defaultVal: 5000
    },
    restaurant: {
      id: "restaurant", short: "Restaurant", icon: "utensils", sample: "Your Kitchen",
      headline: 'Hungry guests pick the place with a <span class="text-gold">clean menu</span> on their phone — in under 10 seconds.',
      sub: "Blurry third-party photos and delivery apps eating your margins silently drain your profit. Own your menu, ambience, and direct table bookings.",
      fomo: "Every evening, diners skip spots with outdated or hard-to-read menus on Google.",
      loss: "Guests searching where to eat tonight won't zoom into unreadable menu screenshots — they tap the next cafe that looks clean and inviting.",
      gain: "Showcase signature dishes, clear timings, and instant table reservations in a fast mobile site that fills tables directly.",
      recBase: "Authority Business Site (5-Page)", recDays: "5–7 Days", recAddons: ["lead-capture", "mobile-ux", "theme-switch"],
      defaultDaily: 50, defaultVal: 1500
    },
    realestate: {
      id: "realestate", short: "Real Estate", icon: "home", sample: "Your Estates",
      headline: 'High-ticket buyers never trust lakhs to a brand that looks <span class="text-gold">amateur</span> online.',
      sub: "Sending scattered phone gallery photos kills perceived value. Serious buyers and homeowners expect a luxury showcase that matches the spaces you sell or build.",
      fomo: "One missed high-ticket buyer costs 20x more than building an authority website once.",
      loss: "Investors and families silently filter out brokers or interior firms without a polished portfolio before ever scheduling a site visit.",
      gain: "Present properties, completed interiors, and private site-visit booking in an architectural layout that justifies premium pricing.",
      recBase: "Complete Institute / Custom Portal", recDays: "7–10 Days", recAddons: ["lead-capture", "mobile-ux", "calculator"],
      defaultDaily: 15, defaultVal: 20000
    }
  };
  const FIELD_LIST = Object.values(FIELDS);

  const ADDONS = [
    { id: 'lead-capture', title: 'Direct Inquiry Capture', desc: 'Stop losing late-night visitors — capture briefs straight to your inbox', defaultOn: true },
    { id: 'mobile-ux', title: 'App-Style Mobile Menu', desc: 'Smooth swipe drawer & 1-step Android back navigation', defaultOn: true },
    { id: 'calculator', title: 'Interactive Fee / ROI Calculator', desc: 'Keeps visitors engaged longer and pre-sells your value', defaultOn: false },
    { id: 'copy-polish', title: 'Psychological Copy Polish', desc: 'Sharp, natural headlines that turn quiet browsers into inquiries', defaultOn: false },
    { id: 'theme-switch', title: 'Day & Night Executive Mode', desc: 'Effortless reading whether someone checks at noon or midnight', defaultOn: false },
    { id: 'hosting', title: 'Zero-Monthly-Cost Launch Setup', desc: 'Fast global HTTPS hosting with zero recurring server bills', defaultOn: false }
  ];

  let profile = { role: 'business', name: '' };
  try {
    const saved = JSON.parse(sessionStorage.getItem('vantex_profile') || 'null');
    if (saved && saved.role && FIELDS[saved.role]) profile = saved;
  } catch (e) {}
  function saveProfile() {
    try { sessionStorage.setItem('vantex_profile', JSON.stringify(profile)); } catch (e) {}
  }

  let selectedBase = (FIELDS[profile.role] || FIELDS.business).recBase;
  let selectedDays = (FIELDS[profile.role] || FIELDS.business).recDays;
  let selectedAddons = new Set((FIELDS[profile.role] || FIELDS.business).recAddons || ['lead-capture', 'mobile-ux']);

  // Unified 1-Step-Back Android History Stack
  let savedY = 0, drawerOpen = false, ignoreNextPop = false;
  function lockDrawer() { savedY = window.scrollY || 0; document.documentElement.classList.add('drawer-locked'); document.body.classList.add('drawer-locked'); }
  function unlockDrawer() { document.documentElement.classList.remove('drawer-locked'); document.body.classList.remove('drawer-locked'); window.scrollTo({ top: savedY, behavior: 'auto' }); }

  function renderHeaderFooter() {
    document.getElementById('siteHeader').innerHTML = `
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a href="index.html" data-spa="home" class="flex items-center gap-2.5 whitespace-nowrap">
          <span class="w-8 h-8 rounded-lg btn-gold flex items-center justify-center font-serif-lux font-bold text-base">V</span>
          <span class="font-extrabold tracking-[0.14em] text-sm text-white">${esc(C.shortBrand)}</span>
        </a>
        <nav class="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.14em] font-semibold text-muted">
          ${NAV.map(n => `<a href="${n.href}" data-spa="${n.key}" class="hover:text-white transition ${n.key === currentPage ? 'text-gold' : ''}">${n.label}</a>`).join('')}
        </nav>
        <div class="flex items-center gap-2.5">
          <a href="contact.html" data-spa="contact" class="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full btn-gold text-xs font-bold">
            Free Concept <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
          <button id="mobileMenuBtn" type="button" aria-label="Open menu" class="md:hidden w-9 h-9 rounded-full surface flex items-center justify-center text-white">
            <i data-lucide="menu" class="w-5 h-5"></i>
          </button>
        </div>
      </div>
    `;

    document.getElementById('siteFooter').innerHTML = `
      <div class="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <div class="flex items-center gap-2.5">
          <span class="font-extrabold tracking-[0.14em] text-white">${esc(C.shortBrand)}</span>
          <span>&bull; &copy; ${new Date().getFullYear()} ${esc(C.brand)}</span>
        </div>
        <div class="flex flex-wrap items-center gap-5">
          ${NAV.map(n => `<a href="${n.href}" data-spa="${n.key}" class="hover:text-white transition">${n.label}</a>`).join('')}
          <a href="mailto:${esc(C.email)}" class="text-gold font-semibold hover:underline">${esc(C.email)}</a>
        </div>
      </div>
    `;

    if (!document.getElementById('mobileStickyCta')) {
      const bar = document.createElement('div');
      bar.id = 'mobileStickyCta';
      bar.className = 'md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#070a0f]/95 backdrop-blur-md border-t border-lux px-4 py-2.5 flex items-center gap-2.5';
      bar.innerHTML = `
        <a href="contact.html" data-spa="contact" class="flex-1 py-2.5 rounded-full btn-gold text-center text-xs font-bold">Claim Free Concept Preview</a>
        <a href="mailto:${esc(C.email)}" class="px-4 py-2.5 rounded-full btn-ghost text-xs font-semibold inline-flex items-center gap-1.5"><i data-lucide="mail" class="w-3.5 h-3.5 text-gold"></i> Email</a>
      `;
      document.body.appendChild(bar);
    }

    let drawer = document.getElementById('mobileDrawer');
    if (!drawer) {
      drawer = document.createElement('div');
      drawer.id = 'mobileDrawer';
      drawer.setAttribute('aria-hidden', 'true');
      drawer.className = 'hidden fixed inset-0 z-50 bg-black/75 backdrop-blur-sm opacity-0 transition-opacity duration-200 flex justify-end';
      document.body.appendChild(drawer);
    }
    drawer.innerHTML = `
      <div id="mobileDrawerPanel" class="w-[78%] max-w-xs h-full bg-[#0c1119] border-l border-lux flex flex-col justify-between p-6 translate-x-full transition-transform duration-200 shadow-2xl">
        <div>
          <div class="flex items-center justify-between mb-6 pb-4 border-b border-lux">
            <span class="font-extrabold tracking-[0.14em] text-sm text-white">${esc(C.shortBrand)}</span>
            <button id="closeMobileDrawer" type="button" aria-label="Close" class="w-8 h-8 rounded-full surface-2 flex items-center justify-center"><i data-lucide="x" class="w-4 h-4"></i></button>
          </div>
          <nav class="flex flex-col gap-1.5 text-sm font-semibold">
            ${NAV.map(n => `<a href="${n.href}" data-spa="${n.key}" class="drawer-nav px-3.5 py-2.5 rounded-xl ${n.key === currentPage ? 'bg-gold-soft text-gold' : 'text-slate-200 hover:bg-white/5'}">${n.label}</a>`).join('')}
          </nav>
        </div>
        <div class="pt-4 border-t border-lux space-y-2 text-center">
          <a href="mailto:${esc(C.email)}" class="block text-xs text-gold font-semibold">${esc(C.email)}</a>
          <p class="text-[11px] text-muted">Swipe right or press Back to close</p>
        </div>
      </div>
    `;
    wireDrawer();
    wireSpaLinks();
  }

  function openDrawer() {
    const drawer = document.getElementById('mobileDrawer'), panel = document.getElementById('mobileDrawerPanel');
    if (!drawer || !panel || drawerOpen) return;
    drawerOpen = true;
    drawer.classList.remove('hidden'); drawer.setAttribute('aria-hidden', 'false');
    panel.style.transform = ''; panel.style.transition = ''; drawer.style.opacity = '';
    lockDrawer();
    try { history.pushState({ vantexDrawer: true, page: currentPage }, '', location.href); } catch (e) {}
    requestAnimationFrame(() => { drawer.classList.remove('opacity-0'); panel.classList.remove('translate-x-full'); });
  }
  function closeDrawer(fromPopstate) {
    const drawer = document.getElementById('mobileDrawer'), panel = document.getElementById('mobileDrawerPanel');
    if (!drawer || !drawerOpen) return;
    drawerOpen = false;
    panel.style.transform = ''; panel.style.transition = ''; drawer.style.opacity = '';
    drawer.classList.add('opacity-0'); panel.classList.add('translate-x-full');
    drawer.setAttribute('aria-hidden', 'true');
    unlockDrawer();
    setTimeout(() => { if (drawer.getAttribute('aria-hidden') === 'true') drawer.classList.add('hidden'); }, 210);
    if (!fromPopstate) {
      ignoreNextPop = true;
      try { history.back(); } catch (e) { ignoreNextPop = false; }
    }
  }
  function wireDrawer() {
    const mb = document.getElementById('mobileMenuBtn'), cb = document.getElementById('closeMobileDrawer');
    const drawer = document.getElementById('mobileDrawer'), panel = document.getElementById('mobileDrawerPanel');
    if (mb) mb.onclick = openDrawer;
    if (cb) cb.onclick = () => closeDrawer(false);
    if (drawer) drawer.onclick = e => { if (e.target === drawer) closeDrawer(false); };
    if (panel) {
      let tx = 0, ty = 0, tt = 0, sw = false, lx = 0;
      panel.ontouchstart = e => { if (e.touches.length === 1) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; tt = Date.now(); lx = 0; sw = false; } };
      panel.ontouchmove = e => {
        if (e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - tx, dy = e.touches[0].clientY - ty;
        if (!sw) { if (dx > 10 && Math.abs(dx) > Math.abs(dy) * 1.2) { sw = true; panel.style.transition = 'none'; } else return; }
        lx = Math.max(0, dx); panel.style.transform = `translateX(${lx}px)`; drawer.style.opacity = String(Math.max(0.15, 1 - lx / 260)); e.preventDefault();
      };
      panel.ontouchend = () => {
        if (!sw) return; sw = false; panel.style.transition = ''; drawer.style.opacity = '';
        if (lx > 70 || (lx > 38 && Date.now() - tt < 260)) closeDrawer(false); else panel.style.transform = '';
      };
    }
  }

  function switchSpaPage(key, pushHist) {
    if (!IS_SPA) return;
    currentPage = key;
    document.querySelectorAll('.spa-page').forEach(sec => sec.classList.toggle('hidden', sec.dataset.spaPage !== key));
    if (pushHist) {
      try { history.pushState({ vantexPage: key }, '', '#' + key); } catch (e) {}
    }
    renderHeaderFooter();
    hydratePageWidgets();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function wireSpaLinks() {
    if (!IS_SPA) return;
    document.querySelectorAll('[data-spa]').forEach(a => {
      a.onclick = e => {
        e.preventDefault();
        if (drawerOpen) closeDrawer(true);
        switchSpaPage(a.dataset.spa, true);
      };
    });
  }

  function renderHeroContrast() {
    const box = document.getElementById('heroContrastBox');
    if (!box) return;
    const f = FIELDS[profile.role] || FIELDS.business;
    const raw = (profile.name || '').trim() || f.sample;
    const slug = raw.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 20) || 'yourbrand';
    box.innerHTML = `
      <div class="rounded-2xl p-3.5 bg-[#090b10] border border-rose-500/30">
        <div class="flex items-center justify-between gap-1 mb-1">
          <span class="text-[9px] font-bold uppercase tracking-wider text-rose-300">Without Website</span>
          <span class="text-[9px] text-rose-300/80 font-semibold">Skipped</span>
        </div>
        <div class="text-xs font-bold text-slate-300 truncate">${esc(raw)} — Unverified</div>
        <p class="text-[11px] text-slate-500 mt-1 leading-snug">No official site. Competitor ads sit right beside your name.</p>
      </div>
      <div class="rounded-2xl p-3.5 bg-[#0c1420] border border-[#d6a94f]/45">
        <div class="flex items-center justify-between gap-1 mb-1">
          <span class="text-[9px] font-bold uppercase tracking-wider text-gold truncate">${esc(slug)}.in</span>
          <span class="text-[9px] text-emerald-300 font-bold">Trusted</span>
        </div>
        <div class="text-xs font-bold text-white truncate">${esc(raw)} — Official</div>
        <p class="text-[11px] text-slate-300 mt-1 leading-snug">Instant authority, clear offer &amp; 1-tap inquiry on every phone.</p>
      </div>`;
  }

  function applyField(roleId, syncCalcAndBuilder) {
    if (!FIELDS[roleId]) return;
    profile.role = roleId;
    saveProfile();
    const f = FIELDS[roleId];

    const hHead = document.getElementById('heroHeadline');
    const hSub = document.getElementById('heroSubcopy');
    const hBadge = document.getElementById('activeRoleBadge');
    const hFomo = document.getElementById('heroFomoLine');
    if (hHead) hHead.innerHTML = f.headline;
    if (hSub) hSub.textContent = f.sub;
    if (hBadge) hBadge.textContent = f.short;
    if (hFomo) hFomo.textContent = f.fomo;

    document.querySelectorAll('.hero-cat-btn').forEach(b => b.classList.toggle('cat-active', b.dataset.cat === roleId));
    renderHeroContrast();
    renderRolePanel(roleId);

    if (syncCalcAndBuilder) {
      selectedBase = f.recBase;
      selectedDays = f.recDays;
      selectedAddons = new Set(f.recAddons);
      document.querySelectorAll('.base-opt').forEach(x => x.classList.toggle('addon-active', x.dataset.base === selectedBase));
      if (window._vantexRenderBuilder) window._vantexRenderBuilder();
      const cd = document.getElementById('calcDaily'), ca = document.getElementById('calcValue');
      if (cd && ca) {
        cd.value = f.defaultDaily;
        ca.value = f.defaultVal;
        if (window._vantexUpdateCalc) window._vantexUpdateCalc();
      }
    }
    if (window.lucide) lucide.createIcons();
  }

  function renderRolePanel(roleId) {
    const tabsBar = document.getElementById('roleTabsBar');
    const rolePanel = document.getElementById('rolePanel');
    if (tabsBar) {
      tabsBar.innerHTML = FIELD_LIST.map(c => `
        <button type="button" data-rtab="${c.id}" class="rtab-btn px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition ${c.id === roleId ? 'bg-gold-soft text-gold border border-[#d6a94f]/45' : 'surface text-muted hover:text-white'}">${esc(c.short)}</button>
      `).join('');
      tabsBar.querySelectorAll('.rtab-btn').forEach(b => b.onclick = () => applyField(b.dataset.rtab, true));
    }
    if (!rolePanel) return;
    const f = FIELDS[roleId] || FIELDS.business;
    // Check if a live template in config.js matches this category
    const liveMatch = (C.projects || []).find(p => p.liveUrl && p.category === roleId);
    rolePanel.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div class="space-y-2">
          <span class="text-[11px] font-bold uppercase tracking-widest text-rose-300">What You Are Silently Losing</span>
          <h3 class="font-serif-lux text-2xl sm:text-3xl font-bold text-white">${esc(f.short)}</h3>
          <p class="text-sm text-muted leading-relaxed">${esc(f.loss)}</p>
        </div>
        <div class="surface-2 rounded-2xl p-5 border border-[#d6a94f]/35 space-y-3">
          <span class="text-[11px] font-bold uppercase tracking-widest text-gold">When You Own Your Website</span>
          <p class="text-sm text-slate-200 leading-relaxed">${esc(f.gain)}</p>
          <div class="flex flex-wrap gap-3 pt-1">
            <a href="#builder" class="inline-flex items-center gap-1.5 text-xs font-bold text-gold hover:underline">Lock Recommended Setup <i data-lucide="arrow-down" class="w-3.5 h-3.5"></i></a>
            ${liveMatch ? `<a href="${esc(liveMatch.liveUrl)}" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:underline">Open Live Example <i data-lucide="external-link" class="w-3.5 h-3.5"></i></a>` : ''}
          </div>
        </div>
      </div>`;
  }

  function hydratePageWidgets() {
    const hs = document.getElementById('heroSlotText');
    if (hs && C.monthlySlotsLabel) hs.textContent = C.monthlySlotsLabel;
    const cs = document.getElementById('contactSlotText');
    if (cs && C.monthlySlotsLabel) cs.textContent = C.monthlySlotsLabel;

    // Hero 8-Field Selector
    const heroGrid = document.getElementById('heroCategoryGrid');
    if (heroGrid) {
      heroGrid.innerHTML = FIELD_LIST.map(c => `
        <button type="button" data-cat="${c.id}" class="hero-cat-btn px-2.5 py-2 rounded-xl surface-2 text-left text-[11px] font-bold text-slate-200 hover:border-[#d6a94f]/50 transition flex items-center gap-1.5 ${c.id === profile.role ? 'cat-active' : ''}">
          <i data-lucide="${c.icon}" class="w-3.5 h-3.5 text-gold shrink-0"></i>
          <span class="truncate">${esc(c.short.split(' / ')[0])}</span>
        </button>
      `).join('');
      heroGrid.querySelectorAll('.hero-cat-btn').forEach(b => b.onclick = () => applyField(b.dataset.cat, true));
    }
    const heroBrand = document.getElementById('heroBrandInput');
    if (heroBrand) {
      heroBrand.value = profile.name;
      heroBrand.oninput = () => { profile.name = heroBrand.value; saveProfile(); renderHeroContrast(); };
    }

    // Blueprint Builder
    const addonsGrid = document.getElementById('addonsGrid');
    if (addonsGrid) {
      function renderBuilder() {
        addonsGrid.innerHTML = ADDONS.map(a => {
          const on = selectedAddons.has(a.id);
          return `
            <button type="button" data-addon="${a.id}" class="addon-btn text-left p-4 rounded-2xl surface-2 transition flex items-start justify-between gap-3 ${on ? 'addon-active' : 'hover:border-white/25'}">
              <div>
                <div class="font-bold text-xs sm:text-sm ${on ? 'text-gold' : 'text-white'}">${esc(a.title)}</div>
                <div class="text-[11px] text-muted mt-0.5 leading-snug">${esc(a.desc)}</div>
              </div>
              <span class="w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${on ? 'bg-[#d6a94f] border-[#d6a94f] text-[#080a0e]' : 'border-white/25'}">
                ${on ? '<i data-lucide="check" class="w-3.5 h-3.5"></i>' : ''}
              </span>
            </button>`;
        }).join('');
        addonsGrid.querySelectorAll('.addon-btn').forEach(btn => {
          btn.onclick = () => {
            const id = btn.dataset.addon;
            if (selectedAddons.has(id)) selectedAddons.delete(id); else selectedAddons.add(id);
            renderBuilder();
          };
        });
        document.getElementById('bundleBase').textContent = selectedBase;
        document.getElementById('bundleDays').textContent = selectedDays;
        const chosen = ADDONS.filter(a => selectedAddons.has(a.id));
        document.getElementById('bundleCount').textContent = chosen.length;
        document.getElementById('bundleList').innerHTML = chosen.length
          ? chosen.map(a => `<li class="flex items-center gap-2"><i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-gold shrink-0"></i><span>${esc(a.title)}</span></li>`).join('')
          : `<li class="text-muted">Tap any upgrade on the left to add it.</li>`;
        if (window.lucide) lucide.createIcons();
      }
      window._vantexRenderBuilder = renderBuilder;
      document.querySelectorAll('.base-opt').forEach(b => {
        b.onclick = () => {
          selectedBase = b.dataset.base;
          selectedDays = b.dataset.days;
          document.querySelectorAll('.base-opt').forEach(x => x.classList.remove('addon-active'));
          b.classList.add('addon-active');
          renderBuilder();
        };
      });
      const lockBtn = document.getElementById('lockBlueprintBtn');
      if (lockBtn) {
        lockBtn.onclick = () => {
          const f = FIELDS[profile.role] || FIELDS.business;
          const chosen = ADDONS.filter(a => selectedAddons.has(a.id)).map(a => a.title);
          try {
            sessionStorage.setItem('vantex_blueprint', JSON.stringify({
              base: selectedBase, addons: chosen, brand: profile.name, roleLabel: f.short
            }));
          } catch (e) {}
          if (IS_SPA) switchSpaPage('contact', true);
          else window.location.href = 'contact.html';
        };
      }
      renderBuilder();
    }

    // Daily Loss Calculator (Supports 2–100/day + 5/15/30/50 Presets!)
    const cd = document.getElementById('calcDaily');
    const ca = document.getElementById('calcValue');
    if (cd && ca) {
      function updateCalc() {
        const daily = Number(cd.value), val = Number(ca.value);
        const monthlyLookups = daily * 30;
        const extraClients = Math.max(1, Math.round(monthlyLookups * 0.02));
        const monthly = extraClients * val;
        document.getElementById('calcDailyVal').textContent = `${daily} / day (${monthlyLookups.toLocaleString('en-IN')}/mo)`;
        document.getElementById('calcValueVal').textContent = '₹' + val.toLocaleString('en-IN');
        document.getElementById('calcLeads').textContent = extraClients + (extraClients === 1 ? ' client / mo' : ' clients / mo');
        document.getElementById('calcUpside').textContent = '₹' + monthly.toLocaleString('en-IN');
        document.getElementById('calc90').textContent = '₹' + (monthly * 3).toLocaleString('en-IN');
        document.querySelectorAll('.daily-preset').forEach(b => {
          b.classList.toggle('preset-active', Number(b.dataset.daily) === daily);
        });
      }
      window._vantexUpdateCalc = updateCalc;
      document.querySelectorAll('.daily-preset').forEach(b => {
        b.onclick = () => { cd.value = b.dataset.daily; updateCalc(); };
      });
      cd.oninput = updateCalc; ca.oninput = updateCalc; updateCalc();
    }

    // Services Tier Picker
    document.querySelectorAll('.pick-tier-btn').forEach(btn => {
      btn.onclick = () => {
        const f = FIELDS[profile.role] || FIELDS.business;
        try {
          sessionStorage.setItem('vantex_blueprint', JSON.stringify({ base: btn.dataset.pickTier, addons: [], brand: profile.name, roleLabel: f.short }));
        } catch (e) {}
        if (IS_SPA) switchSpaPage('contact', true);
        else window.location.href = 'contact.html';
      };
    });

    // Live Work Showcase (Plug-and-Play from config.js: any item with liveUrl renders automatically!)
    const workList = document.getElementById('workList');
    if (workList) {
      const liveProjects = (C.projects || []).filter(p => p && p.liveUrl);
      workList.innerHTML = liveProjects.map(p => `
        <article class="surface card-lift rounded-3xl p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div class="lg:col-span-8 space-y-3">
            <div class="flex flex-wrap items-center gap-2">
              <span class="inline-block px-3 py-1 rounded-full bg-gold-soft text-[11px] font-bold uppercase tracking-wider">${esc(p.sector)}</span>
              ${(p.highlights || []).map(h => `<span class="text-[11px] px-2.5 py-1 rounded-full surface-2 text-slate-300">${esc(h)}</span>`).join('')}
            </div>
            <h2 class="font-serif-lux text-3xl sm:text-4xl font-bold">${esc(p.title)}</h2>
            <p class="text-sm text-muted leading-relaxed"><strong class="text-white">The Stakes:</strong> ${esc(p.challenge)}</p>
            <p class="text-sm text-slate-300 leading-relaxed"><strong class="text-gold">The Build:</strong> ${esc(p.solution)}</p>
          </div>
          <div class="lg:col-span-4 flex lg:justify-end">
            <a href="${esc(p.liveUrl)}" target="_blank" rel="noopener" class="px-6 py-3 rounded-full btn-gold font-bold text-sm inline-flex items-center gap-2">
              Open Live Site <i data-lucide="external-link" class="w-4 h-4"></i>
            </a>
          </div>
        </article>
      `).join('');
    }

    // FAQ
    const faqEl = document.getElementById('faqAccordion');
    if (faqEl) {
      const FAQS = [
        { q: "Isn't Instagram or WhatsApp enough for now?", a: "Social profiles distract visitors with competitor ads and disappear in feeds. When someone is ready to pay, they check if you have a real website — if you don't, they assume you're temporary." },
        { q: "What if I'm not sure how my website will look?", a: "That's why we craft a Free Homepage Concept for your phone first. You see your own name live before committing a single rupee." },
        { q: "Why are only 3 custom slots open each month?", a: "Every website is built 1-on-1 with real Android and desktop testing. Capping monthly intake keeps quality unmistakably high — once filled, new builds wait until next month." },
        { q: "Will I get stuck paying monthly server bills?", a: "No. We can deploy on fast, secure HTTPS hosting with zero recurring server cost and full ownership." },
        { q: "How do I reach you directly?", a: "Lock your slot via the 60-second brief on the Contact page or email directly at " + C.email + "." }
      ];
      faqEl.innerHTML = FAQS.map(f => `
        <div class="surface rounded-2xl overflow-hidden">
          <button type="button" class="faq-btn w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-semibold text-sm sm:text-base text-white">
            <span>${esc(f.q)}</span><i data-lucide="chevron-down" class="w-4 h-4 text-gold shrink-0 transition-transform"></i>
          </button>
          <div class="faq-body hidden px-5 pb-4 text-sm text-muted leading-relaxed">${esc(f.a)}</div>
        </div>
      `).join('');
      faqEl.querySelectorAll('.faq-btn').forEach(b => b.onclick = () => {
        const body = b.nextElementSibling, open = !body.classList.contains('hidden');
        faqEl.querySelectorAll('.faq-body').forEach(x => x.classList.add('hidden'));
        faqEl.querySelectorAll('.faq-btn svg').forEach(ic => ic.style.transform = '');
        if (!open) { body.classList.remove('hidden'); b.querySelector('svg').style.transform = 'rotate(180deg)'; }
      });
    }

    // Contact Page Auto-Prefill
    const copyBtn = document.getElementById('copyEmailBtn');
    if (copyBtn) {
      copyBtn.onclick = async () => {
        try { await navigator.clipboard.writeText(C.email); copyBtn.textContent = 'Copied ✓'; }
        catch (e) { copyBtn.textContent = C.email; }
        setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2200);
      };
    }
    const leadForm = document.getElementById('leadForm');
    if (leadForm) {
      try {
        const bp = JSON.parse(sessionStorage.getItem('vantex_blueprint') || 'null');
        const f = FIELDS[profile.role] || FIELDS.business;
        const goalSel = document.getElementById('lfGoal');
        const brandInp = document.getElementById('lfBrand');
        const msgBox = document.getElementById('lfMsg');
        if (goalSel && bp && bp.base) goalSel.value = bp.base;
        if (brandInp && !brandInp.value.trim()) brandInp.value = (bp && bp.brand) || profile.name || '';
        if (msgBox && !msgBox.value.trim()) {
          const roleLbl = (bp && bp.roleLabel) || f.short;
          const baseLbl = (bp && bp.base) || f.recBase;
          const list = (bp && bp.addons && bp.addons.length) ? '\nSelected Upgrades: ' + bp.addons.join(', ') : '';
          msgBox.value = `Field: ${roleLbl}\nBuild Level: ${baseLbl}${list}\n\nAbout my brand & goals: `;
        }
      } catch (e) {}

      const fb = document.getElementById('lfFeedback');
      const btn = document.getElementById('lfSubmit');
      leadForm.onsubmit = async e => {
        e.preventDefault();
        const rec = {
          name: document.getElementById('lfName').value.trim(),
          email: document.getElementById('lfEmail').value.trim(),
          brand: document.getElementById('lfBrand').value.trim(),
          goal: document.getElementById('lfGoal').value,
          message: document.getElementById('lfMsg').value.trim(),
          submittedAt: new Date().toISOString()
        };
        const sub = encodeURIComponent(`Slot Reservation & Free Preview: ${rec.goal} (${rec.brand || rec.name})`);
        const bod = encodeURIComponent(`Name: ${rec.name}\nEmail: ${rec.email}\nBrand: ${rec.brand}\nBuild Level: ${rec.goal}\n\nDetails:\n${rec.message}`);
        const mailHref = `mailto:${C.email}?subject=${sub}&body=${bod}`;
        btn.disabled = true; btn.textContent = 'Reserving...';
        try {
          if (C.leadApiUrl) {
            const r = await fetch(C.leadApiUrl.replace(/\/$/, '') + '/leads', {
              method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(rec)
            });
            if (!r.ok) throw new Error('Submission failed');
            leadForm.reset();
            fb.innerHTML = `<p>Slot request received! We will reply shortly via <strong>${esc(C.email)}</strong>.</p>`;
            fb.className = 'rounded-xl p-4 text-xs font-semibold text-center bg-emerald-500/15 text-emerald-300 border border-emerald-500/30';
          } else {
            const prev = JSON.parse(localStorage.getItem('vantex_leads') || '[]');
            prev.unshift(rec); localStorage.setItem('vantex_leads', JSON.stringify(prev));
            leadForm.reset();
            fb.innerHTML = `<p>Your brief is ready! Tap below to send it directly to <strong>${esc(C.email)}</strong>:</p><a href="${mailHref}" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full btn-gold text-[#080a0e] font-bold text-xs mt-1">Open Email App</a>`;
            fb.className = 'rounded-xl p-4 text-xs font-semibold text-center bg-emerald-500/15 text-emerald-200 border border-emerald-500/30';
          }
        } catch (err) {
          fb.innerHTML = `<p>Email directly at <a href="${mailHref}" class="underline text-gold">${esc(C.email)}</a>.</p>`;
          fb.className = 'rounded-xl p-4 text-xs font-semibold text-center bg-rose-500/15 text-rose-200 border border-rose-500/30';
        } finally {
          btn.disabled = false; btn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> Lock My Slot &amp; Get Free Preview';
          if (window.lucide) lucide.createIcons();
        }
      };
    }

    applyField(profile.role, false);

    const revEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in-view'); io.unobserve(en.target); } });
      }, { threshold: 0.08 });
      revEls.forEach(el => io.observe(el));
    } else revEls.forEach(el => el.classList.add('in-view'));

    if (window.lucide) lucide.createIcons();
  }

  // Android Hardware/Gesture Back Button: Always 1 Step Back Cleanly
  window.addEventListener('popstate', e => {
    if (ignoreNextPop) { ignoreNextPop = false; return; }
    if (drawerOpen) { closeDrawer(true); return; }
    if (IS_SPA && e.state && e.state.vantexPage && e.state.vantexPage !== currentPage) {
      switchSpaPage(e.state.vantexPage, false);
    }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawerOpen) closeDrawer(false); });
  window.addEventListener('scroll', () => {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = h > 0 ? Math.min(100, (window.scrollY / h) * 100) + '%' : '0%';
  }, { passive: true });

  if (IS_SPA) {
    try { history.replaceState({ vantexPage: currentPage }, '', '#' + currentPage); } catch (e) {}
  }
  renderHeaderFooter();
  hydratePageWidgets();
})();
