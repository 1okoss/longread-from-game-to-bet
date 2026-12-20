const cards=[
 {name:'Игровая мышь',text:'Мышь помогает управлять движениями в игре. В этом примере на ней нет рекламы.'},
 {name:'Любимая команда',ad:true,label:'Надпись Stake на форме',marks:[[52.5,60,13,11]],text:'Ты следишь за любимой командой. Вместе с её логотипом ты можешь регулярно видеть и логотип букмекерского партнёра'},
 {name:'Тренер',ad:true,label:'Нашивка на форме',text:'Даже тренер, которого ты ассоциируешь с киберспортом, может транслировать рекламу через форму и спонсорские материалы'},
 {name:'Киберспортивный турнир',ad:true,label:'Баннер у сцены',photo:'arena',marks:[[54,41,43,5.8],[76.5,50.5,5.4,15]],text:'Ты смотришь соревнование. Букмекерский бренд может присутствовать в оформлении сцены, трансляции и рекламных заставках'},
 {name:'Любимый стример',ad:true,label:'Вставка в эфире',photo:'stream',marks:[[34.5,72,59,27.8]],text:'Ты включаешь трансляцию любимого автора, а вместе с привычным контентом можешь получать рекламу ставок'},
 {name:'Игровая клавиатура',text:'Клавиши нужны для игровых команд. В этом примере на клавиатуре нет рекламы.'}
]
const grid=$('#choices'), confirmBtn=$('#confirm'), outcome=$('#outcome'), picked=$('#picked')
const selected=new Set()
function renderChoices(){
 grid.innerHTML=cards.map((c,i)=>{
 const pic=c.photo?'<span class="cardCrop"><span class="cardImage '+c.photo+'"><img src="img/association-'+c.photo+'.png" alt=""></span></span>':'<span class="subject"></span>'
 const frames=(c.marks||[]).map(([x,y,w,h])=>'<i style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"></i>').join('')
 const evidence=frames?pic.replace('</span>',frames+'</span>'):pic
 return `<button class="choice" aria-pressed="false" style="--pos:${i%2*100}% ${Math.floor(i/2)*50}%;--delay:${i*110}ms">
 <span class="turn">
 <span class="face">${pic}<b>${c.name}</b></span>
 <span class="reverse ${c.ad?'ad':''}" aria-hidden="true">${evidence}
 <small>${c.marks?c.label:(c.ad?'Схема · '+c.label:'Без рекламы')}</small>
 <b>${c.name}</b><span class="explain">${c.text}</span></span></span>
 <span class="tick" aria-hidden="true">✓</span></button>`
 }).join('')
 all('.choice').forEach((el,i)=>el.onclick=()=>{
  if(el.getAttribute('aria-disabled')==='true')return
  if(selected.has(i))selected.delete(i);else selected.add(i)
  el.setAttribute('aria-pressed',selected.has(i))
  confirmBtn.disabled=!selected.size
  picked.textContent='Выбрано: '+selected.size+' из 6'
 })
}
renderChoices()
confirmBtn.onclick=()=>{
 if(!outcome.hidden){
  selected.clear()
  grid.classList.remove('flipped')
  outcome.hidden=true
  picked.textContent=''
  confirmBtn.textContent='Подтвердить выбор'
  confirmBtn.disabled=true
  renderChoices()
  $('.choice').focus({preventScroll:true})
  grid.scrollIntoView({block:'start'})
  return
 }
 if(confirmBtn.disabled||!selected.size)return
 confirmBtn.disabled=true
 const n=selected.size,m=[...selected].filter(i=>cards[i].ad).length
 all('.choice').forEach(el=>{
  el.setAttribute('aria-disabled','true')
  el.querySelector('.face').setAttribute('aria-hidden','true')
  el.querySelector('.reverse').setAttribute('aria-hidden','false')
 })
 grid.classList.add('flipped')
 grid.scrollIntoView({block:'start'})
 setTimeout(()=>{
  let score='Из '+n+' выбранных тобой элементов '+m+' могут быть площадками для продвижения букмекерских брендов.'
  if(m===1)score='Из '+n+' выбранных тобой элементов один может быть площадкой для продвижения букмекерских брендов.'
  if(!m)score='Из '+n+' выбранных тобой элементов ни один не содержит букмекерской рекламы в этих примерах.'
  if(n===1)score=m?'Ты выбрал один элемент. Он может быть площадкой для продвижения букмекерских брендов.':'Ты выбрал один элемент. В этом примере на нём нет букмекерской рекламы.'
  outcome.hidden=false
  $('#score').textContent=score
  confirmBtn.disabled=false
  confirmBtn.textContent='Выбрать заново'
  picked.textContent='Возможные интеграции: '+m+' из '+n
 },motion.matches?0:1210)
}
const pauseObserver=new IntersectionObserver(entries=>{
 if(entries.some(entry=>entry.isIntersecting)){
  $('#question').classList.add('visible')
  pauseObserver.disconnect()
 }
})
pauseObserver.observe($('#question'))


