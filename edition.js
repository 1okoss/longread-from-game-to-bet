$('#check').onchange=()=>{$('#support').hidden=!$('#check input:checked')}
const feedback=$('#feedback')
feedback.onsubmit=e=>{
 e.preventDefault()
 feedback.querySelectorAll('fieldset,button').forEach(el=>el.disabled=true)
 feedback.querySelector('button').textContent='Опрос завершён'
 feedback.querySelector('[role=status]').textContent='Спасибо за участие!'
}
