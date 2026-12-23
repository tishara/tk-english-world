import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/dist/ScrollTrigger'
import {MotionPathPlugin} from 'gsap/dist/MotionPathPlugin'
import Lenis from 'lenis'

const q=s=>document.querySelector(s)
const mobile='(max-aspect-ratio:6/5), (max-width:700px) and (orientation:portrait)'
function arrive(){
 return gsap.timeline({defaults:{ease:'power3.out',duration:.86}})
 .from('.vista',{opacity:.05,scale:1.05},0)
 .from('.skybar',{yPercent:-175},.12)
 .from('.message b',{scale:.64,opacity:0,stagger:.105,ease:'back.out(1.65)'},.26)
 .from('.message p',{y:24,opacity:0},.62)
 .from('.choices a',{scale:.74,opacity:0,stagger:.12,ease:'back.out(2)'},.77)
 .from('.friends',{xPercent:62,opacity:0,duration:1.26},.1)
 .from('.flightzone',{xPercent:-196,yPercent:95,opacity:0,duration:1.45},.32)
 .from('.bubbleAa',{scale:0,ease:'back.out(1.7)'},.98)
 .from('.blocks button',{yPercent:-110,opacity:0,ease:'bounce.out',stagger:.13},.88)
}
function idle(){
 const paths=['M0,0 C40,-45 95,20 52,36 S-45,15 0,0','M0,0 C-55,-36 -63,26 -18,39 S20,8 0,0']
 paths.forEach((path,i)=>gsap.to(i?'.gold':'.rose',{motionPath:{path},duration:9+i*3,ease:'none',repeat:-1}))
 
}
function pointer(){
 const board=q('.artboard'), wings=[q('.rose'),q('.gold')]
 const shift=el=>['x','y'].map(axis=>gsap.quickTo(el,axis,{duration:.6,ease:'power2.out',overwrite:false}))
 const sky=shift('.vista'),fg=shift('.push'),flies=wings.map(el=>shift(el.firstChild))
 function move(e){
   const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5
   sky[0](x*7);sky[1](y*5);fg[0](-x*14);fg[1](-y*10)
   wings.forEach((el,i)=>{
     const r=el.getBoundingClientRect(),dx=r.left+r.width/2-e.clientX,dy=r.top+r.height/2-e.clientY
     const factor=Math.max(0,1-Math.hypot(dx,dy)/138)
     flies[i][0](dx*factor);flies[i][1](dy*factor)
   })
 }
 board.addEventListener('pointermove',move)
 return ()=>board.removeEventListener('pointermove',move)
}
function teach(tl){
 const path=q('.gold-swoop path'),length=path.getTotalLength(),pen=q('.scribe'),paper=q('.story-si')
 const data={line:0,words:0}
 function underline(){
   const p=path.getPointAtLength(length*data.line)
   const a=q('.gold-swoop').getBoundingClientRect(),b=q('#__next').getBoundingClientRect()
   const unit=a.width/267
   pen.style.left=a.left-b.left+unit*p.x+innerWidth*.026+'px'
   pen.style.top=a.top-b.top+unit*p.y-innerWidth*.029+'px'
   path.style.strokeDashoffset=length*(1-data.line)
 }
 function write(){
   const n=Math.round(paper.offsetHeight/parseFloat(getComputedStyle(paper).lineHeight))||7
   const row=Math.floor(data.words*n),y=100*row/n,x=100*(data.words*n-row)
   paper.style.clipPath='polygon(0 0,100% 0,100% '+y+'%,'+x+'% '+y+'%,'+x+'% '+(y+100/n)+'%,0 '+(y+100/n)+'%)'
 }
 path.style.strokeDasharray=length
 underline();write()
 tl.fromTo(pen,{autoAlpha:0,x:170,y:-140,rotation:-57},{autoAlpha:1,x:0,y:0,rotation:-39,duration:3},87)
 .to(data,{line:1,onUpdate:underline,duration:3},90)
 .to(pen,{autoAlpha:0,x:74,y:-60,duration:1.4},93)
 .to(data,{words:1,onUpdate:write,duration:5.6},93)
 .fromTo('.teacher-info button',{autoAlpha:0,y:18},{autoAlpha:1,y:0,duration:1.6,ease:'back.out(1.4)'},98.4)
 return ()=>{path.style.strokeDasharray=path.style.strokeDashoffset=paper.style.clipPath=''}
}
function capture(small,light){
 const journey=q('#journey'),hero=q('#adventure'),room=q('#about')
 journey.classList.add('running')
 const tl=gsap.timeline({paused:true,defaults:{ease:'none'}})
 const turn={value:0},canvas=q('.primer3d canvas')
 let book,cancelled=false
 if(!light)import('./book').then(({makeBook})=>{
   if(!cancelled){book=makeBook(canvas);book?.draw(turn.value)}
 }).catch(()=>{})
 const leaf=q('.leaf')
 function flip(){
   leaf.hidden=!!book||turn.value===0||turn.value===1
   if(book)book.draw(turn.value)
   else leaf.style.transform='perspective(650px) rotateY('+(-180*turn.value)+'deg)'
 }
 tl.to('.hills',{scale:1.032,yPercent:-1,duration:75},0)
 .to('.push',{scale:small?1.024:1.053,transformOrigin:'68% 57%',duration:15},0)
 .to('.bloom',{yPercent:-21,xPercent:-10,duration:15},0)
 .to('.lift',{svgOrigin:'169 283',rotation:-6,scale:1.069,duration:11,ease:'power1.inOut'},15)
 .to('.bubbleAa',{scale:1.17,yPercent:-9,ease:'back.out(1.8)',duration:7},16)
 .to('.bubbleAa',{scale:1,yPercent:0,duration:5},25)
 ;[-9,8,-6].forEach((rotation,i)=>{
   tl.to('.blocks button:nth-child('+(i+1)+')',{rotation,yPercent:-40,scale:1.23,duration:2.4,ease:'back.out(1.8)',repeat:1,yoyo:true},30+5*i)
 })
 tl.to('.primer3d',{scale:small?1.25:1.48,yPercent:-42,xPercent:-12,rotationX:12,duration:4},45)
 .to(turn,{value:1,duration:7,onUpdate:flip},48)
 .fromTo('.escape',{autoAlpha:0,scale:.16},{autoAlpha:1,scale:1.5,duration:3},52)
 .to('.escape',{motionPath:{path:[{x:-innerWidth*.1,y:-innerHeight*.2},{x:-innerWidth*.4,y:-innerHeight*.36},{x:-innerWidth*.56,y:-innerHeight*.27},{x:-innerWidth*.89,y:-innerHeight*.59}],curviness:1.45},duration:21},52)
 .to('.primer3d',{scale:1,yPercent:0,xPercent:0,rotationX:25,duration:5},56)
 .to('.message',{opacity:0,xPercent:-78,duration:12,ease:'power1.in'},60)
 .to('.skybar',{yPercent:-180,duration:7},63)
 .to('.prism',{scaleX:2.2,duration:15},60)
 .to('.flightzone',{scale:small?2.7:4,xPercent:25,yPercent:small?-23:6,rotation:-8,duration:16,ease:'power2.in'},60)
 .to('.push',{xPercent:small?-26:-39,yPercent:small?-10:22,scale:1.32,duration:14,ease:'power2.in'},62)
 .to('.mist',{autoAlpha:1,duration:4},75)
 .fromTo('.mist',{yPercent:62},{yPercent:-62,duration:15},75)
 .to('.mist i',{scale:1.22,stagger:.4,duration:9},75)
 .to('.vista,.artboard',{opacity:0,duration:2},81)
 .to(hero,{backgroundColor:'rgba(133,220,255,0)',duration:2},81)
 .to(hero,{autoAlpha:0,duration:4},86)
 const unwrite=teach(tl)
 const trigger=ScrollTrigger.create({trigger:journey,start:'top top',end:()=>'+='+Math.round(innerHeight*(small?1.18:2.5)),animation:tl,pin:true,scrub:true,anticipatePin:1,invalidateOnRefresh:true,
   onUpdate:s=>{room.inert=s.progress<.86;hero.inert=!room.inert}})
 room.inert=trigger.progress<.86
 return {trigger,clean(){cancelled=true;unwrite();book?.dispose();journey.classList.remove('running');room.inert=hero.inert=false;leaf.hidden=true;canvas.style.visibility='hidden'}}
}
export function direct(){
 gsap.registerPlugin(ScrollTrigger,MotionPathPlugin)
 const narrow=matchMedia(mobile),reduce=matchMedia('(prefers-reduced-motion:reduce)')
 let ctx,stage,lenis,entrance
 const frame=t=>lenis?.raf(t*1000)
 function reset(){
   ctx?.revert();stage?.clean();stage=null
   gsap.ticker.remove(frame);lenis?.destroy();lenis=null
 }
 function setup(stopped,first=false){
   finish();entrance=null;const old=stage?.trigger.end||0,was=scrollY
   reset()
   if(!stopped){
     const small=narrow.matches,light=small||navigator.hardwareConcurrency<4
     ctx=gsap.context(()=>{
       stage=capture(small,light)
       if(first&&was<4&&!location.hash){
         entrance=arrive()
         ScrollTrigger.addEventListener('scrollStart',finish)
       }
       idle()
       if(!light){
         lenis=new Lenis({lerp:.115,prevent:node=>node.tagName==='DIALOG'})
         lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(frame)
         return pointer()
       }
     })
   }
   ScrollTrigger.refresh()
   if(!first&&was>0)window.scrollTo(0,was>=old?was-old+(stage?.trigger.end||0):0)
 }
 function finish(){entrance?.progress(1);ScrollTrigger.removeEventListener('scrollStart',finish)}
 function jump(hash){
   const el=document.getElementById(hash.slice(1))
   if(!el)return
   finish()
   const y=hash==='#about'&&stage?stage.trigger.end:el.getBoundingClientRect().top+scrollY
   if(lenis)lenis.scrollTo(y,{immediate:true});else window.scrollTo(0,y)
   ScrollTrigger.update()
 }
 function click(e){
   const a=e.target.closest('a[href^="#"]')
   if(!a||e.metaKey||e.ctrlKey||!a.hash)return
   e.preventDefault();history.pushState(null,'',a.hash);jump(a.hash)
 }
 const hash=()=>jump(location.hash||'#top'),pause=e=>setup(e.detail),resize=()=>setup(document.body.classList.contains('paused'))
 setup(reduce.matches,true)
 if(location.hash)requestAnimationFrame(hash)
 narrow.addEventListener('change',resize)
 window.addEventListener('storypause',pause)
 window.addEventListener('popstate',hash)
 document.addEventListener('click',click)
 return ()=>{reset();narrow.removeEventListener('change',resize);window.removeEventListener('storypause',pause);window.removeEventListener('popstate',hash);document.removeEventListener('click',click);ScrollTrigger.removeEventListener('scrollStart',finish)}
}
