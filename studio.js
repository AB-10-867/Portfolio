'use strict';
// A closed trefoil tube. The normal at each vertex indexes a studio-light reflection map.
(()=>{
 const canvas=document.querySelector('#form'),ctx=canvas.getContext('2d');
 const TAU=2*Math.PI,{sin,cos,exp,max,min}=Math;
 const unit=a=>{let m=Math.hypot(...a);return a.map(n=>n/m)};
 const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
 const path=t=>[sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-1.14*sin(3*t)];
 const ring=36,steps=210,mesh=[],faces=[],projected=[];
 for(let i=0;i<steps;i++){
  let t=i*TAU/steps,p=path(t),q=path(t+.0001),tangent=unit(q.map((v,k)=>v-p[k]));
  let u=unit(cross(tangent,[0,0,1])),v=cross(tangent,u);
  for(let j=0;j<ring;j++){
   let a=j*TAU/ring,n=u.map((x,k)=>x*cos(a)+v[k]*sin(a));
   mesh.push([...p.map((x,k)=>x+(.5+.046*cos(3*a+9*t))*n[k]),...n]);projected.push(new Float32Array(5));
   let A=i*ring+j,B=i*ring+(j+1)%ring,C=(A+ring)%(ring*steps),D=(B+ring)%(ring*steps);
   faces.push(A,B,C,C,B,D)
  }
 }
 const metal=new Uint32Array(256*256);
 for(let i=0;i<metal.length;i++){
  let x=(i%256-128)/127,y=((i>>8)-128)/127,z=Math.sqrt(max(0,1-x*x-y*y));
  let X=2*x*z,Y=2*y*z,Z=2*z*z-1;
  let stripe=(value,width)=>exp(-value*value/width);
  let lit=.07+.21*max(0,-Y)+.69*stripe(X+.46*Y+.47,.081)+.53*stripe(Y-.22*X+.79,.017)+.72*stripe(Y-.5*X-.55,.008)+.51*stripe(X+Y*.38-.17,.002);
  lit*=.4+.6*max(0,.5+.5*Z);
  let rim=(1-z)**3,ice=.65*stripe(X+.37*Y-.72,.028)+.46*stripe(Y+.3*X-.92,.045)+.27*rim;
  let r=min(255,3+138*lit+72*ice+100*rim),g=min(255,24+220*lit+215*ice+151*rim),b=min(255,18+184*lit+169*ice+145*rim);
  metal[i]=(255<<24)|(b<<16)|(g<<8)|r
 }
 let N=canvas.width,im=ctx.createImageData(N,N),pixels=new Uint32Array(im.data.buffer),depth=new Float32Array(N*N);
 const pulse=new Float32Array(steps+1),band=new Float32Array(steps+1);
 let flash=-5;
 function render(yaw,pitch,roll){
  for(let i=0;i<=steps;i++){
   const phase=TAU*i/steps;
   pulse[i]=(.5+.5*cos(3*phase-t*2.4))**45;
   band[i]=(.5+.5*cos(21*phase))**12;
  }
  let a=cos(yaw),b=sin(yaw),c=cos(pitch),d=sin(pitch),e=cos(roll),f=sin(roll);
  pixels.fill(0);depth.fill(-100);
  for(let k=0;k<mesh.length;k++){
   const m=mesh[k],p=projected[k];
   for(let j=0;j<=3;j+=3){
    let x=m[j]*a+m[j+2]*b,z=m[j+2]*a-m[j]*b,y=m[j+1]*c-z*d;
    z=z*c+m[j+1]*d;
    let scale=j?126:N*.122*20/(20-z),offset=j?128:N*.5;
    p[j]=offset+scale*(x*e-y*f);p[j+1]=offset+scale*(x*f+y*e);if(!j)p[2]=z
   }
  }
  for(let k=0;k<faces.length;k+=3){
   let A=projected[faces[k]],B=projected[faces[k+1]],C=projected[faces[k+2]];
   const bx=B[0]-A[0],by=B[1]-A[1],cx=C[0]-A[0],cy=C[1]-A[1],det=bx*cy-cx*by;
   if(det>=-.00001)continue;
   let x0=max(0,Math.ceil(min(A[0],B[0],C[0]))),x1=min(N-1,max(A[0],B[0],C[0])|0);
   let y0=max(0,Math.ceil(min(A[1],B[1],C[1]))),y1=min(N-1,max(A[1],B[1],C[1])|0);
   const j=(k/(ring*6))|0,second=k%6!==0;
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
    let u=((x-A[0])*cy-(y-A[1])*cx)/det,v=((y-A[1])*bx-(x-A[0])*by)/det,w=1-u-v;
    if(u<0||v<0||w<0)continue;
    let idx=y*N+x,z=w*A[2]+u*B[2]+v*C[2];if(z<=depth[idx])continue;
    depth[idx]=z;
    let mx=(w*A[3]+u*B[3]+v*C[3])|0,my=(w*A[4]+u*B[4]+v*C[4])|0;
    const s=second?1-u:v;
    const power=pulse[j]+s*(pulse[j+1]-pulse[j]),line=band[j]+s*(band[j+1]-band[j]);
    let base=metal[my*256+mx];
    const red=min(255,(base&255)+power*112+line*74),green=min(255,(base>>8&255)+power*216+line*76),blue=min(255,(base>>16&255)+power*138+line*32);
    pixels[idx]=(255<<24)|(blue<<16)|(green<<8)|red
   }
  }
  ctx.putImageData(im,0,0);
  ctx.save();ctx.globalCompositeOperation='destination-over';ctx.translate(N/2,N/2);
  for(let i=0;i<3;i++){
   const z=(t*.28+i/3)%1;
   ctx.beginPath();ctx.arc(0,0,N*(.21+z*.28),0,TAU);ctx.strokeStyle='rgba(150,255,194,'+(1-z)*.65+')';ctx.lineWidth=1.5;ctx.stroke();
  }
  ctx.restore();
  const age=(t-flash)/1.45;
  if(age<1){
   ctx.save();ctx.globalCompositeOperation='screen';
   const radius=N*(.05+.63*age);
   const glow=ctx.createRadialGradient(N/2,N/2,0,N/2,N/2,radius);
   glow.addColorStop(0,'#22ff7308');glow.addColorStop(.63,'#4aff911c');
   glow.addColorStop(.9,'#4fff8980');glow.addColorStop(.94,'#caffcf');
   glow.addColorStop(.96,'#27ff9b88');glow.addColorStop(1,'#12ff8300');
   ctx.globalAlpha=Math.min(1,(1-age)*2.4);
   ctx.fillStyle=glow;ctx.fillRect(0,0,N,N);ctx.restore()
  }
 }
 let live=!document.body.classList.contains("paused"),visible=false,frame=0,last=0,t=0,tx=0,ty=0,dx=0,dy=0;
 function schedule(){if(live&&visible&&!document.hidden&&!frame)frame=requestAnimationFrame(tick)}
 function tick(now){
  frame=0;if(!live||!visible||document.hidden)return;
  if(now-last>39){t+=min(.06,(now-last)*.001);last=now;dx+=(tx-dx)*.09;dy+=(ty-dy)*.09;
   render(.26+.39*sin(t*.46)+dx,-.22+.23*sin(t*.53)+dy,-.25+t*.21)}
  schedule()
 }
 canvas.addEventListener('pointermove',event=>{const r=canvas.getBoundingClientRect();tx=((event.clientX-r.left)/r.width-.5)*.85;ty=((event.clientY-r.top)/r.height-.5)*.75});
 canvas.addEventListener('pointerleave',()=>tx=ty=0);
 canvas.addEventListener('click',()=>{
  if(!canvas.closest('dialog'))return;
  if(live)flash=t;
  else{flash=t-.37;render(.26,-.22,-.25);flash=-5}
 });
 canvas.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();canvas.click()}};
 document.addEventListener('motionchange',()=>{live=!document.body.classList.contains('paused');schedule()});
 document.addEventListener('visibilitychange',schedule);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(canvas);
 render(.26,-.22,-.25);schedule()
})();
// Original instrumental loop. All notes are synthesized locally after a user gesture.
(()=>{
 const btn=document.querySelector('#sound'),label=document.querySelector('#track'),vol=document.querySelector('#volume'),slider=vol.querySelector('input');
 let ac,out,timer,when,step=0,on=false,send,stopTimer;
 const harmony=[[50,57,61,64,66],[47,54,57,62,66],[43,50,54,57,59],[45,52,55,59,62]];
 const melody=[73,0,69,0,66,0,0,64,66,0,69,71,0,0,0,0,71,0,69,0,66,0,62,0,64,0,0,69,0,0,0,0];
 function note(midi,start,gain,len){
  let voice=ac.createOscillator(),env=ac.createGain();
  voice.type='sine';voice.frequency.value=440*2**((midi-69)/12);
  env.gain.setValueAtTime(0,start);env.gain.linearRampToValueAtTime(gain,start+.038);
  env.gain.exponentialRampToValueAtTime(.0001,start+len);voice.connect(env);env.connect(out);env.connect(send);
  voice.start(start);voice.stop(start+len+.04)
 }
 function plan(){
  if(when<ac.currentTime-.2)when=ac.currentTime+.04;while(when<ac.currentTime+.28){
   let chord=harmony[Math.floor(step/8)%4],beat=step%8;
   if(beat===0){note(chord[0]-12,when,.14,3.6);chord.slice(1).forEach((n,i)=>note(n,when+i*.052,.069,4.1))}
   if(beat===4)note(chord[1],when,.065,1.7);
   let n=melody[step%32];if(n)note(n+(step%64>=32&&beat===0?12:0),when,.092,2.25);
   when+=60/76/2;step++
  }
 }
 function volume(){if(out)out.gain.setTargetAtTime(on?slider.value/100:0,ac.currentTime,.05)}
 slider.oninput=volume;
 btn.onclick=async()=>{
  try{
   if(!ac){
    ac=new AudioContext();out=ac.createGain();out.gain.value=0;out.connect(ac.destination);
    send=ac.createDelay(1);send.delayTime.value=.592;const echo=ac.createGain();echo.gain.value=.24;
    send.connect(echo);echo.connect(out);echo.connect(send)
   }
   clearTimeout(stopTimer);clearInterval(timer);
   if(!on){await ac.resume();on=true;when=Math.max(when||0,ac.currentTime+.06);plan();timer=setInterval(plan,120)}
   else{on=false;stopTimer=setTimeout(()=>ac.suspend(),350)}
   volume();btn.setAttribute('aria-pressed',String(on));btn.setAttribute('aria-label',on?'Pause music':'Play music');
   btn.title=on?'After hours · Pause music':'After hours · Play music';label.textContent=on?'After hours':'Sound off';vol.hidden=!on
  }catch(e){btn.title='Audio unavailable';label.textContent='Audio unavailable'}
 }
})();
