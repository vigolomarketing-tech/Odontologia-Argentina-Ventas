(function(){
const C=CONFIG,$=s=>document.querySelector(s);
const fmt=n=>'$ '+Number(n).toLocaleString('es-AR');
const WA=t=>`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`;
let ov={};try{ov=JSON.parse(localStorage.getItem('oav_ov')||'{}')}catch(e){}
const prods=C.productos.map(p=>Object.assign({},p,ov[p.id]||{})).filter(p=>!p.oculto);
const imgOf=p=>p.imgData||`img/${p.id}.webp`;
const catName=id=>(C.categorias.find(c=>c.id===id)||{}).n||'';
const priceHtml=p=>p.precios&&p.precios.length?`<div class="price"><small>${p.precios[0].txt}</small>${fmt(p.precios[0].v)}</div>`:`<div class="price">Consultar precio</div>`;
// textos
document.title=`${C.nombre} | Equipamiento odontológico en Buenos Aires`;
$('#heroTitle').innerHTML='Innova tu clínica.<br><span>Eleva tu estándar.</span>';
$('#heroSub').textContent=C.descripcion;
$('#waHero').href=WA('¡Hola! Quiero consultar por equipamiento odontológico.');
$('#waNav').href=WA('¡Hola! Quiero consultar por equipamiento odontológico.');
$('#waContact').href=WA('¡Hola! Quiero hacer una consulta.');
$('#fab').href=WA('¡Hola! Quiero hacer una consulta.');
$('#ig').href=C.instagram;$('#ig').textContent=C.instagramUser;
$('#hours').textContent=C.horarios;
$('#benefits').innerHTML=C.beneficios.map((b,i)=>`<div class="card rv"><div class="ic">${i+1}</div><h3>${b.t}</h3><p>${b.d}</p></div>`).join('');
$('#steps').innerHTML=C.pasos.map(s=>`<div class="step rv"><h3>${s.t}</h3><p>${s.d}</p></div>`).join('');
// destacados
const card=p=>`<article class="prod tilt" data-id="${p.id}"><div class="ph"><img src="${imgOf(p)}" alt="${p.n}" loading="lazy"></div><div class="bd"><span class="cat">${catName(p.cat)}</span><h3>${p.n}</h3>${priceHtml(p)}</div></article>`;
$('#feat').innerHTML=prods.filter(p=>p.destacado).map(card).join('');
// ring 3D
const rp=prods.filter(p=>p.destacado).slice(0,8),ring=$('#ring');
ring.innerHTML=rp.map(p=>`<div class="it"><img src="${imgOf(p)}" alt="${p.n}"></div>`).join('');
let ang=0,drag=false,lx=0;
function place(){const n=rp.length,r=Math.max(220,n*34);[...ring.children].forEach((e,i)=>e.style.transform=`rotateY(${i*360/n}deg) translateZ(${r}px)`);ring.style.transform=`translateZ(-${r}px) rotateY(${ang}deg)`}
function loop(){if(!drag)ang-=.25;place();requestAnimationFrame(loop)}
const sc=$('.ring-scene');
sc.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;sc.setPointerCapture(e.pointerId)});
sc.addEventListener('pointermove',e=>{if(drag){ang+=(e.clientX-lx)*.4;lx=e.clientX}});
['pointerup','pointercancel'].forEach(t=>sc.addEventListener(t,()=>drag=false));
if(rp.length)loop();
// catálogo
let cat='all',q='';
$('#chips').innerHTML=[{id:'all',n:'Todo'}].concat(C.categorias).map(c=>`<button class="chip ${c.id==='all'?'on':''}" data-c="${c.id}">${c.n}</button>`).join('');
function render(){
  const l=prods.filter(p=>(cat==='all'||p.cat===cat)&&(p.n+' '+p.d).toLowerCase().includes(q));
  $('#grid').innerHTML=l.length?l.map(card).join(''):'<p class="empty">No encontramos ese producto. Escribinos y lo conseguimos.</p>';
}
$('#chips').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;cat=b.dataset.c;document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===b));render()};
$('#q').oninput=e=>{q=e.target.value.toLowerCase().trim();render()};
render();
// modal
const modal=$('#modal');
function open(id){
  const p=prods.find(x=>x.id===id);if(!p)return;
  const pr=p.precios&&p.precios.length?p.precios.map(x=>`<li><span>${x.txt}</span><b>${fmt(x.v)}</b></li>`).join(''):'<li><span>Precio</span><b>Consultar</b></li>';
  const msg=`¡Hola! Quiero consultar por: ${p.n}`+(p.precios&&p.precios.length?` (${p.precios[0].txt} ${fmt(p.precios[0].v)})`:'');
  $('#mbody').innerHTML=`<div class="ph"><img src="${imgOf(p)}" alt="${p.n}"></div><div class="tx"><span class="cat" style="color:var(--teal);font-weight:700;font-size:.75rem;text-transform:uppercase">${catName(p.cat)}</span><h2 style="font-size:1.8rem;margin:.3rem 0">${p.n}</h2><p style="color:var(--mut)">${p.d}</p><ul>${pr}</ul><a class="btn btn-wa" target="_blank" rel="noopener" href="${WA(msg)}">Consultar por WhatsApp</a></div>`;
  modal.classList.add('open');document.body.style.overflow='hidden';
}
function close(){modal.classList.remove('open');document.body.style.overflow=''}
document.addEventListener('click',e=>{const a=e.target.closest('.prod');if(a)open(a.dataset.id);if(e.target===modal||e.target.closest('.x'))close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
// testimonios
$('#tests').innerHTML=C.testimonios.map(t=>`<div class="test"><img src="img/${t.img}.webp" alt="Cliente ${t.n}" loading="lazy"><p>${t.n}</p></div>`).join('');
// tilt 3D
document.addEventListener('mousemove',e=>{const c=e.target.closest&&e.target.closest('.tilt');document.querySelectorAll('.tilt').forEach(x=>{if(x!==c)x.style.transform=''});if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-4px)`});
// reveal
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});
document.querySelectorAll('.rv,section h2').forEach(el=>{el.classList.add('rv');io.observe(el)});
})();
