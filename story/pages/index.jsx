import Head from 'next/head'
import {useEffect,useState} from 'react'
import {direct} from '../direct'
const root='images/adventure/'
function say(text){
 if (!window.speechSynthesis) return
 speechSynthesis.cancel()
 const voice=new SpeechSynthesisUtterance(text)
 voice.lang='en-US'; voice.rate=.83; voice.pitch=1.08
 speechSynthesis.speak(voice)
}
function Navigation(){
 const [open,toggle]=useState(false)
 return <nav className="skybar" aria-label="Main" onKeyDown={e=>e.key==='Escape'&&toggle(false)}>
  <a className="brand" href="#top"><img src="images/logo.webp" alt="TK Teacher Kids’ English"/></a>
  <button className="hamburger" aria-expanded={open} aria-controls="destinations" onClick={()=>toggle(!open)}>{open?'Close ×':'Menu ☰'}</button>
  <div id="destinations" className={open?'expanded':''} onClick={()=>toggle(false)}>
    <a href="#top">Home</a><a href="about.html">About</a><a href="classes.html">Classes</a><a href="gallery.html">Results &amp; Gallery</a><a href="contact.html">Contact Us</a>
  </div>
  <a id="nav-wa" href="https://wa.me/94770447449" target="_blank" rel="noopener" className="action chat" suppressHydrationWarning onClick={()=>toggle(false)}>
   <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 29l2-7a13 13 0 1 1 5 5z" fill="none" stroke="currentColor" strokeWidth="2.8"/><path fill="currentColor" d="M10 9q-3 3 1 9t10 5q3-1 2-4l-4-2-2 2q-4-2-5-5l2-2-2-4z"/></svg>WhatsApp</a>
 </nav>
}
function Title(){
 return <div className="message">
  <h1 lang="si"><span><b>අපේ</b> <b>පුංචි</b></span><span><b lang="en">English</b> <b>ලෝකය</b></span></h1>
  <p lang="si">ඔයාගේ පුංචි පැටියාගේ English හැම<br/>ගැටලුවකටම විසඳුම එකම තැනකින්!</p>
  <div className="choices"><a href="classes.html" className="action">Explore Classes ➜</a><a href="#about" className="action pale">Meet TK Teacher</a></div>
 </div>
}
function Letters(){
 return <div className="blocks">{['A','B','C'].map((l,i)=><button key={l} aria-label={'Pronounce '+l} onClick={()=>say(['A.','Bee','See'][i])}>
  <span className="spin"><i>{l}</i><i>{l.toLowerCase()}</i><i/></span>
 </button>)}</div>
}
function Butterfly({name}){
 return <div aria-hidden="true" className={'butterfly '+name}><div><i/><i/></div></div>
}
function Primer(){
 return <div className="primer3d" role="img" aria-label="Picture book, A for apple">
  <div className="pages"><div><b>Aa</b><small>Apple</small></div><div><img src={root+'apple.webp'} alt=""/></div></div>
 </div>
}
function Scene(){
 // The loop opens and closes on the still, so the picture is complete before the video arrives.
 return <div className="scene">
  <img src={root+'scene.webp?v=5'} fetchPriority="high" alt="A girl hugs a white unicorn with a rainbow mane and a spread wing, while a boy flies past on a red pencil"/>
  <video src={root+'scene.mp4?v=5'} muted loop playsInline preload="auto" aria-hidden="true" tabIndex="-1"/>
  <canvas className="track" aria-hidden="true"/>
 </div>
}
export default function Adventure(){
 useEffect(()=>direct(),[])
 return <>
  <Head><title>TK Teacher | Kids’ English</title><meta name="description" content="Explore English with TK Teacher through stories, phonics, speaking and reading."/></Head>
  <section id="adventure" aria-label="TK Teacher Kids’ English">
   <div className="world">
    <canvas className="edges" aria-hidden="true"/>
    <div className="artboard">
     <Scene/>
     <button aria-label="Say B for Butterfly" className="bubbleAa" onClick={()=>say('B for Butterfly')}><b>Bb</b>Butterfly</button>
     <Letters/><Primer/>
     <Butterfly name="monarch"/><Butterfly name="rose"/><Butterfly name="gold"/>
    </div>
   </div>
   <div className="artboard words copyboard"><Title/></div>
   <div className="artboard words"><Navigation/></div>
   <div className="mist" aria-hidden="true">{Array.from({length:6},(_,i)=><i className="cloud" key={i}/>)}</div>
  </section>
  <div className="scribe" aria-hidden="true"><i/></div>
 </>
}
