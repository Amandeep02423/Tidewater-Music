const PRODUCTS=[
 {id:1,name:"Dreadnought Acoustic Guitar",cat:"Guitars",price:329,c:"#1B7F86"},
 {id:2,name:"Electric Guitar, Sunburst",cat:"Guitars",price:549,c:"#2F5D8A"},
 {id:3,name:"61-Key Digital Piano",cat:"Keys",price:399,c:"#7A4E2D"},
 {id:4,name:"Synth Workstation",cat:"Keys",price:899,c:"#0E3B34"},
 {id:5,name:"Beginner Drum Kit",cat:"Drums",price:479,c:"#1B7F86"},
 {id:6,name:"Cajon Box Drum",cat:"Drums",price:129,c:"#2F5D8A"},
 {id:7,name:"Classic Jazz Vinyl Bundle",cat:"Vinyl",price:59,c:"#7A4E2D"},
 {id:8,name:"Turntable with USB",cat:"Vinyl",price:249,c:"#0E3B34"},
 {id:9,name:"Soprano Ukulele",cat:"Guitars",price:79,c:"#1B7F86"}];
const $=(s,p=document)=>p.querySelector(s);
const getCart=()=>{try{return JSON.parse(localStorage.getItem("cart"))||{}}catch{return{}}};
const saveCart=c=>{try{localStorage.setItem("cart",JSON.stringify(c))}catch{}badge()};
const badge=()=>{const n=Object.values(getCart()).reduce((a,b)=>a+b,0);document.querySelectorAll(".badge").forEach(b=>b.textContent=n)};
const money=n=>"$"+n.toFixed(2);
badge();
$("#menuBtn")?.addEventListener("click",()=>$("nav").classList.toggle("open"));

// Original line-art icons (drawn by our team)
const ICONS={Guitars:'<circle cx="38" cy="66" r="16"/><circle cx="38" cy="66" r="4"/><path d="M49 55L80 20"/><rect x="76" y="8" width="10" height="14" transform="rotate(40 81 15)"/>',
 Keys:'<rect x="10" y="30" width="80" height="42" rx="4"/><path d="M26 30v42M42 30v42M58 30v42M74 30v42"/><path d="M26 30v24M42 30v24M58 30v24M74 30v24" stroke-width="7"/>',
 Drums:'<ellipse cx="50" cy="48" rx="28" ry="9"/><path d="M22 48v24c0 5 12 9 28 9s28-4 28-9V48"/><path d="M28 18l22 28M72 18L52 46"/>',
 Vinyl:'<circle cx="50" cy="50" r="36"/><circle cx="50" cy="50" r="22"/><circle cx="50" cy="50" r="8"/>'};
const icon=c=>`<svg viewBox="0 0 100 100" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[c]}</svg>`;
const cardHTML=(p,btn)=>`<article class="card"><div class="art" style="background:${p.c}">${icon(p.cat)}</div><div class="body"><h3>${p.name}</h3><span>${p.cat}</span><span class="price">${money(p.price)}</span>${btn}</div></article>`;

// Home: waveform and picks
const wave=$("#wave");
if(wave){
 for(let i=0;i<28;i++){const b=document.createElement("i");b.style.setProperty("--d",(.5+Math.random()*1.2).toFixed(2)+"s");b.style.setProperty("--m",(.25+Math.random()*.75).toFixed(2));wave.append(b)}
 $("#waveBtn").addEventListener("click",e=>{const p=wave.classList.toggle("paused");e.target.setAttribute("aria-pressed",!p);e.target.textContent=p?"Resume the waves":"Pause the waves"});
}
$("#picks")?.insertAdjacentHTML("beforeend",[1,3,7].map(id=>cardHTML(PRODUCTS.find(p=>p.id===id),'<a class="btn" href="shop.html">See in shop</a>')).join(""));

// Shop: search, filter, sort
const grid=$("#grid");
if(grid){
 const q=$("#q"),cat=$("#cat"),sort=$("#sort");
 const draw=()=>{
  let list=PRODUCTS.filter(p=>p.name.toLowerCase().includes(q.value.toLowerCase())&&(cat.value==="All"||p.cat===cat.value));
  if(sort.value==="low")list.sort((a,b)=>a.price-b.price);
  if(sort.value==="high")list.sort((a,b)=>b.price-a.price);
  grid.innerHTML=list.length?list.map(p=>cardHTML(p,`<button class="btn" data-id="${p.id}">Add to cart</button>`)).join(""):"<p>No instruments match. Try a different search or category.</p>";
 };
 [q,cat,sort].forEach(e=>e.addEventListener("input",draw));draw();
 grid.addEventListener("click",e=>{const id=e.target.dataset.id;if(!id)return;const c=getCart();c[id]=(c[id]||0)+1;saveCart(c);e.target.textContent="Added";setTimeout(()=>e.target.textContent="Add to cart",900)});
}

// Cart page
const list=$("#cartList");
if(list){
 const draw=()=>{
  const c=getCart();let t=0;
  const rows=Object.entries(c).map(([id,n])=>{const p=PRODUCTS.find(x=>x.id==id);if(!p)return"";t+=p.price*n;
   return`<div class="cartrow"><strong>${p.name}</strong><span><button data-d="${id}" aria-label="Remove one">−</button> ${n} <button data-u="${id}" aria-label="Add one">+</button></span><span>${money(p.price*n)}</span></div>`}).join("");
  list.innerHTML=rows||"<p>Your cart is empty. <a href='shop.html'>Browse the shop</a>.</p>";
  $("#total").textContent=money(t);
 };
 list.addEventListener("click",e=>{const c=getCart(),d=e.target.dataset.d,u=e.target.dataset.u;
  if(d){c[d]--;if(c[d]<1)delete c[d]}if(u)c[u]++;saveCart(c);draw()});
 $("#clear")?.addEventListener("click",()=>{saveCart({});draw()});draw();
}

// Playable keyboard (Web Audio)
const piano=$("#piano");
if(piano){
 const notes=[["A",261.63,"C"],["S",293.66,"D"],["D",329.63,"E"],["F",349.23,"F"],["G",392,"G"],["H",440,"A"],["J",493.88,"B"],["K",523.25,"C"]];
 let ctx;
 const play=f=>{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();const o=ctx.createOscillator(),g=ctx.createGain();
  o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(.3,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+1);o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+1)};
 notes.forEach(([k,f,n])=>{const b=document.createElement("button");b.textContent=n+" ("+k+")";b.addEventListener("click",()=>play(f));b.dataset.k=k;piano.append(b)});
 addEventListener("keydown",e=>{if(e.repeat||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const n=notes.find(x=>x[0]===e.key.toUpperCase());if(n){play(n[1]);const b=piano.querySelector(`[data-k=${n[0]}]`);b.classList.add("down");setTimeout(()=>b.classList.remove("down"),150)}});
}

// Form validation
document.querySelectorAll("form[data-validate]").forEach(f=>{
 f.noValidate=true;
 f.addEventListener("submit",e=>{
  e.preventDefault();let ok=true;
  f.querySelectorAll("[required]").forEach(i=>{
   const err=i.closest("label").querySelector(".err");let m="";
   if(!i.value.trim())m="This field is required.";
   else if(i.type==="email"&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value))m="Enter an email like name@example.com.";
   else if(i.type==="tel"&&!/^[\d\s()+-]{7,}$/.test(i.value))m="Enter a phone number with at least 7 digits.";
   err.textContent=m;if(m)ok=false});
  const msg=f.parentElement.querySelector(".ok");
  if(ok){msg.style.display="block";f.reset()}else msg.style.display="none";
 });
});
