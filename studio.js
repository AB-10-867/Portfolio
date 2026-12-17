'use strict';
// The green tide. A swept crystal ribbon with inset brass rails. The same
// software renderer works in a virtual machine without WebGL acceleration.
(()=>{
 const el=document.querySelector('#form'),ctx=el.getContext('2d'),N=el.width;
 const {PI,cos,sin,exp,min,max,abs,hypot}=Math,tau=PI*2;
 const im=ctx.createImageData(N,N),pixels=new Uint32Array(im.data.buffer),depth=new Float32Array(N*N);
 const norm=v=>{let len=hypot(...v);return v.map(x=>x/len)};
 const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
 const path=a=>[sin(a)+2*sin(2*a),cos(a)-2*cos(2*a),-1.2*sin(3*a)];
 const steps=264,points=[],screen=[],triangles=[];
 // Each facet has two independent vertex normals for crisp metal edging.
 const profile=[[-.61,0],[-.55,-.113],[-.462,-.135],[-.444,-.13],[-.32,-.193],[-.06,-.225],[.02,-.247],[.34,-.183],[.445,-.13],[.47,-.135],[.55,-.113],[.61,0]];
 const sides=profile.length-1,colors=[];
 for(let i=0;i<steps;i++){
  const t=tau*i/steps,center=path(t),axis=norm(path(t+.0001).map((x,j)=>x-center[j]));
  const a=norm(cross(axis,[0,0,1])),b=cross(axis,a),twist=2*t+.48*sin(3*t)+.46;
  const u=a.map((x,k)=>x*cos(twist)+b[k]*sin(twist)),v=a.map((x,k)=>-x*sin(twist)+b[k]*cos(twist));
  for(let half of [1,-1])for(let j=0;j<sides;j++){
   const [x,y]=profile[j],[xx,yy]=profile[j+1],dx=xx-x,dy=(yy-y)*half;
   const n=norm(u.map((z,k)=>(dy*z-dx*v[k])*half));
   const id=points.length,next=(id+4*sides)%(steps*4*sides);
   for(let [X,Y] of [profile[j],profile[j+1]]){
    points.push([...center.map((z,k)=>z+X*u[k]+Y*v[k]*half),...n]);
    screen.push(new Float32Array(6))
   }
   triangles.push(id,id+1,next,next,id+1,next+1);
   colors.push(j===2||j===8?2:j===0||j===10?1:j===5?3:0);
  }
 }
 let live=!document.body.classList.contains('paused'),visible=false,time=0,frame=0,last=0,burst=-4;
 let yaw=0,pitch=0,tx=0,ty=0,startX,startY,oldX,oldY,drag=false,moved=false;
 function draw(){
  const Y=.15+.48*sin(time*.52)+yaw,P=-.16+.31*sin(time*.43)+pitch,R=.08+.23*time;
  const a=cos(Y),b=sin(Y),c=cos(P),d=sin(P),e=cos(R),f=sin(R);
  const age=(time-burst)/1.52;
  depth.fill(-100);pixels.fill(0);
  let pulse=0;
  for(let i=0;i<points.length;i+=2){
   if(i%(sides*4)===0){
    const t=tau*i/points.length;
    pulse=(.5+.5*cos(3*t-time*2.3))**16;
   }
   const m=points[i],mat=colors[i/2];
   const X=a*m[3]+b*m[5],Z=a*m[5]-b*m[3],V=c*m[4]-d*Z;
   let nx=X*e-V*f,ny=X*f+V*e,nz=d*m[4]+c*Z;
   const view=abs(nz),edge=(1-view)**3;
   const key=nx*.42-ny*.8+nz*.42,band=nx*.77+ny*.56;
   const reflection=exp(-((key-.59)**2)*110)+.65*exp(-((band+.42)**2)*240)+.54*exp(-((ny+.26)**2)*580);
   const strip=.32*max(0,key)+.43*reflection+.54*edge,shine=exp(-((band-.63)**2)*750);
   let red=3+strip*65+shine*102,green=30+strip*233+shine*126,blue=32+strip*180+shine*105;
   if(mat===2){red=202+70*strip;green=142+116*strip;blue=71+120*strip}
   if(mat===1){red+=23;green+=80;blue+=65}
   if(mat===3){red+=8;green+=75;blue+=41}
   for(let j=i;j<i+2;j++){
    const v=points[j],p=screen[j],x=v[0]*a+v[2]*b,z=v[2]*a-v[0]*b,y=v[1]*c-z*d;
    const depthZ=v[1]*d+z*c,scale=N*.125*18/(18-depthZ);
    p[0]=N*.5+scale*(x*e-y*f);p[1]=N*.5+scale*(x*f+y*e);p[2]=depthZ;
    const lit=.75+.087*depthZ+.17*(j-i),wave=age<1?exp(-((age*5-hypot(x,y))**2)*2):0;
    const intensity=pulse*(mat===3?1.25:mat===1?.9:.39)+wave;
    p[3]=min(255,red*lit+intensity*132);p[4]=min(255,green*lit+intensity*208);p[5]=min(255,blue*lit+intensity*99);
   }
  }
  // Barycentric interpolation gives continuous highlights along each fold.
  for(let k=0;k<triangles.length;k+=3){
   const A=screen[triangles[k]],B=screen[triangles[k+1]],C=screen[triangles[k+2]];
   let bx=B[0]-A[0],by=B[1]-A[1],cx=C[0]-A[0],cy=C[1]-A[1],area=bx*cy-by*cx;
   if(abs(area)<.0001)continue;
   let x0=max(0,Math.ceil(min(A[0],B[0],C[0]))),x1=min(N-1,max(A[0],B[0],C[0])|0);
   let y0=max(0,Math.ceil(min(A[1],B[1],C[1]))),y1=min(N-1,max(A[1],B[1],C[1])|0);
   const du=cy/area,dv=-by/area;
   for(let y=y0;y<=y1;y++){
    let u=((x0-A[0])*cy-(y-A[1])*cx)/area,v=((y-A[1])*bx-(x0-A[0])*by)/area;
    for(let x=x0;x<=x1;x++,u+=du,v+=dv){
     let w=1-u-v;if(u<-.0001||v<-.0001||w<-.0001)continue;
     const id=y*N+x,z=A[2]*w+B[2]*u+C[2]*v;if(depth[id]>z)continue;
     depth[id]=z;
     const r=A[3]*w+B[3]*u+C[3]*v,g=A[4]*w+B[4]*u+C[4]*v,b=A[5]*w+B[5]*u+C[5]*v;
     pixels[id]=(255<<24)|(b<<16)|(g<<8)|r
    }
   }
  }
  ctx.putImageData(im,0,0);
  ctx.save();ctx.translate(N*.5,N*.5);ctx.globalCompositeOperation='destination-over';
  for(let i=0;i<94;i++){
   const ang=i*2.4+time*.023,rad=N*(.155+(i*.77431%1)*.35);
   ctx.fillStyle='rgba(188,255,216,'+(.37+.28*sin(i+time*1.2))+')';
   ctx.fillRect(cos(ang)*rad,sin(ang)*rad,1.1+i%3*.52,1.1+i%3*.52)
  }
  for(let i=0;i<3;i++){
   const angle=i*1.047+time*.071;
   ctx.save();ctx.rotate(angle);ctx.beginPath();ctx.ellipse(0,0,N*.45,N*.308,0,0,tau);
   ctx.lineWidth=1;ctx.strokeStyle='#a1f2c838';ctx.stroke();
   const t=i*5+time*.6;ctx.translate(N*.45*cos(t),N*.308*sin(t));
   ctx.fillStyle='#fff4b9';ctx.beginPath();ctx.arc(0,0,2.6,0,tau);ctx.fill();
   ctx.restore()
  }
  if(age<1){
   ctx.globalCompositeOperation='screen';let r=N*(.015+age*.54);
   let glow=ctx.createRadialGradient(0,0,0,0,0,r);
   for(const [k,col] of [[0,'#6affaa08'],[.53,'#41fc8b26'],[.86,'#5aff8570'],[.94,'#daffbaee'],[.952,'#48ff928a'],[1,'#46ff7e00']])glow.addColorStop(k,col);
   ctx.globalAlpha=min(1,(1-age)*2.6);ctx.fillStyle=glow;ctx.fillRect(-r,-r,r*2,r*2);
   for(let i=0;i<80;i++){ctx.rotate(2.4);ctx.fillStyle='#b5ffae99';ctx.fillRect(r*(.69+(i*.618%1)*.32),0,r*.045,1)}
  }
  ctx.restore()
 }
 function schedule(){
  if(!frame&&visible&&live&&!document.hidden&&!document.querySelector('#voyage[open]')&&(!document.querySelector('dialog[open]')||el.closest('dialog')))frame=requestAnimationFrame(tick)
 }
 function tick(now){
  frame=0;if(!live||!visible||document.hidden)return;
  const dt=min(.045,(now-last)*.001);last=now;
  if(!drag)time+=dt;
  const follow=1-exp(-dt*(drag?25:8));yaw+=(tx-yaw)*follow;pitch+=(ty-pitch)*follow;
  draw();schedule()
 }
 function pulse(){
  burst=time-(live?0:.51);document.dispatchEvent(new CustomEvent('chime',{detail:78}));draw();schedule()
 }
 el.onpointerdown=e=>{
  if(!el.closest('dialog'))return;
  el.setPointerCapture(e.pointerId);drag=true;moved=false;oldX=yaw;oldY=pitch;startX=e.clientX;startY=e.clientY
 };
 el.onpointermove=e=>{
  const r=el.getBoundingClientRect();
  if(drag){
   const x=e.clientX-startX,y=e.clientY-startY;
   if(abs(x)+abs(y)>6)moved=true;
   tx=oldX+x*5/r.width;ty=oldY-y*5/r.height;
   if(!live){yaw=tx;pitch=ty;draw()}
  }else if(!el.closest('dialog')&&e.pointerType==='mouse'){
   tx=(e.clientX-r.left-r.width*.5)*.95/r.width;ty=(r.top+r.height*.5-e.clientY)*.8/r.height
  }
 };
 el.onlostpointercapture=()=>{drag=false};
 el.onpointerleave=()=>{if(!drag&&!el.closest('dialog'))tx=ty=0};
 el.onclick=e=>{if(el.closest('dialog')&&(!moved||!e.detail))pulse()};
 el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pulse()}};
 document.addEventListener('motionchange',()=>{live=!document.body.classList.contains('paused');schedule()});
 document.addEventListener('visibilitychange',schedule);
 document.addEventListener('toggle',schedule,true);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(el);
 draw()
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
 document.addEventListener('chime',e=>{if(on&&ac)note(e.detail,ac.currentTime+.01,.16,.71)});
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
