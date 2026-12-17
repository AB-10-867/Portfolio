'use strict';
(()=>{
 let c,s=231;
 const R=()=>((s=s*16807%2147483647)/2147483647);
 function start(id){c=document.getElementById(id).getContext('2d')}
 function rect(x,y,w,h,col,r=0){c.fillStyle=col;if(!r)c.fillRect(x,y,w,h);else{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}}
 function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 function fill(g,arr){arr.forEach((v,i)=>g.addColorStop(i/(arr.length-1),v));return g}
 function shade(...arr){return fill(c.createLinearGradient(0,0,870,680),arr)}
 function poly(pts,col){c.beginPath();pts.forEach(([x,y])=>c.lineTo(x,y));c.closePath();c.fillStyle=col;c.fill()}
 function text(msg,x,y,size,col,weight=500,font='Arial'){c.fillStyle=col;c.font=weight+' '+size+'px '+font;c.fillText(msg,x,y)}
 function grain(amp=12){let im=c.getImageData(0,0,960,680),a=im.data;for(let i=0;i<a.length;i+=4){let d=(R()-.5)*amp;for(let k=0;k<3;k++)a[i+k]+=d}c.putImageData(im,0,0)}
 // A cover illustration of an order ticket and desktop interface.
 start('pos');
 rect(0,0,960,680,shade('#d06839','#ffc286','#e26d39'));
 for(let i=0;i<9;i++)poly([[i*145-500,680],[i*145-80,0],[i*145+28,0],[i*145-393,680]],'#ffe9d222');
 c.save();c.translate(481,357);c.rotate(-.105);
 const paper='#f6f2e8',ink='#242723',orange='#ff6f3d';
 c.shadowColor='#51180677';c.shadowBlur=52;c.shadowOffsetY=34;
 rect(-350,-230,700,460,ink,22);c.shadowColor='transparent';
 for(let i=0;i<3;i++)dot(-324+i*15,-208,4.5,['#ed7759','#e8bc67','#94af83'][i]);
 text('Table  07',-315,-138,34,paper,600);
 text('Dinner service',-315,-110,15,'#babfb7');
 rect(-315,-81,146,90,'#39403a',10);rect(-158,-81,146,90,'#39403a',10);
 rect(-315,20,146,90,'#39403a',10);rect(-158,20,146,90,'#39403a',10);
 for(let j=0;j<4;j++){
  let x=-242+157*(j%2),y=-47+101*(j>>1);
  dot(x,y,23,'#181b17');dot(x,y,19,'#efe7d5');dot(x,y,15,['#ce6237','#82aa65','#dfaa51','#b75c38'][j]);
  for(let k=0;k<14;k++)dot(x+R()*18-9,y+R()*16-8,1+R()*2,R()>.5?'#567541':'#ffe195');
  c.textAlign='center';text(['Mains','Salads','Sides','Drinks'][j],x,y+40,15,paper);c.textAlign='left'
 }
 rect(-315,146,303,49,orange,26);text('Add to order',-218,177,18,ink,600);
 rect(29,-185,293,380,paper,14);text('Current order',52,-139,25,ink,600);
 for(let i=0;i<3;i++){
  let y=-78+i*49;
  rect(53,y-29,239,1,'#17171533');text(['2   Chicken karahi','1   Garden salad','2   Lime soda'][i],52,y,16,ink);
  c.textAlign='right';text(['1,800','350','300'][i],295,y,16,ink,600);c.textAlign='left'
 }
 rect(53,48,239,1,'#17171544');text('Total',52,90,21,ink,600);text('Rs 2,450',201,90,22,ink,600);
 rect(53,122,243,49,ink,25);text('Checkout',135,153,17,paper,600);c.restore();grain();
 // Gold traces and pins on a printed circuit board.
 start('chip');rect(0,0,960,680,shade('#1d2326','#373736','#111619'));
 c.save();c.translate(480,340);c.rotate(-.26);
 for(let j=0;j<4;j++){
  c.rotate(Math.PI/2);
  for(let i=-13;i<=13;i++){
   let x=i*17,y=244+R()*140,z=x*1.7;
   c.beginPath();c.moveTo(x,165);c.lineTo(x,y);c.lineTo(z,y+Math.abs(z-x));c.lineTo(z,705);c.strokeStyle=R()>.5?'#b99b63':'#63605a';c.lineWidth=2.5;c.stroke();
   dot(x,y,5.4,'#c4ab7f');dot(x,y,2.9,'#12171b')
  }
 }
 c.shadowColor='#000b';c.shadowBlur=35;c.shadowOffsetY=20;
 rect(-190,-190,380,380,'#080d10',19);c.shadowBlur=0;c.shadowOffsetY=0;
 for(let j=0;j<4;j++){
  c.rotate(Math.PI/2);
  for(let i=-9;i<=9;i++){
   rect(i*17-5,180,11,38,fill(c.createLinearGradient(0,180,0,218),['#82653f','#f8d584','#675137','#f3cca0']),3);
   rect(i*17-6,217,13,9,'#e7dbbf',3)
  }
 }
 rect(-186,-186,372,372,fill(c.createLinearGradient(-170,-175,175,158),['#434747','#131618','#292e30']),17);
 rect(-156,-156,312,312,'#111619',12);rect(-153,-153,306,306,'#202326',10);
 dot(-126,-126,8,'#aa936b');
 text('8–BIT',-125,34,95,'#e2c995',700,'Arial');text('VON NEUMANN',-117,81,25,'#ac9b77',500,'monospace');
 c.restore();grain(21);
})();
(()=>{
 const stories=[
 ['Desktop software','C# · GUI design',
 '<p>I built five desktop applications around the tasks people repeat at a counter or a desk. For each one, I started with a question. What does the operator need to see before making the next decision?</p><ul><li><strong>Restaurant</strong> — Open a table, add dishes and settle the bill.</li><li><strong>Transport</strong> — Choose a route and check available seats.</li><li><strong>Inventory</strong> — Trace purchases and issues back to stock levels.</li><li><strong>Pharmacy</strong> — Distinguish batches of the same medicine by expiry date.</li><li><strong>Mart</strong> — Change quantities, calculate totals and print a receipt.</li></ul><p>The order screen in the gallery is a concept illustration of the restaurant workflow.</p>'],
 ['The green tide','3D · Kinetic sculpture',
 '<p>Drag to turn the sculpture. Tap it to send a wave of light through the folds.</p><p>The bands weave over and under each other along a single knotted path. A rotating cross-section creates the folds. A depth buffer decides which surfaces hide the others.</p>'],
 ['Lantern Run','Games · Interactive',
 '<p>In my game prototypes I experiment with movement and collision detection. In Lantern Run the boat moves towards a target instead of jumping to the pointer. The change in direction feels more like steering on water.</p><button class="launch" data-sail>Play Lantern Run →</button>'],
 ['8-bit computer','Digital logic · Multisim',
 '<p>I built an 8-bit computer in Multisim using a von Neumann design. Instructions and data shared the same memory.</p><p>Following a single instruction made the hardware easier to understand. I could trace the address from the program counter, watch the control signals change and see the result reach a register.</p><p>The board illustration represents the project. The circuit itself was built in Multisim.</p>']
 ];
 const dialog=document.querySelector('dialog'),title=document.querySelector('#project-name'),story=document.querySelector('#story'),tag=document.querySelector('#tag'),form=document.querySelector('#form'),slot=form.parentElement;
 const preview=document.createElement('canvas');
 preview.width=preview.height=form.width;
 const restore=()=>{
  preview.remove();slot.append(form);
  for(const attr of ['role','tabindex','aria-label'])form.removeAttribute(attr);
 };
 let current;
 function show(i){
  current=i;const [name,kind,body]=stories[i];restore();
  title.textContent=name;tag.textContent=kind;story.innerHTML=body;
  if(i===2)story.querySelector('[data-sail]').onclick=()=>document.querySelector('.piece[data-sail]').click();
  if(i===1){
   const c=preview.getContext('2d');
   c.clearRect(0,0,preview.width,preview.height);c.drawImage(form,0,0);
   slot.append(preview);story.prepend(form)
   form.setAttribute('role','button');form.tabIndex=0;
   form.setAttribute('aria-label','Send a green wave through the sculpture');
  }
  if(!dialog.open)dialog.showModal();dialog.scrollTop=0;dialog.classList.toggle('sculpture',i===1);
  if(!document.body.classList.contains('paused'))story.animate([{opacity:.1,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:300})
 }
 document.querySelectorAll('.piece').forEach((b,i)=>b.onclick=()=>show(i));
 document.querySelector('#next').onclick=()=>show((current+1)%stories.length);
 document.querySelector('#close').onclick=()=>dialog.close();
 dialog.onclose=()=>{if(!dialog.open)restore()};
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
})();

// Lantern Run. World coordinates use fractions of the channel so input, hit
// testing and the course stay aligned across phone and desktop aspect ratios.
(()=>{
 const $=s=>document.querySelector(s), d=$('#voyage'), sea=$('#channel'), face=$('#game'), panel=$('#brief'),
 start=$('#sail'), pause=$('#hold'), score=$('#lights'), hearts=$('#hearts'), time=$('#remaining');
 const {PI,sin,cos,max,min,abs,floor}=Math, tau=PI*2, clamp=v=>min(1,max(0,v));
 let c,W,H,S,horizon,back,seed,frame,last=0,clock=0,elapsed=0,mode='ready',lit=0,lives=3,
 boat=.5,goal=.5,keys=new Set(),items=[],particles=[],wake=[],hurt=0,best=0;
 const random=()=>((seed=seed*16807%2147483647)/2147483647);
 try{best=+localStorage.getItem('coast-lights')||0}catch{}
 function dot(x,y,r,fill){c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
 function shape(points,color){c.fillStyle=color;c.beginPath();for(const p of points)c.lineTo(...p);c.closePath();c.fill()}
 function grad(y,a,b){let g=c.createLinearGradient(0,0,0,y);g.addColorStop(0,a);g.addColorStop(1,b);return g}
 function halo(x,y,r,rgb){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgb);g.addColorStop(1,rgb.slice(0,7)+'00');dot(x,y,r,g)}
 function art(target){
  c=target.getContext('2d');W=target.width;H=target.height;S=min(W/860,H/540);
  if(W<H)S=min(W/530,H/730);
  horizon=H*.438;seed=2371;
  c.fillStyle=grad(horizon,'#0a112b','#fc906d');c.fillStyle.addColorStop(.39,'#443668');c.fillStyle.addColorStop(.78,'#be6075');c.fillRect(0,0,W,H);
  const mx=W*.68,my=horizon*.53,r=min(W*.103,H*.131);
  halo(mx,my,r*2.6,'#ffc18183');
  for(let k=0;k<385;k++)dot(random()*W,random()*horizon*.9,random()*1.4*S,'#fff5ec9c');
  dot(mx,my,r,grad(my+r,'#fff4d2','#ffb979'));
  for(let k=0;k<120;k++){
   const x=random()*W,y=(random()*.5+.3)*horizon;
   shape([[x,y],[x+random()*W*.1,y-random()*5*S],[x+random()*W*.15,y]],'#ffefe311')
  }
  for(let j=0;j<4;j++){
   let mountain=[[0,horizon]],noise=0;
   for(let x=0;x<W+2;x+=2){
    const u=x/W;noise=noise*.962+(random()-.5)*.018;
    const ridge=.36-.09*j+.07*sin(14*u+4*j)+.04*sin(34*u+j)+.025*sin(90*u+4*j)+noise;
    mountain.push([x,horizon*(1-ridge*(1-.71*Math.exp(-((u-.68)**2)/.012)))])
   }
   mountain.push([W,horizon]);shape(mountain,['#994b65','#64385c','#332947','#191e38'][j])
  }
  // The beacon on the headland is also the landmark in the contact illustration.
  c.save();c.translate(W*.866,horizon);c.scale(S,S);
  shape([[-118,0],[-51,-21],[-14,-34],[56,-26],[101,0]],'#14192d');
  shape([[-13,-26],[-7,-87],[7,-87],[13,-26]],'#fcb18c');
  shape([[1,-28],[2,-88],[8,-88],[14,-26]],'#603853');
  c.fillStyle='#222037';c.fillRect(-12,-91,24,5);c.fillRect(-8,-107,16,17);
  shape([[-13,-107],[0,-117],[13,-107]],'#211f34');
  shape([[0,-100],[-290,-134],[-290,-67]],'#ffc99620');halo(0,-100,39,'#ffc266f0');dot(0,-100,5,'#fffada');c.restore();
  let water=c.createLinearGradient(0,horizon,0,H);
  water.addColorStop(0,'#bc687e');water.addColorStop(.28,'#533c68');water.addColorStop(1,'#0a142b');
  c.fillStyle=water;c.fillRect(0,horizon,W,H-horizon);
  for(let i=0;i<12800;i++){
   let y=random()**1.35,x=random()*W;
   c.fillStyle=abs(x-mx)<r*(.24+y*.84)*random()?'#ffc79598':random()>.52?'#ffc1c022':'#06072048';
   c.fillRect(x,horizon+y*(H-horizon),random()*W*(.005+.028*y),max(1,S*y*1.5))
  }
  let im=c.getImageData(0,0,W,H),p=im.data;
  for(let i=0;i<p.length;i+=4){let k=random()*14-7;p[i]+=k;p[i+1]+=k;p[i+2]+=k}
  c.putImageData(im,0,0)
 }
 function ship(x,y,size,angle){
  c.save();c.translate(x,y);c.scale(size,size);
  for(let i=0;i<15;i++){c.fillStyle='#ffb48754';c.fillRect(-28+i+sin(i+clock*3)*6,5+i*2,52-3*i,1.3)}
  c.rotate(angle);
  shape([[-36,-12],[38,-14],[24,-1],[-24,0]],'#16162c');
  shape([[-36,-12],[39,-15],[31,-11],[-30,-9]],'#ffb35e');
  shape([[-6,-12],[-6,-84],[-4,-84],[-3,-12]],'#14162c');
  shape([[-6,-84],[-28,-79],[-6,-75]],'#ff7749');
  c.beginPath();c.moveTo(-8,-72);c.quadraticCurveTo(-19,-50,-36,-19);c.lineTo(-9,-16);c.quadraticCurveTo(-15,-44,-8,-72);c.fillStyle='#f57b53';c.fill();
  c.beginPath();c.moveTo(-2,-76);c.quadraticCurveTo(19,-38,33,-22);c.lineTo(-1,-18);c.quadraticCurveTo(6,-38,-2,-76);c.fillStyle='#fff2d3';c.fill();
  halo(0,-15,19,'#ffb949b0');dot(0,-14,2.4,'#fffada');c.restore()
 }
 function marker(x,y,rock,size){
  c.save();c.translate(x,y);c.scale(size,size);
  if(rock){
   shape([[-30,0],[-19,-18],[-7,-21],[0,-36],[11,-30],[20,-11],[31,0]],'#101329');
   shape([[0,-36],[10,-31],[20,-11],[8,-19]],'#cd5265');
   shape([[-38,0],[19,-2],[36,1],[-20,2]],'#deb9cb');
   halo(0,-39,19,'#ff3546ca');dot(0,-39,3,'#ff7668');
  }else{
   halo(0,-14,48,'#ff9727d5');halo(0,-12,23,'#ffbd33fd');
   c.fillStyle='#fff4ab';c.beginPath();c.roundRect(-9,-26,18,23,6);c.fill();
   c.fillStyle='#ff9d42';c.fillRect(-6,-28,12,3);c.fillRect(-6,-5,12,3);
   c.fillStyle='#ffffec';c.fillRect(-2,-23,4,15);
   for(let i=0;i<7;i++){c.fillStyle='#ffd7769e';c.fillRect(-8+sin(i+clock*3)*4,3+i*3,16-i*1.5,1.3)}
  }
  c.restore()
 }
 art(face);
 ship(W*.29,H*.77,S*2.23,-.065);
 for(const [x,y] of [[.52,.67],[.67,.74],[.83,.68]])marker(W*x,H*y,false,S*1.32);
 marker(.93*W,H*.87,true,S*1.23);
 function resize(){
  if(!d.open)return;
  const scale=min(2,1550/sea.clientWidth,1150/sea.clientHeight,devicePixelRatio||1);
  sea.width=Math.round(sea.clientWidth*scale);sea.height=Math.round(sea.clientHeight*scale);
  back=document.createElement('canvas');back.width=sea.width;back.height=sea.height;
  art(back);c=sea.getContext('2d');draw()
 }
 const waterY=y=>H*(.535+y*.393);
 function draw(){
  c.drawImage(back,0,0);
  for(let i=0;i<165;i++){
   let f=(i*.6180339)%1; c.fillStyle=i%3?'#ffc0a744':'#e2b8fe45';
   c.fillRect((1-((i*.74+clock*(.05+.23*f))%1))*W,H*(.44+.56*f),S*(4+f*19),S)
  }
  for(const p of wake){
   c.globalAlpha=clamp(p.life)*.69;c.fillStyle='#fff4c8';c.fillRect(W*p.x,waterY(p.y),S*10*p.life,S*1.45)
  }c.globalAlpha=1;
  for(let item of items)if(!item.gone&&item.x<1.15)marker(item.x*W,waterY(item.y)+sin(clock*3+item.x*10)*2*S,item.rock,S);
  c.globalAlpha=hurt>0?.55+.38*cos(hurt*17):1;
  if(mode!=='ready')ship(.183*W,waterY(boat)+sin(clock*3.2)*2,S,.035*sin(clock*2)+.22*(goal-boat));c.globalAlpha=1;
  for(let p of particles){c.globalAlpha=clamp(p.life*2);dot(p.x*W,waterY(p.y),p.life*S*4.5,p.color)}c.globalAlpha=1;
 }
 function reset(){
  elapsed=clock=hurt=lit=0;lives=3;boat=goal=.5;particles=[];wake=[];items=[];keys.clear();
  // Every crossing has a clear route. Accelerate gently over the course.
  let prev=2;
  for(let i=0;i<26;i++){
   const lane=i===0?2:(prev+1+floor(Math.random()*4))%5;
   const other=(lane+2+floor(Math.random()*2))%5;
   const at=2.3+i*1.46;
   items.push({at,y:lane/4,rock:false});
   if(i>0)items.push({at,y:other/4,rock:true});
   if(i>11&&i%2)items.push({at,y:(other+2)%5/4,rock:true,extra:true});
   prev=lane;
  }
  items=items.filter(p=>!p.extra||items.every(q=>q.at!==p.at||q.rock||q.y!==p.y));
  update(0)
 }
 function hud(){
  score.textContent=lit>=12?lit+' ✓':lit+' / 12';hearts.textContent='♥'.repeat(lives)+'♡'.repeat(3-lives);
  hearts.setAttribute('aria-label',lives+' lives');
  time.textContent='0:'+String(Math.ceil(max(0,40-elapsed))).padStart(2,'0')
 }
 function update(dt){
  const before=lit,prevLives=lives;
  elapsed+=dt;clock+=dt;hurt=max(0,hurt-dt);
  let dir=Number(keys.has('ArrowDown')||keys.has('s'))-Number(keys.has('ArrowUp')||keys.has('w'));
  if(dir)goal=clamp(goal+dir*dt*1.63);
  boat+=min(dt*2.2,max(-dt*2.2,(goal-boat)*(1-Math.exp(-dt*18))));
  for(let item of items){
   item.x=.183+(item.at-elapsed)*(.266+.0026*item.at);
   if(item.gone||abs(item.x-.183)*W>(item.rock?39:44)*S||abs(item.y-boat)>(item.rock?.095:.145))continue;
   if(item.rock&&hurt>0)continue;
   item.gone=true;
   if(item.rock){lives--;hurt=1.15}else lit++;
   document.dispatchEvent(new CustomEvent('chime',{detail:item.rock?42:[69,73,76,81,85][lit%5]}));
   for(let i=0;i<24;i++)particles.push({x:item.x,y:item.y,dx:Math.random()*.18-.09,dy:-Math.random()*.64,life:.45+Math.random()*.48,color:item.rock?'#ff7755':'#ffe59d'});
  }
  for(let p of particles){p.life-=dt;p.x+=dt*p.dx;p.y+=dt*p.dy;p.dy+=dt*.93}
  particles=particles.filter(p=>p.life>0);
  wake.push({x:.155,y:boat,life:.82,dy:Math.random()*.43-.215});
  for(let p of wake){p.x-=.29*dt;p.life-=dt;p.y+=dt*p.dy}
  wake=wake.filter(p=>p.life>0);
  if(dt===0||Math.ceil(40-elapsed)!==Math.ceil(40-elapsed+dt)||before!==lit||lives!==prevLives)hud();
  if(lives===0||elapsed>=40)state('end')
 }
 function run(now){
  if(mode!=='run'||!d.open)return;
  const dt=min(.05,(now-last)/1000);last=now;update(dt);draw();
  if(mode==='run')frame=requestAnimationFrame(run)
 }
 function state(next){
  mode=next;keys.clear();cancelAnimationFrame(frame);
  panel.hidden=next==='run';pause.hidden=next!=='run';
  if(next==='run'){last=performance.now();sea.focus({preventScroll:true});frame=requestAnimationFrame(run);return}
  if(next==='end'){best=max(best,lit);try{localStorage.setItem('coast-lights',best)}catch{}}
  $('#game-title').innerHTML=next==='ready'?'Lantern <em>Run</em>':next==='pause'?'At <em>anchor</em>':!lives?'On the <em>rocks</em>':lit>=12?'Safe <em>harbour</em>':'Last <em>light</em>';
  $('#result').textContent=next==='end'?lit+' lanterns collected. '+(!lives?'Keep clear of the red lights.':lit>=12?'You lit the way home.':'Try for 12 next time.'):'Steer the hull through 12 golden lanterns in 40 seconds. Avoid the rocks with red lights.';
  $('#record').textContent='Best '+best+' / 26';
  start.textContent=next==='ready'?'Set sail':next==='pause'?'Resume':'Sail again';start.focus({preventScroll:true})
 }
 function launch(){d.showModal();reset();state('ready');resize()}
 document.querySelectorAll('[data-sail]').forEach(b=>b.onclick=launch);
 start.onclick=()=>{if(mode==='end')reset();state('run')};
 pause.onclick=()=>state('pause');
 $('#leave').onclick=()=>d.close();
 d.onclose=()=>{if(d.open)return;cancelAnimationFrame(frame);mode='closed';keys.clear()};
 d.addEventListener('keydown',e=>{
  if(['ArrowUp','ArrowDown','w','s'].includes(e.key)&&mode==='run'){e.preventDefault();keys.add(e.key)}
  if((e.code==='Space'&&e.target===sea)||e.code==='KeyP'){
   e.preventDefault();if(!e.repeat&&['run','pause'].includes(mode))state(mode==='run'?'pause':'run')
  }
 });
 d.addEventListener('keyup',e=>keys.delete(e.key));
 function steer(e){if(mode==='run'){let r=sea.getBoundingClientRect();goal=clamp(((e.clientY-r.top)/r.height-.535)/.393)}}
 sea.onpointerdown=e=>{sea.setPointerCapture(e.pointerId);steer(e)};
 sea.onpointermove=e=>{if(sea.hasPointerCapture(e.pointerId))steer(e)};
 window.addEventListener('blur',()=>{if(mode==='run')state('pause')});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='run')state('pause')});
 new ResizeObserver(()=>{if(d.open)resize()}).observe(sea);
})();

