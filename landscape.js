'use strict';
// The coastline is drawn at the current screen aspect ratio. Only moving details redraw per frame.
(()=>{
const view=document.querySelector('.cinema'),canvas=document.querySelector('#sea'),front=document.querySelector('#life');
const ctx=canvas.getContext('2d'),air=front.getContext('2d'),sw=document.querySelector('#scene'),play=document.querySelector('#motion');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const {sin,cos,abs,floor,min,max,exp,PI}=Math;
let seed=43,w,h,x,y,r,edge,narrow,night=false,points=[],t=0,live=!reduced.matches,visible=true,frame,last=0,aim=0,drift=0;
function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
const field=Float32Array.from({length:65536},rand);
function noise(a,b){
 let x=floor(a),y=floor(b),p=a-x,q=b-y;
 p=p*p*(3-2*p);q=q*q*(3-2*q);
 const k=(x+256*y)&65535;
 return (field[k]*(1-p)+field[(k+1)&65535]*p)*(1-q)+(field[(k+256)&65535]*(1-p)+field[(k+257)&65535]*p)*q;
}
function clouds(u,v){
 return noise(u,v)*.49+noise(u*2,v*2)*.25+noise(u*4,v*4)*.135+noise(u*8,v*8)*.075+noise(u*16,v*16)*.05;
}
function stops(g,colors){colors.forEach(([at,color])=>g.addColorStop(at,color));return g}
function disk(c,u,v,s,fill){c.beginPath();c.arc(u,v,s,0,PI*2);c.fillStyle=fill;c.fill()}
function polygon(c,p,fill){c.beginPath();p.forEach(([u,v])=>c.lineTo(u,v));c.closePath();c.fillStyle=fill;c.fill()}
function build(){
 seed=731;points=[];
 const width=view.clientWidth,height=view.clientHeight;
 const scale=min(devicePixelRatio||1,2,2050/width,1450/height);
 w=Math.round(width*scale);h=Math.round(height*scale);narrow=width<=700;
 for(const el of [canvas,front]){el.width=w;el.height=h}
 x=w*(narrow?.772:.748);y=h*(narrow?.655:.407);edge=floor(h*(narrow?.783:.657));r=min(w*(narrow?.172:.123),h*(narrow?.108:.204));
 const sky=stops(ctx.createLinearGradient(0,0,0,edge),night?[[0,'#040a19'],[.5,'#10223b'],[.82,'#225470'],[1,'#70b9c2']]:[[0,'#101420'],[.34,'#392835'],[.69,'#a34941'],[.89,'#eb754c'],[1,'#ffbd73']]);
 ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
 ctx.save();ctx.translate(x,y+r*.25);ctx.scale(1.55,1);
 const halo=stops(ctx.createRadialGradient(0,0,0,0,0,r*2.7),night?[[0,'#a2eaffc9'],[.55,'#70d5ff33'],[1,'#0a6caf00']]:[[0,'#ffe092'],[.3,'#ff8840ed'],[.63,'#ef503455'],[1,'#e62e2600']]);
 ctx.fillStyle=halo;ctx.fillRect(-r*3,-r*3,r*6,r*6);ctx.restore();
 for(let j=0;j<(night?780:130);j++){
  let a=rand()*w,b=rand()*y*1.3;ctx.globalAlpha=rand()*(night?.84:.42);
  disk(ctx,a,b,.25+rand()*scale*.8,'#fff4d8')
 }
 ctx.globalAlpha=1;
 const solar=stops(ctx.createLinearGradient(0,y-r,0,y+r),night?[[0,'#f2ffff'],[1,'#85deed']]:[[0,'#fff6c6'],[.44,'#ffdb85'],[1,'#ff7746']]);
 ctx.shadowColor=night?'#9ae5fb':'#ffad56';ctx.shadowBlur=r*.17;disk(ctx,x,y,r,solar);ctx.shadowBlur=0;
 // Layered bands of wind-stretched cloud and lunar texture.
 let pixels=ctx.getImageData(0,0,w,edge),data=pixels.data;
 for(let j=0;j<edge;j++)for(let i=0;i<w;i++){
  let u=i/w,v=j/edge,k=4*(i+j*w),n=clouds(8*u+3,36*v+u*2.1+noise(u*3,v*6)*1.8);
  let f=max(0,n-.51)**2*min(1,v*2)*2.9;
  let sun=(i-x)**2+(j-y)**2<r*r;
  if(sun)f*=night?.55:.42;
  let moon=sun&&night?(clouds(i/r*4,j/r*4)-.37)*90:0;
  data[k]=data[k]*(1-f)+f*(night?11:94)-moon;
  data[k+1]=data[k+1]*(1-f)+f*(night?22:29)-moon;
  data[k+2]=data[k+2]*(1-f)+f*(night?45:44)-moon
 }
 ctx.putImageData(pixels,0,0);
 // Distant ridges fade with depth, with headlands on both sides of the bay.
 const ridges=night?['#396484','#264c69','#143449','#0c2333','#08141f']:['#bc5949','#964443','#602f38','#371f2b','#17151f'];
 for(let b=0;b<5;b++){
  let profile=[[0,edge+1]],amp=h*(narrow?.4:1);
  for(let i=0;i<=w;i++){
   let u=i/w,l=abs(u-x/w),v=clouds(u*8+7*b,2.83*b),rough=clouds(u*92,11.8*b);
   let mount=(v-.35)*.28+(rough-.5)*.03+.038*sin(15*u+3*b)+.105-.049*b+.21*l;
   mount+=max(0,u-.83)*(.18+.28*b);
   mount-=exp(-l*l/.007)*.041;
   profile.push([i,edge-max(0,mount)*amp])
  }
  profile.push([w,edge+1]);let grad=stops(ctx.createLinearGradient(0,edge-amp*.26,0,edge),[[0,ridges[b]],[1,ridges[b]]]);
  polygon(ctx,profile,grad);
  if(b<4){
   ctx.save();ctx.clip();const fog=stops(ctx.createLinearGradient(0,edge-amp*.155,0,edge),[[0,'#ffffff00'],[1,night?'#81d7df44':'#ff915948']]);ctx.fillStyle=fog;ctx.fillRect(0,0,w,edge);ctx.restore()
  }
 }
 // Sea and a broken path of reflected light.
 let water=stops(ctx.createLinearGradient(0,edge,0,h),night?[[0,'#2d5868'],[.3,'#102937'],[1,'#060e18']]:[[0,'#95423f'],[.32,'#502934'],[.7,'#211b27'],[1,'#0b111b']]);
 ctx.fillStyle=water;ctx.fillRect(0,edge,w,h-edge);
 const glare=stops(ctx.createLinearGradient(x-r*2,0,x+r*2,0),[[0,'#ffffff00'],[.47,night?'#76d3f95e':'#fc753b88'],[.5,night?'#b3eefa99':'#ffba5766'],[1,'#ffffff00']]);
 ctx.fillStyle=glare;ctx.fillRect(0,edge,w,h-edge);
 for(let j=0;j<21000;j++){
  let a=rand()*w,v=rand()**1.6,b=edge+v*(h-edge),dx=(a-x)/r,shine=abs(dx)<(.17+v*.59)*rand()**.65;
  let len=(.003+.025*v)*w*rand();
  ctx.globalAlpha=shine?rand()*.87:rand()*.42;
  ctx.fillStyle=shine?(night?'#b8f7ff':rand()<.4?'#ffedab':'#ff994a'):rand()<.72?'#0a1422':night?'#476d77':'#b05b54';
  ctx.fillRect(a-len*.5,b,len,max(.55,scale*(.45+v*1.1)*rand()))
 }
 for(let i=0;i<360;i++){
  let v=rand()**1.7;points.push([(rand()-.5)*(.36+v)*r,v,rand()*6.28,rand()])
 }
 ctx.globalAlpha=1;
 // Headlands frame the waterline.
 for(let side of [-1,1]){
  let shore=[[0,h]];ctx.save();
  if(side===1){ctx.translate(w,0);ctx.scale(-1,1)}
  let length=w*(side===1?.215:.665);
  for(let i=0;i<length;i++){
   let u=i/length,v=clouds(9*u,3.2*side)+.22*noise(u*135,3);
   shore.push([i,edge+(h-edge)*(.49+u*.43)-(1-u)*(.12+v)*h*(narrow?.12:.24)])
  }
  shore.push([length,h]);polygon(ctx,shore,'#10121a');ctx.restore()
 }
 const shade=stops(ctx.createLinearGradient(0,0,w,0),[[0,'#0b1019d5'],[.29,'#111320a0'],[.57,'#17162231'],[.74,'#15162700'],[1,'#0a101624']]);
 ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
 if(narrow){ctx.fillStyle=stops(ctx.createLinearGradient(0,0,0,y),[[0,'#0c111bcc'],[.65,'#0c111ba6'],[1,'#0c111b00']]);ctx.fillRect(0,0,w,y)}
 pixels=ctx.getImageData(0,0,w,h);data=pixels.data;
 for(let j=0;j<data.length;j+=4){let k=(rand()-.5)*13;data[j]+=k;data[j+1]+=k;data[j+2]+=k}
 ctx.putImageData(pixels,0,0);animate()
}
// Click a patch of the sky to send a shooting star, or the sea for ripples.
let effects=[],nextStar=3;
document.querySelector('.hero').addEventListener('click',e=>{
 if(!live||e.target.closest('a,button,label,input'))return;
 const rect=view.getBoundingClientRect(),a=(e.clientX-rect.left)/rect.width,b=(e.clientY-rect.top)/rect.height;
 if(effects.length<12)effects.push({a,b,start:t,water:b>edge/h})
});
function sky(){
 if(t>nextStar&&night){effects.push({a:.55+.26*sin(t*.6),b:.065+.05*cos(t),start:t});nextStar=t+6+4*abs(cos(t))}
 effects=effects.filter(p=>t-p.start<1.8);
 air.save();
 for(const p of effects){
  const age=t-p.start;
  if(p.water){
   for(let i=0;i<3;i++){
    const f=(age-i*.18)/1.42;
    if(f<=0||f>=1)continue;
    air.globalAlpha=.86*(1-f);air.beginPath();air.ellipse(p.a*w,p.b*h,r*f*.69,r*f*.14,0,0,2*PI);
    air.lineWidth=1.35;air.strokeStyle=night?'#abecff':'#ffdaa0';air.stroke()
   }
  }else{
   const z=age/1.3;if(z>1)continue;
   const a=p.a*w-z*r*1.52,b=p.b*h+z*r*.76;
   air.globalAlpha=sin(z*PI);const tail=stops(air.createLinearGradient(a,b,a+r*.63,b-r*.315),[[0,'#fffbe6'],[1,'#ffe4b900']]);
   polygon(air,[[a,b-1],[a+r*.63,b-r*.315],[a,b+2]],tail);disk(air,a,b,1.85,'#ffffff')
  }
 }
 air.restore()
}

function animate(){
 air.clearRect(0,0,w,h);sky();drift+=(aim-drift)*.04;
 for(let [u,v,z,size] of points){
  air.globalAlpha=(.54+.46*sin(t*2.2+z+v*28))*(1-v)*.8;
  air.fillStyle=night?'#c0fbff':'#ffe69f';
  air.fillRect(x+u+r*.036*sin(z+t),edge+v*(h-edge),r*(.006+size*.053),1+v*1.5)
 }
 air.globalAlpha=1;
 // A lateen sailboat rocks on the reflected light.
 const bx=x-r*(.42+.034*sin(t*.22)),by=edge+r*.36+sin(t*1.1)*r*.005;
 air.save();air.translate(bx,by);air.scale(r/150,r/150);air.rotate(sin(t*.96)*.023);
 const ink='#11131a';
 polygon(air,[[-42,-7],[4,-3],[44,-6],[32,2],[-30,2]],ink);
 polygon(air,[[-4,-90],[-2,-90],[0,-2],[-3,-2]],ink);
 air.beginPath();air.moveTo(-6,-84);air.quadraticCurveTo(-9,-52,-38,-12);air.lineTo(-6,-7);air.quadraticCurveTo(-13,-39,-6,-84);air.fillStyle=ink;air.fill();
 polygon(air,[[0,-74],[31,-11],[2,-8]],ink);
 polygon(air,[[-4,-90],[-19,-85],[-4,-84]],ink);
 for(let j=0;j<22;j++){air.globalAlpha=.6*(1-j/22);air.fillRect(-27+j+sin(t+j*2)*5,j*1.55+3,53-j*2,1.2)}
 air.restore();
 for(let j=0;j<7;j++){
  let a=x+r*(-1.63+j*.19+.065*sin(t*.35+j)+drift*.16),b=y+r*(.01-.33*sin(j*.5)+.09*cos(j*4)+.045*cos(t*.48+j));
  let s=r*(.024+.018*(j%3));air.beginPath();air.moveTo(a-s,b-s*.38*sin(t*2+j));
  air.quadraticCurveTo(a-s*.3,b-s*.38,a,b+s*.18);air.quadraticCurveTo(a+s*.4,b-s*.38,a+s,b-s*.35*sin(t*2+j));
  air.strokeStyle=night?'#071522':'#25161c';air.lineWidth=max(1,s*.17);air.stroke()
 }
}
function schedule(){if(live&&visible&&!document.hidden&&!frame&&!document.querySelector("dialog[open]"))frame=requestAnimationFrame(tick)}
function tick(now){frame=0;if(!live||!visible||document.hidden)return;if(now-last>=15){t+=min(.08,(now-last)*.001);last=now;animate()}schedule()}
function toggle(state){
 live=state;play.textContent=live?'Ⅱ':'▶';play.title=live?'Pause motion':'Play motion';play.setAttribute('aria-label',play.title);
 document.body.classList.toggle('paused',!live);document.dispatchEvent(new Event('motionchange'));schedule()
}
sw.onclick=()=>{
 night=!night;document.body.classList.toggle('night',night);
 sw.querySelector('span').textContent=night?'Sunset':'Moonlight';sw.setAttribute('aria-label',night?'Switch to sunset':'Switch to moonlight');
 sw.querySelector('svg').innerHTML=night?'<circle cx="12" cy="12" r="4"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4M4 4l3 3M17 17l3 3M4 20l3-3M17 7l3-3"/>':'<path d="M19.9 15a9 9 0 0 1-11-11A9 9 0 1 0 19.9 15Z"/>';
 build();if(live)view.animate([{opacity:.25},{opacity:1}],{duration:700})
};
play.onclick=()=>toggle(!live);reduced.addEventListener('change',()=>toggle(!reduced.matches));
document.querySelector('.hero').addEventListener('pointermove',e=>aim=e.clientX/innerWidth-.5);
document.addEventListener('visibilitychange',schedule);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule()}).observe(view);
document.addEventListener('toggle',e=>{if(e.target.localName==='dialog')schedule()},true);
let timer,oldWidth=view.clientWidth,oldHeight=view.clientHeight;
new ResizeObserver(()=>{
 if(view.clientWidth===oldWidth&&view.clientHeight===oldHeight)return;
 oldWidth=view.clientWidth;oldHeight=view.clientHeight;
 clearTimeout(timer);timer=setTimeout(build,140)
}).observe(view);
build();toggle(live);
const clock=document.getElementById('clock'),fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit'});
function update(){clock.textContent=fmt.format(new Date())+' PKT'}update();setInterval(update,15000)
})();

// End of the voyage. The artwork is cached, with only the light beam composited in CSS.
(()=>{
 const el=document.getElementById('harbour'),footer=el.parentElement,c=el.getContext('2d');
 function paint(){
  const w=el.width=Math.min(1920,Math.round(el.clientWidth*(window.devicePixelRatio||1))),h=el.height=Math.round(w*el.clientHeight/el.clientWidth);
  const night=document.body.classList.contains('night'),mobile=el.clientWidth<760;
  let seed=5689;const R=()=>((seed=16807*seed%2147483647)/2147483647);
  const line=h*(mobile?.79:.687),x=w*(mobile?.822:.83),y=h*(mobile?.544:.244),s=(line-y)/172;
  footer.style.setProperty('--bx',100*x/w+'%');footer.style.setProperty('--by',100*y/h+'%');
  function g(y1,y2,...cols){let a=c.createLinearGradient(0,y1,0,y2);cols.forEach((v,i)=>a.addColorStop(i/(cols.length-1),v));return a}
  function disk(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
  function shape(col,...p){c.beginPath();p.forEach(q=>c.lineTo(...q));c.fillStyle=col;c.fill()}
  c.fillStyle=g(0,line,'#0e1012','#141932',night?'#264057':'#513755',night?'#71d3d9':'#fe935d');c.fillRect(0,0,w,h);
  for(let j=0;j<1300;j++){
   let X=R()*w,Y=R()*line,size=R()**6; c.globalAlpha=R()*.83;
   disk(X,Y,.4+size*1.2,'#ffefd8');
   if(size>.94){c.fillStyle='#ffecdabc';c.fillRect(X-.4,Y-5,1,10);c.fillRect(X-4,Y-.4,8,1)}
  }
  c.globalAlpha=1;
  for(let k=0;k<4;k++){
   const coast=[[0,line]];let drift=0;
   for(let i=0;i<=w;i++){
    drift=drift*.965+(R()-.5)*.009;
    const f=i/w,yt=drift+Math.sin(f*24+k)*.028+Math.cos(f*44-k)*.011+.176-k*.048;
    coast.push([i,line-h*Math.max(0,yt)*(.3+2*Math.abs(f-.76))])
   }
   coast.push([w,line]);shape((night?['#305271','#1e3a4d','#13283e','#101427']:['#8c5260','#4e384d','#2a213b','#191629'])[k],...coast)
  }
  c.fillStyle=g(line,h,night?'#397183':'#a55247','#181829','#090f14','#080d11');c.fillRect(0,line,w,h-line);
  for(let i=0;i<4500;i++){
   const X=R()*w,Y=R()**2*(h-line);c.fillStyle=Math.abs(X-x+w*.16)<R()*w*.045?'#ffe79378':R()<.65?'#050c223f':'#ffd5ae36';
   c.fillRect(X,Y+line,R()*w*.016,.7+Y/h*3)
  }
  c.save();c.translate(x,y);c.scale(s,s);
  shape('#0b1020',[-27,146],[-12,21],[12,21],[27,146]);
  shape('#eda470',[-27,146],[-12,21],[5,21],[-4,146]);
  shape('#a04b3b',[-18,70],[-15,47],[3,47],[1,70]);
  shape('#a04b3b',[-25,121],[-22,98],[0,98],[-2,121]);
  c.fillStyle='#0a0f19';c.fillRect(-17,15,34,9);c.fillRect(-20,11,40,4);
  c.fillRect(-12,-12,24,24);c.fillRect(-1,-38,2,29);
  shape('#090f1c',[-18,-11],[0,-28],[18,-11]);
  for(let i=-18;i<=18;i+=6)c.fillRect(i,4,1,9);
  c.fillRect(-19,4,38,1);
  c.fillStyle='#fff0a4';c.fillRect(-8,-9,16,17);
  const glow=c.createRadialGradient(0,0,0,0,0,65);
  glow.addColorStop(0,'#fffed8');glow.addColorStop(.13,'#ffca52cc');glow.addColorStop(.4,'#ff92354d');glow.addColorStop(1,'#ffa71900');
  disk(0,0,65,glow);c.restore();
  const cliff=[[w,h],[x-w*.225,h]];
  let drift=0;
  for(let i=-.225*w;i<w-x+1;i++){
   drift=drift*.945+(R()-.5)*s*3.3;
   const rock=Math.max(0,Math.min(1,1+i/(w*.16)));
   cliff.push([x+i,line+s*(30-68*rock-17*Math.sin(i/s*.023))+drift+Math.max(0,-i/w-.145)*h*4])
  }shape('#090e16',...cliff);
  let shade=c.createLinearGradient(0,0,w*.88,0);
  shade.addColorStop(0,'#0e1012');shade.addColorStop(.47,'#0e1012df');shade.addColorStop(1,'#0e101200');
  c.fillStyle=shade;c.fillRect(0,0,w,h);
  c.fillStyle=g(0,h,'#0e1012','#0e101200','#0e101200','#0e1012c4');c.fillRect(0,0,w,h);
  const pic=c.getImageData(0,0,w,h),p=pic.data;
  for(let i=0;i<p.length;i+=4){let k=(R()-.5)*10;for(let j=0;j<3;j++)p[i+j]+=k}c.putImageData(pic,0,0);
 }
 new ResizeObserver(paint).observe(el);
 document.querySelector('#scene').addEventListener('click',paint);
})();

