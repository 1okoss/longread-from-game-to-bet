(()=>{
 const cover=$('.coverScroll'),desk=$('.desk')
 let queued=false
 function paint(){
  queued=false
  const p=motion.matches?0:clamp(-cover.getBoundingClientRect().top/Math.max(1,innerHeight*.54))
  cover.style.setProperty('--shift',p)
  cover.style.setProperty('--fade',motion.matches?0:clamp((-cover.getBoundingClientRect().top/innerHeight-.54)/.73))
  cover.style.setProperty('--ad',clamp((p-.26)*2))
  desk.classList.toggle('signal',p>.63&&p<.92)
 }
 function updateCover(){if(!queued){queued=true;requestAnimationFrame(paint)}}
 window.addEventListener('scroll',updateCover,{passive:true})
 window.addEventListener('resize',updateCover)
 motion.addEventListener('change',updateCover)
 paint()

 const hunt=$('#hunt'),frame=$('.huntFrame'),targets=all('.spot'),notes=$('#clues')
 let count=0
 targets.forEach((item,index)=>item.onclick=()=>{
  if(item.getAttribute('aria-pressed')==='true')return
  item.setAttribute('aria-pressed','true')
  item.setAttribute('aria-label',item.dataset.note)
  item.dataset.index=++count
  const note=document.createElement('p')
  note.dataset.index=count
  note.textContent=item.dataset.note
  notes.prepend(note)
  $('#tally').textContent='Найдено '+count+' из '+targets.length
  if(count===targets.length){
   frame.classList.add('complete')
   $('#totals').hidden=false
  }
 })
 const zoom=$('#zoom'),body=$('.zoomBody')
 let scale=1,subject,viewport,trigger
 function resize(delta=0){
  const center=(viewport.scrollLeft+viewport.clientWidth/2)/Math.max(1,viewport.scrollWidth)
  scale=Math.max(1,Math.min(5,scale+delta))
  subject.style.width=scale*100+'%'
  viewport.scrollLeft=viewport.scrollWidth*center-viewport.clientWidth/2
  $('.minus').disabled=scale<=1
  $('.plus').disabled=scale>=5
 }
 function enlarge(el){
  trigger=el
  const interactive=el.matches('.zoomHunt')
  if(interactive){
   $('#huntHome').style.minHeight=hunt.offsetHeight+'px'
   body.append(hunt)
   subject=frame
   viewport=$('.huntViewport')
  }else{
   viewport=body
   subject=document.createElement('div')
   subject.className='markedShot'
   subject.innerHTML=el.innerHTML
   subject.querySelector('img').loading='eager'
   body.append(subject)
  }
  zoom.showModal()
  scale=innerWidth<700?2:1
  resize()
  viewport.scrollTo(0,0)
  body.scrollTop=0
 }
 all('.enlarge,.zoomHunt').forEach(el=>el.onclick=()=>enlarge(el))
 $('.plus').onclick=()=>resize(.5)
 $('.minus').onclick=()=>resize(-.5)
 $('.dismiss').onclick=()=>zoom.close()
 zoom.onclose=()=>{
  subject.style.removeProperty('width')
  if(body.contains(hunt)){ $('#huntHome').append(hunt);$('#huntHome').style.minHeight='' }
  body.replaceChildren()
  trigger.focus({preventScroll:true})
 }
})()
for(const spot of document.querySelectorAll('.spot')){
 const {left,top,width,height}=spot.style
 const w=parseFloat(width),h=parseFloat(height)
 spot.style.backgroundOrigin='border-box'
 spot.style.backgroundSize=10000/w+'% '+10000/h+'%'
 spot.style.backgroundPosition=100*parseFloat(left)/(100-w)+'% '+100*parseFloat(top)/(100-h)+'%'
}
