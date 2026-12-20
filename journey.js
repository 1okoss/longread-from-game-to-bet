const field=$('#explore'), discovery=$('#discovery')
function paintWorld(el,allOpen){
 let found=0
 function introduceAds(){
  let delay=0
  objects.forEach((item,k)=>{
   if(item.type!=='ad')return
   const show=()=>{
    const node=nodes[k]
    node.disabled=false
    el.append(node)
    if(!motion.matches)node.animate([{opacity:0,filter:'blur(6px)'},{opacity:1,filter:'none'}],{duration:420})
   }
   if(motion.matches)show()
   else setTimeout(show,delay+=210)
  })
 }
 const nodes=objects.map((o,i)=>{
  const b=document.createElement(allOpen?'span':'button')
  b.className='thing'
  b.style.cssText='left:'+o.x+'%;top:'+o.y+'%;--w:'+o.w+'%'
  b.innerHTML='<img alt="" src="'+o.image+'">'
  if(!allOpen)b.setAttribute('aria-pressed','false');if(!allOpen)b.setAttribute('aria-label','Открыть объект '+(i+1))
  function expose(){
   b.classList.add('open',o.type)
   b.setAttribute('aria-label',o.name)
   if(!allOpen)b.setAttribute('aria-pressed','true')
  }
  if(allOpen||o.open)expose()
  if(!allOpen)b.onclick=()=>{
   nodes.forEach(n=>n.classList.remove('inspected'))
   b.classList.add('inspected')
   if(!o.open){
    o.open=true
    if(o.type==='game'&&++found===3)introduceAds()
    expose()
    if(o.type==='ad')fault(b.querySelector('img'))
    el.style.setProperty('--spill',objects.filter(v=>v.type==='ad'&&v.open).length*.065)
   }
   $('#caption').textContent=o.name+'. '+o.description+(o.type==='ad'?' Макет рекламы из медиасреды вокруг игр.':'')
   if(objects.every(v=>v.open)&&discovery.hidden){
    discovery.hidden=false
    paintWorld($('#away .monitor').appendChild(Object.assign(document.createElement('div'),{className:'land'})),true)
    $('#away .land').removeAttribute('id')
    $('#away .land').inert=true;$('#away .land').setAttribute('aria-hidden','true')
    schedule()
   }
  }
  if(!allOpen&&o.type==='ad')b.disabled=true
  else el.append(b)
  return b
 })
 if(allOpen)el.style.setProperty('--spill',.26)
}
paintWorld(field,false)

function shot(i){
 const c=channels[i],box=document.createElement('div')
 box.className='shot '+(c.demo?(i?'arena':'stream'):'document')
 const img=new Image()
 img.src=c.image;img.alt=c.name
 box.append(img)

 c.areas.forEach((a,j)=>{
  let region=document.createElement('span')
  region.style.cssText='left:'+a.box[0]+'%;top:'+a.box[1]+'%;width:'+a.box[2]+'%;height:'+a.box[3]+'%'
  region.className='region'
  if(c.demo)region.textContent=a.label
  region.dataset.num=j+1
  box.append(region)
 })
 return box
}
const ages=all('[data-age]'), links=all('nav a'),sections=all('main>article,main>section,main>figure')
const clamp=x=>Math.min(1,Math.max(0,x))
function progress(sel){
 const r=$(sel).getBoundingClientRect()
 return clamp(-r.top/Math.max(1,r.height-innerHeight))
}
const flash=$('#flash')
let last=-1
let lastQuiet=-1
const knowledge=memories.slice(3,8).map(text=>{
 const p=document.createElement('p')
 p.textContent=text
 $('#line').append(p)
 return p
})
$('#learned').textContent=memories[8]
function memory(t,q){
 const i=Math.min(8,Math.floor(t*9)),k=Math.min(2,Math.floor(q*3))
 if(k!==lastQuiet){
  lastQuiet=k
  const phrase=$('#quiet h2')
  phrase.textContent=closing[k]
  phrase.classList.toggle('central',k===1)
  if(!motion.matches)phrase.animate([{opacity:0},{opacity:1}],{duration:420})
 }
 if(i===last)return
 const previous=last
 last=i
 $('#echoText').textContent=i<3?([12,14,16][i]+' лет · '+memories[i]):''
 knowledge.forEach((p,n)=>{
  p.style.visibility=i>=n+3?'visible':'hidden'
  p.classList.toggle('active',n===i-3)
  if(i===n+3&&i>previous&&!motion.matches)p.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:280})
 })
 $('#learned').style.visibility=i===8?'visible':'hidden'
 flash.replaceChildren()
 flash.className=''
 if(i===0){
  const el=document.createElement('div')
  el.className='land';paintWorld(el,true);flash.append(el);const row=document.createElement('div');row.className='echo';row.innerHTML='<img alt="Роман Кушнарёв" src="img/ramzes.jpg"><img alt="Иван Шурпатов" src="img/strogo.png">';row.append(shot(0));flash.append(row)
 }else if(i===1){
  flash.innerHTML='<img src="img/form-betboom.jpg" alt="Форма BetBoom Team"><img src="img/stage.png" alt="Сцена турнира">'
 }else if(i===2){
  flash.innerHTML='<img src="img/free.svg" alt="Фрибет">'
  flash.append(shot(0))
 }
 $('.adult').style.opacity=i<3?.2:.8
 if(i<3&&!motion.matches)for(let el of [flash,$('#echoText')])el.animate([{opacity:0},{opacity:1}],{duration:320})
}
function ledger(i){
 if(index===i)return
 const prev=index
 index=i
 const b=beats[i-1],n=b?+b.dataset.money:10000
 const delta=(i>1?+beats[i-2].dataset.money:10000)-n
 loss.textContent=i?'−'+fmt(delta):''
 $('#status').textContent=b?b.dataset.label:''
 $('#consequence').textContent=b?b.dataset.title:'Что можно потерять, кроме денег?'
 $('#effects').textContent=b?b.textContent:'Суммы условны и используются как художественная метафора возможных финансовых потерь.'
 $('#ledger').dataset.damage=i
 $('.risk').hidden=!i
 if(i){
  const tx=$('#disc text')
  tx.textContent=words[[0,1,4,0,3][i]]
  tx.setAttribute('textLength',Math.min(270,words[[0,1,4,0,3][i]].length*26))
  tx.setAttribute('lengthAdjust','spacingAndGlyphs')
  $('#disc').setAttribute('transform','translate(0 26) scale(1 .86) rotate('+[-19,14,-10,8,-14][i-1]+' 200 200)')
  fault(count);fault($('.risk svg'))
 }
 cancelAnimationFrame(frame)
 const start=performance.now(),from=amount
 function draw(t){
  const p=motion.matches||prev<0?1:clamp((t-start)/680)
  amount=n+(from-n)*(1-p)**3
  count.textContent=fmt(amount);$('#global').textContent=count.textContent
  count.style.color='rgb(255,'+(85+170*amount/10000)+','+(85+170*amount/10000)+')'
  $('#track div').style.transform='scaleX('+amount/10000+')'
  if(p<1)frame=requestAnimationFrame(draw)
 }
 draw(start)
}
function update(){
 const line=innerHeight*.58
 const locked=document.body.hasAttribute('data-intro')
 $('#age').classList.toggle('started',!locked&&$('#eyes').getBoundingClientRect().top<=line)
 const age=$('#final').getBoundingClientRect().top<=line?'12':ages.filter(el=>el.getBoundingClientRect().top<=line).at(-1)?.dataset.age||'12'
 if($('#age b').textContent!==age+' лет')$('#age b').textContent=age+' лет'
 const until=age==='18'?'Совершеннолетие':(innerWidth<701?'До 18 · ':'До снятия возрастного ограничения на ставки — ')+({12:'6 лет',14:'4 года',16:'2 года'})[age]
 if($('#until').textContent!==until)$('#until').textContent=until
 $('#progress').style.transform='scaleX('+clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')'
 document.body.classList.toggle('reading',scrollY>45)
 const id=sections.filter(s=>(!locked||s.getClientRects().length)&&s.getBoundingClientRect().top<=line).at(-1)?.id||'top'
 const tone=['scenario','c4'].includes(id)?3:['law'].includes(id)?4:['top','start','c1','c2','c3'].includes(id)?1:5
 if(scene.dataset.tone!=tone){
  scene.dataset.tone=tone
  if(id==='scenario')fault($('#scenario .title'))
 }
 links.forEach(l=>l.classList.toggle('current',l.hash==='#'+id))
 if(!motion.matches){
  if(!discovery.hidden){
   const f=clamp(($('#away').getBoundingClientRect().top/innerHeight-.08)*1.3)
   $('#away .room').style.transform='scale('+(1+f*2.9)+')'
   $('.returnText').style.opacity=1-f
  }
 }
 if(locked)return
 const t=progress('#reel'),q=progress('#quiet'),u=progress('#run')
 memory(t,q)
 for(const [id,p] of [['reel',t],['quiet',q],['run',u]]){
  const cue=$('#'+id+' .cue')
  cue.querySelector('progress').value=p
  cue.hidden=p>=.999
 }
 const rect=$('#run').getBoundingClientRect()
 $('#global').hidden=rect.top>line||rect.bottom<line
 ledger(Math.min(4,Math.floor(u*5)))

}
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('seen',e.isIntersecting)),{threshold:.12})
all('.viewer,.fadeIn').forEach(f=>revealObserver.observe(f))
update()



