import {runTrain} from './train'
// Plays the looping picture and extends its edges when the window is not 16:9.
export function runScene(hero){
 const box=hero.querySelector('.scene'),still=box.querySelector('img'),video=box.querySelector('video')
 const edges=hero.querySelector('.edges'),c=edges.getContext('2d')
 const train=runTrain(box.querySelector('.track'),'images/adventure/')
 const portrait=matchMedia('(max-aspect-ratio:6/5), (max-width:700px) and (orientation:portrait)')
 let moving=false,visible=true
 video.muted=true
 // Windows wider than 21:9 or taller than 16:9 continue the garden and the sky.
 function paint(){
  const world=edges.parentElement,outer=world.getBoundingClientRect(),r=box.getBoundingClientRect()
  const W=world.clientWidth,z=outer.width/W||1,top=(r.top-outer.top)/z,right=(r.right-outer.left)/z,h=r.height/z
  const tall=!portrait.matches&&top>1,wide=right<W-1
  edges.hidden=!tall&&!wide;box.classList.toggle('tall',tall)
  if(edges.hidden||!still.naturalWidth)return
  edges.width=W;edges.height=world.clientHeight
  const iw=still.naturalWidth,ih=still.naturalHeight,k=ih/h
  if(wide){c.save();c.translate(right,top);c.scale(-1,1);const w=Math.min(W-right,iw/k);c.drawImage(still,iw-w*k,0,w*k,ih,-w-1,0,w+2,h);c.restore()}
  if(tall){
   // A few wide samples of the sky give a smooth tone that the picture fades into.
   const tiny=document.createElement('canvas');tiny.width=6;tiny.height=2
   tiny.getContext('2d').drawImage(still,0,0,iw*.76,ih*.11,0,0,6,2)
   c.imageSmoothingQuality='high';c.drawImage(tiny,.5,.5,5,1,0,0,W,top+h*.12)
  }
 }
 function apply(){
  const go=moving&&visible&&!document.hidden
  if(go){
   video.play().catch(()=>{});portrait.matches?train.pause():train.play()
  }else{video.pause();train.pause()}
 }
 const show=()=>{box.classList.add('live')}
 const resize=()=>{paint();apply()}
 video.addEventListener('playing',show)
 still.addEventListener('load',paint)
 document.addEventListener('visibilitychange',apply)
 const watchSize=new ResizeObserver(resize);watchSize.observe(hero)
 paint()
 return {
  setMotion(on){moving=on;apply()},
  watch(on){if(on!==visible){visible=on;apply()}},
  dispose(){apply(moving=false);watchSize.disconnect();video.removeEventListener('playing',show);still.removeEventListener('load',paint);document.removeEventListener('visibilitychange',apply)}
 }
}
