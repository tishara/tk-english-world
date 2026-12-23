import {WebGLRenderer,Scene,OrthographicCamera,PlaneGeometry,MeshBasicMaterial,Mesh,DoubleSide,CanvasTexture,SRGBColorSpace} from 'three'

// Bend the paper about its spine. The page tip lags behind the binding.
export function makeBook(canvas){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
 if(!gl)return
 const renderer=new WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
 renderer.setSize(600,400,false)
 const camera=new OrthographicCamera(-1,1, .88,-.5,.1,10)
 camera.position.z=4
 const scene=new Scene(), paper=new PlaneGeometry(1,1,42,4)
 const print=document.createElement('canvas')
 print.width=print.height=384
 const pen=print.getContext('2d')
 pen.fillStyle='#fffae9';pen.fillRect(0,0,384,384)
 pen.fillStyle='#2b85bc';pen.font='bold 145px sans-serif';pen.fillText('Aa',98,200)
 pen.fillStyle='#e93422';pen.beginPath();pen.arc(189,273,44,0,7);pen.fill()
 const map=new CanvasTexture(print);map.colorSpace=SRGBColorSpace
 const material=new MeshBasicMaterial({map,side:DoubleSide})
 const page=new Mesh(paper,material);page.frustumCulled=false;scene.add(page)
 const {uv,position}=paper.attributes
 return {draw(t){
   canvas.style.visibility=t>0&&t<1?'visible':'hidden'
   if(t<=0||t>=1)return
   const curl=Math.sin(t*Math.PI)
   for(let i=0;i<position.count;i++){
     const u=uv.getX(i),a=Math.PI*t+curl*(1-u)*.85,z=u*Math.sin(a)
     position.setXYZ(i,u*Math.cos(a)*.94,uv.getY(i)-.5+z*.33,z)
   }
   position.needsUpdate=true
   material.color.setScalar(1-curl*.22)
   map.repeat.x=t>.5?-1:1;map.offset.x=t>.5?1:0
   renderer.render(scene,camera)
 },dispose(){paper.dispose();map.dispose();material.dispose();renderer.dispose()}}
}
