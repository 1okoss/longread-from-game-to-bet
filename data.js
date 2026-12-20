var TEAMS = [
  { slug: "furia", rank: 1, name: "FURIA", code: "FURIA", country: "Бразилия",
    color: "#2b2b2b", accent: "#ffb400",
    sponsors: [
      { brand: "Blaze", note: "букмекер/казино, титульный спонсор" },
      { brand: "Red Bull", note: "энергетический напиток" },
      { brand: "Logitech G", note: "периферия" },
      { brand: "Lenovo Legion", note: "технологический партнёр" }
    ] },
  { slug: "mouz", rank: 2, name: "MOUZ", code: "MOUZ", country: "Германия",
    color: "#e63946", accent: "#ffffff",
    sponsors: [
      { brand: "Rivalry", note: "букмекерская платформа" },
      { brand: "ASUS ROG", note: "технологический партнёр" },
      { brand: "HyperX", note: "периферия" },
      { brand: "Logitech G", note: "партнёр по периферии" }
    ] },
  { slug: "spirit", rank: 3, name: "Team Spirit", code: "Spirit", country: "Россия / ЕС",
    color: "#151515", accent: "#e8b23a",
    sponsors: [
      { brand: "1xBet", note: "букмекерская компания" },
      { brand: "HyperPC", note: "производитель игровых ПК" },
      { brand: "Logitech G", note: "периферия" },
      { brand: "Red Bull", note: "энергетический напиток" }
    ] },
  { slug: "vitality", rank: 4, name: "Team Vitality", code: "Vitality", country: "Франция",
    color: "#ffd400", accent: "#151515",
    sponsors: [
      { brand: "Betclic", note: "букмекер, спонсор формы" },
      { brand: "Monster Energy", note: "энергетический напиток" },
      { brand: "Adidas", note: "экипировка команды" },
      { brand: "Logitech G", note: "периферия" },
      { brand: "Orange", note: "телеком-партнёр" }
    ] },
  { slug: "navi", rank: 5, name: "Natus Vincere", code: "NAVI", country: "Украина",
    color: "#ffd400", accent: "#151515",
    sponsors: [
      { brand: "GG.BET", note: "букмекер, давний партнёр NAVI" },
      { brand: "Monster Energy", note: "энергетический напиток" },
      { brand: "Logitech G", note: "игровая периферия" },
      { brand: "SteelSeries", note: "гарнитуры и мыши" },
      { brand: "Alfa Romeo", note: "автомобильный партнёр" }
    ] },
  { slug: "g2", rank: 6, name: "G2 Esports", code: "G2", country: "Германия / интернациональная",
    color: "#cfcfcf", accent: "#151515",
    sponsors: [
      { brand: "Betway", note: "букмекерская компания" },
      { brand: "NetSuite", note: "бизнес-софт, спонсор формы" },
      { brand: "Logitech G", note: "технологический партнёр" },
      { brand: "SAP", note: "технологии и аналитика" },
      { brand: "Red Bull", note: "энергетический напиток" }
    ] },
  { slug: "aurora", rank: 7, name: "Aurora Gaming", code: "Aurora", country: "Казахстан",
    color: "#0d4a2e", accent: "#7ee0a3",
    sponsors: [
      { brand: "1xBet", note: "букмекерский партнёр с логотипом на форме" },
      { brand: "Monster Energy", note: "энергетический напиток" },
      { brand: "HyperX", note: "гарнитуры и геймерская периферия" }
    ] },
  { slug: "fut", rank: 8, name: "FUT Esports", code: "FUT", country: "Турция",
    color: "#0d47a1", accent: "#e53935",
    sponsors: [
      { brand: "Bets10", note: "турецкий букмекер, спонсор формы" },
      { brand: "Türk Telekom", note: "телекоммуникационный партнёр" },
      { brand: "Logitech G", note: "поставщик игровой периферии" }
    ] },
  { slug: "betboom", rank: 9, name: "BetBoom Team", code: "BB", country: "Россия",
    color: "#7c1d2e", accent: "#ffffff",
    sponsors: [
      { brand: "BetBoom", note: "титульный спонсор и букмекерская контора" },
      { brand: "MTS", note: "телеком-партнёр" },
      { brand: "Red Bull", note: "энергетический напиток" }
    ] },
  { slug: "onewin", rank: 10, name: "1win", code: "1WIN", country: "Кипр",
    color: "#0f2a52", accent: "#4db6ff",
    sponsors: [
      { brand: "1win", note: "титульный спонсор, букмекерская платформа" },
      { brand: "HyperPC", note: "производитель игровых ПК" },
      { brand: "Logitech G", note: "периферия и аксессуары" }
    ] }];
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
