// Draw the abstract illustrations locally, with no tracking or remote assets.
for (const canvas of document.querySelectorAll('canvas')) {
 const ctx = canvas.getContext('2d');
 let seed = 87219;
 const rand = () => (seed = seed * 16807 % 2147483647)/2147483647;
 const {PI, sin, cos, pow} = Math;
 const line = (x,y,u,v,c,w) => {
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()
 };
 const dot = (x,y,r,c) => {
   ctx.beginPath();ctx.arc(x,y,r,0,PI*2);ctx.fillStyle=c;ctx.fill()
 };
 ctx.scale(2,2);
 const id=canvas.dataset.art;
 if(id==='hero'){
   ctx.translate(256,165);ctx.scale(.91,.91);ctx.rotate(-.35);
   function point(t,a,r=1){
     let z=cos(a)*r;
     return [t*246+z*20,24*sin(t*2.7)+sin(a)*76*r,z]
   }
   for(let i=0;i<65;i++){
     let t=i/32-1, a=t*7.6+.45;
     for(let j=0;j<=21;j++){
       let [x,y,z]=point(t,a,1-j/10.5)
       dot(x,y,1.35+z*.5,'rgba(39,92,213,'+(.54+.29*z)+')')
     }
   }
   for(let j=0;j<32000;j++){
     let t=rand()*2-1, a=t*7.6+.45+(j%2)*PI;
     let [x,y,z]=point(t,a);
     let scatter=(rand()+rand()+rand()-1.5)*(rand()<.91?17:49)
     let angle=rand()*PI*2;
     dot(x+cos(angle)*scatter,y+sin(angle)*scatter,(.42+rand()*.84)*(1+.24*z),'rgba(20,77,211,'+(.55+.35*z)+')')
   }
 }else if(id==='dna-inpainting'){
   for(let i=0;i<60;i++){
     ctx.beginPath();ctx.moveTo(-2,20+i*2.7);ctx.bezierCurveTo(175,235-i*1.6,220,-118+i*4.4,410,96-i*.88);
     ctx.lineWidth=1.1;ctx.strokeStyle=i%6===0?'#142d93':'#386de7';ctx.stroke()
   }
 }else if(id==='plerio'){
   for(let i=0;i<9000;i++){
     let a=rand()*2*PI,b=rand()*2*PI,r=64+25*cos(3*a)+22*cos(b)
     let x=197+r*cos(2*a)*1.33, y=84+r*sin(2*a)*.69+36*sin(3*a)+17*sin(b)
     dot(x,y,rand()*1.25+.3,'rgba(97,68,181,'+(.56+.36*cos(b))+')')
   }
 }else{
   for(let i=0;i<34;i++) for(let j=0;j<84;j++){
     let x=j*5-7,y=128+i*2.2-85*pow(Math.E,-pow((x-100-i*3)/45,2))-60*pow(Math.E,-pow((x-265-i*3)/55,2))-i*.66;
     dot(x,y-20,1.27,'rgba(0,116,110,'+(.97-i*.018)+')')
   }
 }
}
