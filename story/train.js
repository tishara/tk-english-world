// The train drives along the painted bridge. All positions use the 1920 x 1080 scene.
const X=0,Y=820,W=800,H=260
// Centre line of the rails, from the screen edge to the ground hidden behind the ABC blocks.
const rails=[[-330,885],[-150,893],[15,903],[150,912],[250,920],[350,930],[450,942],[550,955],[600,967],[650,980],[700,995],[745,1013],[800,1040],[870,1081],[960,1141],[1080,1226]]
// Left edge and width of each vehicle in train.webp, engine first.
const cars=[[355,243],[247,112],[130,121],[19,115]]
const wheels=156,zoom=x=>.5+.16*Math.max(0,Math.min(1,x/745))
const cross=17,rest=5
function curve(){
 const out=[]
 for(let i=0;i<rails.length-1;i++){
  const [a,b,c,d]=[rails[i-1]||rails[i],rails[i],rails[i+1],rails[i+2]||rails[i+1]]
  for(let k=0;k<24;k++){
   const t=k/24,f=n=>.5*(2*b[n]+(c[n]-a[n])*t+(2*a[n]-5*b[n]+4*c[n]-d[n])*t*t+(3*b[n]-a[n]-3*c[n]+d[n])*t*t*t)
   out.push([f(0),f(1)])
  }
 }
 // Distance is measured in train units, so the far end of the bridge moves more slowly.
 let s=0;out[0][2]=0
 for(let i=1;i<out.length;i++)out[i][2]=s+=Math.hypot(out[i][0]-out[i-1][0],out[i][1]-out[i-1][1])/zoom(out[i][0])
 return out
}
export function runTrain(canvas,root){
 const c=canvas.getContext('2d'),line=curve(),total=line.at(-1)[2]
 const load=n=>{const i=new Image();i.src=root+n;return i}
 const train=load('train.webp'),mask=load('trackmask.webp?v=5')
 let clock=6.4,last=0,frame=0,width=0
 function at(s){
  if(s<=0)return line[0]
  let lo=0,hi=line.length-1
  if(s>=total)return line[hi]
  while(hi-lo>1){const m=(lo+hi)>>1;line[m][2]>s?hi=m:lo=m}
  const a=line[lo],b=line[hi],t=(s-a[2])/(b[2]-a[2])
  return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
 }
 function draw(time){
  if(!train.naturalWidth||!mask.naturalWidth)return
  const w=Math.round(canvas.clientWidth*Math.min(2,devicePixelRatio||1))
  if(!w)return
  if(w!==width){width=canvas.width=w;canvas.height=Math.round(w*H/W)}
  const k=w/W
  c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1
  c.clearRect(0,0,w,canvas.height)
  const t=time%(cross+rest)
  if(t>cross+3)return
  const place=u=>u/cross*total
  c.setTransform(k,0,0,k,-X*k,-Y*k);c.imageSmoothingQuality='high'
  let back=place(t)
  // Draw the rear carriages first so each coupling sits behind the vehicle ahead.
  const spots=cars.map(([x,size])=>{const front=back;back-=size;return [x,size,front,back]})
  for(const [x,size,front,rear] of spots.reverse()){
   const a=at(rear+size*.14),b=at(front-size*.14),z=zoom((a[0]+b[0])/2)
   if(b[0]<X-160||a[0]>X+W+60)continue
   c.save();c.translate((a[0]+b[0])/2,(a[1]+b[1])/2);c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));c.scale(z,z)
   c.drawImage(train,x,0,size,174,-size/2,-wheels,size,174);c.restore()
  }
  // Steam stays in the air where the chimney released it.
  const gap=.42
  for(let i=0;i<8;i++){
   const born=(Math.floor(t/gap)-i)*gap,age=t-born
   if(born<0||born>cross)continue
   const p=at(place(born)-78),z=zoom(p[0]),life=age/(8*gap)
   const x=p[0]+age*2,y=p[1]-141*z-age*13,r=(10+life*30)*z*1.25
   const g=c.createRadialGradient(x,y,0,x,y,r)
   g.addColorStop(0,'rgba(255,255,255,'+.95*(1-life)+')');g.addColorStop(.5,'rgba(250,253,255,'+.7*(1-life)+')');g.addColorStop(1,'rgba(255,255,255,0)')
   c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()
  }
  c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='destination-in'
  c.drawImage(mask,0,0,w,canvas.height)
 }
 function tick(now){
  frame=requestAnimationFrame(tick)
  clock+=Math.min(.05,(now-last)/1000);last=now
  draw(clock)
 }
 const still=()=>draw(clock)
 train.onload=mask.onload=still
 return {
  play(){if(!frame){last=performance.now();frame=requestAnimationFrame(tick)}},
  pause(){cancelAnimationFrame(frame);frame=0;still()},
  seek(t){clock=t;still()}
 }
}
