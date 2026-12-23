import {runTrain} from './train'
// Plays the looping picture and extends its edges when the window is not 16:9.
export function runScene(hero){
 const box=hero.querySelector('.scene'),video=box.querySelector('video')
 const edges=hero.querySelector('.edges'),c=edges.getContext('2d')
 const train=runTrain(box.querySelector('.track'),'images/adventure/')
 const portrait=matchMedia('(max-aspect-ratio:6/5), (max-width:700px) and (orientation:portrait)')
 let moving=false,visible=true
 video.muted=true
 const plate=new Image()
 plate.src='images/adventure/edges.webp'
 // A mirrored view of the empty landscape continues the picture past its edges.
 function paint(){
  const world=edges.parentElement,outer=world.getBoundingClientRect(),r=box.getBoundingClientRect()
  const W=world.clientWidth,H=world.clientHeight,z=outer.width/W||1
  const x=(r.left-outer.left)/z,y=(r.top-outer.top)/z,w=r.width/z,h=r.height/z,tall=portrait.matches
  edges.hidden=x<1&&x+w>W-1&&(tall||y<1)
  if(edges.hidden||!w||!plate.naturalWidth)return
  edges.width=W;edges.height=H
  for(const i of [-1,0,1])for(const j of tall?[0]:[-1,0]){
   if((!i&&!j)||(i<0&&x<1)||(i>0&&x+w>W-1)||(j<0&&y<1))continue
   c.save();c.translate(x+w/2+i*w,y+h/2+j*h);c.scale(i?-1:1,j?-1:1)
   c.drawImage(plate,-w/2-.5,-h/2-.5,w+1,h+1);c.restore()
  }
  if(tall){
   const g=c.createLinearGradient(0,y,0,y+h*.16);g.addColorStop(0,'#000');g.addColorStop(1,'transparent')
   c.globalCompositeOperation='destination-out';c.fillStyle=g;c.fillRect(0,0,W,y+h*.16)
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
 plate.onload=paint
 document.addEventListener('visibilitychange',apply)
 const watchSize=new ResizeObserver(resize);watchSize.observe(hero)
 paint()
 return {
  setMotion(on){moving=on;apply()},
  watch(on){if(on!==visible){visible=on;apply()}},
  dispose(){apply(moving=false);watchSize.disconnect();video.removeEventListener('playing',show);plate.onload=null;document.removeEventListener('visibilitychange',apply)}
 }
}
