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
    <a href="#top">Home</a><a href="#about">About</a><a href="#classes">Classes</a><a href="#results">Results &amp; Gallery</a>
  </div>
  <a href="#contact" className="action" onClick={()=>toggle(false)}>Join Us ➜</a>
 </nav>
}
function Title(){
 return <div className="message">
  <h1 lang="si"><span><b>අපේ</b> <b>පුංචි</b></span><span><b lang="en">English</b> <b>ලෝකය</b></span></h1>
  <p lang="si">ඔයාගේ පුංචි පැටියාගේ English හැම<br/>ගැටලුවකටම විසඳුම එකම තැනකින්!</p>
  <div className="choices"><a href="#classes" className="action">Explore Classes ➜</a><a href="#about" className="action pale">Meet TK Teacher</a></div>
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
 return <div className="primer3d" role="img" aria-label="Picture book, B for butterfly">
  <div className="pages"><div><b>Bb</b><small>Butterfly</small></div><div><img src={root+'wings.webp'} alt=""/></div></div>
 </div>
}
function Scene(){
 // The loop opens and closes on the still, so the picture is complete before the video arrives.
 return <div className="scene">
  <img src={root+'scene.webp'} fetchPriority="high" alt="A waving girl rides a baby elephant that balances an apple, while a boy flies past on a red pencil"/>
  <video src={root+'scene.mp4'} muted loop playsInline preload="auto" aria-hidden="true" tabIndex="-1"/>
  <canvas className="track" aria-hidden="true"/>
  <button className="fruit" aria-label="A for Apple" onClick={()=>say('A for apple')}/>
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
     <button aria-label="Say A for Apple" className="bubbleAa" onClick={()=>say('A for Apple')}><b>Aa</b>Apple</button>
     <Letters/><Primer/>
     <Butterfly name="rose"/><Butterfly name="gold"/>
    </div>
   </div>
   <div className="artboard words"><Title/><Navigation/></div>
   <div className="mist" aria-hidden="true">{Array.from({length:6},(_,i)=><i className="cloud" key={i}/>)}</div>
  </section>
  <div className="scribe" aria-hidden="true"><i/></div>
 </>
}
