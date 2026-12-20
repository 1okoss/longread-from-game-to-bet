const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const motion=matchMedia('(prefers-reduced-motion: reduce)')
initInteractives()

function showTeam(team){
 const host=$('#photo')
 let index=0,visible=false
 all('#logos button').forEach((b,i)=>{
  b.classList.toggle('active',TEAMS[i]===team)
  b.setAttribute('aria-pressed',TEAMS[i]===team)
 })
 const total=team.photos.length
 host.innerHTML='<div class="kitTitle"><h3>'+team.name+'</h3><span>'+total+(total===1?' фотография':' фотографии')+'</span></div>'+
 '<div class="kitCount" aria-live="polite"></div><div class="kitFrame"></div>'+
 '<div class="kitTools">'+(total>1?'<div class="kitPager"><button type="button" aria-label="Предыдущая фотография">←</button><span aria-live="polite"></span><button type="button" aria-label="Следующая фотография">→</button></div>':'')+
 '<button type="button" class="kitToggle" aria-pressed="false"></button></div>'+
 '<div class="kitInfo" role="status" hidden></div><div class="kitText"></div>'+
 '<p class="kitNote">'+team.note+'</p>'+
 '<div class="kitSources">Анализ охватывает только представленные фотографии. Это не полный список партнёров команды.'+
 '<details class="cite"><summary>'+(team.source?'Источники':'Источник')+'</summary><div>Фотографии — HLTV.'+
 (team.source?' <a href="'+team.source[1]+'" target="_blank" rel="noopener noreferrer">'+team.source[0]+'</a>':'')+'</div></details></div>'
 const find=s=>host.querySelector(s), frame=find('.kitFrame'),info=find('.kitInfo'),toggle=find('.kitToggle')
 function showMarks(){
  frame.querySelectorAll('button').forEach(b=>{b.hidden=!visible;b.setAttribute('aria-pressed','false')})
  toggle.setAttribute('aria-pressed',visible)
  toggle.textContent=visible?'Скрыть выделения':'Показать рекламу и связанные логотипы'
  info.hidden=true
 }
 toggle.onclick=()=>{visible=!visible;showMarks()}
 function render(){
  const [id,others,...brands]=team.photos[index]
  const height=id===1?720:320
  const path='img/jerseys/'+id+(id<=12?'.webp':id===17?'.jpg':'.png')
  const related=brands.filter(([name])=>jerseyRelated.has(name)).length
  find('.kitCount').textContent='Бренды азартных игр на снимке — '+(brands.length-related)+(related?' · Смежные сервисы — '+related:'')
  if(total>1)find('.kitPager span').textContent=(index+1)+' / '+total
  frame.classList.toggle('portrait',id===1)
  frame.innerHTML='<a href="'+path+'" target="_blank" rel="noopener" aria-label="Открыть оригинал фотографии в новой вкладке"><img width="480" height="'+height+'" src="'+path+'" alt="Форма '+team.name+', фото '+(index+1)+'"></a>'
  for(const [brand,place,...rects] of brands){
   rects.forEach(([x,y,r,b],i)=>{
    const hit=document.createElement('button')
    hit.type='button'
    hit.setAttribute('aria-label',brand+' — '+place+(rects.length>1?', '+(i+1)+' из '+rects.length:''))
    Object.assign(hit.style,{left:x/480*100+'%',top:y/height*100+'%',width:(r-x)/480*100+'%',height:(b-y)/height*100+'%'})
    hit.onclick=()=>{
     frame.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===hit))
     info.textContent=brand+' — '+jerseyBrands[brand]+'. '+place+'.'
     info.hidden=false
     if(info.getBoundingClientRect().bottom>innerHeight)info.scrollIntoView({block:'nearest'})
    }
    frame.append(hit)
   })
  }
  toggle.hidden=!brands.length
  showMarks()
  const line=name=>'<strong>'+name+'</strong> — '+jerseyBrands[name]+'.'
  find('.kitText').innerHTML=(brands.length?'<h4>Реклама и связанные логотипы</h4>'+brands.map(([name,place])=>'<p>'+line(name)+' '+place+'.</p>').join(''):'<p>На форме нет различимых логотипов азартных брендов.</p>')+
   (others.length?'<h4>Другие бренды на форме</h4>'+others.map(name=>'<p>'+line(name)+'</p>').join(''):'')
 }
 host.querySelectorAll('.kitPager button').forEach((btn,i)=>btn.onclick=()=>{
  index=(index+(i?1:-1)+total)%total
  render()
  if(frame.getBoundingClientRect().top<64)frame.scrollIntoView({block:'start'})
 })
 render()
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

