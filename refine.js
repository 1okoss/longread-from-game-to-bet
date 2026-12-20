(()=>{
 const world=$('#world'),open=$('#openWorld'),body=$('#worldBody')
 function setWorld(active,returning=false){
  open.setAttribute('aria-expanded',active)
  open.textContent=active?'Свернуть':'Продолжить'
  body.inert=!active
  world.classList.toggle('expanded',active)
  if(returning)open.focus({preventScroll:true})
  if(active||returning)world.scrollIntoView({block:'start'})
  schedule()
 }
 open.onclick=()=>setWorld(body.inert)
 $('#closeWorld').onclick=()=>setWorld(false,true)

 const slider=$('#exposure'),shirt=$('#shirt')
 function spotlight(){
  const p=slider.valueAsNumber/100
  shirt.style.setProperty('--shade',p*.81)
  shirt.style.setProperty('--red',clamp(p*1.6-.25))
  shirt.style.setProperty('--club',clamp(p*3-.8))
  shirt.style.setProperty('--ad',clamp(p*3-1.6))
  slider.style.setProperty('--fill',slider.value+'%')
  $('#shirtEnd').hidden=p!==1
 }
 slider.oninput=spotlight
 spotlight()

 const route=$('#route'),stops=all('#route li'),bridge=$('#stakes')
 let queued=false,oldStage=-1
 function scrollEffects(){
  queued=false
  if(document.body.hasAttribute("data-intro"))return
  const r=route.getBoundingClientRect(),h=innerHeight
  if(r.top<h+100&&r.bottom>-100){
   const points=stops.map(n=>n.firstElementChild.offsetTop+n.firstElementChild.offsetHeight/2)
   const top=points[0],distance=points.at(-1)-top
   const value=clamp((h*.6-r.top-top)/distance)
   route.style.setProperty('--first',top+'px')
   route.style.setProperty('--span',distance+'px')
   route.style.setProperty('--lit',(distance*value)+'px')
   stops.forEach((s,j)=>s.classList.toggle('reached',points[j]<=top+distance*value+1))
  }
  const b=bridge.getBoundingClientRect()
  if(b.top<h+50&&b.bottom>-50){
   const pos=clamp((h*.93-b.top)/(Math.min(h*.42,b.height*.8)))
   const stage=motion.matches?3:Math.min(3,Math.floor(pos*4))
   if(stage!==oldStage){
    oldStage=stage
    bridge.dataset.phase=stage
    if(!motion.matches&&stage>1)fault(bridge.querySelectorAll('span')[stage-1])
   }
   bridge.style.setProperty('--enter',motion.matches?1:clamp((pos-.15)*1.6))
  }
 }
 function refresh(){if(!queued){queued=true;requestAnimationFrame(scrollEffects)}}
 addEventListener('scroll',refresh,{passive:true})
 addEventListener('resize',refresh)
 new ResizeObserver(refresh).observe(document.body)
 motion.addEventListener('change',refresh)
 scrollEffects()

 // Положение и размер фрагментов воспроизводимы при возврате к предыдущей потере.
 const canvas=$('#damage'),ctx=canvas.getContext('2d'),ledger=$('#ledger')
 let key=''
 function repaint(){
  const w=canvas.clientWidth,h=canvas.clientHeight,step=Number(ledger.dataset.damage||0)
  const next=[w,h,step].join('/')
  if(!w||!h||next===key)return
  key=next
  const scale=Math.min(1.5,devicePixelRatio)
  canvas.width=w*scale;canvas.height=h*scale
  ctx.scale(scale,scale)
  let seed=81425
  const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)
  const grid=Math.max(5,Math.round(Math.min(w,h)/82))
  for(let n=0;n<6+step*9;n++){
   const x0=Math.floor((n%4===0?rnd()*.32:.5+rnd()*.5)*w/grid)
   const y0=Math.floor(rnd()*h/grid)
   for(let j=0;j<52;j++){
    const x=(x0+Math.floor((rnd()-.5)*24))*grid
    const y=(y0+Math.floor((rnd()-.5)*11))*grid
    ctx.fillStyle=n<6||rnd()<.17?'#75b2e2':'#df3740'
    ctx.globalAlpha=(.07+rnd()*.44)*(n<6?.32:.93)
    ctx.fillRect(x,y,(rnd()>.91?Math.ceil(rnd()*12):1)*grid,grid-1)
   }
  }
  for(let i=0;i<step*18;i++){
   let x=rnd()*w,y=rnd()*h
   ctx.globalAlpha=.12+rnd()*.28
   ctx.fillStyle=i%4?'#d0363b':'#9db9ca'
   ctx.fillRect(x,y,rnd()*w*.18,1+rnd()*2)
  }
  ctx.globalAlpha=.1
  for(let i=0;i<step*3500;i++){
   ctx.fillStyle=i%2?'#ee6767':'#a0c4dd'
   ctx.fillRect(rnd()*w,rnd()*h,1.3,1.3)
  }
 }
 new ResizeObserver(repaint).observe(canvas)
 new MutationObserver(repaint).observe(ledger,{attributes:true,attributeFilter:['data-damage']})
 repaint()
})()



const terms=all('.offers button'),definition=$('#meaning')
terms.forEach(button=>button.onclick=()=>{
 const expand=button.getAttribute('aria-expanded')!=='true'
 for(const term of terms){
  const active=expand&&term===button
  term.setAttribute('aria-expanded',active)
  term.querySelector('span').textContent=active?'Свернуть':'Раскрыть'
 }
 definition.hidden=!expand
 definition.textContent=expand?button.dataset.definition:''
 if(expand&&!motion.matches)definition.animate([{opacity:0,transform:'translateY(-5px)'},{opacity:1,transform:'none'}],{duration:225})
})

$('#beginStory').onclick=()=>{
 const view=$('#eyes')
 if(view.classList.contains('entering'))return
 document.body.removeAttribute('data-intro')
 view.focus({preventScroll:true})
 view.scrollIntoView({block:'start',behavior:'instant'})
 schedule()
 if(motion.matches||!view.animate)return
 view.classList.add('entering')
 const events=new AbortController()
 const finish=()=>{
  events.abort()
  view.classList.remove('entering')
  clearTimeout(timer)
 }
 const timer=setTimeout(finish,1780)
 for(const name of ['wheel','touchstart','keydown','pointerdown','resize'])window.addEventListener(name,finish,{signal:events.signal,passive:true})
 motion.addEventListener('change',finish,{signal:events.signal})
}
