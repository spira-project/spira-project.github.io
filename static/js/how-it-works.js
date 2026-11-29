/* SPIRA method film. Dependency-free, deterministic SVG rendering from time.
   All numbers in illustrative charts/actions are explanatory, not measurements. */
(() => {
  'use strict';
  const root = document.querySelector('.spira-method');
  if (!root) return;
  const shell = root.querySelector('[data-method-player]');
  const canvas = root.querySelector('#method-canvas');
  const caption = root.querySelector('[data-caption]');
  const phase = root.querySelector('[data-phase]');
  const progress = root.querySelector('#method-progress');
  const playButton = root.querySelector('[data-play]');
  const chapters = [...root.querySelectorAll('[data-chapter]')];
  const scriptBase = new URL('../assets/spira/', document.currentScript?.src || new URL('static/js/how-it-works.js', document.baseURI));
  const assetURL = name => new URL(name+'.webp',scriptBase).href;
  const C = {ink:'#2a3b50',muted:'#8190a2',source:'#3c9b95',prefix:'#8070c4',blue:'#4d8bbd',green:'#39977d',rose:'#b77d91',line:'#e5ebf1',pale:'#f6f8fb'};
  const durations = [10, 10, 11, 15, 16];
  const starts = [0, 10, 20, 31, 46];
  const total = 62;
  const titles = ['Source anchors anatomy. Prefix adds context.','Same effect. Different utility.','One predictor. Two endpoints.','Learn how much to retract.','Balance each token. Build the volume.'];
  const descriptions = [
    'A fixed source provides anatomy. Previously generated target blocks provide a growing prefix. Illustrative regions show different needs for target context.',
    'Two cases have identical source-only probabilities 0.6, 0.2, 0.2 and full-prefix probabilities 0.2, 0.6, 0.2. The change helps when the true token is B and hurts when it is A.',
    'A shared predictor gives source-only logits with the target prefix masked and full-prefix logits with the prefix visible. Their difference r is the prefix correction. Retraction occurs in logit space.',
    'During joint training, a ground-truth oracle finds the largest retraction that does not increase current target loss. The gate learns to match the oracle predictive distribution.',
    'At inference the gate predicts one retraction per token without ground truth. Spatial tokens within a block are predicted in parallel. Completed blocks grow the prefix; a frozen decoder reconstructs the target volume.'
  ];
  const clamp = (v,lo=0,hi=1) => Math.max(lo,Math.min(hi,v));
  const ease = v => {v=clamp(v); return v*v*(3-2*v);};
  const lerp = (a,b,t) => a+(b-a)*t;
  const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const rect = (x,y,w,h,fill='#fff',stroke='none',r=12,extra='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" ${extra}/>`;
  const text = (x,y,s,size=18,color=C.ink,anchor='start',weight=400,extra='') => `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" ${extra}>${esc(s)}</text>`;
  const line = (x1,y1,x2,y2,color=C.line,width=2,extra='') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
  const circle = (x,y,r,fill,stroke='none',width=1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const asset = (name,x,y,w,h,extra='') => `<image href="${esc(assetURL(name))}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet" ${extra}/>`;
  const group = (content,x=0,y=0,opacity=1,scale=1) => `<g transform="translate(${x} ${y}) scale(${scale})" opacity="${clamp(opacity)}">${content}</g>`;
  const pill = (x,y,w,label,color=C.source,fill='#edf7f5',size=14) => rect(x,y,w,30,fill,'none',15)+text(x+w/2,y+20,label,size,color,'middle',550);
  const arrow = (x1,y1,x2,y2,color=C.blue,opacity=1) => `<g opacity="${opacity}">${line(x1,y1,x2,y2,color,2.4)}<path d="M${x2-8} ${y2-5} L${x2} ${y2} L${x2-8} ${y2+5}" fill="none" stroke="${color}" stroke-width="2.4" transform="rotate(${Math.atan2(y2-y1,x2-x1)*180/Math.PI} ${x2} ${y2})"/></g>`;
  const path = (d,color=C.line,width=2,extra='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  function star(x,y,r=10,color=C.green) {
    let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;d+=`${i?'L':'M'}${x+Math.cos(a)*rr} ${y+Math.sin(a)*rr}`;}return `<path d="${d}Z" fill="${color}"/>`;
  }
  function tiles(x,y,count,size,color,filled=count,gap=6){let s='';for(let i=0;i<count;i++)s+=rect(x+i*(size+gap),y,size,size,i<filled?color:'#f3f5f8',i<filled?'none':'#e4e9ef',4,`opacity="${i<filled?.45+.5*((i%3)/2):1}"`);return s;}
  function tinyDist(x,y,values,color,scale=1){let s='';values.forEach((v,i)=>{const h=v*70*scale;s+=rect(x+i*21*scale,y-h,13*scale,h,color,'none',3);});return s;}
  function head(label,title,mobile,badge='') {
    return text(mobile?28:40, mobile?32:32,label, mobile?14:12,C.muted,'start',600,'letter-spacing="1.8"')+
      text(mobile?28:40,mobile?70:68,title,mobile?25:25,C.ink,'start',600)+
      (!mobile&&badge?pill(875,23,205,badge,C.muted,'#f4f6f9',12):'');
  }
  function sceneSource(t,m) {
    let s=head('THE SOURCE–PREFIX BALANCE',m?'Anatomy meets target context.':titles[0],m,'REGIONAL NEEDS');
    if(m){
      s+=asset('volume-source',20,117,235,220)+asset('volume-target',305,117,235,220);
      s+=text(137,110,'Source',22,C.source,'middle',600)+text(422,110,'Prefix',22,C.prefix,'middle',600);
      s+=text(280,238,'+',34,'#b5bfcc','middle',300);
      s+=text(137,361,'Fixed anatomy',19,C.muted,'middle')+text(422,361,'Generated so far',19,C.muted,'middle');
      s+=tiles(336,378,5,28,C.prefix,Math.min(5,1+Math.floor(t/1.5)),6);
      s+=line(35,430,525,430,C.line,1);
      s+=asset('axial-target',35,455,158,158);
      s+=rect(85,495,31,31,'none',C.source,4,'stroke-width="3"')+rect(121,549,31,31,'none',C.prefix,4,'stroke-width="3"');
      s+=text(225,482,'Different regions,',24,C.ink,'start',550)+text(225,514,'different needs.',24,C.ink,'start',550);
      s+=circle(235,550,5,C.source)+text(251,557,'Source-dominant',19,C.source);
      s+=circle(235,584,5,C.prefix)+text(251,591,'Prefix-beneficial',19,C.prefix);
      s+=text(280,635,'Illustrative region highlights',14,C.muted,'middle');
    }else{
      s+=asset('volume-source',35,130,275,260)+asset('volume-target',386,130,275,260);
      s+=text(170,122,'Source volume',20,C.source,'middle',600)+text(524,122,'Target prefix',20,C.prefix,'middle',600);
      s+=text(349,265,'+',36,'#b8c2cf','middle',300)+arrow(704,258,755,258,'#a5b5ca');
      s+=text(170,421,'A fixed anatomical anchor',17,C.muted,'middle');
      s+=tiles(436,405,5,30,C.prefix,Math.min(5,1+Math.floor(t/1.4)),7)+text(525,464,'Previously generated target blocks',16,C.muted,'middle');
      s+=asset('axial-target',788,139,248,248)+text(910,122,'Current target region',20,C.ink,'middle',550);
      const glow=.45+.2*Math.sin(t*2);
      s+=rect(866,209,41,41,C.source,C.source,5,`fill-opacity="${glow*.25}" stroke-width="2.5"`)+rect(918,290,41,41,C.prefix,C.prefix,5,`fill-opacity="${glow*.25}" stroke-width="2.5"`);
      s+=pill(789,406,120,'Source-dominant',C.source,'#edf7f5',12)+pill(922,406,140,'Prefix-beneficial',C.prefix,'#f1eefb',12);
      s+=text(922,464,'Illustrative region highlights',13,C.muted,'middle');
      s+=path('M888 250V388H849',C.source,1.5,'stroke-dasharray="4 4"')+path('M939 331V389H991',C.prefix,1.5,'stroke-dasharray="4 4"');
    }
    return s;
  }
  function probabilityPanel(x,y,w,h,gt,help,t,m){
    const color=help?C.green:C.rose, bg=help?'#f0f8f5':'#faf3f6';
    let s=rect(x,y,w,h,'#fff','#e1e7ef',14);
    s+=rect(x+1,y+1,w-2,49,bg,'none',13)+rect(x+1,y+30,w-2,20,bg,'none',0);
    s+=text(x+22,y+32,help?'Helpful correction':'Harmful correction',m?22:20,color,'start',600);
    s+=text(x+w-22,y+32,`GT = ${gt===1?'B':'A'}`,m?20:16,color,'end',550);
    const base=y+h-50, height=h-119, part=ease((t-1)/3), source=[.6,.2,.2],full=[.2,.6,.2];
    s+=line(x+30,base,x+w-25,base,'#dce3ed',1.2);
    for(let i=0;i<3;i++){
      const xx=x+80+i*(w-145)/3,bar=m?30:33;
      if(i===gt)s+=rect(xx-19,y+61,bar*2+50,h-74,bg,'none',8);
      const hs=source[i]/.7*height,hf=lerp(source[i],full[i],part)/.7*height;
      s+=rect(xx,base-hs,bar,hs,C.source,'none',4,'opacity=".55"')+rect(xx+bar+8,base-hf,bar,hf,C.prefix,'none',4);
      s+=text(xx+bar/2,base-hs-10,source[i].toFixed(1),m?18:15,C.source,'middle',500)+text(xx+bar*1.5+8,base-hf-10,lerp(source[i],full[i],part).toFixed(1),m?18:15,C.prefix,'middle',500);
      s+=text(xx+bar+4,base+29,['A','B','C'][i],m?20:17,i===gt?color:C.muted,'middle',i===gt?600:400);
      if(i===gt)s+=star(xx+bar+32,base+22,8,color);
    }
    return s;
  }
  function sceneUtility(t,m){
    let s=head('PREDICTION CHANGE ≠ TARGET BENEFIT',titles[1],m,'ILLUSTRATIVE PROBABILITIES');
    if(m){
      s+=circle(42,106,6,C.source)+text(57,113,'Source-only',18,C.source)+circle(224,106,6,C.prefix)+text(239,113,'Full-prefix',18,C.prefix);
      s+=probabilityPanel(28,137,504,217,1,true,t,true)+probabilityPanel(28,374,504,217,0,false,t,true);
      s+=text(280,628,'Identical predictions. Different true tokens.',19,C.muted,'middle');
    }else{
      s+=circle(718,64,5,C.source)+text(731,70,'Source-only',14,C.source)+circle(905,64,5,C.prefix)+text(918,70,'Full-prefix',14,C.prefix);
      s+=probabilityPanel(40,112,505,291,1,true,t,false)+probabilityPanel(575,112,505,291,0,false,t,false);
      s+=pill(145,425,290,'True-token probability: 0.2 → 0.6',C.green,'#edf7f3',15)+pill(682,425,290,'True-token probability: 0.6 → 0.2',C.rose,'#faf0f4',15);
      s+=text(560,491,'The size of a prediction change does not tell us whether it helps the target.',17,C.muted,'middle');
    }
    return s;
  }
  function balanceLine(x,y,w,t,m){
    const sValue=.5+.4*Math.sin(t*.6),p=1-sValue,px=x+p*w;
    let s=line(x,y,x+w,y,'#dce4ed',7,'stroke-linecap="round"')+line(x,y,px,y,C.blue,7,'stroke-linecap="round"');
    s+=circle(x,y,9,C.source,'white',3)+circle(x+w,y,9,C.prefix,'white',3)+circle(px,y,10,C.blue,'white',3);
    s+=text(x,y+35,'zˢ · source-only',m?19:16,C.source,'start',500)+text(x+w,y+35,'zᶠ · full-prefix',m?19:16,C.prefix,'end',500);
    s+=text(px,y-23,'z(s)',m?23:20,C.blue,'middle',600);
    s+=text(x+w/2,y+71,`s = ${sValue.toFixed(2)}     ·     ${Math.round(p*100)}% of correction retained`,m?19:16,C.muted,'middle');
    return s;
  }
  function sceneCorrection(t,m){
    let s=head('ISOLATE THE PREFIX CONTRIBUTION',titles[2],m,'SHARED MODEL WEIGHTS');
    if(m){
      s+=pill(28,110,184,'Source stays visible',C.source,'#eef7f5',17);
      s+=tiles(45,162,4,32,C.source,4,8)+text(126,230,'Source',21,C.source,'middle',500);
      s+=tiles(45,270,4,32,C.prefix,4,8)+text(127,337,'Prefix',21,C.prefix,'middle',500);
      s+=arrow(222,192,275,227,C.source)+arrow(222,284,275,266,C.prefix);
      s+=rect(292,178,218,126,'url(#model-gradient)','#d9e6e8',20)+text(401,232,'Shared AR',26,C.ink,'middle',600)+text(401,270,'predictor',22,C.muted,'middle');
      s+=text(280,391,'r = zᶠ − zˢ',35,C.ink,'middle',550);
      s+=text(280,428,'Prefix visible − prefix masked',19,C.muted,'middle');
      s+=balanceLine(48,505,464,t,true);
      s+=text(280,628,'z(s) = zᶠ − s · r    (logit space)',24,C.blue,'middle',500);
    }else{
      s+=text(67,145,'Source condition',18,C.source,'start',600)+tiles(67,171,5,31,C.source,5,7);
      s+=text(67,290,'Target prefix',18,C.prefix,'start',600)+tiles(67,317,5,31,C.prefix,5,7);
      s+=path('M263 187H302V221H352',C.source,2.5)+path('M263 333H302V269H352',C.prefix,2.5);
      const pulse=(t%2)/2;
      s+=circle(263+89*pulse,221,4,C.source)+circle(263+89*pulse,269,4,C.prefix);
      s+=rect(352,174,218,142,'url(#model-gradient)','#dbe4ec',20)+text(461,236,'Shared AR',26,C.ink,'middle',600)+text(461,270,'predictor',20,C.muted,'middle');
      s+=path('M570 221H626V177H687',C.source,2.5)+path('M570 268H626V317H687',C.prefix,2.5);
      s+=pill(694,151,200,'Prefix masked',C.source,'#eef7f5',15)+text(923,175,'zˢ',36,C.source,'start',600);
      s+=pill(694,290,200,'Prefix visible',C.prefix,'#f2effa',15)+text(923,316,'zᶠ',36,C.prefix,'start',600);
      s+=path('M991 180H1024V310H991',C.blue,2)+text(1041,250,'r',29,C.blue,'start',550);
      s+=text(560,376,'r = zᶠ − zˢ',28,C.ink,'middle',550);
      s+=balanceLine(282,422,556,t,false);
    }
    return s;
  }
  function oraclePanel(x,y,w,h,t,m){
    let s=rect(x,y,w,h,'#fff','#e1e7ef',14);
    s+=text(x+22,y+34,'Training oracle',m?23:21,C.ink,'start',600)+pill(x+w-126,y+14,105,'Uses GT',C.source,'#edf7f5',m?16:13);
    const left=x+40,right=x+w-40,yy=y+(m?130:147),starX=lerp(left,right,.36);
    const scan=ease((t-1)/5),cursor=lerp(right,starX,scan);
    s+=rect(starX,yy-25,right-starX,50,'#edf7f2','none',7)+line(left,yy,right,yy,'#dce3ed',5,'stroke-linecap="round"');
    s+=line(starX,yy,right,yy,'#86bdaa',5,'stroke-linecap="round"');
    s+=circle(left,yy,8,C.source,'#fff',2)+circle(right,yy,8,C.prefix,'#fff',2);
    s+=text(left,yy-42,'Source-only',m?17:16,C.source,'start',500)+text(right,yy-42,'Full-prefix',m?17:16,C.prefix,'end',500);
    s+=text(left,yy+48,'s = 1',m?19:15,C.muted,'start')+text(right,yy+48,'s = 0',m?19:15,C.muted,'end');
    s+=circle(cursor,yy,12,'#fff',C.blue,3)+text(cursor,yy-73,scan>.98?'s*':'retract',m?22:19,C.blue,'middle',600);
    if(scan>.8)s+=group(star(starX,yy,13,C.green),0,0,(scan-.8)/.2);
    s+=text((starX+right)/2,yy+77,'No increase in target loss',m?18:16,C.green,'middle',550);
    if(!m){s+=text(x+w/2,y+h-35,'Largest safe retraction at the current state',17,C.ink,'middle',500)+text(x+w/2,y+h-12,'Partial-retraction example',12,C.muted,'middle');}
    return s;
  }
  function gatePanel(x,y,w,h,t,m){
    let s=rect(x,y,w,h,'#fbfcfe','#e1e7ef',14);
    s+=text(x+22,y+34,'Distill the predictive distribution',m?22:18,C.ink,'start',600);
    const mix=ease((t-6)/5), p=[.18,.64,.18],q=[lerp(.38,.18,mix),lerp(.34,.64,mix),lerp(.28,.18,mix)];
    if(m){
      s+=pill(x+22,y+57,130,'Source features',C.source,'#eef7f5',14)+pill(x+165,y+57,172,'Correction features',C.prefix,'#f0edfa',14);
      s+=arrow(x+349,y+72,x+376,y+72,C.blue)+rect(x+391,y+51,88,42,'url(#model-gradient)','none',10)+text(x+435,y+78,'Gate',19,C.ink,'middle',550);
      s+=tinyDist(x+83,y+175,p,C.green,1.1)+text(x+114,y+207,'Oracle p*',18,C.green,'middle');
      s+=tinyDist(x+353,y+175,q,C.blue,1.1)+text(x+384,y+207,'Gate p̂',18,C.blue,'middle');
      s+=text(x+w/2,y+152,'KL matching',19,C.muted,'middle',500)+path(`M${x+168} ${y+173}H${x+324}`,C.muted,1.5,'stroke-dasharray="4 5"');
    }else{
      s+=pill(x+23,y+61,150,'Source features',C.source,'#eef7f5',13)+pill(x+185,y+61,185,'Correction features',C.prefix,'#f1eef9',13);
      s+=path(`M${x+95} ${y+102}V${y+124}H${x+151}`,C.source,2)+path(`M${x+277} ${y+102}V${y+124}H${x+240}`,C.prefix,2);
      s+=rect(x+145,y+107,105,45,'url(#model-gradient)','#dbe4ec',10)+text(x+197,y+136,'Gate',20,C.ink,'middle',550);
      s+=tinyDist(x+62,y+241,p,C.green,1.1)+tinyDist(x+266,y+241,q,C.blue,1.1);
      s+=text(x+96,y+270,'Oracle p*',16,C.green,'middle')+text(x+300,y+270,'Gate p̂',16,C.blue,'middle');
      s+=text(x+197,y+209,'KL',15,C.muted,'middle',550)+path(`M${x+140} ${y+224}H${x+248}`,C.muted,1.5,'stroke-dasharray="4 5"');
      s+=text(x+197,y+309,'Match distributions, not actions.',14,C.muted,'middle');
    }
    return s;
  }
  function sceneLearn(t,m){
    let s=head('LEARNING TARGET-USEFUL RETRACTION',titles[3],m,'TRAINING ONLY');
    if(m){
      s+=oraclePanel(28,99,504,250,t,true)+gatePanel(28,369,504,232,t,true);
      s+=text(280,633,'Predictor and gate are trained jointly.',18,C.muted,'middle');
    }else{
      s+=oraclePanel(40,112,620,338,t,false)+gatePanel(685,112,395,338,t,false);
      s+=text(560,490,'Ground truth supervises the oracle. The predictor and gate are trained jointly.',17,C.muted,'middle');
    }
    return s;
  }
  function actionGrid(x,y,size,block,t,m){
    let s='';const gap=5,cell=(size-3*gap)/4;
    for(let i=0;i<16;i++){
      if(block===0){s+=rect(x+(i%4)*(cell+gap),y+Math.floor(i/4)*(cell+gap),cell,cell,'#e5f1ef','#fff',5);continue;}
      const val=clamp(.08+((i*7+block*5)%17)/20),mix=.1+.78*val;
      const r=Math.round(lerp(128,60,mix)),g=Math.round(lerp(112,155,mix)),b=Math.round(lerp(196,149,mix));
      s+=rect(x+(i%4)*(cell+gap),y+Math.floor(i/4)*(cell+gap),cell,cell,`rgb(${r},${g},${b})`,'#fff',5,'stroke-width="1"');
      if(m)s+=text(x+(i%4)*(cell+gap)+cell/2,y+Math.floor(i/4)*(cell+gap)+cell*.65,val.toFixed(1),15,'#fff','middle',500);
    }
    const sweep=(t%1.65)/1.65;
    s+=rect(x-7,y-7,size+14,size+14,'none',C.blue,11,`stroke-width="1.7" opacity="${.25+.4*(1-sweep)}"`);
    return s;
  }
  function latentVolume(x,y,completed,t){
    // Eight schematic blocks illustrate a fixed raster sequence, not model dimensions.
    let s='';const unit=37,dy=19,dz=38;
    for(let z=0;z<2;z++)for(let j=0;j<2;j++)for(let i=0;i<2;i++){
      const n=z*4+j*2+i,xx=x+(i-j)*unit,yy=y+(i+j)*dy-z*dz,done=n<completed;
      const top=done?'#c1b6e0':'#f5f3fa',left=done?'#a197cc':'#eeebf6',right=done?'#8277b4':'#e8e4f0',opacity=done?1:.55;
      s+=`<g opacity="${opacity}" stroke="#fff" stroke-width="1.8"><path d="M${xx} ${yy}l${unit} ${dy} -${unit} ${dy} -${unit} -${dy}Z" fill="${top}"/><path d="M${xx-unit} ${yy+dy}l${unit} ${dy}v${dz}l-${unit} -${dy}Z" fill="${left}"/><path d="M${xx} ${yy+dy*2}l${unit} -${dy}v${dz}l-${unit} ${dy}Z" fill="${right}"/></g>`;
    }
    return s;
  }
  function sceneGenerate(t,m){
    const block=Math.min(8,Math.floor(Math.max(0,t-1)/1.35)),finished=t>12.2;
    let s=head('GT-FREE INFERENCE',m?'Balance tokens. Build the volume.':titles[4],m,'NO GROUND TRUTH');
    if(m){
      s+=asset('volume-source',24,110,190,180)+text(120,312,'Source',22,C.source,'middle',550);
      s+=arrow(226,192,283,192,C.source)+rect(299,133,230,135,'url(#model-gradient)','#dce5ed',18);
      s+=text(414,179,'Shared AR',25,C.ink,'middle',550)+line(329,197,499,197,'#cadce4',1)+text(414,235,'Token-wise gate',21,C.ink,'middle',500);
      s+=actionGrid(49,354,160,block,t,true)+text(129,541,block===0?'Source-only start':'64 actions / 3D block',17,C.blue,'middle',550);
      s+=text(129,563,'One 4 × 4 token plane',15,C.muted,'middle');
      s+=path('M414 281V322H129V340',C.blue,2)+text(280,345,'zᶠ − ŝ · r',24,C.blue,'middle',550);
      s+=arrow(237,434,287,434,C.blue)+(finished?asset('volume-target',310,353,210,174):latentVolume(414,410,block,t));
      s+=text(415,547,finished?'Decoded target':'Target blocks',19,C.prefix,'middle',550);
      s+=tiles(39,583,8,48,C.prefix,block,14)+text(280,646,finished?'Completed grid → frozen decoder → target':'Generate a block, then append it to the prefix.',18,C.muted,'middle');
    }else{
      s+=text(132,130,'Source',19,C.source,'middle',600)+asset('volume-source',43,148,180,174);
      s+=tiles(48,383,5,29,C.prefix,Math.min(5,block),8)+text(134,450,'Growing target prefix',15,C.prefix,'middle');
      s+=path('M229 234H290',C.source,2.5)+path('M229 398H260V283H290',C.prefix,2.5);
      s+=rect(290,173,218,151,'url(#model-gradient)','#dce5ed',19)+text(399,218,'Shared AR',25,C.ink,'middle',550)+line(315,242,483,242,'#c8d9e4',1)+text(399,281,'Token-wise gate',19,C.ink,'middle',550);
      s+=arrow(515,247,564,247,C.blue)+text(659,145,'zᶠ − ŝ · r',28,C.blue,'middle',550)+actionGrid(583,172,153,block,t,false);
      s+=text(659,360,block===0?'Source-only start':'64 token-wise actions',17,C.blue,'middle',550)+text(659,384,'One plane of a 4 × 4 × 4 block',13,C.muted,'middle');
      s+=arrow(762,247,816,247,C.blue)+(finished?asset('volume-target',841,154,211,197):latentVolume(946,231,block,t));
      s+=text(946,132,finished?'Decoded target volume':'Build the target',19,C.prefix,'middle',550);
      s+=pill(856,375,184,finished?'Frozen decoder':'Growing latent grid',C.prefix,'#f2effa',14);
      s+=path('M946 416V463H270V430',C.prefix,1.7,'stroke-dasharray="5 5"');
      const flow=(t%1.35)/1.35;s+=circle(lerp(930,280,flow),463,4,C.prefix);
      s+=rect(393,442,422,40,'#fff','none',8)+text(604,467,finished?'Complete the grid, then decode the volume.':'Append only the completed block to the prefix.',15,C.muted,'middle');
      s+=text(560,507,'Spatial tokens within each block are predicted in parallel. Actions shown are illustrative.',12,C.muted,'middle');
    }
    return s;
  }
  const renderers = [sceneSource,sceneUtility,sceneCorrection,sceneLearn,sceneGenerate];
  function getCaption(i,t){
    const lines=[
      t<4?'The source anchors anatomy; the prefix supplies target-side context.':'Some regions rely on the source. Others benefit more from target context.',
      t<4?'Two cases can have exactly the same change in predicted probabilities.':'The change helps token B, but hurts token A. Effect alone cannot reveal utility.',
      t<5?'Mask or reveal the prefix in one shared predictor to isolate its logit correction.':'z(s) = zᶠ − s · r. Retract more to rely on the source; retract less to retain the prefix.',
      t<7?'The training oracle finds the largest retraction that does not increase current target loss.':'The gate learns to match the oracle’s predictive distribution through KL distillation.',
      t<2.35?'The first block starts from the source, with an empty target prefix.':t<5?'The learned gate uses source and correction features—without ground truth.':t<12.2?'Predict a retraction for each token, generate the block, and grow the target prefix.':'Decode the completed latent grid into a target volume, balancing source and prefix along the way.'
    ];return lines[i];
  }
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const mobileMedia = matchMedia('(max-width:640px)');
  let time=0, speed=1, playing=false, loop=false, inView=false, userPaused=false, started=false, frame=0, last=0, lastPaint=0, scene=-1, lastCaption='';
  const requested = new URLSearchParams(location.search);
  if(requested.has('t')){time=clamp(Number(requested.get('t'))||0,0,total);userPaused=true;}
  const stamp=v=>`${Math.floor(v/60)}:${String(Math.floor(v%60)).padStart(2,'0')}`;
  function draw(){
    const m=mobileMedia.matches, idx=starts.reduce((a,start,i)=>time>=start?i:a,0),local=time-starts[idx];
    const changed=scene!==idx;
    canvas.setAttribute('viewBox',m?'0 0 560 650':'0 0 1120 520');
    const defs='<defs><linearGradient id="model-gradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6f4f0"/><stop offset=".5" stop-color="#edf3f9"/><stop offset="1" stop-color="#eeebf9"/></linearGradient></defs>';
    canvas.innerHTML=`<title id="scene-title">${esc(titles[idx])}</title><desc id="scene-description">${esc(descriptions[idx])}</desc>${defs}${renderers[idx](local,m)}`;
    const nextCaption=getCaption(idx,local);if(nextCaption!==lastCaption){caption.textContent=nextCaption;lastCaption=nextCaption;}
    phase.textContent=['THE IDEA','THE INSIGHT','THE MECHANISM','TRAINING','INFERENCE'][idx];
    progress.value=time;progress.style.setProperty('--progress',`${time/total*100}%`);progress.setAttribute('aria-valuetext',`${stamp(time)} of ${stamp(total)}. ${titles[idx]}`);
    root.querySelector('[data-time]').textContent=`${stamp(time)} / ${stamp(total)}`;
    chapters.forEach((b,i)=>{if(i===idx)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');b.style.setProperty('--chapter-progress',`${clamp((time-starts[i])/durations[i])*100}%`);});
    if(changed&&m){const b=chapters[idx];b.parentElement.scrollLeft=b.offsetLeft-b.parentElement.offsetLeft-12;}
    scene=idx;
  }
  function syncPlay(){
    playButton.setAttribute('aria-label',playing?'Pause animation':time>=total?'Replay animation':'Play animation');
    playButton.innerHTML=playing?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  }
  function tick(now){
    if(!playing)return;
    if(last)time+=Math.min((now-last)/1000,.2)*speed;last=now;
    if(time>=total){if(loop)time%=total;else{time=total;pause(false);draw();return;}}
    if(now-lastPaint>1000/30){draw();lastPaint=now;}frame=requestAnimationFrame(tick);
  }
  function play(manual=true){
    if(manual)userPaused=false;if(time>=total)time=0;
    if(playing)return;playing=true;started=true;last=0;syncPlay();frame=requestAnimationFrame(tick);
  }
  function pause(manual=true){if(manual)userPaused=true;playing=false;cancelAnimationFrame(frame);last=0;syncPlay();}
  function considerAutoplay(){if(inView&&!document.hidden&&!userPaused&&!media.matches&&time<total)play(false);}
  function seek(v){time=clamp(v,0,total);last=0;draw();syncPlay();}
  playButton.addEventListener('click',()=>playing?pause():play());
  root.querySelector('[data-replay]').addEventListener('click',()=>{seek(0);play();});
  chapters.forEach((button,i)=>button.addEventListener('click',()=>{pause();seek(starts[i]+.15);}));
  progress.addEventListener('input',()=>{pause();seek(Number(progress.value));});
  const speeds=[.75,1,1.5,2];root.querySelector('[data-speed]').addEventListener('click',e=>{speed=speeds[(speeds.indexOf(speed)+1)%speeds.length];e.currentTarget.textContent=`${speed}×`;e.currentTarget.setAttribute('aria-label',`Playback speed: ${speed} times`);});
  root.querySelector('[data-loop]').addEventListener('click',e=>{loop=!loop;e.currentTarget.setAttribute('aria-pressed',String(loop));});
  const fs=root.querySelector('[data-fullscreen]');
  let priorOverflow='';
  function expandFallback(expand){
    if(expand)priorOverflow=document.body.style.overflow;
    shell.classList.toggle('is-expanded',expand);document.body.style.overflow=expand?'hidden':priorOverflow;
    fs.setAttribute('aria-label',expand?'Exit expanded view':'Enter fullscreen');fs.title=expand?'Exit expanded view':'Fullscreen';draw();
  }
  fs.addEventListener('click',async()=>{
    if(shell.classList.contains('is-expanded')){expandFallback(false);return;}
    try{if(document.fullscreenElement)await document.exitFullscreen();else if(shell.requestFullscreen)await shell.requestFullscreen();else expandFallback(true);}
    catch{expandFallback(true);}
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&shell.classList.contains('is-expanded'))expandFallback(false);});
  document.addEventListener('fullscreenchange',()=>{fs.setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Enter fullscreen');draw();});
  shell.addEventListener('keydown',e=>{if(e.target.matches('input,button'))return;if(e.code==='Space'){e.preventDefault();playing?pause():play();}if(e.code==='ArrowRight'){e.preventDefault();pause();seek(time+5);}if(e.code==='ArrowLeft'){e.preventDefault();pause();seek(time-5);}});
  shell.tabIndex=0;shell.setAttribute('aria-label','SPIRA animation player. Space to play or pause, left and right arrows to seek.');
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause(false);else considerAutoplay();});
  media.addEventListener('change',()=>{if(media.matches)pause(false);else considerAutoplay();});
  mobileMedia.addEventListener('change',()=>{scene=-1;draw();});
  const observer=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;if(!inView)pause(false);else considerAutoplay();},{threshold:.15});observer.observe(shell);
  // Preload the four visible images; all files also work directly from file://.
  ['volume-source','volume-target','axial-target'].forEach(name=>{const image=new Image();image.src=assetURL(name);});
  draw();syncPlay();
})();
