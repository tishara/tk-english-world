
// Class schedules and popup text
const school="Grades 1 & 2 together • Thursday 6:30–7:30 PM\nGrade 3 • Wednesday 4:30–6:00 PM\nGrade 4 • Wednesday 6:00–7:30 PM\nGrade 5 • Wednesday 7:30–9:00 PM";
const grammar="Saturdays\nGrade 1 • 12:00–1:30 PM\nGrade 2 • 3:00–4:30 PM\nGrade 3 • 8:30–10:00 AM\nGrade 4 • 10:00–11:30 AM\nGrade 5 • 5:00–6:30 PM";
const note="\n\nPreview schedule. Time zone to be confirmed.";
const info={
  teacher:["කවුද මේ TK Teacher?","වසර 20ක ඉගැන්වීමේ අත්දැකීම් ඇති TK Teacher, දරුවාගේ වයසට සහ ඉගෙනීමේ මට්ටමට ගැළපෙන විදිහට පාඩම් සකස් කරනවා.\n\nඅකුරු සහ ශබ්ද හඳුනාගැනීමෙන් පටන්ගෙන, කතාන්දර, ගීත සහ ක්‍රීඩා හරහා ඇහුම්කන් දීම, කතා කිරීම, කියවීම සහ ලිවීම පුහුණු කරනවා."],
  0:["School Syllabus",school+note],
  1:["Grammar & Phonics",grammar+note],
  2:["Spoken English","Tiny Voices • Brave Voices • Spoken English Levels 01–06"],
  3:["Written English","ABC Master Foundation Course and Magical Reading Course."],
  times:["Class timetable","School Syllabus\n"+school+"\n\nGrammar & Phonics\n"+grammar+note],
  batch:["Tiny Voices • Batch 04","පුංචි පැටවුන්ට බය නැතුව English කතා කරන්න!\n\nBatch 03 is the current group. Batch 04 will run for four months. Registration opens soon.\n\nThe start date, class schedule and fee will be announced here. Use the WhatsApp button to ask about Batch 04."],
  speak:["Watch Me Speak","Student videos are unavailable in this preview."],
  read:["Watch Me Read","Student videos are unavailable in this preview."],
  wa:["WhatsApp","The WhatsApp number has yet to be confirmed."],
  register:["Register & Contact","This homepage preview does not accept registrations."],
  faq:["FAQs","Who are these classes for?\nMost classes are for ages 3–10, with selected programmes for ages 11–14.\n\nAre classes online?\nMost classes are online."]
};
const reasons = document.querySelector('#why-dialog');
reasons.querySelector('h2').textContent = document.querySelector('#why-title').textContent;
reasons.querySelector('form').before(document.querySelector('#reasons').content.cloneNode(true));
reasons.onclick = event => { if (event.target === reasons) reasons.close(); };
info.parents=info.faq;
const box=document.querySelector('dialog');
document.querySelectorAll('[data-info]').forEach(b=>b.onclick=()=>{
  if (b.dataset.info === 'why') {
    reasons.showModal();
    reasons.scrollTop = 0;
    return;
  }
  const [title,copy]=info[b.dataset.info];
  box.querySelector('h2').textContent=title;
  box.querySelector('p').textContent=copy;
  box.showModal()
});
box.onclick=e=>{
  if(e.target===box)box.close()
};

// Page controls
const select=s=>document.querySelector(s),main=select("main"),layer=select("#motion"),plane=select("#plane"),pause=select("#pause");

// Scroll position and coaster movement
const ride=select('#ride'),rider=select('#rider'),rail=select('#rail');
const trackLength=rail.getTotalLength();
const startDist=Math.hypot(242,47)+6,endDist=trackLength-276;
const clamp=x=>Math.max(0,Math.min(x,1));
const flyer=select('#flyer'), flight=select('#flightpath'), trail=select('#flightGlow');
const flightLength=flight.getTotalLength();
trail.style.strokeDasharray='120 '+flightLength;
let lastProgress=-1;
addEventListener('resize',()=>lastProgress=-1);
function moveCar(){
  const rect=ride.getBoundingClientRect(),vh=innerHeight;
  const t=clamp((vh*.58-rect.top-rect.height*.3)/(rect.height*.47+vh*.15));
  if(t===lastProgress)return;
  lastProgress=t;
  const mix=t*t*(3-2*t),d=startDist+(endDist-startDist)*mix;
  const s=1-.35*Math.sin(Math.PI*mix);
  const left=rail.getPointAtLength(d+78*s),right=rail.getPointAtLength(d-78*s);
  const angle=Math.atan2((right.y-left.y)*rect.height/(rect.width*.86),right.x-left.x);
  rider.style.left=(left.x+right.x)/20+'%';
  rider.style.top=((left.y+right.y)/2-4)/8.6+'%';
  rider.style.transform='translate(-55%,-100%) rotate('+angle+'rad) scale('+s+')';
  // A delayed swoop above the drop, ending beside the riders.
  const u=clamp((t-.06)/.94);
  const distance=flightLength*u*u*(3-2*u);
  const point=flight.getPointAtLength(distance);
  flyer.style.left=point.x/10+'%';
  flyer.style.top=point.y/8.6+'%';
  flyer.style.opacity=clamp(u*7);
  const bank=10-29*Math.sin(Math.PI*u);
  flyer.style.transform='translate(-50%,-50%) rotate('+bank+'deg) scale('+(.68+.19*u)+')';
  trail.style.strokeDashoffset=120-distance;
  trail.style.opacity=.72*Math.sin(Math.PI*u);
  ride.style.setProperty('--drift',(mix*4)+'cqw');

}
info.listen=['Listening','Listen to a short story together. Can your child pick out the name of the main character?'];
info.speaking=['Speaking','Choose a favourite toy and ask your child to describe its colour and shape in English.'];
info.reading=['Reading','Pick a familiar picture book. Find three words that start with the same sound.'];
info.writing=['Writing','Draw a favourite animal together and write one sentence about it.'];

// Stagger the stars so the stage is populated even on the first frame.
const starfield=select('.starfall');
for(let i=0;i<43;i++){
  const dot=document.createElement('i');
  const period=5+(i*13%39)/7;
  dot.style.cssText='--x:'+(3+i*37%92)+'%;--size:'+(i%7===0?3.1:.54+(i*7%13)/10)+'cqw;--time:'+period+'s;--delay:'+(-period*((i*17+3)%43)/43)+'s;--sway:'+(i%2?3:-3)+'cqw';
  starfield.append(dot);
}
// Animated decorations
const bugs=[];
for(const [id,x,y,c] of [["home",48,27,"#ffe043"],
["about",8,47,"#ffd2ff"],
["home",87,21,"#ff91e2"],["home",47,66,"#71f4ff"],
]){
  const b=document.createElement("span");
  b.className="bug";
  b.setAttribute("aria-hidden","true");
  b.innerHTML="<i></i><i></i>";
  b.style.cssText="left:"+x+"%;top:"+y+"%;--c:"+c+";pointer-events:none";
  if(id==="home" && bugs.length>1)b.style.filter="hue-rotate("+(x===87?290:170)+"deg)";
  select("#"+id).append(b);
  bugs.push(b)
}
for(const [id,x,y] of [["home",94,35]]){
  let cube=document.createElement("div");
  cube.className="toy";
  cube.setAttribute("aria-hidden","true");
  cube.style.cssText="left:"+x+"%;top:"+y+"%";
  [..."ABCD★"].forEach((l,i)=>{
    let f=document.createElement("b");
    f.textContent=l;
    f.style.setProperty("--y",i*90+"deg");
    cube.append(f)
  });
  select("#"+id).append(cube)
}
for(const [id,x,y] of [["home",58,86],



["classes",76,18],
]){
  for(let i=0;i<5;i++){
    const el=document.createElement("span");
    el.className="spark";
    el.style.cssText="left:"+(x+Math.sin(i*5)*6)+"%;top:"+(y+Math.cos(i*5)*10)+"%;animation-delay:"+(-i*.48)+"s";
    select("#"+id).append(el)
  }
}

// Scooter positions use the road horizon as the vanishing point.
const parentSection = select('#parents'), park = select('.park');
const scooterKids = [select('#pink'),select('#yellow')];
const cheers = select('.cheers'), speed = select('.speed'), confetti = select('.confetti');
const colours = ['#ffda14','#fff','#ff3380','#23e4b3','#135cce'];
for (let i=0; i<34; i++) {
  const paper=document.createElement('i');
  const x=(i*37+3)%99, y=6+(i*53)%86;
  const edge=x<10||x>93, bottom=y>75 && x>49;
  if(!edge && !bottom && y>10)continue;
  paper.style.cssText='left:'+x+'%;top:'+y+'%;--color:'+colours[i%5]+';--delay:-'+(i%7)*.3+'s;--angle:'+i*47+'deg';
  confetti.append(paper);
}
let previousRide=-1;
function rideScooters(freeze=false) {
  const rect=parentSection.getBoundingClientRect();
  const w=rect.width, h=park.offsetHeight;
  if(!w||!h)return;
  const narrow=h>w*.8;
  const start=innerHeight-.32*h;
  const end=Math.min(.12*innerHeight,innerHeight-h);
  const progress=freeze?1:clamp((start-rect.top)/Math.max(1,start-end));
  if(previousRide===progress && (progress===1||progress===0) && park.dataset.size===w+'-'+h)return;
  previousRide=progress;park.dataset.size=w+'-'+h;
  const ease=progress*progress*(3-2*progress);
  const vx=narrow?.51:.293,vy=narrow?.744:.667;
  scooterKids.forEach((kid,index)=>{
    const targetX=narrow?(index?.654:.259):(index?.362:.192);
    const targetY=index?.863:.928;
    const depth=(index?.49:.45)+(index?.51:.55)*ease;
    const x=w*(vx+(targetX-vx)*depth);
    const y=h*(vy+(targetY-vy)*depth);
    kid.style.transform='translate3d('+(x-kid.offsetWidth/2)+'px,'+(y-kid.offsetHeight)+'px,0) scale('+depth+')';
  });
  const burst=clamp((ease-.48)/.45);
  cheers.style.opacity=burst;
  cheers.style.transform='translateY('+(1-burst)*2+'cqw)';
  confetti.style.opacity=clamp((ease-.55)*2.5);
  speed.style.opacity=clamp((ease-.34)*2)*.88;
}

// Turn three double-sided leaves about the book's spine.
const meadow = select('.reading');
const leaves = [...meadow.querySelectorAll('.turn')];
let previousPage = -1;
function readAlong(){
  const bounds = meadow.getBoundingClientRect();
  const start=Math.max(0,scrollY+bounds.bottom-innerHeight*.96);
  const progress=clamp((scrollY-start)/Math.max(1,scrollY+bounds.top+bounds.height*.49-start));
  if(previousPage===progress)return;
  previousPage=progress;
  const step=progress*leaves.length;
  meadow.style.setProperty('--lean',(2.8*Math.sin(step*Math.PI))+'deg');
  leaves.forEach((page,i)=>{
    const p=clamp((step-i-.06)/.88);
    const turn=p*p*(3-2*p);
    const lift=(turn<.5?leaves.length-i:i+1)*.055;
    page.style.transform='translateZ('+lift+'em) rotateY('+(-180*turn)+'deg)';
  });
}
readAlong();

// Motion preferences and animation frames
let stopped=matchMedia("(prefers-reduced-motion: reduce)").matches,frame,clock=0,last=0;
function tick(t){
  readAlong();
  moveCar();
  rideScooters();
  clock+=Math.min(45,t-last)/1000;
  last=t;
  const w=main.clientWidth,h=main.clientHeight,v=innerHeight,p=scrollY/Math.max(1,h-v),a=p*Math.PI*5;
  const py=scrollY+Math.min(v*.61,w*.64),px=w*(.465+.427*Math.cos(a));
  plane.style.transform="translate3d("+px+"px,"+py+"px,0) rotate("+(115+65*Math.sin(a))+"deg)";
  plane.style.opacity=(py>select("#about").offsetTop && py<ride.offsetTop)||py>select("#classes").offsetTop?0:(py>ride.offsetTop && py<ride.offsetTop+ride.offsetHeight)?0:Math.min(1,scrollY/120,(h-v-scrollY)/80);
  bugs.forEach((b,i)=>{
    let q=clock*1.23+i*2.2+p*6;
    if(i===1){b.style.transform="translateY("+Math.sin(q)*w*.008+"px) rotate(-17deg)";return;}
    b.style.transform="translate3d("+(w*.037*Math.sin(q))+"px,"+(w*.027*Math.cos(q*1.65))+"px,0) rotate("+(25*Math.cos(q))+"deg) scale(.72)"
  });
  frame=requestAnimationFrame(tick)
}
function state(){
  cancelAnimationFrame(frame);
  document.body.classList.toggle("paused",stopped);
  pause.textContent=stopped?"▶":"Ⅱ";
  pause.setAttribute("aria-label",stopped?"Play motion":"Pause motion");
  if(stopped && previousRide<0)rideScooters(true);
  if(!stopped)frame=requestAnimationFrame(tick);
}
pause.onclick=()=>{
  stopped=!stopped;
  state()
};
state();
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(({
    target,isIntersecting
  })=>{
    if(!isIntersecting||stopped||!target.animate)return;
    const copy=target.querySelector(".copy");
    if(copy)copy.animate([{
      opacity:0,transform:"translateY(14px)"
    },{
      opacity:1,transform:"none"
    }],
    {
      duration:600,easing:"ease-out"
    });
    target.querySelectorAll(".course, .show, .news").forEach((el,i)=>{
      if(target.id==="classes"||target.id==="results"||target.id==="updates")el.animate([{
        boxShadow:"inset 0 0 0 transparent"
      },{
        boxShadow:"inset 0 0 2cqw #ffffffe0"
      },{
        boxShadow:"inset 0 0 0 transparent"
      }],
      {
        duration:850,delay:i*110
      })
    })
  }),{
    threshold:.25
  });
  document.querySelectorAll("section").forEach(el=>observer.observe(el))
}
// Mobile navigation
const menu = select('#menu');
const links = select('#links');
function setMenu(open) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close ×' : 'Menu ☰';
}
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
links.onclick = () => setMenu(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') setMenu(false);
});

// Set the recipient to the school's international number, digits only.
const tinyRecipient = "";
const tinyMessage = "ආයුබෝවන්! Tiny Voices Batch 04 ගැන වැඩි විස්තර දැනගන්න කැමතියි. ලියාපදිංචිය ආරම්භ වූ විට මට දැනුම් දෙන්න පුළුවන්ද?";
select('#tiny-wa').href = 'https://wa.me/' + tinyRecipient + '?text=' + encodeURIComponent(tinyMessage);

// Reveal each visual line without splitting Sinhala glyph clusters.
(() => {
  const copy = select('.story-si');
  if (!copy || !copy.animate || !window.IntersectionObserver) return;
  let writing;
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  function finishWriting() { writing?.cancel(); }
  function writeOnBoard() {
    finishWriting();
    if (stopped || motionPreference.matches) return;
    const leading = parseFloat(getComputedStyle(copy).lineHeight);
    const count = Math.max(1, Math.round(copy.offsetHeight / leading));
    const frames = [];
    const line = (x, top, bottom) =>
      'polygon(-3% -5%,103% -5%,103% '+top+'%,'+x+'% '+top+'%,'+x+'% '+bottom+'%,-3% '+bottom+'%)';
    for (let i=0; i<count; i++) {
      const top = i ? i*100/count : -1;
      const bottom = i===count-1 ? 102 : (i+1)*100/count;
      const end = i===count-1 ? 30 : 103;
      frames.push({clipPath:line(-3,top,bottom), offset:i/count});
      frames.push({clipPath:line(end,top,bottom), offset:(i+.91)/count});
      frames.push({clipPath:line(103,top,bottom), offset:(i+1)/count});
    }
    writing = copy.animate(frames,{duration:Math.min(2000,count*220), easing:'linear'});
  }
  let ready = true;
  const watch = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) {ready=true; finishWriting();}
    else if (ready && entry.intersectionRatio >= .15) {ready=false; writeOnBoard();}
  },{threshold:[0,.15]});
  document.fonts.ready.then(()=>watch.observe(copy));
  pause.addEventListener('click',finishWriting);
  motionPreference.addEventListener('change',finishWriting);
  window.addEventListener('resize',finishWriting);
})();
