// Координаты в макете шириной 480, без кадрирования.
const jerseyBrands={
 'PokerStars':'платформа онлайн-покера','BetBoom':'букмекерская компания','Red Bull':'энергетические напитки','Adidas':'спортивная одежда','BIS':'шоколадные вафли','TCL':'электроника',
 'FONBET':'букмекерская компания','VAVADA':'онлайн-казино и букмекерская платформа','Razer':'игровая периферия',
 'EXMO':'криптовалютная биржа','Okko':'онлайн-кинотеатр','ZOWIE':'игровая периферия','CS2 News':'киберспортивное медиа',
 'Stake':'букмекерская платформа и онлайн-казино','KICK':'стриминговая платформа','FULLLIFE':'одежда','PaysafeCard':'платёжный сервис','ASUS ROG':'игровая техника',
 'GG.BET':'букмекерская компания','Limitless':'платформа рынков прогнозирования','Logitech G':'игровая периферия','VISA':'платёжная система','ПриватБанк':'банковские услуги','Napster':'цифровой сервис',
 'Betpanda':'букмекерская платформа и онлайн-казино','EXODUS':'компьютерная игра','1xBet':'букмекерская компания','Polymarket':'платформа рынков прогнозирования',
 'Vodafone FreeZone':'мобильная связь для молодёжи','Samsung Galaxy':'электроника','PUMA':'спортивная одежда','AMAZING RED':'магазин спортивной одежды и обуви','Яндекс Маркет':'маркетплейс','1win':'букмекерская платформа и онлайн-казино'
}
const jerseyRelated=new Set(['KICK','Limitless','Polymarket'])
const TEAMS=[
 {slug:'furia',name:'FURIA',photos:[
 [18,['Red Bull','Adidas','BIS','TCL'],['PokerStars','На груди обоих игроков', [114,219,201,254],[300,219,395,251]],['BetBoom','На плечах обоих игроков',[174,155,209,185],[364,157,407,185]]]
 ],note:'На одной форме соседствуют два разных вида азартных игр. На груди игроков размещён логотип покерной платформы, на плечах — букмекера.'},
 {slug:'mouz',name:'MOUZ',photos:[
 [9,['Razer'],['FONBET','На груди и плече',[211,228,321,268],[295,144,344,166]]],
 [17,[],['VAVADA','На груди и плече',[214,270,334,302],[314,171,361,202]]]
 ],note:'На двух вариантах красной формы MOUZ одно и то же место на груди занимают разные бренды — FONBET и VAVADA.'},
 {slug:'spirit',name:'Team Spirit',photos:[
 [8,['Red Bull','EXMO','Okko'],['BetBoom','На груди и плече игрока на переднем плане',[189,233,299,274],[295,151,337,178]]],
 [3,['Red Bull','Okko','ZOWIE','CS2 News'],['BetBoom','На груди и плече игрока справа',[299,178,379,219],[341,110,371,130]]]
 ],note:'Цвет и рисунок формы Team Spirit меняются, но на обоих снимках название BetBoom повторяется на груди и плече.'},
 {slug:'vitality',name:'Team Vitality',photos:[
 [12,['FULLLIFE','ASUS ROG'],['Stake','На груди и плече',[183,236,281,300],[283,135,324,178]]],
 [2,['FULLLIFE','PaysafeCard','ASUS ROG'],['Stake','На груди и плече игрока справа',[280,259,370,315],[358,140,406,175]]],
 [4,['FULLLIFE'],['KICK','На груди и плече',[233,260,338,311],[339,156,390,193]]]
 ],note:'На разных вариантах формы одинаково заметны Stake и KICK. Stake предлагает ставки и игры онлайн-казино, а KICK служит площадкой для трансляций.',source:['Партнёры Team Vitality','https://vitality.gg/en-world/pages/partners']},
 {slug:'navi',name:'NAVI',photos:[
 [1,['Red Bull','Logitech G','VISA','Napster'],['GG.BET','На груди',[188,550,363,604]],['Limitless','На рукавах',[39,513,103,554],[460,494,479,524]]],
 [6,['Red Bull','Logitech G','VISA','ПриватБанк','Napster'],['GG.BET','На спине слева и на груди игрока справа',[60,217,126,243],[401,173,447,194]],['Limitless','На спине слева и рукаве игрока в центре',[66,294,112,312],[358,193,379,205]]]
 ],note:'У NAVI логотипы видны и спереди, и со спины. На спине игрока рядом с другими партнёрами представлены букмекер GG.BET и рынок прогнозирования Limitless.',source:['Партнёры NAVI','https://navi.gg/en/company/partners']},
 {slug:'g2',name:'G2 Esports',photos:[
 [5,['EXODUS','Red Bull','Logitech G'],['Betpanda','По центру груди, под воротником',[244,149,280,177]]]
 ],note:'На форме G2 Esports логотип Betpanda расположен над названием компьютерной игры EXODUS, рядом с эмблемой производителя игровой периферии.',source:['G2 Esports о партнёрстве с Betpanda','https://g2esports.com/blogs/news/g2-announces-betpanda-as-official-cs-global-betting-partner']},
 {slug:'aurora',name:'Aurora Gaming',photos:[
 [7,[],['1xBet','На плече справа в кадре',[230,157,271,193]],['Polymarket','На груди и плече слева в кадре',[168,285,275,319],[123,159,168,212]]],
 [10,[],['1xBet','На плече справа в кадре',[352,186,395,230]],['Polymarket','На противоположном плече',[232,176,278,215]]]
 ],note:'На плечах игроков Aurora Gaming одновременно видны логотипы двух сервисов с разными моделями работы — букмекера 1xBet и рынка прогнозирования Polymarket.'},
 {slug:'fut',name:'FUT Esports',photos:[
 [11,['Vodafone FreeZone','Red Bull','Samsung Galaxy','Adidas']],
 [14,['Vodafone FreeZone','Red Bull','Samsung Galaxy','Adidas']]
 ],note:'На обеих футболках FUT Esports центральное место занимает бренд мобильной связи Vodafone FreeZone. На этих снимках логотипов азартных брендов нет.'},
 {slug:'betboom',name:'BetBoom Team',photos:[
 [13,['Яндекс Маркет'],['BetBoom','Название на груди и плече, эмблема BB на груди',[199,226,308,261],[163,143,209,172],[271,168,305,199]]],
 [16,['PUMA','AMAZING RED'],['BetBoom','Название на груди и плече, эмблема BB на груди',[115,208,235,244],[91,135,139,163],[198,167,229,197]]]
 ],note:'Название букмекера входит в название BetBoom Team. На форме оно повторяется полностью и в виде сокращённой эмблемы BB.'},
 {slug:'onewin',name:'1win',photos:[
 [15,[],['1win','На груди, обоих плечах и круглой эмблеме под воротником',[175,166,252,203],[169,116,194,134],[246,118,269,137],[202,145,229,166]]]
 ],note:'Команда и платформа носят одно название. Несколько размещений 1win на футболке относятся к одному бренду.'}
]
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function initInteractives(){
 document.querySelectorAll('.quiz-item').forEach(item=>{
  const options=item.querySelectorAll('.quiz-option')
  const expl=item.querySelector('.quiz-expl')
  options.forEach(button=>{
   button.setAttribute('aria-pressed','false')
   button.setAttribute('aria-controls',expl.id)
   button.onclick=()=>{
    if(button.getAttribute('aria-pressed')==='true')return
    const correct=button.dataset.value===item.dataset.answer
    item.dataset.result=correct?'right':'wrong'
    options.forEach(option=>{
     const selected=option===button
     option.classList.toggle('selected',selected)
     option.setAttribute('aria-pressed',selected)
    })
    expl.classList.add('show')
    expl.setAttribute('aria-label',correct?'Верно':'Неверно')
    if(!motion.matches)expl.animate([{opacity:0,transform:'translateY(-5px)'},{opacity:1,transform:'none'}],{duration:245,easing:'ease-out'})
   }
  })
 })
}
