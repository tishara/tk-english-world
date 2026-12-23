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
function Friends(){
 // Each movable piece shares a registration point with the body in the 700-unit drawing.
 return <div className="friends">
 <div className="breath">
 <svg viewBox="0 0 700 561.5" role="img" aria-label="A waving girl rides an elephant carrying an apple">
  <defs>
   <image id="duo" width="700" height="561.5" href={root+'friends.webp'}/>
   <clipPath id="torso"><path d="M0 279H173L195 190L222 199L312 162L298 143L309 129L294 105L295 0H700V562H0Z"/></clipPath>
   <clipPath id="wavehand"><path d="M245 76H295L300 100L296 113L310 137L327 146L312 162L268 137H245Z"/></clipPath>
   <clipPath id="nose"><path d="M100 102H211V191L178 230L183 265L194 292L147 312L115 273Z"/></clipPath>
   <clipPath id="flap"><path d="M354 235 Q432 201 460 284 Q490 342 390 376 Q348 381 362 315Z"/></clipPath>
   <linearGradient id="lid"><stop stopColor="#f3dce5"/><stop offset="1" stopColor="#b299c3"/></linearGradient>
  </defs>
  <use href="#duo" clipPath="url(#torso)"/>
  <g className="ear"><use href="#duo" clipPath="url(#flap)"/></g>
  <g className="waving"><use href="#duo" clipPath="url(#wavehand)"/></g>
  <g className="lift"><g className="sniff"><use href="#duo" clipPath="url(#nose)"/></g></g>
  <g className="blink" fill="url(#lid)">
    <ellipse cx="310" cy="277" rx="21" ry="23"/><ellipse cx="234" cy="260" rx="10" ry="20" transform="rotate(18 234 260)"/>
    <path d="M294 280Q311 291 325 280M225 262Q230 270 240 267" fill="none" stroke="#392b4a" strokeWidth="3" strokeLinecap="round"/>
  </g>
 </svg>
 <button className="fruit" aria-label="A for Apple" onClick={()=>say('A for apple')}/>
 </div></div>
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
  <div className="leaf" hidden/><canvas aria-hidden="true"/>
 </div>
}
function Valley(){
 return <>
  <div className="hills" />
  <div className="cloud wisps"/><div className="cloud farcloud"/>
  <div className="railway"><div className="engine"><img src={root+'train.webp'} alt=""/>{Array.from({length:7},(_,i)=><i key={i} style={{animationDelay:-i*.43+'s'}}/>)}</div></div>
  <div className="bloom patch"/><div className="bloom corner"/>
 </>
}
function Flight(){
 return <div className="flightzone">
   <svg className="prism" viewBox="0 0 600 450" aria-hidden="true">
    <defs><linearGradient id="shimmer"><stop stopColor="#fff" stopOpacity="0"/><stop offset=".5" stopColor="#fff"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient></defs>
    {['#ff668c','#ffa245','#ffef62','#6ce698','#56c1ff','#9271ff'].map((c,i)=><path key={c} d={'M50 430 Q150 '+(130+i*22)+' 490 '+(83+i*7)} stroke={c} strokeWidth="20" fill="none"/>)}
    <path className="glint" d="M50 430 Q150 185 490 100" stroke="#fff" opacity=".47" fill="none" strokeWidth="73" strokeDasharray="40 720"/>
   </svg>
   <img className="pilot" src={root+'boy.webp'} alt="A boy flying on a red pencil"/>
 </div>
}
export default function Adventure(){
 useEffect(()=>direct(),[])
 return <>
  <Head><title>TK Teacher | Kids’ English</title><meta name="description" content="Explore English with TK Teacher through stories, phonics, speaking and reading."/></Head>
  <section id="adventure" aria-label="TK Teacher Kids’ English">
   <div className="vista"><Valley/></div>
   <div className="artboard">
    <div className="push">
     <Flight/><Friends/>
     <button aria-label="Say A for Apple" className="bubbleAa" onClick={()=>say('A for Apple')}><b>Aa</b>Apple</button>
     <Title/><Letters/><Primer/>
     <Butterfly name="rose"/><Butterfly name="gold"/><Butterfly name="escape"/>
    </div>
    <Navigation/>
   </div>
   <div className="mist" aria-hidden="true">{Array.from({length:6},(_,i)=><i className="cloud" key={i}/>)}</div>
  </section>
  <div className="scribe" aria-hidden="true"><i/></div>
 </>
}
