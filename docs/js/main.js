import { siteConfig } from './site-config.js';
import { buildInquiryMessage, openWhatsApp, priceMessage, whatsappUrl, callUrl } from './whatsapp.js';
import { mountProductViewer } from './product-viewer.js';
import { translations, languages } from './translations.js';
import { allProducts, productReferences, serviceGroups, galleryItems } from './catalog.js';
import { guideTracks } from './audio-config.js';

const html = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

let savedLanguage = 'en';
try {
  savedLanguage = localStorage.getItem('rightAdsLanguage') || (navigator.language || 'en').slice(0, 2);
} catch {}
let currentLanguage = translations[savedLanguage] ? savedLanguage : 'en';
let currentProduct = allProducts[0];

const t = () => translations[currentLanguage];
const getPath = (object, path) => path.split('.').reduce((value, key) => (value == null ? undefined : value[key]), object);
const escapeHtml = value => String(value).replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));
const waIcon = '<span class="wa-glyph" aria-hidden="true">◔</span>';

/* ---------- WhatsApp links ---------- */

function genericMessage(language = currentLanguage) {
  const words = translations[language].whatsapp;
  return [words.intro, '', words.priceAsk].join('\n');
}

function refreshWhatsAppLinks() {
  document.querySelectorAll('[data-wa]').forEach(link => {
    link.href = whatsappUrl(genericMessage());
  });
  document.querySelectorAll('[data-call]').forEach(link => {
    link.href = callUrl();
    link.setAttribute('aria-label', t().actions.call);
  });
}

/* ---------- Rendered lists ---------- */

function renderServices() {
  const grid = document.querySelector('#service-grid');
  if (!grid) return;
  grid.innerHTML = serviceGroups.map((group, index) => {
    const photo = siteConfig.serviceImages[group.id] || './assets/hoarding-billboard-01.webp';
    const first = group.products[0];
    return `
      <article class="service-card" style="--accent:${group.accent}">
        <div class="card-media">
          <img src="${photo}" alt="${escapeHtml(group.name[currentLanguage])}" width="561" height="449" loading="lazy" decoding="async">
          <span class="card-index">${String(index + 1).padStart(2, '0')}</span>
        </div>
        <div class="card-body">
          <h3>${escapeHtml(group.name[currentLanguage])}</h3>
          <p>${escapeHtml(group.intro[currentLanguage])}</p>
          <ul class="card-list">${group.products.slice(0, 4).map(product => `<li>${escapeHtml(product.name[currentLanguage])}</li>`).join('')}</ul>
          <div class="card-foot">
            <button class="btn btn-ask btn-sm" type="button" data-ask="${first.id}"><span>${escapeHtml(t().services.cardCta)}</span> ↗</button>
            <button class="card-3d" type="button" data-pick="${first.id}">3D ↗</button>
          </div>
        </div>
      </article>`;
  }).join('');
}

function renderObjects() {
  const list = document.querySelector('#object-list');
  if (!list) return;
  list.innerHTML = serviceGroups.map(group => `
    <section class="object-group" style="--accent:${group.accent}">
      <header><h3>${escapeHtml(group.name[currentLanguage])}</h3><span>${group.products.length} ${escapeHtml(t().services.count)}</span></header>
      <div class="chips">
        ${group.products.map(product => `
          <button class="chip" type="button" data-ask="${product.id}">
            <span>${escapeHtml(product.name[currentLanguage])}</span><span class="chip-arrow" aria-hidden="true">↗</span>
          </button>`).join('')}
      </div>
    </section>`).join('');
}

function renderGallery() {
  const grid = document.querySelector('#reference-grid');
  if (!grid) return;
  grid.innerHTML = galleryItems.map(item => `
    <figure>
      <img src="${item.src}" alt="${escapeHtml(item.caption[currentLanguage])}" width="${item.w}" height="${item.h}" loading="lazy" decoding="async">
      <figcaption>${escapeHtml(item.caption[currentLanguage])}</figcaption>
    </figure>`).join('');
}

function renderPicker() {
  const picker = document.querySelector('#product-select');
  if (!picker) return;
  picker.innerHTML = serviceGroups.map(group => `
    <optgroup label="${escapeHtml(group.name[currentLanguage])}">
      ${group.products.map(product => `<option value="${product.id}">${escapeHtml(product.name[currentLanguage])}</option>`).join('')}
    </optgroup>`).join('');
  picker.value = currentProduct.id;
}

function renderFormOptions() {
  const form = document.querySelector('#inquiry-form');
  if (!form) return;
  const service = form.querySelector('[name="service"]');
  service.innerHTML = `<option value="" disabled selected>${escapeHtml(t().form.servicePrompt)}</option>` +
    serviceGroups.map(group => `<optgroup label="${escapeHtml(group.name[currentLanguage])}">${
      group.products.map(product => `<option value="${product.id}">${escapeHtml(product.name[currentLanguage])}</option>`).join('')
    }</optgroup>`).join('');
  const timeline = form.querySelector('[name="timeline"]');
  timeline.innerHTML = `<option value="" selected>${escapeHtml(t().form.timelinePlaceholder)}</option>` +
    t().form.timeline.map((label, index) => `<option value="${index}">${escapeHtml(label)}</option>`).join('');
  form.querySelector('[name="name"]').placeholder = t().form.namePlaceholder;
  form.querySelector('[name="quantity"]').placeholder = t().form.quantityPlaceholder;
  form.querySelector('[name="notes"]').placeholder = t().form.notesPlaceholder;
}

function updateProductLabels() {
  const reference = productReferences[currentProduct.id] || './assets/hoarding-billboard-01.webp';
  const number = String(allProducts.indexOf(currentProduct) + 1).padStart(2, '0');
  document.querySelector('#product-name').textContent = currentProduct.name[currentLanguage];
  document.querySelector('#product-desc').textContent = currentProduct.desc[currentLanguage];
  document.querySelector('#product-number').textContent = number;
  document.querySelector('#product-reference-name').textContent = currentProduct.name[currentLanguage];
  const referenceImage = document.querySelector('#product-reference-image');
  referenceImage.src = reference;
  referenceImage.alt = `${t().hero.reference}: ${currentProduct.name[currentLanguage]}`;
  const fallback = document.querySelector('#fallback-product-image');
  if (fallback) {
    fallback.src = reference;
    document.querySelector('#fallback-product-title').textContent = currentProduct.name[currentLanguage].toUpperCase();
  }
  const picker = document.querySelector('#product-select');
  if (picker && picker.value !== currentProduct.id) picker.value = currentProduct.id;
  refreshWhatsAppLinks();
}

function selectProduct(id, { scroll = false } = {}) {
  const product = allProducts.find(item => item.id === id);
  if (!product) return;
  currentProduct = product;
  updateProductLabels();
  const picker = document.querySelector('#product-select');
  if (picker) {
    picker.value = product.id;
    picker.dispatchEvent(new Event('change', { bubbles: true }));
  }
  if (scroll) document.querySelector('.hero-stage').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
}

// Every "ask" button feeds the one enquiry form. No second enquiry flow.
function askObject(id) {
  const product = allProducts.find(item => item.id === id) || currentProduct;
  const form = document.querySelector('#inquiry-form');
  const select = form.querySelector('[name="service"]');
  if (select) {
    select.value = product.id;
    select.dispatchEvent(new Event('change'));
  }
  selectProduct(product.id);
  const section = document.querySelector('#inquiry');
  section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  section.classList.add('is-target');
  setTimeout(() => section.classList.remove('is-target'), 1600);
  setTimeout(() => {
    const name = form.querySelector('[name="name"]');
    if (name && window.innerWidth > 640) name.focus({ preventScroll: true });
    const feedback = document.querySelector('#form-feedback');
    if (feedback) feedback.textContent = translations[currentLanguage].form.picked.replace('{object}', product.name[currentLanguage]);
  }, 500);
}

/* ---------- Language ---------- */

function applyLanguage(language, { persist = true } = {}) {
  if (!translations[language]) language = 'en';
  currentLanguage = language;
  const words = t();
  html.lang = words.lang;
  document.title = words.title;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', words.description);
  if (persist) { try { localStorage.setItem('rightAdsLanguage', language); } catch {} }

  document.querySelectorAll('[data-i18n]').forEach(node => {
    const value = getPath(words, node.dataset.i18n);
    if (typeof value === 'string') node.textContent = value;
  });
  document.querySelectorAll('[data-i18n-html]').forEach(node => {
    const value = getPath(words, node.dataset.i18nHtml);
    if (typeof value === 'string') node.innerHTML = value;
  });
  document.querySelectorAll('[data-language]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });

  renderServices();
  renderObjects();
  renderGallery();
  renderPicker();
  renderFormOptions();
  updateProductLabels();
  refreshWhatsAppLinks();
  if (!guiding) setStatus('statusReady');
  setupMotion();
  setupTilt();
  document.querySelectorAll('#map-google, #footer-map').forEach(link => { link.href = siteConfig.maps.google; });
  document.querySelector('#map-apple').href = siteConfig.maps.apple;
  document.dispatchEvent(new CustomEvent('rightads:language-change', { detail: { language } }));
}

/* ---------- Audio guide ---------- */

const panel = document.querySelector('#voice-panel');
const toggle = document.querySelector('#voice-toggle');
const status = document.querySelector('#voice-status');
const audio = document.querySelector('#voice-audio');
const progress = document.querySelector('#voice-progress');
let guiding = false;
let guidingLanguage = null;

function setStatus(key, extraHtml = '') {
  if (!status) return;
  status.textContent = translations[currentLanguage].voice[key] || '';
  if (extraHtml) status.innerHTML = `${status.textContent} ${extraHtml}`;
}

function setPanel(open) {
  panel.hidden = !open;
  if (toggle) toggle.setAttribute('aria-expanded', String(open));
  document.querySelectorAll('[data-guide-open]').forEach(button => button.setAttribute('aria-expanded', String(open)));
  if (open) document.querySelectorAll('[data-guide-play]').forEach(button => button.classList.toggle('is-current', button.dataset.guidePlay === guidingLanguage));
}

function markGuiding(active) {
  guiding = active;
  if (toggle) toggle.classList.toggle('is-playing', active);
  if (!active) progress.style.width = '0%';
  document.querySelectorAll('[data-guide-play]').forEach(button => button.classList.toggle('is-playing', active && button.dataset.guidePlay === guidingLanguage));
}

function stopGuide() {
  try { audio.pause(); audio.currentTime = 0; } catch {}
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  markGuiding(false);
}

function audioFailed(language) {
  markGuiding(false);
  const track = guideTracks[language]?.track || '';
  setStatus('statusError', `<a class="audio-file" href="${track}" target="_blank" rel="noreferrer">Open the audio file</a>`);
}

async function playGuide(language = currentLanguage) {
  if (!translations[language]) language = 'en';
  guidingLanguage = language;
  setPanel(true);
  try { audio.pause(); } catch {}
  audio.currentTime = 0;
  audio.src = guideTracks[language].track;
  audio.dataset.language = language;
  markGuiding(true);
  if (status) status.textContent = translations[language].voice.statusLoading;
  try {
    audio.load();
    await audio.play();
  } catch {
    audioFailed(language);
  }
}

if (audio) {
  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    progress.style.width = `${Math.min(100, (audio.currentTime / audio.duration) * 100)}%`;
  });
  audio.addEventListener('playing', () => {
    if (guiding && status) status.textContent = translations[audio.dataset.language || currentLanguage].voice.statusSpeaking;
  });
  audio.addEventListener('waiting', () => {
    if (guiding && status) status.textContent = translations[audio.dataset.language || currentLanguage].voice.statusLoading;
  });
  audio.addEventListener('ended', () => {
    markGuiding(false);
    setStatus('statusReady');
  });
  audio.addEventListener('error', () => {
    if (guiding) audioFailed(audio.dataset.language || currentLanguage);
  });
}

if (toggle) toggle.addEventListener('click', () => setPanel(panel.hidden));
document.querySelector('#voice-close').addEventListener('click', () => setPanel(false));
document.querySelector('#voice-speak').addEventListener('click', () => playGuide(guidingLanguage || currentLanguage));
document.querySelector('#voice-stop').addEventListener('click', () => {
  stopGuide();
  setStatus('statusReady');
});

/* ---------- Events ---------- */

document.querySelectorAll('[data-language]').forEach(button => {
  button.addEventListener('click', () => {
    stopGuide();
    applyLanguage(button.dataset.language);
  });
});

const menuToggle = document.querySelector('#menu-toggle');
const nav = document.querySelector('#main-nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('menu-open', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  document.body.classList.remove('menu-open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.querySelector('#product-select').addEventListener('change', event => {
  currentProduct = allProducts.find(item => item.id === event.target.value) || currentProduct;
  updateProductLabels();
});

document.addEventListener('click', event => {
  const pick = event.target.closest('[data-pick]');
  if (pick) selectProduct(pick.dataset.pick, { scroll: true });
  const ask = event.target.closest('[data-ask]');
  if (ask) { event.preventDefault(); askObject(ask.dataset.ask); return; }
  if (event.target.closest('[data-ask-product]')) { askObject(currentProduct.id); return; }
  const open = event.target.closest('[data-guide-open]');
  if (open) { event.preventDefault(); setPanel(true); return; }
  const guide = event.target.closest('[data-guide-play]');
  if (guide) {
    event.preventDefault();
    playGuide(guide.dataset.guidePlay);
  }
});

document.querySelectorAll('[data-voice-command]').forEach(button => {
  button.addEventListener('click', () => {
    const command = button.dataset.voiceCommand;
    if (command === 'whatsapp') { openWhatsApp(genericMessage()); return; }
    if (command === 'services') document.querySelector('#services').scrollIntoView({ behavior: 'smooth' });
    if (command === 'gallery') document.querySelector('#gallery').scrollIntoView({ behavior: 'smooth' });
    if (command === '3d') document.querySelector('.hero-stage').scrollIntoView({ behavior: 'smooth', block: 'center' });
    setPanel(false);
  });
});

const form = document.querySelector('#inquiry-form');
const feedback = document.querySelector('#form-feedback');

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const values = Object.fromEntries(new FormData(form).entries());
  const product = allProducts.find(item => item.id === values.service);
  values.service = product ? product.name[currentLanguage] : t().whatsapp.generic;
  const timelineIndex = Number(values.timeline);
  values.timeline = Number.isFinite(timelineIndex) && t().form.timeline[timelineIndex] ? t().form.timeline[timelineIndex] : '';
  openWhatsApp(buildInquiryMessage(values, currentLanguage));
  feedback.textContent = t().form.sent;
});

document.querySelector('#copy-brief').addEventListener('click', async () => {
  const values = Object.fromEntries(new FormData(form).entries());
  const product = allProducts.find(item => item.id === values.service);
  values.service = product ? product.name[currentLanguage] : '';
  const timelineIndex = Number(values.timeline);
  values.timeline = Number.isFinite(timelineIndex) && t().form.timeline[timelineIndex] ? t().form.timeline[timelineIndex] : '';
  const message = buildInquiryMessage(values, currentLanguage);
  try {
    await navigator.clipboard.writeText(message);
    feedback.textContent = t().form.copied;
  } catch {
    const field = Object.assign(document.createElement('textarea'), { value: message });
    document.body.append(field);
    field.select();
    document.execCommand('copy');
    field.remove();
    feedback.textContent = t().form.copied;
  }
});

/* ---------- Motion ---------- */

function setupMotion() {
  const targets = document.querySelectorAll('.section-head, .service-card, .object-group, .step, .gallery figure, .studio-copy, .studio-photo, .form');
  targets.forEach(node => node.classList.add('reveal'));
  document.querySelectorAll('.service-grid, .object-list, .gallery, .steps').forEach(grid => {
    [...grid.children].forEach((child, index) => child.style.setProperty('--reveal-delay', `${Math.min(index, 8) * 60}ms`));
  });
  if (reduceMotion || !('IntersectionObserver' in window)) {
    targets.forEach(node => node.classList.add('is-in'));
    return;
  }
  if (!window.revealObserver) {
    window.revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        window.revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0 });
  }
  targets.forEach(node => {
    if (node.classList.contains('is-in')) return;
    window.revealObserver.observe(node);
  });
}

function setupTilt() {
  if (reduceMotion || !finePointer) return;
  document.querySelectorAll('.service-card, .gallery figure, .step').forEach(card => {
    if (card.dataset.tilt) return;
    card.dataset.tilt = 'on';
    card.addEventListener('pointermove', event => {
      const box = card.getBoundingClientRect();
      card.style.setProperty('--rx', `${(((event.clientY - box.top) / box.height) - .5) * -5}deg`);
      card.style.setProperty('--ry', `${(((event.clientX - box.left) / box.width) - .5) * 7}deg`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
}

/* ---------- Start ---------- */

html.classList.add('anim-ready');
document.querySelector('#year').textContent = new Date().getFullYear();
applyLanguage(currentLanguage, { persist: false });
setupMotion();
setupTilt();
mountProductViewer(document.querySelector('#product-viewer'));
document.querySelectorAll('[data-guide-play]').forEach(button => button.classList.remove('is-playing'));

document.addEventListener('scroll', () => {
  document.querySelector('.site-header').classList.toggle('is-stuck', window.scrollY > 20);
}, { passive: true });
