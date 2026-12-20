const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const motion=matchMedia('(prefers-reduced-motion: reduce)')
initInteractives()

function showTeam(t){
 all('#logos button').forEach((b,i)=>{b.classList.toggle('active',TEAMS[i]===t);b.setAttribute('aria-pressed',TEAMS[i]===t)})
 $('#photo').innerHTML='<img src="img/form-'+t.slug+'.jpg" alt="Игровая форма '+esc(t.name)+'"><div><h3>'+esc(t.name)+'</h3><div class="hint">'+esc(t.country)+' · № '+t.rank+' в подборке</div><h4>Спонсоры</h4>'+t.sponsors.map(s=>'<div class="sponsor-item"><b>'+esc(s.brand)+'</b> — '+esc(s.note)+'</div>').join('')+'</div>'
}
TEAMS.forEach(t=>{
 const b=document.createElement('button')
 b.innerHTML='<img loading="lazy" src="img/logo-'+t.slug+'.png" alt="">'+esc(t.name)
 b.onclick=()=>showTeam(t)
 $('#logos').append(b)
})
showTeam(TEAMS[0])
const menu=$('#menu')
function toggle(target){
 for(let b of [menu]){
 const panel=$('#'+b.getAttribute('aria-controls'))
 panel.hidden=b!==target||!panel.hidden
 b.setAttribute('aria-expanded',!panel.hidden)
 }
}
document.addEventListener('click',e=>toggle(e.target.closest('header button')))
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#toc').hidden)menu.focus();toggle()}})
const beats=all('.beat'), scene=$('.scene'), count=$('#money strong'), loss=$('#loss')
const words=['ТРЕВОГА','ПОТЕРИ','ДОЛГИ','ЗАВИСИМОСТЬ','ПОТЕРЯ КОНТРОЛЯ']
$('.risk').innerHTML=`<svg viewBox="0 0 400 400">
<defs>
<linearGradient id="stone" x2=".8" y2="1"><stop stop-color="#655e60"/><stop offset=".47" stop-color="#242428"/><stop offset="1" stop-color="#0f0d10"/></linearGradient>
<filter id="grain"><feTurbulence baseFrequency=".48" numOctaves="3" stitchTiles="stitch"/></filter>
<clipPath id="edge"><path d="M200 25A175 175 0 0 1 349 108L336 117 350 126 345 143 368 151A175 175 0 0 1 95 340L110 316 86 320 81 305 64 310A175 175 0 0 1 200 25"/></clipPath></defs>
<g id="disc">
<circle cx="200" cy="216" r="174" fill="#100f12" stroke="#47292a" stroke-width="3"/>
<g clip-path="url(#edge)">
<circle cx="200" cy="200" r="174" fill="url(#stone)" stroke="#837878" stroke-width="3"/>
<circle cx="200" cy="200" r="159" fill="none" stroke="#999596" stroke-width="27" stroke-dasharray="46 79"/>
<circle cx="200" cy="200" r="138" fill="url(#stone)" stroke="#100f12" stroke-width="8"/>
<path d="M345 112L309 160 258 145 281 146 297 122 285 146 307 153Z M80 338L129 281 110 247 141 279 167 250 155 280 172 306 145 286Z M65 54L121 102 116 127 158 162 106 133 112 108Z" fill="#070609"/>
<rect width="400" height="400" filter="url(#grain)" opacity=".29"/>
<path stroke="#b53a3e" stroke-width="13" d="M174 127h52"/>
<text x="202" y="221" text-anchor="middle" fill="#cbc5c5" style="font:700 49px Os;paint-order:stroke;stroke:#0a0808;stroke-width:6px"></text></g></g></svg>`
const fmt=n=>Math.round(n).toLocaleString('ru-RU')+' ₽'
let amount=10000,target=10000,frame,index=-1,ready=false
function fault(el){el.classList.remove('fault');void el.offsetWidth;el.classList.add('fault')}
let pending=false
function schedule(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;update()})}}
addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',schedule)
new ResizeObserver(schedule).observe(document.body)

