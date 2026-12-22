'use strict';

const objects = {
  ivory: {
    name: 'Monolith Table Lamp', group: 'Lighting', finish: 'Ivory', price: 780, image: 0,
    material: 'Fluted glass, woven cord and brass', dimensions: 'Ø 42 × H 48 cm', designer: 'iren',
    text: 'Light passes through fine vertical ribs in the dome. The glow reaches the wall behind the lamp, picking up the grain of plaster or timber.',
    care: 'Unplug and let the shade cool. Lift dust from the ribs and the cord with a soft brush.'
  },
  black: {
    name: 'Monolith Table Lamp', group: 'Lighting', finish: 'Black', price: 720, image: 8, detail: 6,
    material: 'Blackened metal, woven cord and brass', dimensions: 'Ø 42 × H 48 cm', designer: 'iren',
    text: 'A shallow metal dome keeps the light below eye level. Set it near the edge of a desk to cast a wide circle across the work surface.',
    care: 'Unplug and let the shade cool. Wipe with a dry cloth and brush the cord lightly.'
  },
  chair: {
    name: 'Monolith Armchair', group: 'Seating', finish: 'Ochre', price: 2290, image: 1, detail: 2,
    material: 'Oak and wool bouclé', dimensions: 'W 74 × D 76 × H 72 cm · Seat 42 cm', designer: 'toma',
    text: 'The arm meets the front leg just beyond the edge of the cushion. As you stand, there is a little more wood under the palm to push against.',
    care: 'Use a soft upholstery brush on low suction. Blot spills without rubbing the loops of wool.'
  },
  floor: {
    name: 'Monolith Floor Lamp', group: 'Lighting', finish: 'Graphite', price: 1680, image: 5, detail: 3,
    material: 'Dark steel and opal glass', dimensions: 'W 86 × D 54 × H 178 cm', designer: 'iren',
    text: 'Four globes sit at different heights on a branching stem. Between them the wall stays visible, even when the lamp stands in front of a window.',
    care: 'Disconnect the lamp. Once cool, dust each globe with a soft cloth, steadying it with one hand.'
  },
  table: {
    name: 'Monolith Side Table', group: 'Tables', finish: 'Charcoal', price: 860, image: 10,
    material: 'Stained oak and steel', dimensions: 'Ø 56 × H 48 cm', designer: 'toma',
    text: 'A thin edge lets the circular top almost disappear when seen from a chair. The legs angle out to leave a clear space under the centre.',
    care: 'Wipe along the grain with a dry cloth. Use a coaster under drinks and lift the table to move it.'
  }
};
const pages = {
  about: {
    title: 'Objects for Living.', image: 3,
    paragraphs: [
      'FORM is a contemporary furniture house founded by architects. Our first drawing of a chair is a plan of the room where it will stand.',
      'We draw the swing of a door, the path to a window, the reach from a seat to a lamp. These small distances give the Monolith collection its proportions.'
    ], links: ['designers','projects','collections','terms']
  },
  designers: { title: 'Designers', links: ['toma','iren'] },
  toma: {
    title: 'Toma Vale', image: 2,
    paragraphs: [
      'Co-founder · Architecture and furniture',
      'Toma draws sections through stairs and seats at the same scale. His notebook is full of handrails, especially the few centimetres at the end where the hand comes away from the wood.',
      'For the Monolith Armchair he carried that detail across to the arm. The end rounds under the fingertips, while the top stays broad enough to rest a forearm.'
    ], links: ['chair','table','joinery']
  },
  iren: {
    title: 'Iren Sol', image: 0,
    paragraphs: [
      'Co-founder · Architecture and light',
      'Iren begins each lighting study with a folded paper room. She cuts openings in the walls and moves a single bulb around the model, marking the shadows in pencil.',
      'The two table lamps grew out of the same room. In one drawing a glass dome lights the plaster behind a desk. In the other, a dark shade leaves the wall in shadow and brings the light down to a page.'
    ], links: ['ivory','black','floor']
  },
  journal: { title: 'Journal', links: ['material-story','joinery','story-01','designers'] },
  'material-story': {
    title: 'Brass against leather', image: 4,
    paragraphs: [
      'A brass stud holds a small valley in the surface of the leather. The shallow dip around it tells you how much padding sits underneath.',
      'Before fixing the stud, the upholsterer stretches the hide over the foam and folds the corners back by hand. Too much tension pulls a crease all the way to the piping. Too little leaves a loose ring around the metal.',
      'The test is done at the window. With the light coming sideways, even a slight ridge casts a shadow. The maker releases a fold, smooths the leather outwards and tries again.'
    ], links: ['joinery','journal']
  },
  joinery: {
    title: 'Where the hand rests', image: 2,
    paragraphs: [
      'Follow the grain along the arm of the chair. At the front it runs a little beyond the leg, ending in a soft lip.',
      'A flat sanding block keeps the top level. To turn the edge the maker changes tools, wrapping abrasive paper around a short length of cork. The cork gives just enough to follow the curve.',
      'The last check happens with eyes closed. A thumb drawn under the lip will find the ridge between two passes long before it shows through the finish.'
    ], links: ['chair','toma']
  },
  projects: { title: 'Projects', links: ['living','story-01'] },
  living: {
    title: 'A room facing south', image: 3,
    paragraphs: [
      'Three tall windows set the width of the sitting area. A low glass table keeps the view to the floor open, so the light from each window reaches into the centre of the room.',
      'The ochre chair turns slightly away from the group. From this seat you can follow the conversation on the sofa or look straight out between the palms.'
    ], links: ['chair','floor']
  },
  'story-01': {
    title: 'Monolith · The entrance hall', image: 9,
    paragraphs: [
      'The entrance is only a few steps deep. A bench runs along the wall so two people can sit to take off their shoes without blocking the door.',
      'Toma set the width of the battens by laying sample strips on the floor beside the bench. From the doorway the narrow gaps read as fine pencil lines. Seen from the seat they open into deep grooves.',
      'Iren left the wall beside the door smooth. As the afternoon advances, the same patch of light moves from the ridged timber to the flat panel, and the grain becomes visible again.'
    ], links: ['designers','table','living']
  },
  stores: {
    title: 'Stores', image: 3,
    paragraphs: ['The FORM concept store is online only. Explore the rooms and select a piece for finishes, dimensions and care.'], links: ['collections','projects']
  },
  contact: {
    title: 'Contact',
    paragraphs: ['Prepare a selection to discuss with your architect or interior designer. Save pieces from the collection and copy your list below.', 'This concept studio has no live customer service desk.'], links: ['account','collections']
  },
  privacy: {
    title: 'Privacy Policy',
    paragraphs: ['Your saved objects and cart are stored in this browser. Remove them from your selection and cart, or clear site data to delete them.', 'Searches and demo checkout run on your device. FORM does not collect contact or payment details. GitHub Pages hosts this site and may log requests.'],
    links: ['account','cart']
  },
  terms: {
    title: 'Terms & Conditions',
    paragraphs: ['FORM is a fictional design house. The designers, projects, objects, prices in USD and specifications are illustrative. The images were generated for this concept.', 'Checkout is a demonstration. No payment is taken, no contract is formed and no goods will be shipped.']
  }
};

const ids = Object.keys(objects);
const dialog = document.querySelector('dialog');
const view = document.querySelector('#view');
const back = document.querySelector('#back');
const cartIcon = document.querySelector('[data-page="cart"]');
const key = 'form-monolith';
let cart = {}, saved = [];
try {
  const data = JSON.parse(localStorage.getItem(key));
  for (const id of ids) {
    const qty = data?.cart?.[id];
    if (Number.isInteger(qty) && qty > 0 && qty <= 99) cart[id] = qty;
    if (Array.isArray(data?.saved) && data.saved.includes(id)) saved.push(id);
  }
} catch { /* The collection also works without browser storage. */ }

function count() {
  const n = Object.values(cart).reduce((sum, q) => sum + q, 0);
  if (n) cartIcon.dataset.count = n;
  else delete cartIcon.dataset.count;
  cartIcon.setAttribute('aria-label', 'Shopping Cart, ' + n + ' items');
}
function persist() {
  count();
  try { localStorage.setItem(key, JSON.stringify({ cart, saved })); } catch {}
}
count();

const usd = n => '$' + n.toLocaleString('en-US');
const titles = { account:'Saved objects', collections:'Collections', cart:'Shopping Cart', search:'Search', checkout:'Review order', complete:'Demo complete' };
const title = id => objects[id]?.name || pages[id]?.title || titles[id];
function photo(n) {
  const source = document.querySelector('body > :is(header,main) img[src="assets/' + n + '.jpg"]');
  return '<img src="' + source.src + '" alt="' + source.alt + '">';
}
function row(id) {
  const obj = objects[id];
  const image = (obj || pages[id])?.image;
  return `<a class="item" href="#${id}">
    ${image != null ? photo(image) : ''}
    <span>${title(id)}${obj ? '<small>' + obj.finish + '</small>' : ''}</span>
    ${obj ? usd(obj.price) : '→'}
  </a>`;
}
function article(id) {
  const page = pages[id];
  return (page.image != null ? photo(page.image) : '') +
    (page.paragraphs || []).map(p => '<p>' + p + '</p>').join('') +
    '<div>' + (page.links || []).map(row).join('') + '</div>';
}
function product(id) {
  const obj = objects[id];
  const full = cart[id] === 99;
  const other = id === 'ivory' ? 'black' : id === 'black' ? 'ivory' : null;
  return `${photo(obj.image)}
    <div class="line"><span>${obj.finish} · ${obj.group}</span><span>${usd(obj.price)} USD</span></div>
    ${other ? '<a class="textlink" href="#' + other + '">View in ' + objects[other].finish + '</a>' : ''}
    <p>${obj.text}</p>
    <button class="primary" data-add="${id}" ${full ? 'disabled' : ''}>${full ? 'Cart limit reached' : 'Add to cart'}</button>
    <button class="secondary" data-save="${id}" aria-pressed="${saved.includes(id)}">${saved.includes(id) ? 'Remove from saved' : 'Save object'}</button>
    <p>${obj.material}<br>${obj.dimensions}</p>
    <details><summary>Care</summary><p>${obj.care}</p></details>
    ${obj.detail != null ? photo(obj.detail) : ''}
    <div>Designed by${row(obj.designer)}</div>
    <p class="note">Concept piece · Illustrative price and specifications</p>`;
}
function list() {
  return '<div class="filters">' + ['All','Seating','Lighting','Tables'].map(name =>
    `<button data-filter="${name}" aria-pressed="${name === 'All'}">${name}</button>`).join('') +
    '</div><div id="results">' + ids.map(row).join('') + '</div>';
}
function selection() {
  return saved.length ? `<div>${saved.map(row).join('')}</div>
    <button class="primary" data-copy>Copy selection</button>` :
    '<p>No objects saved yet. Choose “Save object” on a piece to keep it here.</p>';
}
function basket(review) {
  if (!Object.keys(cart).length) return '<p>Your cart is empty.</p>' + row('collections');
  let total = 0;
  const entries = Object.entries(cart).map(([id,qty]) => {
    const obj = objects[id];
    total += qty * obj.price;
    return `<div class="entry">${photo(obj.image)}
      <div><div class="line"><a href="#${id}">${obj.name}</a><span>${usd(qty * obj.price)}</span></div>
      ${obj.finish}
      ${review ? ' × ' + qty : `<div class="stepper" data-id="${id}">
        <button data-qty="-1" aria-label="Decrease ${obj.name} ${obj.finish}">−</button><output>${qty}</output>
        <button data-qty="1" aria-label="Increase ${obj.name} ${obj.finish}" ${qty === 99 ? 'disabled' : ''}>+</button>
        <button data-qty="0">Remove</button></div>`}
      </div></div>`;
  }).join('');
  return `<div>${entries}</div><div class="line" aria-live="polite"><span>Subtotal</span>${usd(total)} USD</div>` +
    (review ? `<p>This is a demonstration. No payment, order or shipment will be made.</p>
      <button class="primary" data-finish>Complete demo order</button><a class="secondary" href="#cart">Edit cart</a>` :
    '<a class="primary" href="#checkout">Checkout</a><a class="secondary" href="#collections">Continue shopping</a>');
}

const screens = {
  search: () => '<input type="search" aria-label="Search FORM" placeholder="Object, material or designer"><div id="results" aria-live="polite">' + ids.map(row).join('') + '</div>',
  collections: list,
  account: () => '<p>Your selection in this browser.</p>' + selection() + row('collections') + row('cart'),
  cart: () => basket(false),
  checkout: () => basket(true),
  complete: () => '<p>Thank you for exploring FORM. No order was placed or payment taken.</p><button class="primary" data-home>Return to FORM</button>'
};
const routes = new Set([...ids,...Object.keys(pages),...Object.keys(screens)]);
const current = () => location.hash.slice(1);
const depth = () => history.state?.depth || 0;
function remember(values) {
  history.replaceState({ ...history.state, ...values }, '');
}

function show() {
  const id = current();
  if (!routes.has(id)) {
    dialog.close();
    return;
  }
  const body = objects[id] ? product(id) : pages[id] ? article(id) : screens[id]();
  view.innerHTML = '<h2 id="heading" tabindex="-1">' + title(id) + '</h2>' + body;
  if (id === 'contact' && saved.length) view.insertAdjacentHTML('beforeend', selection());
  const state = history.state || {};
  if (id === 'search' && state.query) {
    view.querySelector('input').value = state.query;
    search(state.query);
  }
  if (id === 'collections' && state.filter) filterList(state.filter);
  back.hidden = depth() === 0 || (depth() === 1 && !state.fromLink);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = state.scroll || 0;
  (view.querySelector('input') || view.querySelector('h2')).focus({preventScroll:true});
}
function navigate(id) {
  if (id === current()) return;
  if (dialog.open) remember({ scroll: dialog.scrollTop });
  const fromLink = history.state?.fromLink || (dialog.open && !depth());
  history.pushState({depth:depth()+1, fromLink}, '', '#' + id);
  show();
}
let closingToLink = false;
function closePanel() {
  if (depth()) {
    if (history.state.fromLink) closingToLink = true;
    history.go(-depth());
  }
  else {
    history.replaceState(null, '', location.pathname + location.search);
    show();
  }
}
back.onclick = () => history.back();
document.querySelector('#close').onclick = closePanel;
dialog.oncancel = e => { e.preventDefault(); closePanel(); };
dialog.onclick = e => {
  if (e.target === dialog && e.clientX < dialog.getBoundingClientRect().left) closePanel();
};
window.onpopstate = () => {
  if (closingToLink) {
    closingToLink = false;
    history.replaceState(null, '', location.pathname + location.search);
  }
  show();
};
show();

function results(matches) {
  document.querySelector('#results').innerHTML = matches.map(row).join('') ||
    '<p class="empty">No matches. Try “oak”, “lamp” or “brass”.</p>';
}
view.oninput = e => {
  if (e.target.type !== 'search') return;
  remember({ query: e.target.value });
  search(e.target.value);
};
function search(input) {
  const query = input.trim().toLowerCase();
  const words = query.split(/\s+/);
  const matches = ids.filter(id => {
    const obj = objects[id];
    const terms = [obj.name, obj.material, obj.group, obj.finish, title(obj.designer)].join(' ').toLowerCase();
    return words.every(w => terms.includes(w));
  });
  if (query) matches.push(...Object.keys(pages).filter(id => title(id).toLowerCase().includes(query)));
  results(matches);
}
function filterList(group) {
  view.querySelectorAll('[data-filter]').forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.filter === group));
  results(ids.filter(id => group === 'All' || objects[id].group === group));
}

async function copySelection(button) {
  const text = saved.map(id => {
    const obj = objects[id];
    return [obj.name, obj.finish, obj.dimensions, usd(obj.price), new URL('#'+id,location.href).href].join(' · ');
  }).join('\n');
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = 'Selection copied';
  } catch {
    const field = document.createElement('textarea');
    field.readOnly = true;
    field.value = text;
    field.rows = 5;
    field.setAttribute('aria-label','Selection to copy');
    button.replaceWith(field);
    field.select();
  }
}

document.addEventListener('click', event => {
  const el = event.target.closest('button, a');
  if (!el || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  const data = el.dataset;
  const route = data.page || el.hash?.slice(1);
  if (routes.has(route)) {
    event.preventDefault();
    navigate(route);
  } else if (data.filter) {
    remember({ filter: data.filter });
    filterList(data.filter);
  } else if (data.add) {
    cart[data.add] = (cart[data.add] || 0) + 1;
    persist();
    navigate('cart');
  } else if (data.save) {
    const remove = saved.includes(data.save);
    saved = remove ? saved.filter(id => id !== data.save) : [...saved, data.save];
    el.setAttribute('aria-pressed', !remove);
    el.textContent = remove ? 'Save object' : 'Remove from saved';
    persist();
  } else if ('qty' in data) {
    const id = el.closest('[data-id]').dataset.id;
    const qty = Number(data.qty);
    if (!qty || cart[id] + qty <= 0) delete cart[id];
    else cart[id] += qty;
    persist();
    const position = dialog.scrollTop;
    show();
    dialog.scrollTop = position;
    view.querySelector(`[data-id="${id}"] [data-qty="${qty}"]:enabled`)?.focus({preventScroll:true});
  } else if ('finish' in data) {
    cart = {};
    persist();
    navigate('complete');
  } else if ('home' in data) closePanel();
  else if ('copy' in data) copySelection(el);
});
