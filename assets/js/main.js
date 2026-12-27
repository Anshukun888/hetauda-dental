(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,SITE=window.SITE,WA=SITE.whatsapp,A=window.__A;
const small=()=>innerWidth<861;let dirty=1;

// ---------- hero: real photo, with a rendered lotus and tooth. Frames are warped into each other on the GPU, so it turns smoothly at any speed
const hero=$('#hero'),pinE=$('.pin',hero),hb=$('#hbg'),title=$('#title'),sides=$$('.lede,.side'),nav=$('#nav');
const R=A.region,O=A.open,S=A.sway,OF=A.of,SF=A.sf,MID=(S.length-1)/2;let cv=$('#cv'),cw=0,ch=0,B={},t0=0;
const loadImg=src=>new Promise(r=>{const im=new Image();im.onload=()=>im.decode?im.decode().then(()=>r(im),()=>r(im)):r(im);im.onerror=()=>r(null);im.src=src});
// decode off the main thread where the browser can, so nothing stutters while the lotus opens
const load=async(src,pre)=>{if(!still&&window.createImageBitmap&&!c2&&pre!==undefined&&location.protocol!=='file:'){try{return await createImageBitmap(await(await fetch(src)).blob(),{premultiplyAlpha:pre?'premultiply':'none',colorSpaceConversion:'none'})}catch{}}return loadImg(src)};
let gl=null,prog,U={},c2=null;const seqs={o:{f:[],m:[]},s:{f:[],m:[]}};
function initGL(){
  gl=cv.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true});if(!gl)return false;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};prog=gl.createProgram();
  gl.attachShader(prog,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D a,b,m;uniform float t,k;
vec2 g(vec2 o){vec2 q=clamp(v,vec2(.006),vec2(.994))*.5;vec2 s=vec2(texture2D(m,q+vec2(0.,o.y)).r,texture2D(m,q+vec2(.5,o.y)).r);return (s-.50196)*2.*k*vec2(1.,${(900/624).toFixed(5)});}
vec4 px(sampler2D s,vec2 q){vec2 e=step(vec2(0.),q)*step(q,vec2(1.));return texture2D(s,q)*e.x*e.y;}
void main(){vec4 x=px(a,v-g(vec2(0.))*t),y=px(b,v-g(vec2(0.,.5))*(1.-t));gl_FragColor=mix(x,y,t);}`));
  gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))return false;gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(prog,0,'p');const l=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  ['a','b','m','t','k'].forEach((n,i)=>{U[n]=gl.getUniformLocation(prog,n);if(i<3)gl.uniform1i(U[n],i)});return true}
function tex(im,pre){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!pre);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,pre?gl.RGBA:gl.RGB,pre?gl.RGBA:gl.RGB,gl.UNSIGNED_BYTE,im);[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(([p,v])=>gl.texParameteri(gl.TEXTURE_2D,p,v));return t}
function flat(){const n=cv.cloneNode();cv.replaceWith(n);cv=n;gl=null;c2=cv.getContext('2d');size()}
const frame=()=>new Promise(r=>{let d=0;const f=()=>{if(!d){d=1;r()}};requestAnimationFrame(f);setTimeout(f,60)});
// upload pictures to the GPU; the swaying set goes from the middle outwards, one per screen refresh
async function fill(k,got,gentle){const q=seqs[k],{ims,ms,fl}=await got;q.k=fl.map(f=>f[1]);q.im=ims;if(ims.includes(null)||gl&&ms.includes(null))return false;const n=ims.length,mid=gentle?(n-1)/2:0,ord=[...ims.keys()].sort((a,b)=>Math.abs(a-mid)-Math.abs(b-mid));q.lo=gentle?mid:0;q.hi=gentle?mid:n-1;
  if(gl)try{for(const i of ord){q.f[i]=tex(ims[i],true);if(ms[i])q.m[i]=tex(ms[i]);ims[i].close?.();ms[i]?.close?.();if(gentle){const d=Math.abs(i-mid);if(i>mid||!d){q.lo=mid-Math.max(0,d-1);q.hi=mid+Math.max(0,d-1);if(d>2)q.ok=true}await frame()}}q.im=[]}catch{flat();const r=await Promise.all((k==='o'?O:S).map(loadImg));q.im=r}
  q.lo=0;q.hi=n-1;return q.ok=true}
const get=async(src,fl)=>{const[ims,ms]=await Promise.all([Promise.all(src.map(s=>load(s,true))),c2?[]:Promise.all(fl.map(f=>load(f[0],false)))]);return{ims,ms,fl}};
let last=-9;
function paint(k,f){const q=seqs[k],n=(k==='o'?O:S).length;f=Math.min(n-1.0001,Math.max(0,f));const key=(k==='o'?0:100)+f;if(Math.abs(key-last)<.002)return;last=key;const i=Math.floor(f),t=f-i;
  if(gl){if(!q.f[i+1])return;gl.viewport(0,0,cv.width,cv.height);[q.f[i],q.f[i+1],q.m[i]].forEach((x,j)=>{gl.activeTexture(gl.TEXTURE0+j);gl.bindTexture(gl.TEXTURE_2D,x)});gl.uniform1f(U.t,t);gl.uniform1f(U.k,q.k[i]);gl.drawArrays(gl.TRIANGLES,0,3)}
  else if(q.im){c2.clearRect(0,0,cv.width,cv.height);c2.globalAlpha=1;c2.drawImage(q.im[i],0,0,cv.width,cv.height);c2.globalAlpha=t;c2.drawImage(q.im[i+1],0,0,cv.width,cv.height);c2.globalAlpha=1}}
// the tooth follows the cursor, or a sideways drag on a touch screen; left alone it sways by itself
let clock=0,turn=MID,aim=MID,mx=0,my=0,sx0=0,sy0=0,hot=0,touchAt=-1e9,drag=null,pt=0;
if(!still){pinE.addEventListener('pointermove',e=>{if(e.pointerType==='touch'){if(drag){aim=clamp(drag.p+(e.clientX-drag.x)/cw*S.length*1.5,0,S.length-1);touchAt=performance.now()}return}mx=clamp((e.clientX/cw-.5)*2.300,-1,1);my=clamp((e.clientY/ch-.5)*2,-1,1);aim=MID+mx*MID;touchAt=performance.now()+2500});
  pinE.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')drag={x:e.clientX,p:turn}});['pointerup','pointercancel'].forEach(n=>addEventListener(n,()=>drag=null));pinE.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch'){touchAt=0;mx=my=0}})}
function draw(now){
  const dt=Math.min(.05,(now-pt)/1000||0);pt=now;if(t0)clock+=Math.min(dt,.034);const q=clamp(scrollY/ch),T=clock,D=still?0:2.5,u=T-D,on=now-touchAt<900;
  hot+=((on?1:0)-hot)*(1-Math.exp(-dt*(on?6:1.6)));sx0+=(mx-sx0)*(1-Math.exp(-dt*4));sy0+=(my-sy0)*(1-Math.exp(-dt*4));
  const z=1+q*.05,by=q*ch*.10;hb.style.transform=`translate3d(${B.x-sx0*7}px,${B.y+by-sy0*4}px,0) scale(${z})`;
  if(!t0)return;
  if(u<0||!seqs.s.ok&&!still)paint('o',(.5-.5*Math.cos(Math.PI*clamp((T-.15)/(D-.15))))*(O.length-1));
  else if(still)paint('o',O.length-1);
  else{seqs.s.t??=T;const w=T-seqs.s.t,ease=ss(0,2,w),auto=MID+Math.sin(w*1.05)*MID*.8*ease,to=auto+(aim-auto)*hot;turn+=(to-turn)*(1-Math.exp(-dt*(4+hot*4)));turn=clamp(turn,seqs.s.lo,seqs.s.hi);paint('s',turn)}
  const bob=still?0:Math.sin(Math.max(0,u)*1.5)*ch*.011*clamp(u),s=1+q*.16;
  cv.style.opacity=clamp(T/.5);cv.style.transform=`translate3d(${B.ox+sx0*12}px,${B.oy+by+bob+sy0*7+q*ch*.06}px,0) rotate(${sx0*1.2}deg) scale(${s})`}
function size(){cw=pinE.clientWidth;ch=pinE.clientHeight;const ar=cw/ch,ia=16/9,port=ar<.95,z=port?1.04:1.03,w=(ar>ia?cw:ch*ia)*z,h=w/ia,x=cw*.5-w*.5,y=Math.min(0,Math.max(ch-h,ch*(port?.37:.345)-h*.36));
  // keep the whole flower on narrow and tablet screens
  const k=Math.min(port?.86:.80,cw*(port&&cw>600?.74:1.12)/((R[2]-R[0])*w)),rw=(R[2]-R[0])*w*k,rh=(R[3]-R[1])*h*k,oy=y+(R[1]+R[3])/2*h;
  B={x,y,ox:cw/2-rw/2,oy:oy-rh/2+(port?0:ch*.042)};hb.style.width=w+'px';hb.style.height=h+'px';cv.style.width=rw+'px';cv.style.height=rh+'px';draw(performance.now());layout();dirty=1}
(async()=>{if(!initGL()){if(gl)flat();else c2=cv.getContext('2d')}cv.addEventListener('webglcontextlost',()=>{flat();seqs.o.ok=seqs.s.ok=false;last=-9;fill('o',get(O,OF)).then(()=>fill('s',get(S,SF)))});
  const so=get(O,OF),sw=so.then(()=>get(S,SF));if(await fill('o',so)){paint('o',0);t0=1}while(t0&&clock<2.5&&!still)await new Promise(r=>setTimeout(r,60));await fill('s',sw,true);window.__done=1})();

// ---------- treatments
const treat=$('.treat'),twrap=$('#twrap'),cards=$('#cards'),lis=$$('#cards li'),dots=$('#dots'),now=$('#now');let span=0,act=-1;
lis.forEach((li,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',$('h3',li).textContent);b.onclick=()=>goCard(i);dots.append(b);$('a',li).addEventListener('click',()=>pickWhy(li.dataset.s))});
function goCard(i){if(small())cards.scrollTo({left:lis[i].offsetLeft-(innerWidth-lis[i].offsetWidth)/2,behavior:'smooth'});else scrollTo({top:treat.offsetTop+span*i/(lis.length-1),behavior:still?'auto':'smooth'})}
function setAct(i){if(i===act)return;act=i;now.textContent='0'+(i+1);[...dots.children].forEach((d,j)=>d.setAttribute('aria-current',j===i))}
function layout(){if(small()){twrap.style.height='';span=0;return}cards.style.transform='none';span=Math.max(0,cards.scrollWidth-innerWidth);twrap.style.height=`calc(100vh + ${span}px)`}
cards.addEventListener('scroll',()=>{if(small()){const m=cards.scrollLeft+innerWidth/2;let b=0;lis.forEach((l,i)=>{if(Math.abs(l.offsetLeft+l.offsetWidth/2-m)<Math.abs(lis[b].offsetLeft+lis[b].offsetWidth/2-m))b=i});setAct(b)}},{passive:true});setAct(0);
lis.forEach((li,i)=>$('a',li).addEventListener('focus',()=>{if(!small()&&$('a',li).matches(':focus-visible'))goCard(i)}));

// ---------- scroll loop
let ys=scrollY,py=-1;const secs=['treatments','dentist','reviews','visit'].map(i=>[$('#'+i),$(`.nav nav a[href="#${i}"]`)]);
function step(force){
  const now=performance.now(),y=scrollY,vh=innerHeight,hl=hero.offsetHeight;ys+=(y-ys)*(still||force?1:.16);if(Math.abs(y-ys)<.4)ys=y;
  if(y<hl&&!document.hidden)draw(now);if(!dirty&&!force&&y===py&&y===ys)return;py=y;dirty=0;
  if(y<hl+vh){const q=clamp(y/hl);title.style.translate=`0 ${-q*vh*.10}px`;title.style.opacity=1-ss(.35,.8,q);sides.forEach(s=>{s.style.translate=`0 ${-q*vh*.06}px`;s.style.opacity=1-ss(.1,.45,q)})}
  if(!small()){const t=clamp((ys-treat.offsetTop)/(span||1));cards.style.transform=`translate3d(${-t*span}px,0,0)`;if(ys>treat.offsetTop-vh)setAct(Math.round(t*(lis.length-1)))}
  nav.classList.toggle('on',y>hl*.55);
  {const b=$('#book').getBoundingClientRect();$('.float').classList.toggle('off',small()&&b.top<vh*.55&&b.bottom>vh*.6)}
  let c=null;secs.forEach(([s,a])=>{const b=s.getBoundingClientRect();if(b.top<vh*.45&&b.bottom>vh*.3)c=a});secs.forEach(([,a])=>a.classList.toggle('cur',a===c));
}
(function loop(){requestAnimationFrame(loop);if(!window.__freeze)step()})();window.__step=()=>step(true);
addEventListener('resize',size);size();addEventListener('load',size);document.fonts?.ready.then(size);
$$('#menu a').forEach(a=>a.addEventListener('click',()=>$('#menu').hidePopover?.()));

// ---------- Google reviews
const RV=SITE.reviews;
const rail=$('#rail'),track=$('#track'),G=$('.gscore svg').outerHTML,pb=$('#pause');
const card=(r,h)=>`<li${h?' aria-hidden="true"':''}><div class="who"><i style="background:${r[3]}">${r[0][0].toUpperCase()}</i><div><b>${r[0]}</b><span>${r[1]}</span></div>${G.replace('role="img" aria-label="Google"','aria-hidden="true"')}</div><i class="stars" role="img" aria-label="5 out of 5 stars"></i><p>${r[2]}</p></li>`;
rail.innerHTML=RV.map(r=>card(r)).join('')+RV.map(r=>card(r,1)).join('');
let ri=0,hold=0,stop=still,vis=false;const pos=(i,an)=>{const w=rail.children[1].offsetLeft-rail.children[0].offsetLeft;rail.style.transition=an?'':'none';rail.style.transform=`translateX(${-i*w}px)`};
function adv(d=1){if(ri+d<0){ri=RV.length;pos(ri);rail.offsetWidth}ri+=d;pos(ri,true)}
rail.addEventListener('transitionend',e=>{if(e.target===rail&&ri>=RV.length){ri-=RV.length;pos(ri)}});
setInterval(()=>{if(!stop&&!hold&&vis&&!document.hidden)adv()},1400);
new IntersectionObserver(e=>vis=e[0].isIntersecting,{threshold:.3}).observe(track);
['pointerenter','focus'].forEach(e=>track.addEventListener(e,()=>hold=1));['pointerleave','blur'].forEach(e=>track.addEventListener(e,()=>hold=0));
let sx=null;track.addEventListener('touchstart',e=>{hold=1;sx=e.touches[0].clientX},{passive:true});track.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)adv(d<0?1:-1);setTimeout(()=>hold=0,2500)});
track.addEventListener('keydown',e=>{if(e.key==='ArrowRight')adv();if(e.key==='ArrowLeft')adv(-1)});
const plab=()=>pb.textContent=stop?'Play':'Pause';pb.onclick=()=>{stop=!stop;plab()};plab();

// ---------- booking
const WHY=SITE.treatments;
const wy=$('#why'),tm=$('#time'),nm=$('#name'),nt=$('#note'),db=$('#day'),cal=$('#cal'),st={day:null};
WHY.forEach(t=>wy.add(new Option(t,t)));function pickWhy(t){wy.value=t;sync('why')}
const mid=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate()),add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),T0=mid(new Date()),LAST=18.5,RANGE=SITE.bookingDays,END=add(T0,RANGE-1),nowH=()=>{const d=new Date();return d.getHours()+d.getMinutes()/60};
const loc=(d,o)=>d.toLocaleDateString('en-GB',o),long=d=>loc(d,{weekday:'long',day:'numeric',month:'long'}),same=(a,b)=>!!a&&!!b&&+a===+b,open=d=>d>=T0&&d<=END&&!(same(d,T0)&&nowH()>=LAST-.5);
// Nepali calendar: month lengths for BS 2083 to 2090, counted from 1 Baisakh 2083 = 14 April 2026
const BM=['Baisakh','Jestha','Asar','Shrawan','Bhadra','Asoj','Kartik','Mangsir','Poush','Magh','Falgun','Chaitra'],BS=[];
{const Y=[[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,31,31,30,30,30,29,30,30,30],[31,32,31,32,30,31,30,30,29,30,30,30],[30,32,31,32,31,30,30,30,29,30,30,30],[31,31,32,31,31,31,30,30,29,30,30,30],[30,31,32,32,30,31,30,30,29,30,30,30],[30,32,31,32,31,30,30,30,29,30,30,30],[30,32,31,32,31,30,30,30,29,30,30,30]];let s=new Date(2026,3,14);Y.forEach((r,y)=>r.forEach((n,m)=>{BS.push({y:2083+y,m,n,s});s=add(s,n)}))}
const days=(a,b)=>Math.round((b-a)/864e5),bsOf=d=>{const i=BS.findIndex(o=>d>=o.s&&d<add(o.s,o.n));return i<0?null:{i,d:days(BS[i].s,d)+1,...{name:BM[BS[i].m],y:BS[i].y}}};
const bsTxt=d=>{const b=bsOf(d);return b?`${b.d} ${b.name} ${b.y}`:''};
let mode=bsOf(T0)?'bs':'ad',vi=0;// vi = months from the current one
function month(k){if(mode==='bs'){const o=BS[bsOf(T0).i+k];if(!o)return null;const e=add(o.s,o.n-1);return{s:o.s,n:o.n,t:`${BM[o.m]} ${o.y}`,u:`${loc(o.s,o.s.getFullYear()===e.getFullYear()?{month:'long'}:{month:'long',year:'numeric'})} to ${loc(e,{month:'long',year:'numeric'})}`}}
  const s=new Date(T0.getFullYear(),T0.getMonth()+k,1),n=new Date(s.getFullYear(),s.getMonth()+1,0).getDate(),a=bsOf(s),b=bsOf(add(s,n-1));return{s,n,t:loc(s,{month:'long',year:'numeric'}),u:a&&b?`${a.name} to ${b.name} ${b.y}`:''}}
function render(){const M=month(vi),nx=month(vi+1);$$('.seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode));$('#month').textContent=M.t;$('#month2').textContent=M.u;$('#prev').disabled=vi<=0;$('#next').disabled=!nx||nx.s>END;const g=$('#days');g.innerHTML='';for(let i=0;i<M.s.getDay();i++)g.append(document.createElement('span'));
  for(let i=0;i<M.n;i++){const D=add(M.s,i),b=bsOf(D),e=document.createElement('button');e.type='button';e.d=D;const other=mode==='bs'?(D.getDate()===1||i===0?loc(D,{day:'numeric',month:'short'}):D.getDate()):b?(b.d===1||i===0?`${b.d} ${b.name.slice(0,3)}`:b.d):'';e.innerHTML=`${i+1}<small>${other}</small>`;e.setAttribute('aria-label',`${long(D)}, ${bsTxt(D)}`);e.disabled=!open(D);e.classList.toggle('today',same(D,T0));e.setAttribute('aria-pressed',same(st.day,D));e.onclick=()=>{st.day=D;times();sync('day');shut(true)};g.append(e)}}
function show(){vi=0;if(st.day)while(month(vi+1)&&month(vi+1).s<=st.day)vi++;render();cal.hidden=false;db.setAttribute('aria-expanded',true);const r=cal.getBoundingClientRect(),over=r.bottom+14-innerHeight;if(over>0)scrollBy({top:Math.min(over,r.top-150),behavior:still?'auto':'smooth'});($('.days [aria-pressed=true]:not(:disabled)',cal)||$('.days button:not(:disabled)',cal))?.focus({preventScroll:true})}
function shut(f){if(cal.hidden)return;cal.hidden=true;db.setAttribute('aria-expanded',false);if(f)db.focus({preventScroll:true})}
db.onclick=()=>cal.hidden?show():shut();$('#prev').onclick=()=>{vi--;render()};$('#next').onclick=()=>{vi++;render()};
$$('.seg button').forEach(b=>b.onclick=()=>{const k=month(vi),ref=add(k.s,14)<T0?T0:add(k.s,14);mode=b.dataset.m;vi=0;while(month(vi+1)&&month(vi+1).s<=ref&&month(vi+1).s<=END)vi++;render()});
document.addEventListener('pointerdown',e=>{if(!cal.hidden&&!$('#f-day').contains(e.target))shut()});$('#f-day').addEventListener('focusout',e=>{if(e.relatedTarget&&!$('#f-day').contains(e.relatedTarget))shut()});
cal.addEventListener('keydown',e=>{if(e.key==='Escape'){shut(true);return}const n={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];if(!n||!e.target.d)return;e.preventDefault();const to=add(e.target.d,n),f=()=>$$('.days button',cal).find(b=>same(b.d,to)&&!b.disabled);let b=f();if(!b&&open(to)){vi+=n>0?1:-1;render();b=f()}b?.focus()});
const hm=h=>`${(Math.floor(h)+11)%12+1}:${h%1?'30':'00'} ${h<12?'AM':'PM'}`;
function times(){const keep=tm.value,n=same(st.day,T0)?nowH()+.5:0;tm.innerHTML='<option value="">Choose a time</option>';[['Morning',9,12],['Afternoon',12,16],['Evening',16,19]].forEach(([t,a,z])=>{const g=document.createElement('optgroup');g.label=t;for(let h=a;h<z;h+=.5)if(h>=n)g.append(new Option(hm(h),h));if(g.children.length)tm.append(g)});tm.value=keep;if(tm.selectedIndex<0)tm.value='';sync()}
function sync(k){const d=st.day;$('#dayv').textContent=d?(mode==='bs'&&bsTxt(d)?`${bsTxt(d)} (${loc(d,{day:'numeric',month:'short'})})`:`${loc(d,{weekday:'short',day:'numeric',month:'short',year:'numeric'})}`):'Choose a date';db.classList.toggle('set',!!d);[wy,tm].forEach(s=>s.classList.toggle('set',!!s.value));
  $('#s-why').textContent=wy.value;$('#s-day').textContent=d?long(d):'';$('#s-time').textContent=tm.value?hm(+tm.value):'';const b=d&&bsOf(d);$('#tile').innerHTML=d?(mode==='bs'&&b?`<i>${b.name}</i>${b.d}`:`<i>${loc(d,{month:'short'})}</i>${d.getDate()}`):'<i>Date</i>–';if(k)bad(k,false)}
const bad=(k,v)=>{const f=$('#f-'+k);f.classList.toggle('bad',v);$('.err',f).hidden=!v;$('input,select,.dbtn',f).toggleAttribute('data-bad',v);if(k!=='day')$('input,select',f).setAttribute('aria-invalid',v)};
wy.onchange=()=>sync('why');tm.onchange=()=>sync('time');nm.oninput=()=>{if(nm.value.trim())bad('name',false)};times();
$('#form').addEventListener('submit',e=>{e.preventDefault();const miss=[['name',nm.value.trim()],['why',wy.value],['day',st.day],['time',tm.value]].filter(([k,v])=>{bad(k,!v);return !v});
  if(miss.length){const f=$('#f-'+miss[0][0]);f.scrollIntoView({block:'center',behavior:still?'auto':'smooth'});$('input,select,.dbtn',f).focus({preventScroll:true});return}
  const b=bsTxt(st.day),m=`Namaste, I would like to book a visit at Hetauda Dental Home.\n\nName: ${nm.value.trim()}\nVisit: ${wy.value}\nDate: ${long(st.day)} ${st.day.getFullYear()}${b?` (${b} BS)`:''}\nTime: ${hm(+tm.value)}${nt.value.trim()?`\nNote: ${nt.value.trim()}`:''}`;
  window.__msg=m;const a=document.createElement('a');a.href=`https://wa.me/${WA}?text=${encodeURIComponent(m)}`;a.target='_blank';a.rel='noopener';a.click()});

// ---------- map: flies from Nepal to Hetauda to the clinic, then hands over to the live Google map where embeds are allowed
{const box=$('#mapbox'),mc=$('#map'),m=mc.getContext('2d'),pin=$('#pin'),lab=$('#ml0'),G=A.geo,P={np:new Path2D(G.np),inn:new Path2D(G.inn),mk:new Path2D(G.mk),h:new Path2D(G.h)},btn=$$('.steps button'),osm=$('.osm',box);
let W=0,H=0,Z=0,Z0=6,off=[0,0],raf=0,stage=-1,tiles=null,frm=null,seen=false;const NB={x0:-453,y0:-314,x1:288,y1:110};
const zs=()=>[Z0,13,17];
function fit(){W=box.clientWidth;H=box.clientHeight;const d=Math.min(devicePixelRatio||1,2);mc.width=W*d;mc.height=H*d;const s=Math.min(W*.9/(NB.x1-NB.x0),H*.86/(NB.y1-NB.y0));Z0=7+Math.log2(s);off=[-(NB.x0+NB.x1)/2*s,-(NB.y0+NB.y1)/2*s];if(stage<=0)Z=Z0;paintMap()}
function paintMap(){const d=mc.width/W,s=2**(Z-7),e=clamp((Z-Z0)/(12-Z0)),k=(1-e)**2,cx=W/2+off[0]*k,cy=H/2+off[1]*k+(Z>12?H*.10*ss(12,17,Z):0);
  m.setTransform(d,0,0,d,0,0);m.globalAlpha=1;m.fillStyle='#e4d5c4';m.fillRect(0,0,W,H);
  const vec=1-ss(10.2,11.2,Z);
  if(vec>0){const S=(p,f,q,lw,c)=>{m.setTransform(d*s/q,0,0,d*s/q,d*cx,d*cy);if(f){m.fillStyle=f;m.fill(P[p])}if(c){m.strokeStyle=c;m.lineWidth=lw*q/s;m.lineJoin='round';m.stroke(P[p])}};S('np','#fffaf4',10);S('inn',null,10,1,'#dccbb9');S('mk','#c4694f',100,1.5,'#fffaf4');S('np',null,10,1.6,'#6b6158')}
  if(tiles)G.tiles.forEach(([z,px,py],i)=>{const im=tiles[i],a=ss(z-1.7,z-.7,Z),nx=G.tiles[i+1];if(!im||a<=0||nx&&Z>nx[0]+.1)return;const q=2**(Z-z);m.setTransform(d*q,0,0,d*q,d*(cx-px*q),d*(cy-py*q));m.globalAlpha=a;m.drawImage(im,0,0)});m.globalAlpha=1;
  const hb2=ss(9.8,10.8,Z)*(1-ss(11.8,12.8,Z));if(hb2>0){m.setTransform(d*s/1000,0,0,d*s/1000,d*cx,d*cy);m.globalAlpha=hb2;m.strokeStyle='#c0392b';m.lineWidth=2.5*1000/s;m.stroke(P.h);m.globalAlpha=1}
  pin.style.transform=`translate(${cx}px,${cy}px) translate(-50%,-100%)`;const t=Z>15?'<b>Hetauda Dental Home</b><small>4.9 on Google</small>':'Hetauda';if(pin.dataset.t!==t){pin.dataset.t=t;$('#pint').innerHTML=t}
  lab.style.opacity=1-ss(Z0+.2,Z0+1.2,Z);lab.style.transform=`translate(${W*.10}px,${H*.70}px)`;osm.style.opacity=Z>10?1:0;osm.style.visibility=Z>10?'':'hidden'}
function live(on){box.classList.toggle('live',!!on&&!!frm?.ok)}
function google(){let framed=true;try{framed=window.top!==window.self}catch{}if(framed||frm||!navigator.onLine)return;frm=document.createElement('iframe');frm.title='Google map showing Hetauda Dental Home on School Road';frm.allowFullscreen=true;frm.onload=()=>setTimeout(()=>{if(location.protocol!=='file:'||navigator.onLine){frm.ok=1;if(stage===2&&!raf)live(1)}},900);frm.src='https://www.google.com/maps?q=Hetauda+Dental+Home+Pvt.+Ltd.,+School+Road,+Hetauda&ll=27.4289759,85.0338906&z=17&output=embed';box.append(frm)}
function go(i,then){stage=i;live(0);btn.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));cancelAnimationFrame(raf);const a=Z,b=zs()[i],D=still?1:Math.min(2600,900+Math.abs(b-a)*330);let s0=null;const f=n=>{s0??=n;const t=Math.min(1,(n-s0)/D),e=t<.5?4*t*t*t:1-(2-2*t)**3/2;Z=a+(b-a)*e;paintMap();if(t<1)raf=requestAnimationFrame(f);else{raf=0;then?then():i===2&&live(1)}};raf=requestAnimationFrame(f)}
let auto=0;const tour=()=>{go(0,()=>{auto=setTimeout(()=>go(1,()=>{auto=setTimeout(()=>go(2),1300)}),1100)})};btn.forEach((b,i)=>b.onclick=()=>{clearTimeout(auto);seen=true;ready();go(i)});
let rd=null;const ready=()=>rd??=Promise.all(A.maps.map(m=>loadImg(m))).then(r=>{tiles=r;paintMap();google()});
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();ready()}},{rootMargin:'900px'}).observe(box);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();if(!seen){seen=true;ready().then(still?()=>go(2):tour)}}},{threshold:.5}).observe(box);
new ResizeObserver(fit).observe(box);btn.forEach((b,j)=>b.setAttribute('aria-pressed',j===0));window.__map={get Z(){return Z},go}}
})();
