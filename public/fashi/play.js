import { prepareAdmin, playAdmin } from './admin.js';

// Fashi's screens, playable. Each room is a working recreation of the real thing: the store,
// the try-on widget and the merchant admin. The widget uses the shipped markup and CSS of
// extensions/fashi-try-on in shopify-fashi (copied verbatim into ./widget), so every class here
// is a real one; only the data and the timing are staged. prepare() draws every room's first
// state into #screens before anything clones it; play() wires one cloned room and returns the
// control the cue should point at.
//
// Photos (Unsplash license; copies in ./img): the store's clothes are engin akyurt's lookbook,
// and the shopper photos are two sample customers in their own dresses. The real widget renders
// the look with AI, which this page does not call, so the "look" is the catalogue photo of the
// piece being worn.

// Served from ./img (800px JPEGs downloaded from Unsplash), so the tour has no outside dependency.
const img = (id) => new URL(`./img/${id}.jpg`, import.meta.url).href;

const DRESS = {
  name: 'Belted Linen Dress',
  price: 128,
  colors: [
    { key: 'terracotta', label: 'Terracotta', hex: '#c8573f', imgs: ['1789110853872-f416085557fa', '1789110853833-bc1a883da2d6'] },
    { key: 'sage', label: 'Sage', hex: '#76805a', imgs: ['1789110853844-d1a86b2c5b9b'] },
    { key: 'mustard', label: 'Mustard', hex: '#e0a92a', imgs: ['1789111161022-1970ba92f3b9', '1789111161016-795db6925e99'] },
    { key: 'ivory', label: 'Ivory', hex: '#efe9dc', imgs: ['1789110520302-3df8ce0410f0'] },
  ],
};
// Sample shopper photos: a customer in her own dress, which the try-on swaps for the store's.
const YOU = ['1642596665646-fbfe9afdde7a', '1598272208961-3d6f9d18f048', '1717632646739-82f5df80c861'];
const BAG = [
  // thumb: a crop of the photo framed on the piece itself (front-facing), for the bag rows.
  { key: 'shirt', slot: 'Top', name: 'Red Utility Shirt', size: 'M', price: 68, img: '1789110854910-3cb575426289', thumb: 'thumb-shirt' },
  { key: 'jeans', slot: 'Bottom', name: 'Distressed Skinny Jeans', size: '27', price: 79, img: '1789110520732-77b1e55c32ea', thumb: 'thumb-jeans' },
  { key: 'shoes', slot: 'Shoes', name: 'Patent Slingback Heels', size: '38', price: 96, img: '1789110519431-0a9bf0af5074', thumb: 'thumb-shoes' },
];
const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
const GEN_MS = 2600;

// Icons exactly as the shipped panel draws them (svg.fashi-i + paths).
const ic = (d) => `<svg class="fashi-i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I = {
  up: ic('<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>'),
  spark: ic('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'),
  sparkPlus: ic('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16v4M17 18h4"/>'),
  lock: ic('<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'),
  person: ic('<circle cx="12" cy="7" r="3"/><path d="M6 21v-1a6 6 0 0 1 12 0v1"/>'),
  sun: ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/>'),
  check: ic('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  cam: ic('<path d="M4 8h3l2-2h6l2 2h3v11H4z"/><circle cx="12" cy="13" r="3.2"/>'),
  bag: ic('<path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'),
  share: ic('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>'),
  redo: ic('<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>'),
  looks: ic('<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 15l4-4 4 4 3-3 5 5"/>'),
  back: ic('<path d="M15 18l-6-6 6-6"/>'),
  trash: ic('<path d="M5 7h14M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>'),
  x: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  xl: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
  dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M5 21h14"/></svg>',
};
// The storefront button's icon (snippets/fashi-icon.liquid, lucide sparkles).
const SPARKLES =
  '<svg class="fashi-tryon__icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .962 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.962 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></svg>';

const money = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// ---------- storefront ----------

function nav(bag) {
  return `<div class="sf-nav"><div class="logo">LUNARA</div><a>Women</a><a>Men</a><a>New in</a><a>Sale</a>
    <div class="r"><span>Search</span><span class="bagc" data-bag>Bag (${bag})</span></div></div>`;
}

const tryBtn = (extra = '', attrs = '') =>
  `<div class="fashi-tryon${extra}"><button type="button" class="fashi-tryon__btn" data-open${attrs}>${SPARKLES}<span>Try it on</span></button></div>`;

function productPage(st) {
  const c = DRESS.colors[st.color];
  const shots = c.imgs;
  return `${nav(st.bag)}
    <div class="sf-prod">
      <div class="sf-gal">
        <div class="sf-thumbs">${shots
          .map((id, i) => `<button class="sf-th${i === st.thumb ? ' on' : ''}" data-thumb="${i}"><img src="${img(id)}" alt=""></button>`)
          .join('')}</div>
        <div class="sf-hero"><img src="${img(shots[st.thumb] ?? shots[0])}" alt="${DRESS.name}, ${c.label}"></div>
      </div>
      <div class="sf-info">
        <div class="sf-crumb">Women / Dresses / ${DRESS.name}</div>
        <h1>${DRESS.name}</h1>
        <div class="sf-stars">★★★★★ <span>· 128 reviews</span></div>
        <div class="sf-price">${money(DRESS.price)}</div>
        <div class="sf-lab">Color · <b>${c.label}</b></div>
        <div class="sf-colors">${DRESS.colors
          .map((x, i) => `<button class="sw${i === st.color ? ' on' : ''}" data-color="${i}" style="--c:${x.hex}" aria-label="${x.label}"></button>`)
          .join('')}</div>
        <div class="sf-lab">Size</div>
        <div class="sf-sizes">${SIZES.map((s) => `<button class="${s === st.size ? 'on' : ''}" data-size="${s}">${s}</button>`).join('')}</div>
        <button class="sf-atc" data-atc>Add to cart</button>
        ${tryBtn('', st.step ? '' : ' data-hot')}
      </div>
    </div>
    ${tryBtn(' fashi-tryon-float')}
    <div class="credit">Photos · engin akyurt and others / Unsplash</div>`;
}

function cartPage(st) {
  // The dress just added from the try-on sits on top of what was already in the bag. The store
  // shows no label for it; the ring around it is the tour pointing it out (.cb-item.new).
  const c = DRESS.colors[st.color];
  const items = (st.added ? [{ name: DRESS.name, size: `${c.label} · ${st.lookSize}`, price: DRESS.price, img: c.imgs[0], pos: '50% 25%', isNew: true }] : []).concat(
    BAG.map((p) => ({ ...p, size: `Size ${p.size}` })),
  );
  return `${nav(st.bag)}
    <div class="cb">
      <h1>Your bag</h1>
      ${items
        .map(
          (p) => `<div class="cb-item${p.isNew ? ' new' : ''}"><div class="th"><img src="${img(p.thumb || p.img)}" style="object-position:${p.pos || '50% 50%'}" alt=""></div>
          <div class="nm"><b>${p.name}</b><span>${p.size}</span></div><div class="pr">${money(p.price)}</div></div>`,
        )
        .join('')}
      <div class="fashi-bagrow"><button type="button" class="fashi-bagrow__link" data-open${st.added ? ' data-hot' : ''}>${SPARKLES}<span>See these pieces together on you</span></button></div>
      <div class="cb-sub"><span>Subtotal</span><b>${money(items.reduce((a, p) => a + p.price, 0))}</b></div>
      <div class="cb-co">Check out</div>
    </div>
    <div class="credit">Photos · engin akyurt and others / Unsplash</div>`;
}

// ---------- the widget (shipped markup: snippets/fashi-panel.liquid) ----------

const picked = (st) => BAG.filter((p) => st.picks[p.key]);

function lookFor(st) {
  if (st.kind === 'outfit') {
    const p = picked(st);
    return (p.find((x) => x.key === 'shirt') || p.find((x) => x.key === 'jeans') || p[0] || BAG[0]).img;
  }
  return DRESS.colors[st.color].imgs[0];
}

function prodRow(st, cls = '') {
  const c = DRESS.colors[st.color];
  return `<div class="fashi-panel__look${cls}"><span class="fashi-panel__lbl">In this look</span>
    <div class="fashi-panel__prod"><div class="fashi-panel__prod-th"><img src="${img(c.imgs[0])}" alt=""></div>
    <div class="fashi-panel__prod-nm"><b>${DRESS.name}</b><span>${money(DRESS.price)} · ${c.label}</span></div></div></div>`;
}

function stage(st, done) {
  const garment = st.kind === 'outfit' ? (picked(st)[0] || BAG[0]).img : DRESS.colors[st.color].imgs[0];
  const label = st.kind === 'outfit' ? 'Putting the pieces together' : 'Reading your photo';
  return `<div class="fashi-panel__gen${st.kind === 'outfit' ? ' fashi-cart-outfit__gen' : ''}${done ? ' is-done' : ''}" data-gen>
    <div class="fashi-panel__gen-stage">
      <img class="fashi-panel__gen-photo" src="${img(YOU[st.photo])}" alt="">
      <img class="fashi-panel__gen-result" src="${img(lookFor(st))}" alt="Your look">
      <span class="fashi-panel__gen-garment"><img src="${img(garment)}" alt=""></span>
      <span class="fashi-panel__tag">AI preview</span>
      <div class="fashi-panel__look-actions">
        <button type="button" class="fashi-panel__look-act" data-zoom aria-label="Preview">${I.zoom}</button>
        <button type="button" class="fashi-panel__look-act" data-note="Demo: nothing was downloaded." aria-label="Download">${I.dl}</button>
      </div>
    </div>
    <div class="fashi-panel__gen-txt" data-chrome${done ? ' hidden' : ''}><b data-genlabel>${label}</b><span data-pct>0%</span></div>
    <div class="fashi-panel__bar" data-chrome${done ? ' hidden' : ''}><i class="fashi-panel__bar-fill" data-bar></i></div>
    ${st.kind === 'outfit' ? '' : `<button type="button" class="fashi-panel__keep" data-keep data-chrome${done ? ' hidden' : ''}>Keep browsing, tell me when it is ready</button>`}
  </div>`;
}

function feedback(st) {
  if (st.fb === 'done') return `<div class="fashi-panel__fb"><p class="fashi-panel__fb-thanks">Thanks — this helps improve your looks.</p></div>`;
  if (st.fb === 'no')
    return `<div class="fashi-panel__fb"><div class="fashi-panel__fb-row"><span>What was off?</span><div class="fashi-panel__chips">${['Fit', 'Colour', 'My face', 'My body', 'Something else']
      .map((r) => `<button type="button" data-fb="done">${r}</button>`)
      .join('')}</div></div></div>`;
  return `<div class="fashi-panel__fb"><div class="fashi-panel__fb-row"><span>Does this look right?</span><div class="fashi-panel__chips"><button type="button" data-fb="done">Yes</button><button type="button" data-fb="no">Not quite</button></div></div></div>`;
}

function screen(st) {
  const c = DRESS.colors[st.color];
  const you = img(YOU[st.photo]);
  const done = !st.fresh;
  switch (st.step) {
    case 'welcome':
      return `<div class="fashi-panel__screen">
        <div class="fashi-panel__duo">
          <div class="fashi-panel__card fashi-panel__card--g"><img src="${img(c.imgs[0])}" alt=""></div>
          <div class="fashi-panel__card fashi-panel__card--you"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.4"/><path d="M5 20v-1a7 7 0 0 1 14 0v1"/></svg></div>
        </div>
        <h3 class="fashi-panel__h">Your photo. This piece. One look.</h3>
        <ul class="fashi-panel__steps">
          <li><span class="fashi-panel__step-n">${I.up}</span><div><b>Add one photo of yourself</b><span>From your gallery or your camera.</span></div></li>
          <li><span class="fashi-panel__step-n">${I.spark}</span><div><b>We style the piece on you</b><span>It takes about 20 seconds.</span></div></li>
          <li><span class="fashi-panel__step-n">${I.lock}</span><div><b>Your photo stays yours</b><span>Sent securely to Fashi to create your look, then deleted within 24 hours. Never sold, used for ads, or to train AI.</span></div></li>
        </ul>
        <div class="fashi-panel__col">
          <button type="button" class="fashi-panel__btn" data-go="addphoto" data-hot>Agree and continue</button>
          <button type="button" class="fashi-panel__btn fashi-panel__btn--txt" data-close>Not now</button>
        </div>
        <p class="fashi-panel__fine">By continuing you accept the <a>photo and privacy terms</a>. Looks are created with AI, so fit and colour can differ from the real garment.</p>
      </div>`;
    case 'addphoto':
      return `<div class="fashi-panel__screen">
        <h3 class="fashi-panel__h">Add a photo of yourself</h3>
        <div class="fashi-panel__note">${I.person}<div><b>A full-length photo gives the truest look</b><span>Head to toe, facing the camera. Only have a selfie? We can pair your face with a reference body.</span></div></div>
        <div class="fashi-panel__tips">
          <div class="fashi-panel__tip">${I.sun}Even light, no flash</div>
          <div class="fashi-panel__tip">${I.check}Just you in the frame</div>
          <div class="fashi-panel__tip">${I.check}Fitted clothes help</div>
          <div class="fashi-panel__tip">${I.check}Plain background</div>
        </div>
        <div class="fashi-panel__col">
          <button type="button" class="fashi-panel__btn" data-go="pick" data-hot>${I.up}Upload a photo</button>
          <button type="button" class="fashi-panel__btn fashi-panel__btn--sec" data-go="pick">${I.cam}Take a photo</button>
        </div>
        <p class="fashi-panel__fine">Demo: you pick one of three sample customer photos.</p>
      </div>`;
    case 'pick':
      // Stands in for the phone's photo picker: three sample customers, each in her own dress.
      return `<div class="fashi-panel__screen">
        <div class="fashi-panel__subhead"><button type="button" class="fashi-panel__back" data-go="addphoto" aria-label="Back">${I.back}</button>
          <div class="fashi-panel__subtitle"><b>Choose a photo</b><span>Sample photos · demo</span></div></div>
        <div class="fashi-panel__grid">${YOU.map(
          (id, i) => `<button type="button" class="fashi-panel__look-open" data-photo="${i}"${i === 0 ? ' data-hot' : ''}><img src="${img(id)}" alt="Sample photo ${i + 1}"><span class="fashi-panel__look-cap"><b>Sample ${i + 1}</b><span>Full length</span></span></button>`,
        ).join('')}</div>
      </div>`;
    case 'review':
      return `<div class="fashi-panel__tryon">
        <div class="fashi-panel__photo">
          <img class="fashi-panel__photo-img" src="${you}" alt="Your photo">
          <span class="fashi-panel__badge">${I.check}Photo looks good</span>
          <button type="button" class="fashi-panel__change" data-go="pick">Change photo</button>
        </div>
        ${prodRow(st)}
        <button type="button" class="fashi-panel__generate" data-generate data-hot>${I.sparkPlus}Try it on now</button>
        <p class="fashi-panel__fine">Takes about 20 seconds. You can keep browsing while it runs.</p>
      </div>`;
    case 'gen':
      return `<div class="fashi-panel__tryon">${stage(st, false)}</div>`;
    case 'result':
      return `<div class="fashi-panel__tryon">${stage(st, done)}
        ${prodRow(st, ' is-entering')}
        <div class="fashi-panel__sizes"><span class="fashi-panel__lbl">Size</span>
          <div class="fashi-panel__sz" role="group" aria-label="Size">${SIZES.map((s) => `<button type="button" data-looksize="${s}" aria-pressed="${s === st.lookSize}">${s}</button>`).join('')}</div></div>
        <button type="button" class="fashi-panel__bag" data-addbag data-hot>${I.bag}<span>Add to bag</span></button>
        <div class="fashi-panel__btnrow">
          <button type="button" class="fashi-panel__btn fashi-panel__btn--sec" data-note="Link copied. (Demo: nothing was shared.)">${I.share}Share</button>
          <button type="button" class="fashi-panel__btn fashi-panel__btn--sec" data-go="review">${I.redo}New photo</button>
        </div>
        ${feedback(st)}
      </div>`;
    case 'added':
      return `<div class="fashi-panel__col fashi-panel__cart-confirmation">
        <h3 class="fashi-panel__h">You’re all set!</h3>
        <div class="fashi-panel__prod fashi-panel__cart-item"><div class="fashi-panel__prod-th"><img src="${img(c.imgs[0])}" alt=""></div>
          <div class="fashi-panel__prod-nm"><b>${DRESS.name}</b><span>${c.label} / ${st.lookSize}</span></div></div>
        <button type="button" class="fashi-panel__btn" data-close>Keep browsing</button>
        <a class="fashi-panel__viewbag" data-close>View bag</a>
      </div>`;
    case 'mylooks':
      return `<div class="fashi-panel__screen">
        <div class="fashi-panel__subhead"><button type="button" class="fashi-panel__back" data-back aria-label="Back">${I.back}</button>
          <div class="fashi-panel__subtitle"><b>My looks</b><span>${st.looks.length} ${st.looks.length === 1 ? 'look' : 'looks'} in this store</span></div></div>
        ${st.looks.length
          ? `<div class="fashi-panel__grid">${st.looks
              .map((l) => `<button type="button" class="fashi-panel__look-open" data-zoom="${l.img}"><img src="${img(l.img)}" alt=""><span class="fashi-panel__look-cap"><b>${l.name}</b><span>Just now</span></span></button>`)
              .join('')}</div>`
          : '<p class="fashi-panel__empty">No looks yet. Your looks will show up here after you try something on.</p>'}
        <p class="fashi-panel__fine">Your photo and looks are deleted automatically. You can also remove them right now.</p>
        <button type="button" class="fashi-panel__btn fashi-panel__btn--sec" data-confirm>${I.trash}Delete my photo and looks</button>
        ${st.confirm
          ? `<div class="fashi-panel__confirm"><div class="fashi-panel__confirm-box" role="alertdialog" aria-label="Delete photo and looks">
              <h3 class="fashi-panel__h">Delete your photo and looks?</h3>
              <p class="fashi-panel__p">They are removed from this store right away. This cannot be undone.</p>
              <div class="fashi-panel__col"><button type="button" class="fashi-panel__btn" data-wipe>Delete everything</button><button type="button" class="fashi-panel__btn fashi-panel__btn--sec" data-keepall>Keep them</button></div>
            </div></div>`
          : ''}
      </div>`;
    case 'build':
      return `<div class="fashi-panel__screen fashi-cart-build">
        <div class="fashi-panel__subhead"><div class="fashi-panel__subtitle"><b>Build your look</b><span>Pieces from your bag</span></div></div>
        <div class="fashi-cart-build__photo"><span class="fashi-cart-build__avatar"><img src="${you}" alt=""></span><span class="fashi-cart-build__photo-txt">Using your saved photo</span><button type="button" class="fashi-cart-build__change" data-nextphoto>Change</button></div>
        <span class="fashi-cart-build__section">In your bag</span>
        <div class="fashi-cart-build__list">${BAG.map(
          (p) => `<label class="fashi-cart-build__item"><span class="fashi-cart-build__th"><img src="${img(p.thumb)}" alt=""></span>
            <span class="fashi-cart-build__nm"><b>${p.name}</b><span>${p.slot} · ${p.size}</span></span>
            <input type="checkbox" class="fashi-cart-build__check" data-pick="${p.key}"${st.picks[p.key] ? ' checked' : ''}></label>`,
        ).join('')}</div>
        <button type="button" class="fashi-panel__btn fashi-cart-build__create" data-generate${picked(st).length ? '' : ' disabled'}>${I.spark}<span>Create look</span></button>
        <p class="fashi-cart-build__note">The whole outfit counts as one look.</p>
      </div>`;
    case 'outfit': {
      const p = picked(st);
      return `<div class="fashi-panel__screen fashi-cart-outfit">
        ${st.ready ? `<div class="fashi-cart-outfit__head"><div class="fashi-panel__subtitle"><b>Your look</b><span>${p.length} ${p.length === 1 ? 'piece' : 'pieces'} together</span></div></div>` : ''}
        ${stage(st, done)}
        ${st.ready
          ? `<span class="fashi-panel__lbl fashi-cart-outfit__lbl">In this look</span>
            <div class="fashi-cart-outfit__list">${p.map((x) => `<div class="fashi-cart-outfit__row"><img src="${img(x.thumb)}" alt=""><div class="fashi-cart-outfit__info"><b>${x.name}</b><span>${money(x.price)} · In your bag</span></div></div>`).join('')}</div>
            <button type="button" class="fashi-panel__bag fashi-cart-outfit__back" data-close>${I.bag}<span>Back to bag · ${money(p.reduce((a, x) => a + x.price, 0))}</span></button>
            <button type="button" class="fashi-panel__btn fashi-panel__btn--sec" data-go="build">${I.redo}Change pieces</button>
            ${feedback(st)}`
          : ''}
      </div>`;
    }
  }
  return '';
}

function panel(st) {
  const product = st.kind === 'outfit' ? 'Your bag' : DRESS.name;
  const chip = st.looks.length
    ? `<button type="button" class="fashi-panel__chip" data-mylooks aria-label="My looks">${I.looks}<span>${st.looks.length}</span></button>`
    : '';
  return `<div class="fashi-panel__header">
      <div class="fashi-panel__title"><b>Try it on</b><span class="fashi-panel__product">${product}</span></div>
      ${chip}
      <button type="button" class="fashi-panel__close" aria-label="Close" data-close>${I.x}</button>
    </div>
    <div class="fashi-panel__body">${screen(st)}
      <p class="fashi-panel__status" data-status hidden></p>
      <i class="fashi-panel__flash" data-flash></i>
    </div>
    <div class="fashi-panel__footer">Powered by Fashi</div>`;
}

// ---------- rooms ----------

// Rooms 1-3 are one flow, a step per room: the store ends on "Agree and continue", the photo
// room on "Try it on now", and the result room opens on the loading look and ends in the bag.
// What the visitor picks on the way (the dress colour, the photo) carries into the next room.
const START = {
  store: { page: 'product', step: null },
  welcome: { page: 'product', step: 'addphoto' },
  result: { page: 'product', step: 'gen', fresh: true },
  build: { page: 'cart', step: 'build', kind: 'outfit' },
};
const shared = { color: 0, photo: 0 };

function initial(id) {
  const s = START[id];
  return {
    page: s.page,
    step: s.step,
    kind: s.kind || 'product',
    color: 0,
    thumb: 0,
    size: 'S',
    bag: BAG.length,
    added: false,
    photo: 0,
    lookSize: 'M',
    fb: null,
    fresh: !!s.fresh,
    ready: false,
    min: false,
    confirm: false,
    prev: null,
    looks: [],
    picks: { shirt: true, jeans: true, shoes: true },
  };
}

function shell() {
  return `<div class="fs-page"></div>
    <div class="fashi-panel-overlay" data-close></div>
    <section class="fashi-panel" role="dialog" aria-modal="true" aria-label="Fashi try it on"></section>
    <button type="button" class="fashi-pill" data-pill hidden>
      <span class="fashi-pill__thumb"><img data-pill-img alt=""><i class="fashi-pill__ring" data-pill-ring></i></span>
      <span class="fashi-pill__txt" data-pill-txt>Creating your look…</span>
      <span class="fashi-pill__cta" data-pill-cta hidden>View</span>
    </button>
    <div class="fashi-panel__zoom" data-zoombox hidden>
      <button type="button" class="fashi-panel__zoom-close" data-unzoom aria-label="Close">${I.xl}</button>
      <img class="fashi-panel__zoom-img" data-zoomimg alt="">
    </div>`;
}

function draw(el, st) {
  el.querySelector('.fs-page').innerHTML = st.page === 'cart' ? cartPage(st) : productPage(st);
  drawPanel(el, st);
}
function drawPanel(el, st) {
  const open = !!st.step && !st.min;
  el.classList.toggle('open', open);
  el.querySelector('.fashi-panel').classList.toggle('is-open', open);
  el.querySelector('.fashi-panel-overlay').classList.toggle('is-open', open);
  el.querySelector('.fashi-panel').innerHTML = st.step ? panel(st) : '';
}

export function prepare(root) {
  root.querySelectorAll('.screen[data-room]').forEach((el) => {
    const id = el.dataset.room;
    if (START[id]) {
      el.innerHTML = shell();
      draw(el, initial(id));
    }
    if (ADMIN[id]) prepareAdmin(el, ADMIN[id]);
  });
}

export function play(el, id, ctx) {
  if (START[id]) return playShop(el, id, ctx);
  if (ADMIN[id]) return playAdmin(el, ADMIN[id], ctx);
  return null;
}

function playShop(el, id, ctx) {
  const st = initial(id);
  let timer = null;
  const q = (s) => el.querySelector(s);
  // The pulse follows the control this room's flow expects next (marked data-hot).
  const hot = () => el.classList.contains('active-room') && ctx.point(q('[data-hot]'));
  const panelOnly = () => {
    drawPanel(el, st);
    ctx.repaint(el);
    hot();
  };
  const all = () => {
    draw(el, st);
    ctx.repaint(el);
    hot();
  };
  const bump = () => {
    st.bag++;
    el.querySelectorAll('[data-bag]').forEach((b) => (b.textContent = `Bag (${st.bag})`));
  };
  const pill = (state) => {
    const p = q('[data-pill]');
    p.hidden = state === 'off';
    q('[data-pill-img]').src = img(state === 'ready' ? lookFor(st) : YOU[st.photo]);
    q('[data-pill-ring]').hidden = state === 'ready';
    q('[data-pill-txt]').textContent = state === 'ready' ? 'Your look is ready' : 'Creating your look…';
    q('[data-pill-cta]').hidden = state !== 'ready';
  };

  // The shipped widget: progress fills, the label steps through three phases, then the look
  // crossfades in over the photo (.is-done) with the sweep flash.
  function generate() {
    st.step = st.kind === 'outfit' ? 'outfit' : 'gen';
    st.fresh = true;
    st.ready = false;
    st.fb = null;
    panelOnly();
    const t0 = performance.now();
    ctx.kick(GEN_MS + 400);
    clearInterval(timer);
    timer = setInterval(() => {
      const p = Math.min(1, (performance.now() - t0) / GEN_MS);
      const pct = Math.round(p * 100);
      const bar = q('[data-bar]');
      if (bar) bar.style.width = `${pct}%`;
      const n = q('[data-pct]');
      if (n) n.textContent = `${pct}%`;
      const lab = q('[data-genlabel]');
      if (lab && st.kind !== 'outfit') lab.textContent = pct < 35 ? 'Reading your photo' : pct < 75 ? 'Fitting the look' : 'Finishing details';
      if (p < 1) return;
      clearInterval(timer);
      st.ready = true;
      st.looks.unshift({ img: lookFor(st), name: st.kind === 'outfit' ? 'Your look' : DRESS.name });
      if (st.kind !== 'outfit') st.step = 'result';
      if (st.min) {
        st.fresh = false;
        drawPanel(el, st);
        pill('ready');
        return ctx.repaint(el);
      }
      panelOnly();
      setTimeout(() => {
        st.fresh = false;
        q('[data-gen]')?.classList.add('is-done');
        q('[data-flash]')?.classList.add('is-on');
        ctx.kick(1200);
        // Once the loading chrome has faded, drop it from the flow (as fashi-panel-view.js does).
        setTimeout(() => {
          el.querySelectorAll('[data-chrome]').forEach((n) => (n.hidden = true));
          ctx.repaint(el);
          // The result is taller than the screen: bring "Add to bag" into view under the look.
          const body = q('.fashi-panel__body');
          const bag = q('[data-addbag]');
          if (body && bag) {
            body.scrollTo({ top: bag.offsetTop + bag.offsetHeight + 12 - body.clientHeight, behavior: 'smooth' });
            ctx.kick(900);
          }
        }, 450);
      }, 60);
    }, 60);
  }

  const onClick = (e) => {
    const a = e.target.closest('button,a,[data-close]');
    if (!a || !el.contains(a) || a.disabled) return;
    const d = a.dataset;
    if (d.thumb != null) {
      st.thumb = +d.thumb;
      return all();
    }
    if (d.color != null) {
      st.color = shared.color = +d.color;
      st.thumb = 0;
      return all();
    }
    if (d.size) {
      st.size = d.size;
      return all();
    }
    if ('atc' in d) {
      bump();
      a.textContent = 'Added ✓';
      return ctx.repaint(el);
    }
    if ('open' in d) {
      // From the bag the result room hands over to "Build your look".
      if (st.page === 'cart' && st.kind !== 'outfit') return ctx.next();
      st.step = st.kind === 'outfit' ? 'build' : st.looks.length ? 'review' : 'welcome';
      return panelOnly();
    }
    if ('pill' in d) {
      st.min = false;
      pill('off');
      return panelOnly();
    }
    if ('keep' in d) {
      st.min = true;
      pill('busy');
      return panelOnly();
    }
    if ('close' in d) {
      if (st.step === 'gen' || (st.step === 'outfit' && st.fresh)) {
        // Closing mid-way keeps it running, like the real widget: it lands in the pill.
        st.min = true;
        pill('busy');
        return panelOnly();
      }
      st.step = null;
      return panelOnly();
    }
    if (d.go) {
      // Consent is the store room's last step: the photo is the next room.
      if (id === 'store' && d.go === 'addphoto') return ctx.next();
      st.step = d.go;
      st.confirm = false;
      return panelOnly();
    }
    if ('mylooks' in d) {
      if (st.step !== 'mylooks') st.prev = st.step;
      st.step = 'mylooks';
      return panelOnly();
    }
    if ('back' in d) {
      st.step = st.prev || 'review';
      st.confirm = false;
      return panelOnly();
    }
    if ('confirm' in d) {
      st.confirm = true;
      return panelOnly();
    }
    if ('keepall' in d) {
      st.confirm = false;
      return panelOnly();
    }
    if ('wipe' in d) {
      st.looks = [];
      st.confirm = false;
      st.step = st.kind === 'outfit' ? 'build' : 'addphoto';
      return panelOnly();
    }
    if ('nextphoto' in d) {
      st.photo = (st.photo + 1) % YOU.length;
      return panelOnly();
    }
    if (d.photo != null) {
      st.photo = shared.photo = +d.photo;
      st.step = 'review';
      return panelOnly();
    }
    // The photo room ends on "Try it on now": the look is made in the next room.
    if ('generate' in d) return id === 'welcome' ? ctx.next() : generate();
    if (d.zoom != null) {
      q('[data-zoomimg]').src = img(d.zoom || lookFor(st));
      q('[data-zoombox]').hidden = false;
      return ctx.repaint(el);
    }
    if ('unzoom' in d) {
      q('[data-zoombox]').hidden = true;
      return ctx.repaint(el);
    }
    if (d.note) {
      const s = q('[data-status]');
      s.textContent = d.note;
      s.hidden = false;
      return ctx.repaint(el);
    }
    if (d.fb) {
      st.fb = d.fb;
      return panelOnly();
    }
    if (d.looksize) {
      st.lookSize = d.looksize;
      el.querySelectorAll('[data-looksize]').forEach((b) => b.setAttribute('aria-pressed', String(b === a)));
      return ctx.repaint(el);
    }
    if ('addbag' in d) {
      // Add to bag closes the widget on the store's bag, with the dress on top.
      st.bag++;
      st.added = true;
      st.page = 'cart';
      st.step = null;
      return all();
    }
  };
  el.addEventListener('click', onClick);
  // Build your look: the rows are <label>s around real checkboxes, as in the shipped widget.
  el.addEventListener('change', (e) => {
    const k = e.target.dataset?.pick;
    if (!k) return;
    st.picks[k] = e.target.checked;
    const c = q('.fashi-cart-build__create');
    if (c) c.disabled = !picked(st).length;
    ctx.repaint(el);
  });

  // Arriving in a room restarts its step, with what was picked in the rooms before.
  function arrive() {
    clearInterval(timer);
    pill('off');
    q('[data-zoombox]').hidden = true;
    Object.assign(st, { min: false, confirm: false, color: shared.color, photo: shared.photo });
    if (id === 'store') Object.assign(st, { page: 'product', step: null });
    if (id === 'welcome') Object.assign(st, { page: 'product', step: 'addphoto' });
    if (id === 'result') {
      Object.assign(st, { page: 'product', added: false, bag: BAG.length, thumb: 0 });
      draw(el, st);
      return generate();
    }
    all();
  }
  let wasActive = false;
  new MutationObserver(() => {
    const now = el.classList.contains('active-room');
    if (now && !wasActive) arrive();
    wasActive = now;
  }).observe(el, { attributes: true, attributeFilter: ['class'] });

  return () => q('[data-hot]');
}

// ---------- admin ----------
// Rooms 5 and 6 open the Fashi Try-On app on Usage statistics and on Activity log (admin.js).
const ADMIN = { dashboard: 'usage', stats: 'activity' };
