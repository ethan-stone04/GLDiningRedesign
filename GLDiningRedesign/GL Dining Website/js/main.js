(() => {
  'use strict';

  const site = window.SITE;
  if (!site) return;

  const dayKeys = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const formatClock = (time) => {
	const [hour, minute] = time.split(':').map(Number);
	const normalized = hour % 24;
	const suffix = normalized >= 12 ? 'PM' : 'AM';
	const displayHour = normalized % 12 || 12;
	return `${displayHour}${minute ? `:${String(minute).padStart(2, '0')}` : ''} ${suffix}`;
  };
  const formatHours = (hours) => `${formatClock(hours.open)}–${formatClock(hours.close)}`;
  const todayKey = () => dayKeys[new Date().getDay()];
  const todayHours = () => site.hours[todayKey()];
	const responsiveSourceSet = (src) => {
	const extension = src.slice(src.lastIndexOf('.'));
	const stem = src.slice(0, -extension.length);
	return `${stem}-640${extension} 640w, ${src} 1280w`;
  };

  function currentStatus(now = new Date()) {
	const day = now.getDay();
	const minute = day * 1440 + now.getHours() * 60 + now.getMinutes();
	const week = 7 * 1440;
	let openUntil = null;
	let nextOpen = null;
	for (let offset = -1; offset <= 7; offset += 1) {
	  const weekday = ((day + offset) % 7 + 7) % 7;
	  const key = dayKeys[weekday];
	  const schedule = site.hours[key];
		const start = (day + offset) * 1440 + Number(schedule.open.split(':')[0]) * 60 + Number(schedule.open.split(':')[1]);
	  const close = (day + offset) * 1440 + Number(schedule.close.split(':')[0]) * 60 + Number(schedule.close.split(':')[1]);
	  for (const shift of [-week, 0, week]) {
		const absoluteStart = start + shift;
		const absoluteClose = close + shift;
		if (minute >= absoluteStart && minute < absoluteClose) openUntil = Math.max(openUntil ?? -Infinity, absoluteClose);
		if (absoluteStart > minute && (nextOpen === null || absoluteStart < nextOpen)) nextOpen = absoluteStart;
	  }
	}
	const isOpen = openUntil !== null;
	const isHappy = isOpen && isHappyHour(now);
	let openLabel;
	if (isOpen) {
	  const remaining = openUntil - minute;
	  openLabel = remaining <= 30 ? `Closes in ${remaining} min` : `Open until ${formatClock(`${Math.floor((openUntil % week) % 1440 / 60)}:${String((openUntil % week) % 60).padStart(2, '0')}`)}`;
	} else {
	  const openingMinute = nextOpen === null ? 0 : nextOpen % week;
	  const openingDay = Math.floor(openingMinute / 1440);
	  const openingTime = formatClock(`${Math.floor((openingMinute % 1440) / 60)}:${String(openingMinute % 60).padStart(2, '0')}`);
	  openLabel = `Closed · opens ${openingDay === day ? '' : `${dayKeys[openingDay] === dayKeys[(day + 1) % 7] ? 'tomorrow ' : `${site.hours[dayKeys[openingDay]].name} `}`}${openingTime}`;
	}
	const label = isHappy ? 'Happy hour · on now' : openLabel;
	return { isOpen, isHappy, label, openLabel, today: todayHours(), key: dayKeys[day] };
  }

  function isHappyHour(now = new Date()) {
	const minutes = now.getHours() * 60 + now.getMinutes();
	const start = Number(site.happyHour.start.slice(0, 2)) * 60 + Number(site.happyHour.start.slice(3));
	const end = Number(site.happyHour.end.slice(0, 2)) * 60 + Number(site.happyHour.end.slice(3));
	return minutes >= start && minutes < end;
  }

  function headerMarkup() {
	return `<a class="skip-link" href="#main">Skip to content</a>
	  <header class="site-header">
		<div class="header-inner">
		  <a class="brand" href="index.html" aria-label="The Library Bar & Grill home"><img src="images/logo.png" width="230" height="70" alt="The Library · Bar & Grill · Est. 1920 · Norman, OK"><span class="brand-fallback" hidden>The Library Bar &amp; Grill</span></a>
		  <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">Menu</button>
		  <nav class="primary-nav" id="primary-nav" aria-label="Main navigation">
			<button class="nav-close" type="button">Close menu</button>
			<div class="mobile-nav-details"><span class="status-chip" data-status></span><a href="tel:${escapeHtml(site.business.phoneLink)}">${escapeHtml(site.business.phone)}</a><span>${escapeHtml(site.business.address)}</span></div>
			<ul><li><a href="index.html">Home</a></li><li><a href="menu.html">Menu</a></li><li><a href="visit.html">Visit</a></li><li><a href="jobs.html">Work With Us</a></li></ul>
		  </nav>
		  <div class="desktop-status status-chip" data-status></div>
		  <a class="button button-small header-call" href="tel:${escapeHtml(site.business.phoneLink)}">Call</a>
		</div>
	  </header>`;
  }

  function footerMarkup() {
	return `<footer class="site-footer"><div class="footer-inner">
	  <div class="footer-brand"><a class="footer-logo" href="index.html"><img src="images/logo.png" width="230" height="70" alt=""><span hidden>The Library Bar &amp; Grill</span></a><p>${escapeHtml(site.business.address)}</p><a href="tel:${escapeHtml(site.business.phoneLink)}">${escapeHtml(site.business.phone)}</a></div>
	  <div><h2>Hours</h2><p>Today: <span data-today-hours></span></p><a href="visit.html">Full hours &amp; directions</a></div>
	  <div><h2>Find us</h2><ul class="social-links"><li><a href="${escapeHtml(site.business.instagram)}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="18" cy="6" r="1"></circle></svg><span>Instagram</span></a></li><li><a href="${escapeHtml(site.business.facebook)}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><text x="8" y="20">f</text></svg><span>Facebook</span></a></li></ul></div>
	  <div><h2>Explore</h2><ul class="footer-links"><li><a href="index.html">Home</a></li><li><a href="menu.html">Menu</a></li><li><a href="visit.html">Visit</a></li><li><a href="jobs.html">Work With Us</a></li></ul></div>
	</div><p class="copyright">© <span data-year></span> The Library Bar &amp; Grill · Menus, prices and hours can change. Call ahead to confirm.</p></footer>`;
  }

  function renderGlobals() {
	document.querySelectorAll('[data-site-header]').forEach((el) => { el.innerHTML = headerMarkup(); });
	document.querySelectorAll('[data-site-footer]').forEach((el) => { el.innerHTML = footerMarkup(); });
	const status = currentStatus();
	document.querySelectorAll('[data-status]').forEach((el) => { el.textContent = status.label; el.classList.toggle('is-open', status.isOpen); el.classList.toggle('is-happy', status.isHappy); });
	document.querySelectorAll('[data-open-status]').forEach((el) => { el.textContent = status.openLabel; });
	document.querySelectorAll('[data-today-hours]').forEach((el) => { el.textContent = formatHours(status.today); });
	document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
	document.querySelectorAll('[data-today-name]').forEach((el) => { el.textContent = status.today.name; });
	document.querySelectorAll('[data-happy-status]').forEach((el) => { el.textContent = status.isHappy ? 'Happy hour · on now' : 'Happy hour daily · 3–6 PM'; });
	document.querySelectorAll('[data-business-address]').forEach((el) => { el.textContent = site.business.address; });
	document.querySelectorAll('[data-business-phone]').forEach((el) => { el.textContent = site.business.phone; });
	document.querySelectorAll('[data-business-email]').forEach((el) => { el.textContent = site.business.email; });
	document.querySelectorAll('[data-email-link]').forEach((el) => { el.href = `mailto:${site.business.email}`; });
	document.querySelectorAll('[data-phone-link]').forEach((el) => { el.href = `tel:${site.business.phoneLink}`; });
	document.querySelectorAll('[data-map-link]').forEach((el) => { el.href = site.business.map; });
	document.querySelectorAll('[data-patio-image]').forEach((image) => { image.src = site.patioImage; image.srcset = responsiveSourceSet(site.patioImage); });
	document.querySelectorAll('[data-map-embed]').forEach((frame) => { frame.src = `https://maps.google.com/maps?q=${encodeURIComponent(site.business.address)}&output=embed`; });
	const baseUrl = site.business.siteUrl.replace(/\/+$/, '');
	const pageUrl = `${baseUrl}/${window.location.pathname.split('/').pop() || ''}`;
	document.querySelector('meta[property="og:url"]')?.setAttribute('content', pageUrl);
	document.querySelector('meta[property="og:image"]')?.setAttribute('content', `${baseUrl}/${site.slides[0].src}`);
	renderSchema();
	setupNavigation();
	  document.querySelectorAll('.brand img, .footer-logo img').forEach((image) => image.addEventListener('error', () => { image.hidden = true; image.nextElementSibling.hidden = false; }, { once: true }));
	document.querySelectorAll('.patio-photo img').forEach((image) => image.addEventListener('error', () => { image.hidden = true; image.nextElementSibling.hidden = false; image.nextElementSibling.setAttribute('aria-hidden', 'false'); }, { once: true }));
  }

  function renderSchema() {
	const target = document.querySelector('[data-restaurant-schema]');
	if (!target) return;
	const baseUrl = site.business.siteUrl.replace(/\/+$/, '');
	const specs = [];
	dayKeys.forEach((key, index) => {
	  const schedule = site.hours[key];
	  const closeMinutes = Number(schedule.close.slice(0, 2)) * 60 + Number(schedule.close.slice(3));
	  const schemaDay = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][index];
	  const followingDay = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][(index + 1) % 7];
	  if (closeMinutes > 1440) {
		specs.push({ '@type': 'OpeningHoursSpecification', dayOfWeek: schemaDay, opens: schedule.open, closes: '23:59' });
		specs.push({ '@type': 'OpeningHoursSpecification', dayOfWeek: followingDay, opens: '00:00', closes: `${String(Math.floor((closeMinutes - 1440) / 60)).padStart(2, '0')}:${String((closeMinutes - 1440) % 60).padStart(2, '0')}` });
	  } else {
		specs.push({ '@type': 'OpeningHoursSpecification', dayOfWeek: schemaDay, opens: schedule.open, closes: closeMinutes === 1440 ? '23:59' : schedule.close });
	  }
	});
	target.textContent = JSON.stringify({
	  '@context': 'https://schema.org',
	  '@type': 'Restaurant',
	  name: site.business.name,
		url: baseUrl,
	  telephone: `+${site.business.phoneLink.replace(/\D/g, '')}`,
	  servesCuisine: ['American', 'Pizza'],
		hasMenu: `${baseUrl}/menu.html`,
	  address: { '@type': 'PostalAddress', streetAddress: '607 W. Boyd St.', addressLocality: 'Norman', addressRegion: 'OK', postalCode: '73069', addressCountry: 'US' },
	  openingHoursSpecification: specs
	});
  }

  function setupNavigation() {
	const button = document.querySelector('.nav-toggle');
	const nav = document.querySelector('.primary-nav');
	if (!button || !nav) return;
	const close = () => { button.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); document.body.classList.remove('nav-open'); };
	button.addEventListener('click', () => {
	  const open = button.getAttribute('aria-expanded') !== 'true';
	  button.setAttribute('aria-expanded', String(open));
	  nav.classList.toggle('is-open', open);
	  document.body.classList.toggle('nav-open', open);
		if (open) nav.querySelector('.nav-close')?.focus();
	});
	nav.querySelector('.nav-close')?.addEventListener('click', () => { close(); button.focus(); });
	nav.addEventListener('keydown', (event) => {
	  if (event.key !== 'Tab' || button.getAttribute('aria-expanded') !== 'true') return;
	  const focusable = [...nav.querySelectorAll('a, button:not(:disabled)')];
	  const first = focusable[0];
	  const last = focusable[focusable.length - 1];
	  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
	  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
	});
	nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));
	document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') { close(); button.focus(); } });
	window.matchMedia('(min-width: 960px)').addEventListener?.('change', close);
  }

  function renderHours() {
	const body = document.querySelector('[data-hours-table]');
	if (!body) return;
	const today = todayKey();
	body.innerHTML = dayKeys.slice(1).concat(dayKeys[0]).map((key) => {
	  const day = site.hours[key];
	  return `<tr${key === today ? ' class="today-row" aria-current="date"' : ''}><th scope="row">${escapeHtml(day.name)}${key === today ? ' <span class="today-label">Today</span>' : ''}</th><td>${escapeHtml(formatHours(day))}</td></tr>`;
	}).join('');
	const status = currentStatus();
	document.querySelectorAll('[data-visit-status]').forEach((el) => {
	  el.textContent = status.openLabel;
	  el.closest('.live-visit-status')?.classList.toggle('is-open', status.isOpen);
	  el.closest('.live-visit-status')?.classList.toggle('is-closed', !status.isOpen);
	});
  }

  function renderSlides() {
	document.querySelectorAll('[data-slideshow]').forEach((root) => {
	  const compact = root.dataset.compact === 'true';
		const slides = site.slides.map((slide, index) => `<div class="slide${index === 0 ? ' is-active' : ''}" data-slide="${index}" aria-hidden="${index !== 0}"><div class="slide-fallback" aria-hidden="true">${escapeHtml(slide.alt)}</div><img src="${escapeHtml(slide.src)}" srcset="${escapeHtml(responsiveSourceSet(slide.src))}" sizes="(max-width: 600px) 100vw, 100vw" width="1600" height="900" alt="${escapeHtml(slide.alt)}" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}></div>`).join('');
	  root.classList.toggle('slideshow-compact', compact);
	  root.innerHTML = `<div class="slides" aria-live="off">${slides}</div><div class="slide-controls"><button class="slide-arrow slide-prev" type="button" aria-label="Previous photo">‹</button><div class="slide-dots" role="group" aria-label="Choose a photo">${site.slides.map((slide, index) => `<button type="button" class="slide-dot${index === 0 ? ' is-active' : ''}" data-slide-to="${index}" aria-label="Show photo ${index + 1}: ${escapeHtml(slide.alt)}" aria-current="${index === 0 ? 'true' : 'false'}"></button>`).join('')}</div><button class="slide-arrow slide-next" type="button" aria-label="Next photo">›</button><button class="slide-pause" type="button" aria-pressed="false">Pause</button></div>`;
	  setupSlideshow(root);
	});
  }

  function setupSlideshow(root) {
	const slides = [...root.querySelectorAll('.slide')];
	const dots = [...root.querySelectorAll('.slide-dot')];
	const pauseButton = root.querySelector('.slide-pause');
	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
	let current = 0;
	let paused = reduced.matches;
	let timer;
	let pointerStart = null;
	pauseButton.textContent = paused ? 'Play' : 'Pause';
	pauseButton.setAttribute('aria-pressed', String(paused));
	const show = (index) => {
	  current = (index + slides.length) % slides.length;
	  slides.forEach((slide, i) => { slide.classList.toggle('is-active', i === current); slide.setAttribute('aria-hidden', String(i !== current)); });
	  dots.forEach((dot, i) => { dot.classList.toggle('is-active', i === current); dot.setAttribute('aria-current', String(i === current)); });
	};
	const stop = () => window.clearInterval(timer);
	const play = () => {
	  stop();
		if (paused || reduced.matches || document.hidden || root.matches(':hover') || root.contains(document.activeElement)) return;
	  timer = window.setInterval(() => show(current + 1), 6000);
	};
	root.querySelector('.slide-prev').addEventListener('click', () => { show(current - 1); play(); });
	root.querySelector('.slide-next').addEventListener('click', () => { show(current + 1); play(); });
	dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); play(); }));
	pauseButton.addEventListener('click', () => {
	  if (reduced.matches) return;
	  paused = !paused;
	  pauseButton.textContent = paused ? 'Play' : 'Pause';
	  pauseButton.setAttribute('aria-pressed', String(paused));
	  play();
	});
	root.addEventListener('mouseenter', stop);
	root.addEventListener('mouseleave', play);
	root.addEventListener('focusin', stop);
	root.addEventListener('focusout', (event) => { if (!root.contains(event.relatedTarget)) play(); });
	root.addEventListener('touchstart', (event) => { pointerStart = event.changedTouches[0].clientX; }, { passive: true });
	root.addEventListener('touchend', (event) => {
	  if (pointerStart === null) return;
	  const distance = event.changedTouches[0].clientX - pointerStart;
	  if (Math.abs(distance) > 45) show(current + (distance < 0 ? 1 : -1));
	  pointerStart = null;
	  play();
	}, { passive: true });
	document.addEventListener('visibilitychange', play);
	reduced.addEventListener?.('change', (event) => { if (event.matches) { paused = true; pauseButton.textContent = 'Play'; pauseButton.setAttribute('aria-pressed', 'true'); } play(); });
	slides.forEach((slide) => {
	  const image = slide.querySelector('img');
	  image.addEventListener('error', () => { image.hidden = true; slide.classList.add('image-failed'); slide.querySelector('.slide-fallback').setAttribute('aria-hidden', 'false'); }, { once: true });
	});
	play();
  }

  function renderMenu() {
	const root = document.querySelector('[data-menu-app]');
	if (!root) return;
	let kind = window.location.hash === '#drinks' ? 'drinks' : 'food';
	let categoryIndex = 0;
	const categories = () => site[kind];
	const draw = (focusTab = false) => {
	  const data = categories();
	  categoryIndex = Math.min(categoryIndex, data.length - 1);
		root.innerHTML = `<div class="menu-mode" role="group" aria-label="Menu type"><button type="button" aria-pressed="${kind === 'food'}" data-kind="food">Food</button><button type="button" aria-pressed="${kind === 'drinks'}" data-kind="drinks">Drinks</button></div><div class="menu-workspace"><aside class="happy-card"><p class="eyebrow" data-happy-status></p><h2>Happy hour</h2><p>Every day, 3–6 PM</p><ul>${site.happyHour.deals.map((deal) => `<li>${escapeHtml(deal)}</li>`).join('')}<li>Sunday: half-price pizza all day.</li></ul><p class="small-note">Pizza specials are dine-in only.</p></aside><div class="menu-main"><div class="category-rail" role="tablist" aria-label="${kind === 'food' ? 'Food' : 'Drink'} categories">${data.map((category, index) => `<button role="tab" id="category-${kind}-${index}" aria-selected="${index === categoryIndex}" aria-controls="menu-category-content" tabindex="${index === categoryIndex ? '0' : '-1'}" data-category-index="${index}">${escapeHtml(category.category)}</button>`).join('')}</div><div class="menu-category" id="menu-category-content" role="tabpanel" aria-labelledby="category-${kind}-${categoryIndex}">${categoryMarkup(data[categoryIndex])}</div></div></div><p class="menu-disclaimer">Prices subject to change. Pizzas are dine-in for happy hour deals.</p>`;
	  root.querySelectorAll('[data-kind]').forEach((button) => button.addEventListener('click', () => { kind = button.dataset.kind; categoryIndex = 0; draw(true); }));
	  const tabs = [...root.querySelectorAll('[data-category-index]')];
	  tabs.forEach((tab, index) => {
		tab.addEventListener('click', () => { categoryIndex = index; draw(true); });
		tab.addEventListener('keydown', (event) => {
		  let next = index;
		  if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
		  else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
		  else if (event.key === 'Home') next = 0;
		  else if (event.key === 'End') next = tabs.length - 1;
		  else return;
		  event.preventDefault();
		  categoryIndex = next;
		  draw(true);
		});
	  });
	  if (focusTab) root.querySelector(`#category-${kind}-${categoryIndex}`)?.focus();
	  const happy = currentStatus();
	  root.querySelectorAll('[data-happy-status]').forEach((el) => { el.textContent = happy.isHappy ? 'Happy hour · on now' : 'Happy hour · daily'; });
	};
	draw();
	window.setInterval(() => {
	  const panel = root.querySelector('.menu-category');
	  if (panel) panel.innerHTML = categoryMarkup(categories()[categoryIndex]);
	}, 60_000);
  }

  function categoryMarkup(category) {
	if (!category) return '';
	const items = category.items.map((item) => {
	  let price = escapeHtml(item.price);
	  if (item.pizza && pizzaDealActive()) {
		const numeric = Number(item.price.replace(/[^\d.]/g, ''));
		if (numeric > 0) price = `<span class="price-old">${escapeHtml(item.price)}</span><span class="price-deal">$${(numeric / 2).toFixed(2)}</span>`;
	  }
	  const name = escapeHtml(item.name);
	  const description = escapeHtml(item.desc);
	  return `<li class="menu-item"><div class="menu-item-heading"><h3>${name}${item.veg ? ' <span class="veg-tag">V</span>' : ''}</h3><span class="menu-leader" aria-hidden="true"></span><span class="menu-price">${price}</span></div>${description ? `<p>${description}</p>` : ''}</li>`;
	}).join('');
	const note = category.note;
	return `${note ? `<p class="category-note">${escapeHtml(note)}</p>` : ''}<ul class="menu-item-list">${items}</ul>`;
  }

  function pizzaDealActive() {
	const now = new Date();
	return (now.getDay() === 0 && site.happyHour.sundayAllDayPizza) || isHappyHour(now);
  }

  function setupForms() {
	document.querySelectorAll('[data-async-form]').forEach((form) => {
	  form.noValidate = true;
	  const formKey = form.dataset.formspree;
	  if (formKey && site.forms[formKey]) form.action = site.forms[formKey];
	  const submit = form.querySelector('[type="submit"]');
	  const status = form.querySelector('[data-form-status]');
	  const showError = (field, message) => {
		const id = field.id ? `${field.id}-error` : null;
		const error = id ? document.getElementById(id) : null;
		if (error) error.textContent = message;
		if (message) field.setAttribute('aria-invalid', 'true');
		else field.removeAttribute('aria-invalid');
	  };
	  form.querySelectorAll('input, textarea, select').forEach((field) => {
		if (!field.required || field.type === 'checkbox' || field.type === 'radio' || field.type === 'file' || field.name === '_gotcha') return;
		field.addEventListener('blur', () => showError(field, field.validity.valid ? '' : field.validationMessage));
		field.addEventListener('input', () => { if (field.validity.valid) showError(field, ''); });
	  });
		form.addEventListener('change', (event) => {
		if (event.target.name === 'positions[]' && form.querySelector('[name="positions[]"]:checked')) {
		  const error = document.getElementById('position-error');
		  if (error) error.textContent = '';
		  form.querySelector('[data-position-required]')?.removeAttribute('aria-invalid');
		}
		if (event.target.name?.startsWith('availability[') && form.querySelector('[name^="availability["]:checked')) {
		  const error = document.getElementById('availability-error');
		  if (error) error.textContent = '';
		  form.querySelector('[data-availability-required]')?.removeAttribute('aria-invalid');
		}
		if (event.target.type === 'radio' && [...form.querySelectorAll(`input[type="radio"][name="${event.target.name}"]`)].some((radio) => radio.checked)) {
		  const error = event.target.closest('fieldset')?.querySelector('.field-error');
		  if (error) error.textContent = '';
		  form.querySelectorAll(`input[type="radio"][name="${event.target.name}"]`).forEach((radio) => radio.removeAttribute('aria-invalid'));
		}
	  });
	  form.addEventListener('submit', async (event) => {
		event.preventDefault();
		status.textContent = '';
		const invalid = [...form.querySelectorAll(':invalid')].find((field) => field.name !== '_gotcha');
		const availability = form.querySelector('[data-availability-required]');
		const positions = form.querySelector('[data-position-required]');
		if (invalid) {
			if (invalid.type === 'radio') {
			const group = invalid.closest('fieldset');
			const error = group?.querySelector('.field-error');
			if (error) error.textContent = 'Please choose an answer.';
			group?.querySelectorAll('input[type="radio"]').forEach((radio) => radio.setAttribute('aria-invalid', 'true'));
		  } else showError(invalid, invalid.validationMessage || 'Please complete this field.');
		  invalid.focus();
		  status.textContent = 'Please check the highlighted fields.';
		  return;
		}
		if (positions && !form.querySelector('[name="positions[]"]:checked')) {
		  const error = document.getElementById('position-error');
		  if (error) error.textContent = 'Select at least one position.';
			positions.setAttribute('aria-invalid', 'true');
		  positions.focus();
		  status.textContent = 'Please select at least one position.';
		  return;
		}
		const positionError = document.getElementById('position-error');
		if (positionError) positionError.textContent = '';
		if (availability && !form.querySelector('[name^="availability["]:checked')) {
			const error = document.getElementById('availability-error');
		  if (error) error.textContent = 'Select at least one shift.';
			availability.setAttribute('aria-invalid', 'true');
		  status.textContent = 'Please select at least one availability shift.';
		  availability.focus();
		  return;
		}
		const availabilityError = document.getElementById('availability-error');
		if (availabilityError) availabilityError.textContent = '';
		const file = form.querySelector('input[type="file"]')?.files?.[0];
		if (file && file.size > 5 * 1024 * 1024) {
		  const fileError = document.getElementById(`${fileInputId(form)}-error`);
		  if (fileError) fileError.textContent = 'Please choose a file smaller than 5 MB.';
		  form.querySelector('input[type="file"]')?.setAttribute('aria-invalid', 'true');
		  status.textContent = 'The résumé file is larger than 5 MB.';
		  return;
		}
		if (form.action.includes('YOUR_')) {
		  status.textContent = 'This form is not set up yet. Please call us while the owners add the Formspree form ID.';
		  return;
		}
		submit.disabled = true;
		submit.textContent = 'Sending…';
		try {
		  const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
		  if (!response.ok) throw new Error('Form submission failed');
		  form.reset();
		  form.querySelectorAll('.field-error').forEach((error) => { error.textContent = ''; });
		  form.querySelectorAll('[aria-invalid="true"]').forEach((field) => field.removeAttribute('aria-invalid'));
		  status.textContent = form.dataset.successMessage || 'Thanks, your message has been sent.';
		  form.classList.add('form-sent');
		} catch {
		  status.textContent = 'We could not send that just now. Please try again or call us.';
		} finally {
		  submit.disabled = false;
		  submit.textContent = submit.dataset.defaultText || 'Send';
		}
	  });
	});
  }

  function fileInputId(form) { return form.querySelector('input[type="file"]')?.id || ''; }

  function init() {
	renderGlobals();
	renderHours();
	renderSlides();
	renderMenu();
	setupForms();
	window.setInterval(() => {
	  const status = currentStatus();
	  document.querySelectorAll('[data-status]').forEach((el) => { el.textContent = status.label; el.classList.toggle('is-open', status.isOpen); el.classList.toggle('is-happy', status.isHappy); });
	  document.querySelectorAll('[data-open-status]').forEach((el) => { el.textContent = status.openLabel; });
	  document.querySelectorAll('[data-today-hours]').forEach((el) => { el.textContent = formatHours(status.today); });
	  document.querySelectorAll('[data-today-name]').forEach((el) => { el.textContent = status.today.name; });
	  document.querySelectorAll('[data-happy-status]').forEach((el) => { el.textContent = status.isHappy ? 'Happy hour · on now' : 'Happy hour daily · 3–6 PM'; });
	  renderHours();
	}, 60_000);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
