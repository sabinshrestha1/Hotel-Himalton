// ═══════════════════════════════════════════════════════════════════════════
//  HOTEL HIMALTON — RENDER ENGINE
//  This file reads from data.js and builds every section of the page.
//  ⚠️  You should NOT need to edit this file for normal content changes.
//      Edit data.js instead.
// ═══════════════════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  renderNav();
  renderHero();
  renderStats();
  renderPhotosSection();
  renderAbout();
  renderExteriorStrip();
  renderRooms();
  renderLobby();
  renderAmenities();
  renderWellness();
  renderRooftop();
  renderBar();
  renderRestaurant();
  renderGallery();
  renderLocation();
  renderTeam();
  renderBooking();
  renderFooter();
  initInteractions();
});

// ── SHARED HELPERS ────────────────────────────────────────────────────────

function eyebrow(text) {
  return `<span class="eyebrow">${text}</span>`;
}

function rule(centered) {
  return `<div class="rule${centered ? ' rule-c' : ''}"></div>`;
}

function lazyImg(src, alt, cls) {
  return `<img src="${src}" alt="${alt}"${cls ? ` class="${cls}"` : ''} loading="lazy"/>`;
}

// ── NAV ───────────────────────────────────────────────────────────────────

function renderNav() {
  const nav = document.getElementById('nav');
  nav.innerHTML = `
    <a href="#hero" class="nav-brand">
      <strong>${HOTEL.brand.name}</strong>
      <span>${HOTEL.brand.tagline}</span>
    </a>
    <ul class="nav-links">
      <li><a href="#about">About</a></li>
      <li><a href="#rooms">Rooms</a></li>
      <li><a href="#amenities">Amenities</a></li>
      <li><a href="#rooftop">Rooftop</a></li>
      <li><a href="#restaurant">Dining</a></li>
      <li><a href="#location">Location</a></li>
      <li><a href="#booking" class="nav-book">Reserve</a></li>
    </ul>
    <div class="ham" id="ham"><span></span><span></span><span></span></div>
  `;
}

// ── HERO ──────────────────────────────────────────────────────────────────

function renderHero() {
  const { hero } = HOTEL;
  document.getElementById('hero').innerHTML = `
    <div class="hero-bg" style="background-image:url('${hero.bgImage}')"></div>
    <div class="hero-overlay"></div>
    <div class="hero-inner">
      <div class="hero-badge">${hero.badge}</div>
      <h1 class="hero-h1">${hero.heading1}<br/><em>${hero.heading2}</em></h1>
      <div class="hero-sub">${hero.subline}</div>
      <p class="hero-tagline">${hero.tagline.replace('\n', '<br/>')}</p>
      <div class="hero-btns">
        ${hero.buttons.map(b =>
          `<a href="${b.href}" class="btn btn-${b.style}">${b.text}</a>`
        ).join('')}
      </div>
    </div>
    <div class="hero-scroll">
      <div class="scroll-bar"></div>
      <span>Scroll</span>
    </div>
  `;
}

// ── STATS STRIP ───────────────────────────────────────────────────────────

function renderStats() {
  document.getElementById('stats-strip').innerHTML = HOTEL.stats.map(s => `
    <div class="strip-item">
      <span class="strip-num">${s.number}</span>
      <span class="strip-lbl">${s.label}</span>
    </div>
  `).join('');
}

// ── PHOTOS SECTION ────────────────────────────────────────────────────────

function renderPhotosSection() {
  const p = HOTEL.photosSection;
  const [big, sm1, sm2] = p.feature;

  document.getElementById('actual-photos').innerHTML = `
    <div class="ap-head reveal">
      ${eyebrow(p.eyebrow)}
      <h2>${p.heading}</h2>
      ${rule(true)}
      <p>${p.description}</p>
    </div>

    <div class="ap-feature">
      <div class="ap-big reveal">
        ${lazyImg(big.image, big.alt)}
        <div class="ap-cap">
          <span>${big.caption}</span>
          <h3>${big.title}</h3>
        </div>
      </div>
      <div class="ap-stack">
        <div class="ap-sm reveal">
          ${lazyImg(sm1.image, sm1.alt)}
          <div class="ap-cap"><span>${sm1.caption}</span><h3>${sm1.title}</h3></div>
        </div>
        <div class="ap-sm reveal">
          ${lazyImg(sm2.image, sm2.alt)}
          <div class="ap-cap"><span>${sm2.caption}</span><h3>${sm2.title}</h3></div>
        </div>
      </div>
    </div>

    <div class="ap-strip">
      ${p.strip.map(item => `
        <div class="ap-strip-img reveal">
          ${lazyImg(item.image, item.alt)}
          <div class="ap-strip-lbl">${item.label}</div>
        </div>
      `).join('')}
    </div>
  `;
}

// ── ABOUT ─────────────────────────────────────────────────────────────────

function renderAbout() {
  const a = HOTEL.about;
  document.getElementById('about').innerHTML = `
    <div class="about-grid">
      <div class="about-img-wrap reveal">
        <div class="about-stamp">${a.stampText.replace('\n', '<br/>')}</div>
        ${lazyImg(a.mainImage, a.eyebrow + ' Exterior', 'about-img-main')}
        ${lazyImg(a.overImage, a.eyebrow + ' Entrance', 'about-img-over')}
      </div>
      <div class="about-text reveal">
        ${eyebrow(a.eyebrow)}
        <h2>${a.heading}</h2>
        ${rule()}
        ${a.paragraphs.map(p => `<p>${p}</p>`).join('')}
        <div class="pillars">
          ${a.pillars.map(p => `
            <div class="pillar">
              <h4>${p.icon} ${p.title}</h4>
              <p>${p.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// ── EXTERIOR STRIP ────────────────────────────────────────────────────────

function renderExteriorStrip() {
  document.getElementById('exterior-strip').innerHTML = `
    <div class="ext-grid">
      ${HOTEL.exteriorStrip.map(item => `
        <div class="ext-img reveal">
          ${lazyImg(item.image, item.alt)}
          <div class="ext-label">${item.label}</div>
        </div>
      `).join('')}
    </div>
  `;
}

// ── ROOMS ─────────────────────────────────────────────────────────────────

function renderRooms() {
  const { rooms } = HOTEL;

  const tabs = rooms.types.map((r, i) =>
    `<button class="room-tab${i === 0 ? ' active' : ''}"
       onclick="showRoom('${r.id}', this)">${r.tab}</button>`
  ).join('');

  const showcases = rooms.types.map((r, i) => `
    <div class="room-showcase${i === 0 ? ' active' : ''}" id="r-${r.id}">
      <div class="room-main reveal">
        ${lazyImg(r.mainImage, r.tab)}
        <div class="room-caption">
          <div class="room-type-tag">${r.tag}</div>
          <h3>${r.title}</h3>
          <p>${r.description}</p>
          <div class="room-specs">
            ${r.specs.map(s => `<span class="room-spec">${s}</span>`).join('')}
          </div>
        </div>
      </div>
      ${r.thumbs.map(t => `
        <div class="room-thumb reveal">
          ${lazyImg(t.image, t.title)}
          <div class="room-caption">
            <div class="room-type-tag">${t.tag}</div>
            <h3>${t.title}</h3>
          </div>
        </div>
      `).join('')}
    </div>
  `).join('');

  document.getElementById('rooms').innerHTML = `
    <div class="s-head reveal">
      ${eyebrow(rooms.eyebrow)}
      <h2>${rooms.heading}</h2>
      ${rule(true)}
      <p style="color:var(--muted);max-width:540px;margin:0 auto;line-height:1.8;font-size:.93rem">${rooms.description}</p>
    </div>
    <div class="rooms-tabs">${tabs}</div>
    ${showcases}
  `;
}

// ── LOBBY ─────────────────────────────────────────────────────────────────

function renderLobby() {
  const l = HOTEL.lobby;
  document.getElementById('lobby').innerHTML = `
    <div class="lobby-grid">
      <div class="lobby-img reveal">
        ${lazyImg(l.image, l.heading)}
      </div>
      <div class="lobby-text reveal">
        ${eyebrow(l.eyebrow)}
        <h2>${l.heading}</h2>
        ${rule()}
        ${l.paragraphs.map(p => `<p>${p}</p>`).join('')}
        <ul class="lobby-features">
          ${l.features.map(f => `<li>${f}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
}

// ── AMENITIES ─────────────────────────────────────────────────────────────

function renderAmenities() {
  const a = HOTEL.amenities;
  document.getElementById('amenities').innerHTML = `
    <div class="amen-hero reveal">
      ${lazyImg(a.heroImage, a.heading)}
      <div class="amen-hero-overlay">
        <div class="amen-hero-text">
          ${eyebrow(a.eyebrow)}
          <h2>${a.heading}</h2>
          ${rule()}
          <p>${a.heroDescription}</p>
        </div>
      </div>
    </div>
    <div class="amen-grid">
      ${a.cards.map(c => `
        <div class="amen-card reveal">
          ${lazyImg(c.image, c.alt)}
          <div class="amen-overlay">
            <span class="amen-icon">${c.icon}</span>
            <h3>${c.title}</h3>
            <p>${c.description}</p>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

// ── WELLNESS ──────────────────────────────────────────────────────────────

function renderWellness() {
  document.getElementById('wellness').innerHTML = `
    <div class="wellness-grid">
      ${HOTEL.wellness.map(w => `
        <div class="well-panel reveal">
          ${lazyImg(w.image, w.alt)}
          <div class="well-overlay">
            <div class="well-tag">${w.tag}</div>
            <h3 class="well-h3">${w.title}</h3>
            <p class="well-desc">${w.description}</p>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

// ── ROOFTOP ───────────────────────────────────────────────────────────────

function renderRooftop() {
  const r = HOTEL.rooftop;
  document.getElementById('rooftop').innerHTML = `
    <div class="rooftop-hero">
      ${lazyImg(r.heroImage, r.heading)}
      <div class="rooftop-hero-overlay">
        ${eyebrow(r.eyebrow)}
        <h2>${r.heading}</h2>
        <p>${r.description}</p>
      </div>
    </div>
    <div class="rooftop-strip">
      ${r.strip.map(item => `
        <div class="rt-img">
          ${lazyImg(item.image, item.alt)}
          <div class="rt-label">${item.label}</div>
        </div>
      `).join('')}
    </div>
  `;
}

// ── BAR ───────────────────────────────────────────────────────────────────

function renderBar() {
  const { bar } = HOTEL;
  document.getElementById('bar').innerHTML = `
    <div class="bar-split">
      <div class="bar-img-big reveal">
        ${lazyImg(bar.bigImage.src, bar.bigImage.alt)}
        <div class="bar-caption">
          <h3>${bar.bigImage.title}</h3>
          <p>${bar.bigImage.desc}</p>
        </div>
      </div>
      <div class="bar-right">
        ${bar.smallImages.map(img => `
          <div class="bar-img-sm reveal">
            ${lazyImg(img.src, img.alt)}
            <div class="bar-caption">
              <h3>${img.title}</h3>
              <p>${img.desc}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ── RESTAURANT ────────────────────────────────────────────────────────────

function renderRestaurant() {
  const r = HOTEL.restaurant;
  document.getElementById('restaurant').innerHTML = `
    <div class="rest-grid">
      <div class="rest-text reveal">
        ${eyebrow(r.eyebrow)}
        <h2>${r.heading}</h2>
        ${rule()}
        ${r.paragraphs.map(p => `<p>${p}</p>`).join('')}
        <div class="dining-options">
          ${r.diningOptions.map(opt => `
            <div class="dining-opt">
              <h4>${opt.icon} ${opt.title}</h4>
              <p>${opt.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="rest-img reveal">
        ${lazyImg(r.image, r.heading)}
      </div>
    </div>
  `;
}

// ── GALLERY ───────────────────────────────────────────────────────────────

function renderGallery() {
  const g = HOTEL.gallery;
  document.getElementById('gallery').innerHTML = `
    <div class="gallery-head reveal">
      ${eyebrow(g.eyebrow)}
      <h2>${g.heading}</h2>
      ${rule(true)}
    </div>
    <div class="masonry">
      ${g.images.map(img => `
        <div class="masonry-item reveal">
          ${lazyImg(img.src, img.alt)}
        </div>
      `).join('')}
    </div>
  `;
}

// ── LOCATION ──────────────────────────────────────────────────────────────

function renderLocation() {
  const loc = HOTEL.location;
  document.getElementById('location').innerHTML = `
    <div class="loc-grid">
      <div class="loc-text reveal">
        ${eyebrow(loc.eyebrow)}
        <h2>${loc.heading}</h2>
        ${rule()}
        <p>${loc.description}</p>
        <ul class="loc-items">
          ${loc.items.map(item => `
            <li>
              <span class="loc-ic">${item.icon}</span>
              <div class="loc-info">
                <strong>${item.label}</strong>
                <span>${item.value}</span>
              </div>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="loc-map reveal">
        <div class="loc-map-inner">
          <span class="pin">📍</span>
          <h3>${HOTEL.brand.name}</h3>
          <p>${loc.mapAddress.replace('\n', '<br/>')}</p>
          <a href="https://maps.google.com/?q=${loc.mapCoordinates}" target="_blank" rel="noopener">
            Open in Google Maps →
          </a>
        </div>
      </div>
    </div>
  `;
}

// ── TEAM ──────────────────────────────────────────────────────────────────

function renderTeam() {
  const { team } = HOTEL;
  document.getElementById('team').innerHTML = `
    <div class="s-head reveal">
      ${eyebrow(team.eyebrow)}
      <h2>${team.heading}</h2>
      ${rule(true)}
    </div>
    <div class="team-grid">
      ${team.members.map(m => `
        <div class="team-card reveal">
          ${lazyImg(m.image, m.name + ' — ' + m.role, 'team-av')}
          <h4>${m.name}</h4>
          <span>${m.role}</span>
        </div>
      `).join('')}
    </div>
    <p style="text-align:center;margin-top:2.5rem;font-size:.82rem;color:var(--muted)">${team.credit}</p>
  `;
}

// ── BOOKING ───────────────────────────────────────────────────────────────

function renderBooking() {
  const b = HOTEL.booking;
  const section = document.getElementById('booking');

  // Set background image via CSS variable (used in ::before pseudo-element)
  section.style.setProperty('--booking-bg', `url('${b.bgImage}')`);

  section.innerHTML = `
    <div class="booking-inner">
      <div class="booking-info reveal">
        ${eyebrow(b.eyebrow)}
        <h2 style="color:#fff">${b.heading}</h2>
        ${rule()}
        <p>${b.description}</p>
        ${b.contactItems.map(item => `
          <div class="bk-item">
            <div class="bk-ic">${item.icon}</div>
            <div class="bk-text">
              <strong>${item.label}</strong>
              <span>${item.value}</span>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="booking-form reveal">
        <h3>Make an Enquiry</h3>
        <div class="f-row">
          <div class="f-grp"><label>First Name</label><input type="text" placeholder="Your name"/></div>
          <div class="f-grp"><label>Last Name</label><input type="text" placeholder="Your surname"/></div>
        </div>
        <div class="f-grp">
          <label>Email Address</label>
          <input type="email" placeholder="your@email.com"/>
        </div>
        <div class="f-row">
          <div class="f-grp"><label>Check-In</label><input type="date"/></div>
          <div class="f-grp"><label>Check-Out</label><input type="date"/></div>
        </div>
        <div class="f-grp">
          <label>Enquiry Type</label>
          <select>
            ${b.enquiryTypes.map(t => `<option>${t}</option>`).join('')}
          </select>
        </div>
        <div class="f-grp">
          <label>Message</label>
          <textarea placeholder="Special requests or questions…"></textarea>
        </div>
        <button class="f-submit" id="enquiry-submit">Send Enquiry</button>
      </div>
    </div>
  `;

  document.getElementById('enquiry-submit').addEventListener('click', () => {
    alert(b.submitMessage);
  });
}

// ── FOOTER ────────────────────────────────────────────────────────────────

function renderFooter() {
  const f = HOTEL.footer;
  document.getElementById('main-footer').innerHTML = `
    <div class="ft-top">
      <div class="ft-brand">
        <span class="logo-text">${HOTEL.brand.name}</span>
        <span class="tagline">${HOTEL.brand.category} · ${HOTEL.brand.location}</span>
        <p>${f.description}</p>
      </div>
      ${f.columns.map(col => `
        <div class="ft-col">
          <h5>${col.heading}</h5>
          <ul>
            ${col.links.map(link =>
              `<li><a href="${link.href}"${link.target ? ` target="${link.target}"` : ''}>${link.text}</a></li>`
            ).join('')}
          </ul>
        </div>
      `).join('')}
    </div>
    <div class="ft-bottom">
      <p>${f.copyright.replace('Hotel Himalton Pvt. Ltd.', '<span>Hotel Himalton Pvt. Ltd.</span>')}</p>
      <div class="socials">
        ${f.socials.map(s =>
          `<a class="soc" href="${s.href}" aria-label="${s.label}">${s.icon}</a>`
        ).join('')}
      </div>
    </div>
  `;
}

// ── INTERACTIONS ──────────────────────────────────────────────────────────

function initInteractions() {
  // Navbar scroll effect
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  // Scroll-reveal (IntersectionObserver)
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('in'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Mobile hamburger menu
  const ham = document.getElementById('ham');
  if (ham) {
    ham.addEventListener('click', () => {
      const links = document.querySelector('.nav-links');
      const isOpen = links.style.display === 'flex';
      links.style.cssText = isOpen
        ? ''
        : 'display:flex;flex-direction:column;position:fixed;top:65px;left:0;right:0;background:rgba(13,27,42,.98);padding:2rem;gap:1.5rem;z-index:998';
    });
  }
}

// ── ROOM TAB SWITCHER (called by onclick in rendered HTML) ────────────────

function showRoom(type, btn) {
  document.querySelectorAll('.room-showcase').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.room-tab').forEach(el => el.classList.remove('active'));
  const target = document.getElementById('r-' + type);
  if (target) target.classList.add('active');
  if (btn) btn.classList.add('active');
}
