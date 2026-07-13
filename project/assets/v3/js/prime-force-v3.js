document.documentElement.classList.add('js');
window.dataLayer = window.dataLayer || [];
window.pfTrack = (event, params = {}) => window.dataLayer.push({ event, ...params });

const menu = document.querySelector('.menu');
const links = document.querySelector('.links');
if (menu && links) {
  const focusableSelector = 'a[href], button:not([disabled])';
  let lastMenuTrigger = null;
  const closeMenu = ({ returnFocus = true } = {}) => {
    links.classList.remove('is-open');
    menu.setAttribute('aria-expanded','false');
    document.body.classList.remove('menu-open');
    if (returnFocus) (lastMenuTrigger || menu).focus();
  };
  menu.addEventListener('click', () => {
    const open = !links.classList.contains('is-open');
    lastMenuTrigger = menu;
    links.classList.toggle('is-open', open);
    menu.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
    if (open) links.querySelector('a')?.focus();
  });
  links.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu({ returnFocus: false }); });
  document.addEventListener('keydown', (e) => {
    if (!links.classList.contains('is-open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeMenu(); }
    if (e.key !== 'Tab') return;
    const navItems = [...links.querySelectorAll(focusableSelector)].filter((el) => el.offsetParent !== null);
    const focusable = [...navItems, menu].filter((el) => el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

document.querySelectorAll('[data-track]').forEach((el) => {
  el.addEventListener('click', () => window.pfTrack(el.dataset.track, { href: el.href || '', label: el.textContent.trim().slice(0,80) }));
});

const hero = document.querySelector('[data-hero]');
if (hero) {
  const video = hero.querySelector('video');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  requestAnimationFrame(() => { hero.dataset.intro = 'ready'; });
  const loadVideo = () => {
    if (!video || reduce || saveData || video.dataset.loaded) return;
    if (matchMedia('(max-width: 767px)').matches) return;
    video.querySelectorAll('source[data-src]').forEach((s) => { s.src = s.dataset.src; });
    video.dataset.loaded = 'true';
    video.load();
    video.addEventListener('canplay', () => { hero.dataset.videoReady = 'true'; video.play().catch(() => {}); }, { once: true });
  };
  if ('requestIdleCallback' in window) requestIdleCallback(loadVideo, { timeout: 1100 }); else setTimeout(loadVideo, 350);
  document.addEventListener('visibilitychange', () => { if (!video) return; document.hidden ? video.pause() : video.play().catch(() => {}); });
}

let manifestPromise;
function getManifest() {
  manifestPromise ||= fetch('assets/v3/data/media-manifest.json').then((r) => r.json());
  return manifestPromise;
}
function assetPath(p) { return p ? p.replace(/^assets\//, 'assets/v3/') : ''; }
function bySlug(items, slug) { return items.find((item) => item.slug === slug); }
function itemsFor(items, category) { return items.filter((item) => item.category === category && !item.is360); }

const dialog = document.querySelector('[data-lightbox]');
if (dialog) {
  const image = dialog.querySelector('[data-lightbox-image]');
  const title = dialog.querySelector('[data-lightbox-title]');
  const caption = dialog.querySelector('[data-lightbox-caption]');
  const eyebrow = dialog.querySelector('[data-lightbox-eyebrow]');
  const counter = dialog.querySelector('[data-lightbox-counter]');
  const thumbs = dialog.querySelector('[data-lightbox-thumbs]');
  let gallery = [], index = 0, lastTrigger = null, startX = null;
  function render() {
    const item = gallery[index];
    if (!item) return;
    dialog.dataset.changing = 'true';
    const preload = new Image();
    preload.onload = () => {
      image.src = assetPath(item.full);
      image.alt = item.alt;
      title.textContent = item.caption || item.alt;
      caption.textContent = item.note || '';
      eyebrow.textContent = item.category.replace('-', ' ');
      counter.textContent = (index + 1) + ' / ' + gallery.length;
      thumbs.innerHTML = gallery.map((thumb, i) => '<button type="button" aria-label="Abrir foto '+(i+1)+'" aria-current="'+(i===index)+'" data-thumb-index="'+i+'"><img src="'+assetPath(thumb.thumb)+'" alt="" loading="lazy"></button>').join('');
      dialog.dataset.changing = 'false';
    };
    preload.src = assetPath(item.full);
  }
  function move(delta) { index = (index + delta + gallery.length) % gallery.length; dialog.dataset.zoom = 'false'; render(); }
  document.addEventListener('click', async (event) => {
    const trigger = event.target.closest('[data-gallery-open]');
    if (!trigger) return;
    const items = await getManifest();
    const first = bySlug(items, trigger.dataset.galleryOpen);
    gallery = itemsFor(items, trigger.dataset.galleryCategory || first.category);
    index = Math.max(0, gallery.findIndex((item) => item.slug === first.slug));
    lastTrigger = trigger;
    render();
    dialog.showModal();
    window.pfTrack('open_gallery', { category: trigger.dataset.galleryCategory || first.category, slug: first.slug });
  });
  dialog.querySelector('[data-lightbox-close]').addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-lightbox-prev]').addEventListener('click', () => move(-1));
  dialog.querySelector('[data-lightbox-next]').addEventListener('click', () => move(1));
  dialog.querySelector('[data-lightbox-zoom]').addEventListener('click', () => dialog.dataset.zoom = dialog.dataset.zoom === 'true' ? 'false' : 'true');
  thumbs.addEventListener('click', (event) => { const b = event.target.closest('[data-thumb-index]'); if (b) { index = Number(b.dataset.thumbIndex); render(); } });
  dialog.addEventListener('close', () => { dialog.dataset.zoom = 'false'; lastTrigger?.focus(); });
  dialog.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1); });
  dialog.querySelector('.lightbox-stage').addEventListener('pointerdown', (e) => { startX = e.clientX; });
  dialog.querySelector('.lightbox-stage').addEventListener('pointerup', (e) => { if (startX == null) return; const dx = e.clientX - startX; startX = null; if (Math.abs(dx) > 45) move(dx > 0 ? -1 : 1); });
}

const tourViewer = document.querySelector('[data-tour-viewer]');
let pannellumLoading;
async function ensurePannellum() {
  if (window.pannellum) return true;
  if (!pannellumLoading) {
    pannellumLoading = Promise.all([
      new Promise((resolve, reject) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css'; l.onload = resolve; l.onerror = reject; document.head.appendChild(l); }),
      new Promise((resolve, reject) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js'; s.defer = true; s.onload = resolve; s.onerror = reject; document.head.appendChild(s); })
    ]);
  }
  await pannellumLoading;
  return Boolean(window.pannellum);
}
document.addEventListener('click', async (event) => {
  const trigger = event.target.closest('[data-tour-open]');
  if (!trigger || !tourViewer) return;
  const items = await getManifest();
  const item = bySlug(items, trigger.dataset.tourOpen);
  if (!item || !item.is360) return;
  tourViewer.hidden = false;
  tourViewer.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  await ensurePannellum();
  tourViewer.innerHTML = '';
  window.pannellum.viewer(tourViewer, { type: 'equirectangular', panorama: assetPath(item.full), autoLoad: true, showZoomCtrl: true, compass: false });
  window.pfTrack('open_360_tour', { slug: item.slug });
});

const urlParams = new URLSearchParams(window.location.search);
document.querySelectorAll('[data-booking-form]').forEach((form) => {
  const status = form.querySelector('[data-form-status]');
  const submit = form.querySelector('[type="submit"]');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const endpoint = form.dataset.endpoint;
    if (!endpoint) {
      status.hidden = false; status.className = 'status error'; status.textContent = 'Endpoint de envio não configurado. Use telefone, e-mail ou Instagram.';
      status.setAttribute('tabindex', '-1');
      status.focus({ preventScroll: false });
      window.pfTrack('lead_form_error', { reason: 'missing_endpoint' });
      return;
    }
    submit.disabled = true;
    status.hidden = false; status.className = 'status'; status.textContent = 'Enviando...';
    try {
      const payload = Object.fromEntries(new FormData(form).entries());
      payload.form_page = window.location.pathname;
      payload.page_url = window.location.href;
      payload.utm_source = urlParams.get('utm_source') || '';
      payload.utm_medium = urlParams.get('utm_medium') || '';
      payload.utm_campaign = urlParams.get('utm_campaign') || '';
      payload.utm_content = urlParams.get('utm_content') || '';
      payload.utm_term = urlParams.get('utm_term') || '';
      const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      status.className = 'status ok';
      status.textContent = 'Solicitação recebida. Para retorno imediato, use o telefone, e-mail ou Instagram oficial.';
      status.setAttribute('tabindex', '-1');
      status.focus({ preventScroll: false });
      form.reset();
      window.pfTrack('submit_lead_form', { form_name: form.dataset.formName || 'lead' });
    } catch (error) {
      status.className = 'status error';
      status.textContent = 'Não foi possível enviar agora. Seus dados foram mantidos; tente novamente ou use telefone, WhatsApp, e-mail ou Instagram oficial.';
      status.setAttribute('tabindex', '-1');
      status.focus({ preventScroll: false });
      window.pfTrack('lead_form_error', { reason: String(error.message || error) });
    } finally {
      submit.disabled = false;
    }
  });
});
