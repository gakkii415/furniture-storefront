const get = selector => document.querySelector(selector);
const pieces = [
  { name:'Arc Lounge Chair', type:'Seating', material:'Walnut, ivory bouclé', price:2480, by:0,
    size:'82 W × 78 D × 69 H cm. Seat height 38 cm.',
    copy:'A walnut rail turns through a single broad arc, low enough to see across the room when the chair stands empty. The back cushion sits inside the curve, just below the timber.',
    care:'Vacuum the wool with an upholstery nozzle. Blot spills gently with a dry white cloth. Wipe the timber along the grain.' },
  { name:'Isola Coffee Table', type:'Tables', material:'Honed travertine', price:1950, by:1,
    size:'118 W × 64 D × 32 H cm.',
    copy:'Two short columns carry an oval slab. The rounded edge follows a path around the sofa, leaving no sharp corner where people pass.',
    care:'Use coasters. Wipe spills promptly with water and a soft cloth. Acidic cleaners can etch the surface.' },
  { name:'Linea Sideboard', type:'Storage', material:'Walnut veneer, solid oak', price:3640, by:0,
    size:'180 W × 44 D × 62 H cm. One adjustable shelf in each of three compartments.',
    copy:'The grain runs across three flush doors like a single sheet of wood. A recessed base casts a narrow shadow between the cabinet and the floor.',
    care:'Dust with a soft cloth. Avoid prolonged direct sun and standing water. Secure the cabinet to a suitable wall.' },
  { name:'Alba Table Lamp', type:'Lighting', material:'Opal glass, brushed brass', price:690, by:1,
    size:'38 cm diameter × 33 cm high. Base diameter 14 cm.',
    copy:'A softly flattened globe gives a broad wash of light beside a bed or on a low cabinet. A cylindrical brass foot catches a warmer reflection near the surface.',
    care:'Unplug the lamp and let it cool. Dust the globe with a dry microfiber cloth. Avoid metal polish on the brushed base.' }
];
const designers = [
  { name:'Emi Nara', place:'Tokyo',
    bio:'Emi begins with the view through a room. In her drawings, a seated person and a standing person each get a line of sight. The upper edge of a chair or cabinet has to find its place between the two.',
    detail:'Her practice moves between small homes and the furniture inside them. She builds full-size mock-ups in cardboard before making the first cut in timber.' },
  { name:'Luca Orsi', place:'Milan',
    bio:'Luca studied architecture in Milan and spent his first years drawing exhibition rooms. What stayed with him was the way a plinth could change the apparent weight of an object.',
    detail:'He now works between a stone yard and a glass studio. The Isola table and Alba lamp share a simple study of a wide surface balanced on a narrow foot.' }
];
const stories = [
  { name:'A curve shaped by hand', subject:'Walnut', item:0,
    text:['The first mark the maker draws on the Arc is a short pencil line where a palm naturally comes to rest. It marks the transition between the upright leg and the arm. A small ridge here would be felt every time someone sat down.',
    'A spokeshave takes thin curls from the outside of the elbow. At the inner bend the grain changes direction, so the maker turns the frame and works back towards the same pencil mark.',
    'The final pass is made with folded paper, the frame held against a low window. A moving line of light reveals small flats in the curve that a ruler would miss.'] },
  { name:'The weight of stone', subject:'Travertine', item:1,
    text:['Look along the edge of Isola and you can see interrupted lines of pores. Travertine forms as minerals settle out of moving water. The cavities give each slab its own small map.',
    'In the stone yard, the oval is drawn directly onto a slab in chalk. Moving the outline by a few centimeters can bring a quiet band of stone to the front or send it across the middle of the table.',
    'The edge is rounded, then honed to scatter light. Underneath, two short supports sit well inside the perimeter. Seen from a sofa, the shadow between them lets daylight through.'] }
];
const money = value => '$' + value.toLocaleString('en-US');
const icon = '<svg aria-hidden="true"><use href="#arrow"/></svg>';
const image = (index,kind='') => `<span aria-hidden="true" class="image q${index} ${kind}"></span>`;
const listRow = id => `<button class="row" data-item="${id}">${image(id,'thumb')}<span>${pieces[id].name}<span class="meta">${pieces[id].material}</span></span>${money(pieces[id].price)}</button>`;
get('#products').innerHTML = pieces.map((item,i)=>`<button data-item="${i}">${image(i)}
  <span class="between"><span class="name">${item.name}</span>${money(item.price)}</span>
  <span class="meta">${item.material}</span></button>`).join('');

let slide = 0;
function turn(step) {
  const rooms = document.querySelectorAll('.scene');
  slide = (slide + step + rooms.length) % rooms.length;
  rooms.forEach((room,i)=>{
    room.classList.toggle('active',i===slide);
    room.setAttribute('aria-hidden',i!==slide);
  });
  get('#position').textContent = '0' + (slide+1);
  get('.track').style.setProperty('--step', (slide*100)+'%');
  get('#featured').dataset.item = slide;
  get('#featured span').textContent = pieces[slide].name;
}
let touch;
get('.hero').addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true});
get('.hero').addEventListener('touchend',e=>{
  if (!touch) return;
  const dx=touch.clientX-e.changedTouches[0].clientX;
  if (Math.abs(dx)>60 && Math.abs(dx)>Math.abs(touch.clientY-e.changedTouches[0].clientY)*1.5) turn(Math.sign(dx));
  touch=null;
});
const dialog=get('dialog'), content=get('#content'), heading=get('#panel-title');
let historyStack=[];
function show(title,html,reset=false) {
  if (reset || !dialog.open) historyStack=[];
  else historyStack.push({title:heading.textContent, nodes:[...content.childNodes], scroll:dialog.scrollTop, origin:document.activeElement});
  heading.textContent=title;
  content.innerHTML=html;
  get('.return').hidden=!historyStack.length;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
  heading.focus({preventScroll:true});
}
function goBack() {
  const last=historyStack.pop();
  if (!last) return dialog.close();
  heading.textContent=last.title;
  content.replaceChildren(...last.nodes);
  get('.return').hidden=!historyStack.length;
  dialog.scrollTop=last.scroll;
  last.origin.focus({preventScroll:true});
}
get('.return').onclick=goBack;
get('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog && e.clientX<dialog.getBoundingClientRect().left) dialog.close()};
dialog.onclose=()=>{historyStack=[]};

function piece(id) {
  const p=pieces[id];
  show(p.type,`${image(id)}<h3 class="big">${p.name}</h3>
    <div class="between"><span>${p.material}</span><span>${money(p.price)}</span></div>
    <p>${p.copy}</p><button class="solid" data-add="${id}">Add to bag</button>
    <details><summary>Dimensions</summary><p>${p.size}</p></details>
    <details><summary>Material care</summary><p>${p.care}</p></details>
    <button class="line" data-person="${p.by}">Designed by ${designers[p.by].name} ${icon}</button>`);
}
function profile(id) {
  const d=designers[id];
  show('Designers',`${image(2+id,'story')}<h3 class="big">${d.name}</h3>
    <span class="meta">Architect, ${d.place} · Co-founder</span>
    <p>${d.bio}</p><p>${d.detail}</p><h3 class="big">Selected work</h3>
    ${pieces.map((p,i)=>p.by===id?listRow(i):'').join('')}`);
}
function read(id) {
  const s=stories[id];
  show('Material & Craft',`${image(id,'story')}
    <span class="topic">${s.subject}</span><h3 class="big">${s.name}</h3>
    ${s.text.map(t=>'<p>'+t+'</p>').join('')}
    <button class="line" data-item="${s.item}">Explore the ${pieces[s.item].name} ${icon}</button>`);
}
function browse(search=false) {
  show(search?'Search':'Collection',(search?
    '<input type="search" placeholder="Search by piece, designer or material" aria-label="Search the collection">':
    '<select aria-label="Filter by category"><option value="">All pieces</option>'+pieces.map(p=>'<option>'+p.type+'</option>').join('')+'</select>')+
    '<div id="results" aria-live="polite"></div>');
  const input=content.querySelector('input,select'),results=get('#results');
  function update() {
    const parts=input.value.trim().toLowerCase().split(/\s+/);
    results.innerHTML=pieces.map((p,i)=>{
      const tags=[p.name,p.type,p.material,designers[p.by].name].join(' ').toLowerCase();
      return parts.every(part=>tags.includes(part))?listRow(i):'';
    }).join('') || '<p>No pieces found. Try “walnut” or “lamp”.</p>';
  }
  update();
  input.oninput=update;
  if(search) input.focus();
}
const key='form-bag-v1';
let bag=pieces.map(()=>0);
try {
  const stored=JSON.parse(localStorage.getItem(key));
  if (Array.isArray(stored) && stored.length===pieces.length && stored.every(q=>Number.isInteger(q)&&q>=0&&q<=99)) bag=stored;
} catch {}
function save() {
  try {localStorage.setItem(key,JSON.stringify(bag))} catch {}
  const quantity=bag.reduce((a,b)=>a+b,0);
  get('#count').textContent='('+quantity+')';
  get('[data-open="bag"]').setAttribute('aria-label','Shopping bag, '+quantity+' items');
}
save();
function shopping(review=false) {
  if (!bag.some(Boolean)) return show('Shopping bag','<h3 class="big">Your bag is empty.</h3><button class="solid" data-open="collection">Explore the collection</button>',true);
  let sum=0;
  const rows=bag.map((q,i)=>{
    if(!q) return '';
    const item=pieces[i];
    sum+=q*item.price;
    return `<div class="row">${image(i,'thumb')}<div class="flex">
        <div class="between"><span>${item.name}</span>${money(item.price*q)}</div>
        <span class="meta">${item.material}</span>
        ${review ? '<span class="meta">Quantity '+q+'</span>' :
          `<div class="qty"><button data-id="${i}" data-change="-1" aria-label="Decrease ${item.name} quantity">−</button>
          <span>${q}</span><button data-id="${i}" data-change="1" aria-label="Increase ${item.name} quantity" ${q===99?'disabled':''}>+</button>
          <button class="plain" data-id="${i}" data-change="0">Remove</button></div>`}
      </div></div>`;
  }).join('');
  show(review?'Review order':'Shopping bag',rows+`<div class="between total"><span>Subtotal</span>${money(sum)} USD</div>`+
    (review?'<p>This is a concept store. No payment or delivery details are needed. No items will be shipped.</p><button class="solid" data-open="finish">Complete demo order</button><button class="secondary" data-open="bag">Edit bag</button>':
    '<button class="solid" data-open="checkout">Checkout</button><button class="secondary" data-open="collection">Continue shopping</button>'),true);
}
const actions={
  collection:()=>browse(), search:()=>browse(true), bag:()=>shopping(), checkout:()=>shopping(true),
  menu:()=>show('FORM','<nav aria-label="Mobile">'+get('header nav').innerHTML+'</nav>'),
  about:()=>show('About this concept store','<h3 class="big">Objects for Living.</h3><p>FORM is a fictional design house. The designers, stories, specifications and prices are illustrative. The photographs were generated for this concept.</p><p>Your bag is kept in this browser. You can try checkout without sharing personal information or making a payment.</p>'),
  finish:()=>{
    bag.fill(0);save();
    show('Demo checkout','<h3 class="big">Thank you for exploring FORM.</h3><p>The demonstration is complete. No order was placed and no payment was taken.</p><button class="solid" data-open="close">Return to FORM</button>',true);
  },
  close:()=>dialog.close()
};
document.addEventListener('click',e=>{
  const el=e.target.closest('button,a');
  if (!el) return;
  if (el.matches('dialog a')) dialog.close();
  const d=el.dataset;
  if ('step' in d) turn(Number(d.step));
  if ('open' in d) actions[d.open]();
  if ('item' in d) piece(Number(d.item));
  if ('person' in d) profile(Number(d.person));
  if ('story' in d) read(Number(d.story));
  if ('add' in d) {bag[d.add]=Math.min(99,bag[d.add]+1);save();shopping()}
  if ('change' in d) {
    const pos=dialog.scrollTop;
    bag[d.id]=d.change==='0'?0:bag[d.id]+Number(d.change);
    save();shopping();
    dialog.scrollTop=pos;
    get(`[data-id="${d.id}"][data-change="${d.change}"]`)?.focus({preventScroll:true});
  }
});
