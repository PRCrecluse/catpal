const $=s=>document.querySelector(s), modal=$('#download'),bar=$('progress'),statusText=$('#status'),save=$('#save'),closeBtn=$('#close')
let voice,timer,index=0,request,file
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
modal.onclose=()=>{request?.abort();if(file)setTimeout(URL.revokeObjectURL,60000,file)}
closeBtn.onclick=()=>modal.close()
const name='catpal-6.6-Mac.zip'
async function download(){
 if(location.protocol==='file:'){location.href='../../'+name;return}
 request=new AbortController()
 const signal=request.signal
 modal.showModal();bar.value=0;save.hidden=true;closeBtn.textContent='取消';statusText.textContent='正在准备下载…'
 try{
 const data=new Uint8Array(bar.max)
 for(let i=0;i<7;i++){
 const response=await fetch('release/catpal-a'+'abcdefg'[i],{signal})
 if(!response.ok)throw Error()
 const bytes=new Uint8Array(await response.arrayBuffer())
 if(bytes.length!==Math.min(16777216,bar.max-bar.value))throw Error()
 data.set(bytes,bar.value);bar.value+=bytes.length
 statusText.textContent='正在下载 '+Math.floor(bar.position*100)+'%'
 }
 statusText.textContent='正在校验安装包…'
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),x=>x.toString(16).padStart(2,'0')).join('')
 if(signal.aborted)return
 if(hash!=='bb1c834e3cc1000d91ee3bea50f6e46f69f685cb24dce387ceba98f6cc6dfdff')throw Error()
 file=URL.createObjectURL(new Blob([data],{type:'application/zip'}))
 save.href=file;save.download=name;save.hidden=false
 statusText.textContent='校验通过。若浏览器未开始保存，请点击下方链接。'
 closeBtn.textContent='完成';save.click()
 }catch(e){if(!signal.aborted){statusText.textContent='下载或校验失败，请检查网络后重新下载。';closeBtn.textContent='关闭'}}
}
document.querySelectorAll('.get').forEach(b=>b.onclick=download)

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
