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
 // A stylised night drive, drawn in perspective.
 start('game');
 rect(0,0,960,680,fill(c.createLinearGradient(0,0,0,379),['#100d26','#432676','#b44585','#ff815f']));
 for(let i=0;i<140;i++)dot(R()*960,R()*260,R()*1.7,'#f5d5ffad');
 dot(492,256,151,fill(c.createLinearGradient(0,100,0,390),['#ffdf80','#ff805e','#fc287d']));
 for(let j=0;j<14;j++)rect(326,232+12*j,330,1+j*.55,'#8c3972');
 for(let j=0;j<3;j++){
  for(let x=0;x<960;){
   let w=10+R()*43,y=366-(Math.abs(480-x)*.38+18)*(.3+R())+j*24;
   let col=['#633068','#301d52','#180f31'][j];rect(x,y,w,410-y,col);
   if(R()>.72)rect(x+w/2,y-41,2,45,col);
   for(let a=x+5;a<x+w-4;a+=7)for(let b=y+9;b<365;b+=9)if(R()>.7)rect(a,b,3,4,R()>.5?'#ff6888':'#a180ee');
   x+=w+2
  }
 }
 rect(0,372,960,308,shade('#260f39','#2c153e','#070a1b'));
 for(let i=-15;i<=15;i++)poly([[480+i*10,372],[480+i*180,680],[483+i*180,680]],'#af4aff');
 for(let j=0;j<12;j++)rect(0,370+3*1.51**j,960,1+j*.15,'#9f43ee');
 poly([[444,372],[516,372],[960,680],[0,680]],'#180e2a');
 for(let sign of [-1,1]){
  poly([[480+sign*34,372],[480+sign*465,680],[480+sign*484,680]],'#ff4992');
  for(let j=0;j<5;j++){
   const y=7*2.1**j,u=480+sign*(14+y*.48);
   poly([[u,372+y],[u+sign*y*.08,372+y],[u+sign*y*.53,372+y*1.9],[u+sign*y*.42,372+y*1.9]],'#ffd0e6')
  }
 }
 c.save();c.translate(480,520);c.shadowBlur=34;c.shadowColor='#e93390';
 rect(-170,36,340,8,'#e52482');c.shadowBlur=0;
 for(let x of [-171,120])rect(x,-8,51,65,'#090917',9);
 poly([[-190,-42],[-146,-55],[-99,-110],[99,-110],[146,-55],[190,-42],[177,34],[-177,34]],'#74386d');
 poly([[-128,-56],[-93,-102],[93,-102],[128,-56]],'#190e29');
 for(let i=0;i<6;i++)rect(-95-i*4,-98+i*7,190+i*8,2,'#a45996');
 rect(-186,-42,372,65,'#100b20',5);
 c.shadowColor='#ff125e';c.shadowBlur=18;
 for(let x of [-168,54]){rect(x,-33,114,25,'#f9145e',4);rect(x+4,-28,106,5,'#ffd6ca');for(let i=1;i<6;i++)rect(x+i*19,-32,3,24,'#6f0f42')}
 c.shadowBlur=0;rect(-33,-21,66,24,'#fff1e1',2);text('A B  1 0',-26,-4,14,'#210e33',700);c.restore();grain(16);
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
 ['Light & form','3D · Interactive study',
 '<p>Move over the sculpture to turn it. Tap it to send a wave of green light across the surface. If motion is paused, press play on the home screen first.</p><p>Follow one of the bright bands as it crosses behind the others. What looks like several rings is a single continuous surface.</p><p>The shape starts with a curve in three dimensions. Each point along it carries a small cross-section. Rotating the sections gives the surface its twist. A depth buffer decides which section is in front.</p>'],
 ['Game prototypes','Game design · Interaction',
 '<p>My favourite part of making games is tuning how they feel. A small change in acceleration can make the same character feel light, heavy or difficult to stop.</p><p>I experimented with input, movement and collision detection in small games. The night drive illustration is a study of how lane markers and a fixed horizon can suggest speed.</p>'],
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
  if(i===1){
   const c=preview.getContext('2d');
   c.clearRect(0,0,preview.width,preview.height);c.drawImage(form,0,0);
   slot.append(preview);story.prepend(form)
   form.setAttribute('role','button');form.tabIndex=0;
   form.setAttribute('aria-label','Send a green wave through the sculpture');
  }
  if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
  if(!document.body.classList.contains('paused'))story.animate([{opacity:.1,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:300})
 }
 document.querySelectorAll('.piece').forEach((b,i)=>b.onclick=()=>show(i));
 document.querySelector('#next').onclick=()=>show((current+1)%stories.length);
 document.querySelector('#close').onclick=()=>dialog.close();
 dialog.onclose=()=>{if(!dialog.open)restore()};
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
})();
