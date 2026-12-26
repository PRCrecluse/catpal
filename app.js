const $=s=>document.querySelector(s)
let voice,timer,index=0
function pet(){
 clearTimeout(timer)
 voice?.pause()
 $('video').pause()
 const k=index++%4
 voice=new Audio(['soft2','chirp0','purr1','trill0'][k]+'.wav')
 $('#fur').src=k===2?'nap.png':'pet.png'
 $('#meow span').textContent=['轻喵','啾叫','呼噜','颤音'][k]+' ♪'
 function reset(){timer=setTimeout(()=>{$('#fur').src='center.png';$('#meow span').textContent='再听一声'},350)}
 voice.onended=reset
 voice.play().catch(reset)
}
$('#kitty').onclick=$('#meow').onclick=pet
$('video').onplay=()=>{voice?.pause();$('#fur').src='center.png';$('#meow span').textContent='听听我的声音'}
$('#preview').onclick=()=>{
 $('#demo').showModal()
 $('video').play().catch(()=>{})
}
$('#demo').onclose=()=>$('video').pause()
$('#back').onclick=()=>$('#demo').close()
$('#help').onclick=()=>{
 $('details').open=true
 $('summary').focus({preventScroll:true})
 $('#install').scrollIntoView({block:'start'})
}
