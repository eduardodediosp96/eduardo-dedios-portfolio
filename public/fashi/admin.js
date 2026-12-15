// The merchant side of Fashi, rebuilt as working components for the tour: the Fashi Try-On app
// inside the Shopify admin, with its Usage statistics and Activity log pages. Structure, copy and
// maths follow the shipped routes in shopify-fashi (app/routes/app.tracking.tsx and
// app.tracking_.activity.tsx, app/lib/tracking-view.ts, app/lib/period.ts):
//   - the funnel is open → photo → tryon_run → tryon_success → add_to_bag, each badge is the step
//     over the one before it (success tone from 50%), errors sit apart;
//   - success rate = looks / try-ons started, purchases are shown against add-to-bag;
//   - the Period aside offers the same presets, ending today, defaulting to the last 30 days;
//   - the activity log splits by the same tabs, searches product or event, 15 rows a page.
//
// The numbers are the dev store's, as captured on 2026-12-15: every count, rate and the timing
// of the ten newest events are what the app showed (7 opens, 4 photos, 7 try-ons, 5 looks, 2 to
// bag, 2 errors; 9 customer and 18 guest events). The 17 older events were not captured and are
// filled in to keep those totals. The products are swapped for the tour store's own (LUNARA), so
// the admin shows the same clothes the visitor just tried on; purchase amounts are their prices.

const IMG = (f) => new URL(`./img/${f}`, import.meta.url).href;
const DRESS = { title: 'Belted Linen Dress', image: IMG('1789110853872-f416085557fa.jpg'), price: 128 };
const SHIRT = { title: 'Red Utility Shirt', image: IMG('thumb-shirt.jpg'), price: 68 };
const JEANS = { title: 'Distressed Skinny Jeans', image: IMG('thumb-jeans.jpg'), price: 79 };
const HEELS = { title: 'Patent Slingback Heels', image: IMG('thumb-shoes.jpg'), price: 96 };
const NONE = { title: null, image: null };

const TODAY = '2026-12-15';

// [time (local), type, shopper, product, error code]
const EVENTS = [
  ['2026-12-14T12:01:33', 'tryon_success', 'customer', DRESS],
  ['2026-12-14T12:01:16', 'tryon_run', 'customer', DRESS],
  ['2026-12-14T12:01:15', 'photo', 'customer', DRESS],
  ['2026-12-14T12:01:15', 'open', 'customer', DRESS],
  ['2026-12-08T03:12:57', 'add_to_bag', 'customer', HEELS],
  ['2026-12-08T03:12:51', 'tryon_success', 'customer', HEELS],
  ['2026-12-08T03:12:34', 'tryon_run', 'customer', HEELS],
  ['2026-12-08T03:12:32', 'photo', 'customer', HEELS],
  ['2026-12-08T03:12:27', 'open', 'customer', HEELS],
  ['2026-12-08T03:11:09', 'tryon_success', 'guest', NONE],
  ['2026-12-08T03:10:51', 'tryon_run', 'guest', NONE],
  ['2026-12-08T03:10:40', 'open', 'guest', NONE],
  ['2026-12-08T03:06:58', 'add_to_bag', 'guest', SHIRT],
  ['2026-12-08T03:06:41', 'tryon_success', 'guest', SHIRT],
  ['2026-12-08T03:06:22', 'tryon_run', 'guest', SHIRT],
  ['2026-12-08T03:06:20', 'photo', 'guest', SHIRT],
  ['2026-12-08T03:06:05', 'open', 'guest', SHIRT],
  ['2026-12-02T19:42:18', 'tryon_error', 'guest', JEANS, 'GENERATION_FAILED'],
  ['2026-12-02T19:41:50', 'tryon_run', 'guest', JEANS],
  ['2026-12-02T19:41:30', 'photo', 'guest', JEANS],
  ['2026-12-02T19:41:12', 'open', 'guest', JEANS],
  ['2026-11-24T17:18:40', 'tryon_error', 'guest', DRESS, 'PROVIDER_UNAVAILABLE'],
  ['2026-11-24T17:18:10', 'tryon_run', 'guest', DRESS],
  ['2026-11-24T17:17:55', 'open', 'guest', DRESS],
  ['2026-11-19T10:04:02', 'tryon_success', 'guest', NONE],
  ['2026-11-19T10:03:40', 'tryon_run', 'guest', NONE],
  ['2026-11-19T10:03:12', 'open', 'guest', NONE],
].map(([at, type, shopper, product, error]) => ({ at, type, shopper, product, error: error || null }));

const PURCHASES = [
  { at: '2026-12-08T03:13:19', product: HEELS, order: '6983925760097', amount: HEELS.price, currency: 'USD' },
  { at: '2026-12-08T03:07:32', product: SHIRT, order: '6983915962465', amount: SHIRT.price, currency: 'USD' },
];

// app/lib/tracking-view.ts
const LABELS = {
  open: 'Widget opens',
  photo: 'Photos added',
  tryon_run: 'Try-ons started',
  tryon_success: 'Looks created',
  tryon_error: 'Errors',
  add_to_bag: 'Added to bag',
};
const TONES = { open: 'neutral', photo: 'info', tryon_run: 'info', tryon_success: 'success', tryon_error: 'critical', add_to_bag: 'success' };
const FUNNEL = ['open', 'photo', 'tryon_run', 'tryon_success', 'add_to_bag'];
const TABS = [
  { id: 'all', label: 'All' },
  { id: 'open', label: 'Opens', types: ['open'] },
  { id: 'photo', label: 'Photos', types: ['photo'] },
  { id: 'tryon', label: 'Try-ons', types: ['tryon_run', 'tryon_success'] },
  { id: 'add_to_bag', label: 'Added to bag', types: ['add_to_bag'] },
  { id: 'error', label: 'Errors', types: ['tryon_error'] },
];
const PAGE_SIZE = 15;
const PRESETS = [
  ['today', 'Today'],
  ['7d', 'Last 7 days'],
  ['30d', 'Last 30 days'],
  ['90d', 'Last 90 days'],
  ['year', 'This year'],
];

// Polaris-style icons (stroke), named as the app names them.
const svg = (d, cls = 'fa-pi') => `<svg class="${cls}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  view: svg('<path d="M1.8 10S4.8 4.5 10 4.5 18.2 10 18.2 10 15.2 15.5 10 15.5 1.8 10 1.8 10z"/><circle cx="10" cy="10" r="2.6"/>'),
  camera: svg('<path d="M3 6.5h2.6L7 4.8h6l1.4 1.7H17v9H3z"/><circle cx="10" cy="10.6" r="2.8"/>'),
  wand: svg('<path d="M4 16 13.5 6.5M12 4.5l.6-1.6.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6zM16 9.5l.4-1 .4 1 1 .4-1 .4-.4 1-.4-1-1-.4z"/>'),
  check: svg('<circle cx="10" cy="10" r="7.2"/><path d="m7 10.2 2 2 4-4.2"/>'),
  alert: svg('<path d="M10 3 2.5 16.5h15z"/><path d="M10 8.2v3.6M10 14.2v.1"/>'),
  cart: svg('<path d="M2.5 3.5h2l1.6 8.5h9.4l1.5-6H6"/><circle cx="7.5" cy="15.5" r="1"/><circle cx="14" cy="15.5" r="1"/>'),
  person: svg('<circle cx="10" cy="6.8" r="3"/><path d="M4.2 17a5.8 5.8 0 0 1 11.6 0"/>'),
  cash: svg('<circle cx="10" cy="10" r="7.2"/><path d="M12.3 7.6c-.4-.7-1.3-1.1-2.3-1.1-1.3 0-2.3.7-2.3 1.7 0 2.4 4.8 1.2 4.8 3.6 0 1-1 1.7-2.5 1.7-1.1 0-2-.4-2.5-1.2M10 5v1.5M10 13.5V15"/>'),
  calendar: svg('<rect x="3.5" y="4.5" width="13" height="12" rx="2"/><path d="M3.5 8.5h13M7 3v3M13 3v3"/>'),
  search: svg('<circle cx="9" cy="9" r="5.5"/><path d="m13 13 3.5 3.5"/>'),
  download: svg('<path d="M10 3.5v9M6.2 9 10 12.8 13.8 9M4 16.5h12"/>'),
  back: svg('<path d="M12 5 7 10l5 5"/>'),
  prev: svg('<path d="M12 5 7 10l5 5"/>'),
  next: svg('<path d="m8 5 5 5-5 5"/>'),
  dots: svg('<circle cx="5" cy="10" r=".8"/><circle cx="10" cy="10" r=".8"/><circle cx="15" cy="10" r=".8"/>'),
  apps: svg('<rect x="3.5" y="3.5" width="5" height="5" rx="1"/><rect x="11.5" y="3.5" width="5" height="5" rx="1"/><rect x="3.5" y="11.5" width="5" height="5" rx="1"/><rect x="11.5" y="11.5" width="5" height="5" rx="1"/>'),
  home: svg('<path d="M3.5 9 10 3.5 16.5 9v7.5h-13z"/>'),
  orders: svg('<path d="M3.5 5.5h13v11h-13zM3.5 9.5h13"/>'),
  products: svg('<path d="M10.5 3.5h6v6l-7 7-6-6z"/><circle cx="13.5" cy="6.5" r=".8"/>'),
  customers: svg('<circle cx="10" cy="7" r="3"/><path d="M4.5 16.5a5.5 5.5 0 0 1 11 0"/>'),
  analytics: svg('<path d="M4 16V10M8 16V5M12 16v-8M16 16V7"/>'),
  store: svg('<path d="M3.5 7.5h13v9h-13zM3.5 7.5 5 3.5h10l1.5 4M8 16.5v-4h4v4"/>'),
};
const EVENT_ICON = { open: ICON.view, photo: ICON.camera, tryon_run: ICON.wand, tryon_success: ICON.check, tryon_error: ICON.alert, add_to_bag: ICON.cart };

const badge = (tone, text, icon = '') => `<span class="fa-pb fa-pb-${tone}">${icon}${text}</span>`;
const pad = (n) => String(n).padStart(2, '0');
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
// toLocaleString() in en-US, as the shipped formatTime renders it.
const fmtTime = (iso) => new Date(iso).toLocaleString('en-US');
const fmtDate = (s) => new Date(`${s}T00:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

// app/lib/period.ts presetRange, with "today" fixed to the capture date.
function presetRange(id) {
  const today = new Date(`${TODAY}T00:00:00`);
  const start = new Date(today);
  if (id === '7d') start.setDate(today.getDate() - 6);
  else if (id === '30d') start.setDate(today.getDate() - 29);
  else if (id === '90d') start.setDate(today.getDate() - 89);
  else if (id === 'year') start.setMonth(0, 1);
  return { from: ymd(start), to: TODAY };
}
const inPeriod = (s, iso) => iso.slice(0, 10) >= s.from && iso.slice(0, 10) <= s.to;

// ---------- frame: the Shopify admin around the app ----------

function sidebar(page) {
  const item = (icon, label) => `<div class="fa-sa-item">${icon}<span>${label}</span></div>`;
  const app = (id, label) =>
    `<button type="button" class="fa-sa-sub${page === id ? ' fa-on' : ''}"${id ? ` data-page="${id}"` : ' disabled'}>${label}</button>`;
  return `<aside class="fa-sa">
    <div class="fa-sa-logo"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#95bf47" d="M15.3 3.2c-.1 0-.3 0-.4.1l-.6.2c-.4-1.1-1-1.9-2-1.9h-.1C11.9 1.2 11.6 1 11.3 1 8.9 1 7.8 4 7.4 5.5l-1.7.5c-.5.2-.5.2-.6.7L3.8 17.2 14 19.1l5.5-1.2S15.4 3.3 15.3 3.2z"/><path fill="#5e8e3e" d="M15.3 3.2l-.4.1-.6 16 5.2-1.4S15.4 3.3 15.3 3.2z"/><path fill="#fff" d="M11.6 6.9 11 8.7s-.6-.3-1.3-.3c-1 0-1.1.6-1.1.8 0 .9 2.3 1.2 2.3 3.3 0 1.6-1 2.7-2.4 2.7-1.7 0-2.5-1-2.5-1l.4-1.5s.9.8 1.6.8c.5 0 .7-.4.7-.7 0-1.2-1.9-1.2-1.9-3.2 0-1.6 1.2-3.2 3.5-3.2.9 0 1.3.3 1.3.3z"/></svg></div>
    <div class="fa-sa-search">${ICON.search}<span>Search</span></div>
    ${item(ICON.home, 'Home')}${item(ICON.orders, 'Orders')}${item(ICON.products, 'Products')}${item(ICON.customers, 'Customers')}${item(ICON.analytics, 'Analytics')}
    <div class="fa-sa-h">Sales channels</div>${item(ICON.store, 'Online Store')}
    <div class="fa-sa-h">Apps</div>
    <div class="fa-sa-app">${ICON.apps}<span>Fashi Try-On</span></div>
    ${app(null, 'Home')}${app('usage', 'Usage statistics')}${app('activity', 'Activity log')}${app(null, 'Help &amp; FAQ')}
  </aside>`;
}

function topbar(title, action) {
  return `<div class="fa-pt">
    <span class="fa-pt-back">${ICON.back}</span><span class="fa-pt-app">${ICON.apps}</span><span class="fa-pt-sep">/</span><b>${title}</b>
    <button type="button" class="fa-pt-primary" data-download>${ICON.download}${action}</button><span class="fa-pt-more">${ICON.dots}</span>
  </div>`;
}

function periodAside(s) {
  return `<div class="fa-pa">
    <div class="fa-pa-h">Period</div>
    <label>From</label><div class="fa-pa-field">${ICON.calendar}${fmtDate(s.from)}</div>
    <label>To</label><div class="fa-pa-field">${ICON.calendar}${fmtDate(s.to)}</div>
    <div class="fa-pa-chips">${PRESETS.map(([id, l]) => `<button type="button" class="fa-pc${s.preset === id ? ' fa-on' : ''}" data-preset="${id}">${l}</button>`).join('')}</div>
  </div>`;
}

// ---------- Usage statistics (app.tracking.tsx) ----------

function usagePage(s) {
  const events = EVENTS.filter((e) => inPeriod(s, e.at));
  const counts = Object.fromEntries(Object.keys(LABELS).map((t) => [t, 0]));
  const seg = { customer: 0, guest: 0 };
  events.forEach((e) => {
    counts[e.type]++;
    seg[e.shopper]++;
  });
  const purchases = PURCHASES.filter((p) => inPeriod(s, p.at));
  const revenue = purchases.reduce((a, p) => a + p.amount, 0);
  const runs = counts.tryon_run;
  const success = runs > 0 ? Math.round((counts.tryon_success / runs) * 100) : null;
  const bagRate = counts.add_to_bag > 0 ? Math.round((purchases.length / counts.add_to_bag) * 100) : null;
  const label = `${s.from} → ${s.to}`;

  const cards = FUNNEL.map((type, i) => {
    const v = counts[type];
    const prev = i > 0 ? counts[FUNNEL[i - 1]] : 0;
    const rate = i > 0 && prev > 0 ? Math.round((v / prev) * 100) : null;
    return `<div class="fa-fk">
      <div class="fa-fk-l"><span class="fa-ic fa-ic-${TONES[type]}">${EVENT_ICON[type]}</span>${LABELS[type]}</div>
      <div class="fa-fk-v">${v.toLocaleString('en-US')}</div>
      ${rate !== null ? badge(rate >= 50 ? 'success' : 'neutral', `${rate}% of previous`) : ''}
    </div>`;
  }).join('');

  const rows = purchases
    .map(
      (p) => `<tr><td class="fa-mu">${fmtTime(p.at)}</td><td><span class="fa-pr"><img src="${p.product.image}" alt=""><span class="fa-pr-t">${p.product.title}</span></span></td><td class="fa-mu">#${p.order}</td><td class="fa-r">${p.amount.toFixed(2)} ${p.currency}</td></tr>`,
    )
    .join('');

  return `${topbar('Usage statistics', 'Download report (PDF)')}
    <div class="fa-pg"><div class="fa-pg-main">
      <section class="fa-pcard fa-pcard-hero"><span class="fa-iso">${ISO}</span><div><b>Try-on analytics</b><span>How shoppers use the Fashi "Try it on" widget in your store.</span></div></section>

      <h3 class="fa-ph">Funnel · ${label}</h3>
      <section class="fa-pcard">
        <p>Counts only — no shopper identity or personal data is stored.</p>
        <div class="fa-fgrid">${cards}</div>
        <div class="fa-brow">${badge(counts.tryon_error > 0 ? 'critical' : 'neutral', `${counts.tryon_error} errors`, ICON.alert)}${success !== null ? badge('success', `${success}% success rate`, ICON.check) : ''}</div>
      </section>

      <h3 class="fa-ph">Purchases from try-on</h3>
      <p class="fa-psub">Paid orders matched to a try-on by cart token. Only orders the widget influenced are counted — no customer identity is stored.</p>
      <section class="fa-pcard">
        <div class="fa-brow fa-top">${badge('success', `${purchases.length} purchases`, ICON.cash)}${purchases.length ? badge('success', `${revenue.toFixed(2)} USD`) : ''}${bagRate !== null ? badge('neutral', `${bagRate}% of add-to-bag`) : ''}</div>
        ${purchases.length
          ? `<table class="fa-pt-t"><colgroup><col style="width:158px"><col><col style="width:132px"><col style="width:92px"></colgroup><thead><tr><th>Time</th><th>Product</th><th>Order</th><th class="fa-r">Amount</th></tr></thead><tbody>${rows}</tbody></table>
             <div class="fa-pager"><button type="button" disabled>${ICON.prev}</button><button type="button" disabled>${ICON.next}</button></div>`
          : '<p>No attributed purchases in this period yet.</p>'}
      </section>

      <h3 class="fa-ph">Who tried it on</h3>
      <section class="fa-pcard">
        <p>Logged-in customer vs guest — an anonymous segment, never an identity.</p>
        <div class="fa-brow">${badge('success', `Customers: ${seg.customer}`, ICON.person)}${badge('neutral', `Guests: ${seg.guest}`)}</div>
      </section>
    </div>${periodAside(s)}</div>`;
}

// ---------- Activity log (app.tracking_.activity.tsx) ----------

function activityPage(s) {
  const events = EVENTS.filter((e) => inPeriod(s, e.at));
  const q = s.q.trim().toLowerCase();
  const tabCount = (types) => events.filter((e) => !types || types.includes(e.type)).length;
  const tab = TABS.find((t) => t.id === s.tab);
  const filtered = events.filter(
    (e) =>
      (!tab.types || tab.types.includes(e.type)) &&
      (!q || (e.product.title || '').toLowerCase().includes(q) || LABELS[e.type].toLowerCase().includes(q) || e.type.includes(q)),
  );
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(s.page, pages - 1);
  const rows = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return `${topbar('Activity log', 'Download activity (PDF)')}
    <div class="fa-pg"><div class="fa-pg-main">
      <section class="fa-pcard fa-pcard-row"><button type="button" class="fa-plink" data-page="usage">← Back to usage statistics</button><span>${s.from} → ${s.to}</span></section>

      <h3 class="fa-ph">Events</h3>
      <section class="fa-pcard">
        <div class="fa-tabs">${TABS.map((t) => `<button type="button" class="fa-tb${t.id === s.tab ? ' fa-on' : ''}" data-tab="${t.id}">${t.label} (${tabCount(t.types)})</button>`).join('')}</div>
        <label class="fa-sf-l">Search activity</label>
        <div class="fa-sfield">${ICON.search}<input type="search" data-q placeholder="Search by product or event" value="${s.q.replace(/"/g, '&quot;')}"></div>
        <div data-rows>${eventRows(rows, filtered.length, page, pages)}</div>
      </section>
    </div>${periodAside(s)}</div>`;
}

function eventRows(rows, total, page, pages) {
  if (!total) return '<p class="fa-empty">No events match this filter.</p>';
  const body = rows
    .map(
      (e) => `<tr><td class="fa-mu">${fmtTime(e.at)}</td>
        <td>${badge(TONES[e.type], LABELS[e.type], EVENT_ICON[e.type])}</td>
        <td>${e.shopper === 'customer' ? badge('success', 'Customer', ICON.person) : badge('neutral', 'Guest')}</td>
        <td>${e.product.title ? `<span class="fa-pr"><img src="${e.product.image}" alt=""><span class="fa-pr-t">${e.product.title}</span></span>` : '<span class="fa-mu">—</span>'}</td>
        <td>${e.error ? `<span title="${e.error}">${badge('critical', e.error)}</span>` : '<span class="fa-mu">—</span>'}</td></tr>`,
    )
    .join('');
  // Fixed columns: the table keeps to the main column instead of running under the Period aside.
  return `<table class="fa-pt-t fa-ev"><colgroup><col style="width:156px"><col style="width:138px"><col style="width:96px"><col><col style="width:40px"></colgroup><thead><tr><th>Time</th><th>Event</th><th>Shopper</th><th>Product</th><th>Detail</th></tr></thead><tbody>${body}</tbody></table>
    <div class="fa-pager"><button type="button" data-pg="-1"${page > 0 ? '' : ' disabled'}>${ICON.prev}</button><button type="button" data-pg="1"${page < pages - 1 ? '' : ' disabled'}>${ICON.next}</button></div>`;
}

// The Fashi isotype (app/public/fashi-isotipo.svg).
const ISO =
  '<svg viewBox="0 0 417 417" aria-hidden="true"><path d="M181.968 159.896C198.536 144.181 208.464 144.497 227.209 159.896C230.97 162.987 253.33 195.443 268.16 194.331C289.577 192.725 293.214 167.01 307.53 172.133C321.846 177.256 291.714 213.21 273.529 218.236C257.55 222.653 241.57 205.055 239.528 206.284C230.968 211.44 233.321 268.322 233.322 268.351L223.547 363.377H184.594L177.077 268.351C177.077 268.351 172.186 272.474 162.404 268.351C152.622 264.227 165.399 175.613 181.968 159.896ZM203.008 53C226.476 53 245.501 71.95 245.501 95.3252C245.501 118.7 226.476 137.649 203.008 137.649C179.539 137.649 160.514 118.7 160.514 95.3252C160.514 71.95 179.539 53 203.008 53Z" fill="#6001D3"/></svg>';

// ---------- room wiring ----------

function initial(page) {
  return { page, preset: '30d', ...presetRange('30d'), tab: 'all', q: '', page_: 0, toast: null };
}

function draw(el, s) {
  el.innerHTML = `<div class="fa-sadmin">${sidebar(s.page)}<main class="fa-sm" data-scroll>${s.page === 'activity' ? activityPage({ ...s, page: s.page_ }) : usagePage(s)}</main>
    <div class="fa-toast" data-toast hidden></div></div>`;
}

export function prepareAdmin(el, page) {
  draw(el, initial(page));
}

// Every control on both pages works: the sidebar and the back link switch page, the period chips
// refilter both pages, the tabs and the search filter the log, the arrows page through it.
export function playAdmin(el, page, ctx) {
  const s = initial(page);
  let toastTimer = null;
  const redraw = (keepScroll) => {
    const top = keepScroll ? el.querySelector('[data-scroll]')?.scrollTop : 0;
    draw(el, s);
    el.querySelector('[data-scroll]').scrollTop = top || 0;
    ctx.repaint(el);
  };
  const toast = (text) => {
    const t = el.querySelector('[data-toast]');
    t.textContent = text;
    t.hidden = false;
    ctx.repaint(el);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      t.hidden = true;
      ctx.repaint(el);
    }, 2400);
  };
  el.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.page) {
      s.page = d.page;
      return redraw(false);
    }
    if (d.preset) {
      Object.assign(s, { preset: d.preset, ...presetRange(d.preset), page_: 0 });
      return redraw(true);
    }
    if (d.tab) {
      Object.assign(s, { tab: d.tab, page_: 0 });
      return redraw(true);
    }
    if (d.pg) {
      s.page_ += +d.pg;
      return redraw(true);
    }
    if ('download' in d) toast('In the app this downloads the PDF report. Nothing is downloaded here.');
  });
  // The search filters as you type, like the shipped s-search-field onInput.
  el.addEventListener('input', (e) => {
    if (!e.target.matches('[data-q]')) return;
    s.q = e.target.value;
    s.page_ = 0;
    const events = EVENTS.filter((x) => inPeriod(s, x.at));
    const tab = TABS.find((t) => t.id === s.tab);
    const q = s.q.trim().toLowerCase();
    const filtered = events.filter(
      (x) =>
        (!tab.types || tab.types.includes(x.type)) &&
        (!q || (x.product.title || '').toLowerCase().includes(q) || LABELS[x.type].toLowerCase().includes(q) || x.type.includes(q)),
    );
    el.querySelector('[data-rows]').innerHTML = eventRows(filtered.slice(0, PAGE_SIZE), filtered.length, 0, Math.max(1, Math.ceil(filtered.length / PAGE_SIZE)));
    ctx.repaint(el);
  });
  // Arriving in the room opens it on its own page again, on the default period.
  new MutationObserver(() => {
    if (el.classList.contains('active-room') && s.page !== page) {
      Object.assign(s, initial(page));
      redraw(false);
    }
  }).observe(el, { attributes: true, attributeFilter: ['class'] });
  return () => el.querySelector(s.page === 'usage' ? '[data-preset="7d"]' : '[data-tab="error"]');
}
