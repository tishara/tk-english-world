import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/dist/ScrollTrigger'
import {MotionPathPlugin} from 'gsap/dist/MotionPathPlugin'
import Lenis from 'lenis'
import {runScene} from './scene'

const q=s=>document.querySelector(s)
const mobile='(max-aspect-ratio:6/5), (max-width:700px) and (orientation:portrait)'
function arrive(){
 return gsap.timeline({defaults:{ease:'power2.out',duration:.8}})
 .from('.skybar',{y:-24,opacity:0},0)
 .from('.message h1,.message p,.choices',{y:18,opacity:0,stagger:.12},.1)
 .from('.bubbleAa',{scale:.8,opacity:0},.45)
}
function idle(){
 const paths=['M0,0 C30,-26 62,10 34,22 S-24,10 0,0','M0,0 C-30,-22 -38,14 -10,22 S12,5 0,0']
 paths.forEach((path,i)=>gsap.to(i?'.gold':'.rose',{motionPath:{path},duration:12+i*3,ease:'none',repeat:-1}))
}
function teach(tl){
 const path=q('.gold-swoop path'),length=path.getTotalLength(),pen=q('.scribe'),paper=q('.story-si')
 const data={line:0,words:0}
 function underline(){
   const p=path.getPointAtLength(length*data.line)
   const a=q('.gold-swoop').getBoundingClientRect(),b=q('#__next').getBoundingClientRect()
   const unit=a.width/267
   pen.style.left=a.left-b.left+unit*p.x+innerWidth*.013+'px'
   pen.style.top=a.top-b.top+unit*p.y-innerWidth*.0145+'px'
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
function capture(small,scene){
 const journey=q('#journey'),hero=q('#adventure'),room=q('#about')
 journey.classList.add('running')
 const tl=gsap.timeline({paused:true,defaults:{ease:'none'}})
 // The whole picture moves as one. Nothing inside it travels on its own.
 tl.to('.world',{scale:1.07,transformOrigin:'66% 60%',duration:80,ease:'sine.in'},0)
 .to('.message',{opacity:0,y:-40,duration:26,ease:'sine.inOut'},30)
 .to('.skybar',{opacity:0,y:-30,duration:20,ease:'sine.inOut'},38)
 .to('.mist',{autoAlpha:1,duration:4},55)
 .fromTo('.mist',{yPercent:62},{yPercent:-62,duration:35},55)
 .to('.world,.words',{opacity:0,duration:3},71)
 .to(hero,{backgroundColor:'rgba(133,220,255,0)',backgroundImage:'none',duration:3},71)
 .to(hero,{autoAlpha:0,duration:4},86)
 const unwrite=teach(tl)
 const trigger=ScrollTrigger.create({trigger:journey,start:'top top',end:()=>'+='+Math.round(innerHeight*(small?1:1.7)),animation:tl,pin:true,scrub:true,anticipatePin:1,invalidateOnRefresh:true,
   onUpdate:s=>{room.inert=s.progress<.86;hero.inert=!room.inert;scene.watch(s.progress<.75)}})
 room.inert=trigger.progress<.86
 return {trigger,clean(){unwrite();journey.classList.remove('running');room.inert=hero.inert=false}}
}
export function direct(){
 gsap.registerPlugin(ScrollTrigger,MotionPathPlugin)
 const narrow=matchMedia(mobile),reduce=matchMedia('(prefers-reduced-motion:reduce)')
 const scene=runScene(q('#adventure'))
 let ctx,stage,lenis,entrance
 const frame=t=>lenis?.raf(t*1000)
 function reset(){
   ctx?.revert();stage?.clean();stage=null
   gsap.ticker.remove(frame);lenis?.destroy();lenis=null
 }
 function setup(stopped,first=false){
   finish();entrance=null;const old=stage?.trigger.end||0,was=scrollY
   reset()
   scene.setMotion(!stopped)
   if(!stopped){
     const small=narrow.matches,light=small||navigator.hardwareConcurrency<4
     ctx=gsap.context(()=>{
       stage=capture(small,scene)
       if(first&&was<4&&!location.hash){
         entrance=arrive()
         ScrollTrigger.addEventListener('scrollStart',finish)
       }
       idle()
       if(!light){
         lenis=new Lenis({lerp:.115,prevent:node=>node.tagName==='DIALOG'})
         lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(frame)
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
 return ()=>{reset();scene.dispose();narrow.removeEventListener('change',resize);window.removeEventListener('storypause',pause);window.removeEventListener('popstate',hash);document.removeEventListener('click',click);ScrollTrigger.removeEventListener('scrollStart',finish)}
}
