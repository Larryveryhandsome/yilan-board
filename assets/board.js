(function(){var b=document.querySelector('.hban');if(!b)return;var im=b.querySelectorAll('img'),c=b.querySelector('.hbc'),i=0;
if(im.length<2||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
addEventListener('load',function(){[].forEach.call(im,function(x){if(!x.getAttribute('src'))x.src=x.getAttribute('data-src')});
setInterval(function(){if(document.hidden)return;im[i].classList.remove('on');i=(i+1)%im.length;im[i].classList.add('on');var x=im[i],a=c.querySelectorAll('a');
a[0].textContent=x.getAttribute('data-c');a[0].href=x.getAttribute('data-u');a[1].textContent=x.getAttribute('data-l');a[1].href=x.getAttribute('data-lu')},7000)})})();
(function(){var d=document,j=d.getElementById('tmj');if(!j)return;var P=JSON.parse(j.textContent),pop=d.getElementById('tmpop'),cur=null,coarse=matchMedia('(hover: none)').matches;
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function sec(t,a){return a.length?'<p><i>'+t+'</i>'+a.map(esc).join('<br>')+'</p>':''}
function html(p){var h='<b>'+esc(p.n)+'</b><small>'+esc(p.t)+'</small>'+sec('學歷',p.edu)+sec('經歷',p.exp)+sec('事蹟',p.hon);if(!p.edu.length&&!p.exp.length)h+='<p>縣府官網的介紹頁沒有列學經歷。</p>';
h+='<span class=tpf>出處：<a href="'+esc(p.u)+'" target=_blank rel=noopener>宜蘭縣政府官網</a>'+(p.d?'（頁面更新 '+esc(p.d)+'）':'')+'</span>';if(coarse)h+='<span class=tpb><a href="'+esc(p.go)+'">看職掌和電話 ›</a><button type=button class=tpx>關閉</button></span>';return h}
function show(li){var p=P[li.getAttribute('data-p')];if(!p)return;cur=li;pop.innerHTML=html(p);pop.hidden=false;if(coarse){pop.className='tps';pop.setAttribute('role','dialog');var x=pop.querySelector('.tpx');if(x)x.focus();return}
pop.className='';var r=li.getBoundingClientRect(),w=pop.offsetWidth,x2=Math.min(Math.max(8,r.left+r.width/2-w/2),innerWidth-w-8),y=r.bottom+6;if(y+pop.offsetHeight>innerHeight-8)y=Math.max(8,r.top-pop.offsetHeight-6);pop.style.left=x2+'px';pop.style.top=y+'px'}
function hide(){pop.hidden=true;var c=cur;cur=null;if(coarse&&c){var a=c.querySelector('a');if(a)a.focus()}}
[].forEach.call(d.querySelectorAll('.tml li[data-p]'),function(li){var a=li.querySelector('a');if(!P[li.getAttribute('data-p')])return;
if(coarse){a.addEventListener('click',function(ev){ev.preventDefault();show(li)})}
else{li.addEventListener('mouseenter',function(){show(li)});li.addEventListener('mouseleave',function(ev){if(!pop.contains(ev.relatedTarget))hide()});
a.addEventListener('focus',function(){show(li)});a.addEventListener('blur',function(){setTimeout(function(){if(!pop.contains(d.activeElement)&&cur===li)hide()},60)})}});
pop.addEventListener('mouseleave',function(ev){if(!coarse&&!(cur&&cur.contains(ev.relatedTarget)))hide()});
pop.addEventListener('click',function(ev){if(ev.target.classList.contains('tpx'))hide()});
d.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&!pop.hidden)hide()});addEventListener('scroll',function(){if(!coarse&&!pop.hidden)hide()},{passive:true})})();
(function(){var d=document,A="https://yilan.zengzhisui.com/api/",t0=Date.now();if(!A)return;
var b=d.querySelector('.hban');if(b){var O=A.replace(/api\/$/,''),c=b.querySelector('.hbc'),art=c?c.innerHTML:'';
function vids(vs){if(!vs.length)return;var s=d.createElement('section'),hh=d.createElement('h2'),ul=d.createElement('ul');s.className='hvid';s.setAttribute('aria-label','鄉親拍的宜蘭影片');hh.className='hvh';hh.textContent='鄉親拍的宜蘭影片';ul.className='hvl';
vs.slice(0,12).forEach(function(p){var li=d.createElement('li'),bt=d.createElement('button'),im=d.createElement('img'),ic=d.createElement('span'),cp=d.createElement('p'),ar=Math.min(16/9,Math.max(9/16,(p.w||16)/(p.h||9)));
li.style.width=Math.round(180*ar)+'px';bt.type='button';bt.className='hvp';bt.setAttribute('aria-label','播放影片：'+p.town+(p.caption?'・'+p.caption:''));im.alt='';im.loading='lazy';im.decoding='async';im.src=O+'photo/'+p.id+'.jpg';ic.className='hvi';ic.setAttribute('aria-hidden','true');ic.textContent='▶';bt.appendChild(im);bt.appendChild(ic);
bt.onclick=function(){var v=d.createElement('video');v.controls=true;v.playsInline=true;v.setAttribute('playsinline','');v.poster=im.src;v.src=O+'photo/'+p.id+'.'+p.ext;li.replaceChild(v,bt);var pr=v.play();if(pr&&pr.catch)pr.catch(function(){})};
cp.textContent='攝影：'+p.name+'・'+p.town+(p.caption?'・'+p.caption:'')+' ';var x=d.createElement('button');x.type='button';x.className='hrp';x.textContent='檢舉';
x.onclick=function(){fetch(A+'photo_report',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:p.id,ms:Date.now()-t0})}).then(function(r){return r.json()}).then(function(j){cp.textContent=j.msg||'已收到。'}).catch(function(){})};
cp.appendChild(x);li.appendChild(bt);li.appendChild(cp);ul.appendChild(li)});s.appendChild(hh);s.appendChild(ul);b.parentNode.insertBefore(s,b.nextSibling)}
fetch(A+'photos').then(function(r){return r.json()}).then(function(j){var ps=(j&&j.photos)||[];vids(ps.filter(function(p){return p.vid&&/^(mp4|webm)$/.test(p.ext)&&/^[a-f0-9]{16}$/.test(p.id)}));ps=ps.filter(function(p){return!p.vid});if(!ps.length)return;ps=ps.slice(0,12);
var ims=ps.map(function(p){var i=d.createElement('img');i.alt='';i.decoding='async';i.src=O+'photo/'+p.id+'.jpg';b.insertBefore(i,b.querySelector('.hbt'));return i});
var k=-1,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function cap(){if(!c)return;if(k<0){c.innerHTML=art;return}var p=ps[k];c.textContent='攝影：'+p.name+'・'+p.town+(p.caption?'・'+p.caption:'')+' ';var x=d.createElement('button');x.type='button';x.className='hrp';x.textContent='檢舉這張';
x.onclick=function(){fetch(A+'photo_report',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:p.id,ms:Date.now()-t0})}).then(function(r){return r.json()}).then(function(j){c.textContent=j.msg||'已收到。'}).catch(function(){})};c.appendChild(x)}
function go(n){if(k>=0)ims[k].classList.remove('on');k=n;if(k>=0)ims[k].classList.add('on');cap()}
function bz(){return d.querySelector('.hboat.busy,.hboat.on,.hboat.go')}
ims[0].addEventListener('load',function(){if(!bz())go(0)});if(rm||ims.length<1)return;setInterval(function(){if(d.hidden||bz())return;go(k+1>=ims.length?-1:k+1)},7000)}).catch(function(){})}
var f=d.querySelector('.upf');if(f){var m=f.querySelector('.upm'),box=f.querySelector('.upcr'),cv=f.querySelector('.upcv'),zr=f.querySelector('.upz'),cr=null,data='';function say(t,ok){m.textContent=t;m.className='upm'+(ok?' ok':'')}
var vb=f.querySelector('.upvb'),vv=f.querySelector('.upvv'),vf=null,vu='';
function vtype(x){var t=(x.type||'').toLowerCase();if(t==='video/mp4'||t==='video/quicktime'||t==='video/webm')return t;var k=/\.(mov|mp4|m4v|webm)$/i.exec(x.name||'');return k?{mov:'video/quicktime',mp4:'video/mp4',m4v:'video/mp4',webm:'video/webm'}[k[1].toLowerCase()]:''}
function vclr(){vf=null;if(vb)vb.hidden=true;if(vu){try{URL.revokeObjectURL(vu)}catch(e){}vu=''}if(vv)vv.removeAttribute('src')}
function vpick(x){if(!vtype(x)){say('影片請用 mp4、mov 或 webm。');return}if(x.size>4e7){say('影片太大了（上限約 40MB，大約 30 秒內的手機影片），請剪短一點。');return}vf=x;say('');try{vu=URL.createObjectURL(x)}catch(e){vu=''}if(!vu||!vv)return;
vv.onloadedmetadata=function(){if(vv.duration&&isFinite(vv.duration)&&vv.duration>60.5){vclr();say('影片請在 60 秒以內，剪短一點再傳。');return}if(vf)vb.hidden=false};vv.onerror=function(){if(vb)vb.hidden=true;if(vf)say('這個瀏覽器預覽不了這支影片，還是可以送出，審核時會再檢查。')};vv.src=vu}
var R=3,SAFE=[.117,.177,.883,.891];
function Crop(bm){var iw=bm.width,ih=bm.height,w1=Math.min(iw,ih*R),h1=w1/R,zmax=Math.min(4,h1/400),z=1,cx=iw/2,cy=ih/2,W=0,H=0,ptr={},pd=1,pz=1;
function cl(){var w=w1/z,h=h1/z;cx=Math.min(Math.max(cx,w/2),iw-w/2);cy=Math.min(Math.max(cy,h/2),ih-h/2)}
function draw(){var r=cv.getBoundingClientRect(),dp=window.devicePixelRatio||1;W=r.width;H=W/R;if(!W)return;cv.width=Math.round(W*dp);cv.height=Math.round(H*dp);var g=cv.getContext('2d');g.setTransform(dp,0,0,dp,0,0);cl();var w=w1/z,h=h1/z;g.drawImage(bm,cx-w/2,cy-h/2,w,h,0,0,W,H);
var x0=SAFE[0]*W,y0=SAFE[1]*H,x1=SAFE[2]*W,y1=SAFE[3]*H;g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,0,W,y0);g.fillRect(0,y1,W,H-y1);g.fillRect(0,y0,x0,y1-y0);g.fillRect(x1,y0,W-x1,y1-y0);g.setLineDash([6,5]);g.lineWidth=1.5;g.strokeStyle='rgba(255,255,255,.95)';g.strokeRect(x0,y0,x1-x0,y1-y0)}
function mv(dx,dy){if(!W)return;var sc=W/(w1/z);cx-=dx/sc;cy-=dy/sc;draw()}
function zm(nz){z=Math.min(Math.max(nz,1),Math.max(1,zmax));zr.value=z;draw()}
function dist(){var k=Object.keys(ptr),a=ptr[k[0]],b=ptr[k[1]];return Math.hypot(a[0]-b[0],a[1]-b[1])||1}
cv.onpointerdown=function(e){try{cv.setPointerCapture(e.pointerId)}catch(x){}ptr[e.pointerId]=[e.clientX,e.clientY];if(Object.keys(ptr).length===2){pd=dist();pz=z}};
cv.onpointermove=function(e){var p=ptr[e.pointerId];if(!p)return;var n=Object.keys(ptr).length;if(n===1)mv(e.clientX-p[0],e.clientY-p[1]);ptr[e.pointerId]=[e.clientX,e.clientY];if(n===2)zm(pz*dist()/pd)};
cv.onpointerup=cv.onpointercancel=function(e){delete ptr[e.pointerId]};
cv.onkeydown=function(e){var st=e.shiftKey?40:10,mp={ArrowLeft:[-st,0],ArrowRight:[st,0],ArrowUp:[0,-st],ArrowDown:[0,st]}[e.key];if(mp){e.preventDefault();mv(mp[0],mp[1])}else if(e.key==='+'||e.key==='='){e.preventDefault();zm(z+.1)}else if(e.key==='-'){e.preventDefault();zm(z-.1)}};
zr.min=1;zr.max=Math.max(1,zmax).toFixed(2);zr.value=1;zr.disabled=zmax<1.01;zr.oninput=function(){zm(+zr.value)};
f.querySelector('.uprs').onclick=function(){z=1;cx=iw/2;cy=ih/2;zr.value=1;draw()};
this.draw=draw;this.mv=mv;this.zm=zm;this.size=[iw,ih];
this.box=function(){cl();var w=w1/z,h=h1/z;return[cx-w/2,cy-h/2,w,h]};
this.out=function(){var b=this.box(),ow=Math.round(Math.min(1920,b[2])),oh=Math.round(ow/R),c=d.createElement('canvas');c.width=ow;c.height=oh;c.getContext('2d').drawImage(bm,b[0],b[1],b[2],b[3],0,0,ow,oh);return c.toDataURL('image/jpeg',.88)};
draw()}
f.f.addEventListener('change',function(){cr=null;window.__ylCrop=null;box.hidden=true;vclr();var x=f.f.files[0];if(!x)return;if(vtype(x)||/^video\//.test(x.type)){vpick(x);return}if(!/^image\//.test(x.type)){say('請選照片或影片檔。');return}say('處理照片中…');
(window.createImageBitmap?createImageBitmap(x):Promise.reject()).then(function(bm){if(Math.min(bm.width,bm.height*R)/R<400){say('照片解析度不夠（裁成橫幅後高度不到 400 像素），請換一張大一點的。');return}box.hidden=false;cr=new Crop(bm);window.__ylCrop=cr;say('')}).catch(function(){say('讀不到這張照片，請換一張（建議 JPG）。')})});
addEventListener('resize',function(){if(cr)cr.draw()});
function okd(j){say(j.msg+' 查詢碼：'+j.code+'（請截圖保存）',1);try{localStorage.setItem('yl_photo_code',j.code)}catch(x){}var q2=d.querySelector('.uqf');if(q2)q2.code.value=j.code;f.reset();data='';cr=null;box.hidden=true;vclr()}
f.addEventListener('submit',function(ev){ev.preventDefault();data=vf?'':(cr?cr.out():'');if(!data&&!vf){say('請先選一張照片或一支影片。');return}if(!f.town.value){say('請選拍攝的鄉鎮市。');return}if(!f.ok.checked){say('請勾選同意。');return}
var bt=f.querySelector('.upgo'),meta={town:f.town.value,name:f.nm.value,caption:f.cap.value,ok_rights:1,hp:f.hp.value,ms:Date.now()-t0};bt.disabled=true;
if(vf){var vx=vf;meta.vid=true;say('影片上傳中…請不要關掉這頁（大約 10～60 秒）。');
fetch(A+'photo',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(meta)}).then(function(r){return r.json()}).then(function(j){if(!(j.ok&&j.up&&j.code)){bt.disabled=false;say(j.msg||'沒有送出，請再試一次。');return}
return fetch(A+'photo_video?id='+encodeURIComponent(j.id)+'&up='+encodeURIComponent(j.up),{method:'POST',headers:{'Content-Type':vtype(vx)||'video/mp4'},body:vx}).then(function(r){return r.json()}).then(function(k){bt.disabled=false;if(k.ok)okd(j);else say((k.msg||'影片沒有傳上去。')+' 這一筆不會上架，請重新送出。')})})
.catch(function(){bt.disabled=false;say('網路連不上，請稍後再試。')});return}
meta.img=data;say('上傳中…');
fetch(A+'photo',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(meta)})
.then(function(r){return r.json()}).then(function(j){bt.disabled=false;if(j.ok&&j.code)okd(j);else say(j.msg||'沒有送出，請再試一次。')})
.catch(function(){bt.disabled=false;say('網路連不上，請稍後再試。')})})}
var q=d.querySelector('.uqf');if(q){try{var sc=localStorage.getItem('yl_photo_code');if(sc)q.code.value=sc}catch(x){}
q.addEventListener('submit',function(ev){ev.preventDefault();var k2=(ev.submitter&&ev.submitter.value)||'status',qm=q.querySelector('.uqm');qm.textContent='查詢中…';
fetch(A+(k2==='withdraw'?'photo_withdraw':'photo_status'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:q.code.value,ms:Date.now()-t0})}).then(function(r){return r.json()}).then(function(j){qm.textContent=j.msg||''}).catch(function(){qm.textContent='網路連不上，請稍後再試。'})})}})();
(function(){var d=document,R={"學生": ["major", "school", "work"], "18–29 歲": ["house", "buy", "howbuy", "trends"], "30–44 歲": ["house", "buy", "school"], "45–64 歲": ["impact", "school", "house"], "65 歲以上": ["impact", "policy", "team"], "上班": ["house", "buy", "speed", "trends"], "創業／做生意": ["tender", "finance", "impact", "trends"], "找工作": ["work", "trends", "policy", "tender"], "家裡有學生": ["major", "school", "work"], "想買房": ["house", "buy", "howbuy"], "務農／漁業": ["policy", "impact", "council"], "退休": ["impact", "policy", "team"], "不住宜蘭": ["trends", "house", "leader"], "上班族": ["house", "buy", "speed", "trends"], "公務員／老師": ["team", "policy", "speed"], "房仲／代書／不動產": ["house", "howbuy", "buy", "tender"], "保險／金融": ["trends", "impact", "numbers"], "餐飲／小吃": ["trends", "policy", "numbers"], "民宿／旅宿／觀光": ["trends", "policy", "numbers"], "零售／服務業": ["trends", "numbers", "policy"], "營造／工程／裝修": ["tender", "finance", "speed"], "工廠／製造": ["tender", "trends"], "醫療／照護": ["impact", "policy", "trends"], "農業": ["policy", "impact"], "漁業": ["policy", "impact"], "運輸／司機": ["policy", "tender"], "自己開店／創業": ["tender", "trends", "impact"], "自由接案": ["tender", "policy"], "家管": ["impact", "policy"], "正在找工作": ["work", "trends", "policy"], "家裡有 0–6 歲小孩": ["impact", "policy"], "照顧長輩或家人": ["impact", "policy"], "租屋": ["house", "buy"], "已經有房子": ["house", "finance"], "身心障礙（自己或家人）": ["impact", "policy"], "新住民": ["policy", "impact"], "原住民": ["policy", "impact"], "生活上需要一些協助": ["impact", "policy"], "未滿 18 歲": ["school"]},N={"house": "房價", "market": "房市風向", "buy": "買房試算", "howbuy": "買房步驟", "school": "升學", "exam": "考試日期", "major": "科系出路", "work": "不升學", "impact": "預算分類", "team": "縣府團隊", "trends": "趨勢", "finance": "欠多少錢", "tender": "錢花在哪", "speed": "辦事天數", "report": "成績單", "policy": "縣府施政", "foot": "縣長行程", "promise": "政見進度", "media": "新聞重點", "council": "議會", "leader": "施政摘錄", "voice": "意見箱", "numbers": "基本數字", "radar": "找資料", "words": "名詞解釋", "pop-change": "出生死亡", "fun": "神奇數據"},M={"house": "house", "buy": "house", "exam": "school", "major": "school", "school": "school", "leader": "gov", "trends": "data", "team": "gov", "finance": "money", "market": "house", "howbuy": "house", "work": "work", "impact": "money", "tender": "money", "speed": "gov", "policy": "gov", "foot": "gov", "promise": "gov", "media": "gov", "report": "gov", "council": "gov", "voice": "voice", "pop-change": "data", "numbers": "data", "fun": "data", "radar": "data", "about": "sources"},AL={"上班": "上班族", "創業／做生意": "自己開店／創業", "找工作": "正在找工作", "務農／漁業": "農業"},K='yl_id',st=null,MJ=null;try{st=JSON.parse(localStorage.getItem(K)||'null')}catch(x){st={god:true,nosave:1}}
function tg(s){return(s&&!s.god?(s.tags||[]):[]).map(function(t){return AL[t]||t})}
function rel(s){var o=[];tg(s).forEach(function(t){(R[t]||[]).forEach(function(a){if(o.indexOf(a)<0)o.push(a)})});return o}
function el(n,c,t){var x=d.createElement(n);if(c)x.className=c;if(t!=null)x.textContent=t;return x}
function ln(u,t){var a=el('a',null,t);if(String(u).indexOf('https://')===0){a.href=u;a.target='_blank';a.rel='noopener'}return a}
var GO=0;function mine(s){var w=d.querySelector('.minep');if(!w)return;var T=tg(s);if(!T.length){w.hidden=true;return}
function subs(){var sb=w.querySelector('.minesub');if(!sb)return 0;sb.textContent='';var S=MJ.sub||{},TG=S.tags||{},AL=S.alias||{},seen={},L=[],tot=0;
T.forEach(function(t){var x=TG[AL[t]||t];if(!x)return;x.x.forEach(function(r){if(!seen[r.i]){seen[r.i]=1;L.push(r)}});tot=Math.max(tot,x.n)});
if(!L.length){sb.hidden=true;return 0}L.sort(function(a,c){return(a.a?0:1)-(c.a?0:1)});
sb.appendChild(el('p','minest','你可能可以領的補助'));var ul=el('ul','mines');L.slice(0,5).forEach(function(r){var li=el('li'),a=el('a',null,r.n);a.href='subsidy/#sb-'+r.i;li.appendChild(a);
var m=el('p','minesa');m.appendChild(el('span','minesl','可能可以拿'));m.appendChild(r.a?el('b','minesv',r.a):el('span','sub','金額看官網原文'));li.appendChild(m);if(r.o)li.appendChild(el('span','sub',r.o));ul.appendChild(li)});sb.appendChild(ul);
var mo=el('a','minesm','看跟你身分有關的全部補助 ›');mo.href='subsidy/';sb.appendChild(mo);sb.appendChild(el('p','sub','金額照各機關官網原文；能不能領、領多少以申請時機關審核為準。'));sb.hidden=false;return 1}
function draw(){var b=w.querySelector('.minel');b.textContent='';var sn=subs();var n=0,SN={};function nw(x){if(SN[x.u])return false;SN[x.u]=1;return true}T.forEach(function(t){var rs=((MJ.res||{})[t]||[]).filter(nw),ns=((MJ.news||{})[t]||[]).filter(nw);if(!rs.length&&!ns.length)return;
var dt=el('details','mineg');if(!n)dt.open=true;n++;var sm=el('summary',null,t);sm.appendChild(el('span','sub','　'+[rs.length?rs.length+' 項可以用的資源':'',ns.length?ns.length+' 則縣府動態':''].filter(Boolean).join('・')));dt.appendChild(sm);var nt=(MJ.note||{})[t];if(nt)dt.appendChild(el('p','khp',nt));
if(rs.length){dt.appendChild(el('p','minet','可以申請或使用的'));var ul=el('ul','miner');rs.forEach(function(r){var li=el('li');var h=el('b');h.appendChild(ln(r.u,r.n));li.appendChild(h);if(r.o)li.appendChild(el('span','sub','　'+r.o));
if(r.w)li.appendChild(el('div',null,r.w));if(r.h)li.appendChild(el('div','sub','怎麼申請：'+r.h));ul.appendChild(li)});dt.appendChild(ul)}
if(!ns.length)dt.appendChild(el('p','sub','最近 60 天縣府文件裡，沒有標題直接提到這個身分的。'));if(ns.length){dt.appendChild(el('p','minet','縣府最近跟這個有關的事'));var ul2=el('ul','list');ns.forEach(function(x){var li=el('li');li.appendChild(el('span','d',x.d.slice(5).replace('-','/')+' '));li.appendChild(ln(x.u,x.t));li.appendChild(el('span','sub','（'+x.k+'，跟「'+x.w+'」有關）'));ul2.appendChild(li)});dt.appendChild(ul2)}
b.appendChild(dt)});w.hidden=!(n||sn);if(GO&&!w.hidden){GO=0;w.scrollIntoView({behavior:'smooth',block:'start'});var hh=w.querySelector('#mineh');if(hh)hh.focus({preventScroll:true})}}
if(MJ){draw();return}fetch(w.getAttribute('data-src')).then(function(r){return r.json()}).then(function(j){MJ=j;draw()}).catch(function(){w.hidden=true})}
function mark(s){var A2=rel(s);mine(s);var tl=d.querySelector('.idtl');if(tl){var on=!!(s&&!s.god);tl.textContent=on?'我的身分':'選身分';if(on)tl.parentNode.setAttribute('data-on','');else tl.parentNode.removeAttribute('data-on')}[].forEach.call(d.querySelectorAll('.mch button[data-tag]'),function(b){b.setAttribute('aria-pressed',(s&&!s.god&&(s.tags||[]).indexOf(b.getAttribute('data-tag'))>=0)?'true':'false')});[].forEach.call(d.querySelectorAll('.mineb'),function(x){x.remove()});[].forEach.call(d.querySelectorAll('.tile.mine'),function(x){x.classList.remove('mine')});
A2.forEach(function(a){var h=d.querySelector('section#'+a+' h2');if(h){var bd=d.createElement('span');bd.className='mineb';bd.textContent='跟你有關';h.appendChild(bd)}});
var tl=d.querySelector('#glance .tiles');if(tl){var ts=[].slice.call(tl.children);ts.sort(function(x,y){var i=A2.indexOf(x.getAttribute('data-k')),k=A2.indexOf(y.getAttribute('data-k'));return(i<0?99:i)-(k<0?99:k)});ts.forEach(function(t){if(A2.indexOf(t.getAttribute('data-k'))>=0)t.classList.add('mine');tl.appendChild(t)})}
var bar=d.querySelector('.idbar');if(!bar)return;bar.hidden=false;var t=bar.querySelector('.idt'),pk=bar.querySelector('.idpick');pk.textContent='';
if(!s||s.god){t.textContent='上帝視角：所有資訊都給你看';bar.querySelector('.idgo2').hidden=true;return}bar.querySelector('.idgo2').hidden=false;
t.textContent='你的身分：'+[s.age,s.sex,tg(s).filter(function(x){return x!==s.age}).join('、'),s.town].filter(Boolean).join('｜')+'。下面先列跟你有關的事；相關區塊：';
A2.forEach(function(a){if(!M[a])return;var l=d.createElement('a');l.href=M[a]+'/#'+a;l.textContent=N[a]||a;pk.appendChild(l)});if(!pk.children.length)t.textContent+='（目前都在下面）'}
function save(s){st=s;try{localStorage.setItem(K,JSON.stringify(s))}catch(x){}mark(s)}
var g=d.getElementById('idg');if(g){var last=null;function xb(o){var mb=d.querySelector('.mch .more');if(mb)mb.setAttribute('aria-expanded',o?'true':'false')}
function open(){last=d.activeElement;var T=(st&&!st.god)?(st.tags||[]):[];[].forEach.call(g.querySelectorAll('input[type=checkbox]'),function(x){x.checked=T.indexOf(x.value)>=0});g.hidden=false;xb(1);d.documentElement.style.overflow='hidden';var f1=g.querySelector('input');if(f1)f1.focus({preventScroll:true})}
function close(){g.hidden=true;xb(0);d.documentElement.style.overflow='';if(last&&last.focus)last.focus()}
var gx=g.querySelector('.idx');if(gx)gx.onclick=close;g.addEventListener('click',function(ev){if(ev.target===g)close()});
function val(n){var x=g.querySelector('input[name='+n+']:checked');return x?x.value:''}
g.querySelector('.idok').onclick=function(){var tags=[].map.call(g.querySelectorAll('input[name=situ]:checked'),function(x){return x.value}).concat([].map.call(g.querySelectorAll('input[name=job]:checked'),function(x){return x.value})),a=val('age'),tw=g.querySelector('select').value;if(a)tags.unshift(a);if(tw==='不住宜蘭')tags.push(tw);GO=1;close();save({v:2,god:false,age:a,sex:val('sex'),tags:tags,town:tw})};
g.querySelector('.idgod').onclick=function(){save({v:1,god:true});close()};
g.addEventListener('keydown',function(ev){if(ev.key==='Escape')close()});
var bar=d.querySelector('.idbar');if(bar){bar.querySelector('.idch').onclick=open;bar.querySelector('.idgo2').onclick=function(){save({v:1,god:true})}}
var mc=d.querySelector('.mch');if(mc){[].forEach.call(mc.querySelectorAll('button[data-tag]'),function(b){b.onclick=function(){var s=(st&&!st.god)?JSON.parse(JSON.stringify(st)):{v:2,god:false,age:'',sex:'',tags:[],town:''};s.v=2;s.god=false;s.tags=s.tags||[];var t=b.getAttribute('data-tag'),i=s.tags.indexOf(t);if(i<0)s.tags.push(t);else s.tags.splice(i,1);if(!s.tags.length&&!s.age&&!s.town)s={v:2,god:true};save(s)}});
var mb=mc.querySelector('.more');if(mb)mb.onclick=function(){if(g.hidden)open();else close()}}}
mark(st||{god:true})})();
(function(){var M={"house": "house", "buy": "house", "exam": "school", "major": "school", "school": "school", "leader": "gov", "trends": "data", "team": "gov", "finance": "money", "market": "house", "howbuy": "house", "work": "work", "impact": "money", "tender": "money", "speed": "gov", "policy": "gov", "foot": "gov", "promise": "gov", "media": "gov", "report": "gov", "council": "gov", "voice": "voice", "pop-change": "data", "numbers": "data", "fun": "data", "radar": "data", "about": "sources"},h=location.hash.slice(1),p=document.documentElement.getAttribute('data-page');
if(h&&M[h]&&M[h]!==p&&!document.getElementById(h)){location.replace((p==='home'?'':'../')+M[h]+'/#'+h)}})();
(function(){var d=document;[].forEach.call(d.querySelectorAll('main section .sb table'),function(t){if(t.id||t.closest('details')||t.closest('.trc'))return;var b=t.tBodies[0];if(!b)return;
var rs=[].slice.call(b.rows);if(rs.length<=7)return;function lab(){return '看全部 '+(rs.length-(b.rows[0]&&b.rows[0].querySelector('th')?1:0))+' 列'}
rs.forEach(function(r,i){if(i>=5)r.hidden=true});var bt=d.createElement('button');bt.type='button';bt.className='sbm tmore';bt.setAttribute('aria-expanded','false');bt.textContent=lab();
bt.onclick=function(){var o=bt.getAttribute('aria-expanded')==='true';rs.forEach(function(r,i){if(i>=5)r.hidden=o});bt.setAttribute('aria-expanded',o?'false':'true');bt.textContent=o?lab():'收起來'};
var w=t.closest('.tw')||t;w.parentNode.insertBefore(bt,w.nextSibling)})})();
(function(){var d=document,m=d.querySelector('.shm'),c=d.querySelector('.shc'),n=d.querySelector('.shn');if(!c)return;function say(t){if(m)m.textContent=t}c.addEventListener('click',function(){var u=(c.getAttribute('data-x')||'')+'\n'+c.getAttribute('data-u');function fb(){var i=d.createElement('input');i=d.createElement('textarea');i.value=u;i.rows=4;i.setAttribute('readonly','');i.style.cssText='width:100%;margin-top:6px';if(m){m.textContent='請長按下面的網址複製：';m.appendChild(i)}i.focus();i.select()}try{navigator.clipboard.writeText(u).then(function(){say('已複製說明和連結，直接貼到 LINE 群組或臉書就好。')},fb)}catch(x){fb()}});if(n&&navigator.share){n.hidden=false;n.addEventListener('click',function(){navigator.share({title:n.getAttribute('data-t'),text:n.getAttribute('data-x')||'',url:n.getAttribute('data-u')}).catch(function(){})})}})();

(function(){var d=document,h=d.documentElement,W=window,RM=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
d.addEventListener('touchstart',function(){},{passive:true});
var b=d.getElementById('bigbtn'),nav=d.getElementById('nav'),toc=d.getElementById('toc');
function fit(){h.classList.remove('tocmode');if(getComputedStyle(nav).display!=='none'&&nav.scrollWidth>nav.clientWidth+1)h.classList.add('tocmode')}
function scr(){[].forEach.call(d.querySelectorAll('.tw'),function(w){var o=w.clientWidth>0&&w.scrollWidth>w.clientWidth+1;w.classList.toggle('scr',o);
 if(o){w.tabIndex=0;w.setAttribute('role','region');if(!w.getAttribute('aria-label')){var p=w.previousElementSibling,l='';while(p&&!l){if(/^H[2-4]$/.test(p.tagName))l=p.textContent;p=p.previousElementSibling}
 if(!l){var s=w.closest&&w.closest('details');l=s?s.querySelector('summary').textContent:'表格'}w.setAttribute('aria-label',l+'，可左右滑動')}}
 else{w.removeAttribute('tabindex');w.removeAttribute('role')}})}
function set(v){h.classList.toggle('big',v);b.setAttribute('aria-pressed',v?'true':'false');try{localStorage.setItem('big',v?'1':'0')}catch(x){}fit();scr()}
try{if(localStorage.getItem('big')==='1')set(true)}catch(x){}
b.onclick=function(){set(!h.classList.contains('big'))};
fit();scr();var rz;W.addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){fit();scr()},120)});
if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){fit();scr()});
function sbSet(s,o){s.classList.toggle('clip',o);if(s._bt){s._bt.setAttribute('aria-expanded',o?'false':'true');s._bt.textContent=o?'展開全部':'收起來'}}
(function(){var H=W.innerHeight||800,lim=Math.max(420,Math.round(H*0.75));
function cut(s){var L=lim,k=s.querySelector('[data-clip-after]');if(k)L=Math.max(L,Math.ceil(k.getBoundingClientRect().bottom-s.getBoundingClientRect().top)+100);return L}
[].forEach.call(d.querySelectorAll('.sb'),function(s){var L=cut(s);if(s.scrollHeight<=L*1.35||s.querySelector('input[type=search],select'))return;s.style.setProperty('--clip',L+'px');
 if(s.querySelector('[data-clip-after]')){var rc=function(){s.style.setProperty('--clip',cut(s)+'px')};if(d.fonts&&d.fonts.ready)d.fonts.ready.then(rc);W.addEventListener('load',rc)}
 var bt=d.createElement('button');bt.type='button';bt.className='sbm';s._bt=bt;
 bt.onclick=function(){var o=!s.classList.contains('clip');sbSet(s,o);if(o)s.parentNode.scrollIntoView({block:'start'});scr()};
 s.parentNode.insertBefore(bt,s.nextSibling);sbSet(s,true)})})();
function openTo(id){var el=id&&d.getElementById(id),s=el&&el.closest&&el.closest('.sb.clip');if(s)sbSet(s,false)}
openTo(location.hash.slice(1));W.addEventListener('hashchange',function(){openTo(location.hash.slice(1))});
d.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a[href^="#"]');if(a)openTo(a.getAttribute('href').slice(1))},true);
d.addEventListener('focusin',function(ev){var s=ev.target.closest&&ev.target.closest('.sb.clip');if(!s)return;var kb=true;try{kb=ev.target.matches(':focus-visible')}catch(e){}if(kb)sbSet(s,false)});/* 12/04 滑鼠點收合區塊裡的按鈕不展開（不然按鈕被推走、點不到），只有鍵盤 Tab 進來才展開 */
d.addEventListener('toggle',function(ev){if(ev.target!==toc)scr()},true);
function closeToc(){if(toc.open)toc.open=false}
var dds=[].slice.call(d.querySelectorAll('.dd'));dds.forEach(function(x){x.addEventListener('toggle',function(){if(x.open)dds.forEach(function(y){if(y!==x)y.open=false})})});
d.addEventListener('click',function(ev){dds.forEach(function(x){if(x.open&&(!x.contains(ev.target)||(ev.target.closest&&ev.target.closest('.ddp a'))))x.open=false})});
d.addEventListener('keydown',function(ev){if(ev.key==='Escape')dds.forEach(function(x){if(x.open){x.open=false;x.querySelector('summary').focus()}})});
toc.addEventListener('click',function(ev){if(ev.target.closest&&ev.target.closest('.tocp a'))closeToc()});
d.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&toc.open){closeToc();toc.querySelector('summary').focus()}});
d.addEventListener('click',function(ev){if(toc.open&&!toc.contains(ev.target))closeToc()});
toc.addEventListener('focusout',function(ev){if(toc.open&&ev.relatedTarget&&!toc.contains(ev.relatedTarget))closeToc()});
var po=[];W.addEventListener('beforeprint',function(){po=[].filter.call(d.querySelectorAll('main details:not([open])'),function(x){x.open=true;return true})});
W.addEventListener('afterprint',function(){po.forEach(function(x){x.open=false});po=[]});
var links={},cur='';
[].forEach.call(d.querySelectorAll('#nav a,#toc a'),function(a){var r=a.getAttribute('href')||'';if(r.charAt(0)!=='#')return;var k=r.slice(1);(links[k]=links[k]||[]).push(a)});
function clearCur(){cur='';[].forEach.call(d.querySelectorAll('#nav a[aria-current=location],#toc a[aria-current=location]'),function(a){a.removeAttribute('aria-current')})}
var g=d.querySelector('.gnav'),gl=d.getElementById('glance');
function onS(){g.classList.toggle('stuck',W.scrollY>8);if(cur&&gl&&W.scrollY<gl.offsetTop-120)clearCur()}
W.addEventListener('scroll',onS,{passive:true});onS();
function count(t){if(RM||t.getAttribute('data-c'))return;t.setAttribute('data-c','1');[].forEach.call(t.querySelectorAll('.tv b'),run)}
function run(v){var src=v.textContent,re=/\d[\d,]*(?:\.\d+)?/g;if(!/\d/.test(src))return;var t0=0,D=600;
 v.style.minWidth=v.offsetWidth+'px';var sr=d.createElement('span');sr.className='vh';sr.textContent=src;v.parentNode.insertBefore(sr,v);v.setAttribute('aria-hidden','true');
 function f(m,p){var q=m.split('.'),dec=q[1]?q[1].length:0,s=(parseFloat(m.replace(/,/g,''))*p).toFixed(dec);if(m.indexOf(',')>-1){var r=s.split('.');r[0]=r[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');s=r.join('.')}return s}
 function st(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/D),p=1-Math.pow(1-k,5);
  if(k<1){v.textContent=src.replace(re,function(m){return f(m,p)});requestAnimationFrame(st)}
  else{v.textContent=src;v.style.minWidth='';v.removeAttribute('aria-hidden');if(sr.parentNode)sr.parentNode.removeChild(sr)}}
 requestAnimationFrame(st)}
if(!('IntersectionObserver' in W)){return}
var spy=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;var id=en.target.id,L=links[id];if(!L||id===cur)return;
 clearCur();cur=id;L.forEach(function(a){a.setAttribute('aria-current','location')});
 var a=L[0];if(nav.contains(a)&&getComputedStyle(nav).display!=='none'){var x=a.offsetLeft-(nav.clientWidth-a.offsetWidth)/2;try{nav.scrollTo({left:x,behavior:RM?'auto':'smooth'})}catch(e){nav.scrollLeft=x}}})},{rootMargin:'-35% 0px -60% 0px'});
[].forEach.call(d.querySelectorAll('section[id]'),function(s){spy.observe(s)});
var vh=W.innerHeight||800;
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;var el=en.target;el.classList.add('in');io.unobserve(el);
 if(el.classList.contains('tile')){count(el);el.addEventListener('transitionend',function z(ev){if(ev.target!==el||ev.pseudoElement||ev.propertyName!=='opacity')return;
  el.classList.remove('rv','in');el.style.transitionDelay='';el.removeEventListener('transitionend',z)})}})},{rootMargin:'0px 0px -8% 0px',threshold:0});
[].forEach.call(d.querySelectorAll('.tile'),function(t,i){if(RM||t.getBoundingClientRect().top<vh*0.92){count(t)}else{t.classList.add('rv');t.style.transitionDelay=(i%2)*60+'ms';io.observe(t)}});
if(RM)return;
function hb(x){[].forEach.call(x.querySelectorAll('.hbar'),function(y,j){y.style.transitionDelay=Math.min(j*20,80)+40+'ms'})}
[].forEach.call(d.querySelectorAll('main section'),function(s){var r=s.getBoundingClientRect();if(r.top<vh*0.92)return;
 if(r.height>vh*1.5){[].forEach.call(s.querySelectorAll(':scope>h2,:scope>p.simple,.hbars'),function(x){x.classList.add('rv');hb(x);io.observe(x)})}
 else{s.classList.add('rv');hb(s);io.observe(s)}});
})();
(function(){var f=document.getElementById('fix'),m=document.getElementById('fixmsg'),t0=Date.now();if(!f)return;f.hidden=false;
f.onsubmit=function(ev){ev.preventDefault();if(!window.fetch){m.textContent='這個瀏覽器沒辦法直接送出，請到下面的 GitHub 回報。';return}m.textContent='送出中…';
fetch("https://yilan.zengzhisui.com/api/fix",{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({where:f.where.value,what:f.what.value,hp:f.hp.value,ms:Date.now()-t0})})
.then(function(r){return r.json()}).then(function(j){if(j.ok){m.textContent='收到了，謝謝！我們核對後會修正。';f.reset()}else{m.textContent=j.msg||'沒有送出，請稍後再試。'}})
.catch(function(){m.textContent='現在連不上回報系統，請稍後再試，或到 GitHub 回報。'})};
})();

(function(){var d=document,q=d.getElementById('qk');if(!q)return;var b=q.querySelector('.qkb'),p=q.querySelector('.qkp'),x=q.querySelector('.qkx');
function op(o){p.hidden=!o;b.setAttribute('aria-expanded',o?'true':'false');if(o){var a=p.querySelector('a');a&&a.focus({preventScroll:true})}}
b.addEventListener('click',function(ev){ev.stopPropagation();op(p.hidden)});x.addEventListener('click',function(){op(false);b.focus()});
d.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&!p.hidden){op(false);b.focus()}});
d.addEventListener('click',function(ev){if(!p.hidden&&!q.contains(ev.target))op(false)});
p.addEventListener('click',function(ev){if(ev.target.closest('a[href*="#"]'))setTimeout(function(){op(false)},0)});
function tf(t){return t&&t.matches&&t.matches('input:not([type=button]):not([type=submit]):not([type=checkbox]):not([type=radio]),textarea,select,[contenteditable=true]')}
d.addEventListener('focusin',function(ev){if(tf(ev.target))q.classList.add('off')});d.addEventListener('focusout',function(ev){if(tf(ev.target))q.classList.remove('off')});
var api=q.getAttribute('data-api'),s=d.getElementById('pres'),tm=0;if(!api||!s||!window.fetch)return;
function ping(){if(d.visibilityState!=='visible')return;fetch(api+'presence',{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){
var n=j&&j.ok?(j.ns!=null?j.ns:j.n)|0:0,td=j&&j.ok?j.today|0:0;/* 12/03 使用者回饋「至少 30～50 個以上再看、人數不要忽大忽小」：不放模擬人數；真實人數滿 30 才顯示（5 分鐘平均，不會跳），不到就改顯示今天來過幾人（也要滿 30） */if(n>=30){s.textContent='｜現在 '+n+' 人在看';s.hidden=false}else if(td>=30){s.textContent='｜今天 '+td+' 人來看過';s.hidden=false}else s.hidden=true}).catch(function(){s.hidden=true})}
ping();tm=setInterval(ping,30000);d.addEventListener('visibilitychange',function(){if(d.visibilityState==='visible')ping()})})();
(function(){var d=document,b=d.querySelector('.hban'),A="https://yilan.zengzhisui.com/api/";if(!b||!A||!window.fetch)return;
var TW=["宜蘭市", "羅東鎮", "蘇澳鎮", "頭城鎮", "礁溪鄉", "壯圍鄉", "員山鄉", "冬山鄉", "五結鄉", "三星鄉", "大同鄉", "南澳鄉"],J=null,cur='',lay=null,line=null,pan=null,sun=b.querySelector('.hart circle');
function st(t,dy){if(typeof t!=='string'||!t||(dy!==0&&dy!==1))return null;if(t.indexOf('雪')>=0)return null;if(t.indexOf('雷')>=0)return'storm';if(t.indexOf('大雨')>=0||t.indexOf('豪雨')>=0)return'heavy';if(t.indexOf('雨')>=0)return'rain';if(t.indexOf('霧')>=0)return'fog';if(t.charAt(0)==='晴')return dy===1?'sun':'night';if(t.slice(0,2)==='多雲')return'cloud';if(t.charAt(0)==='陰')return'overcast';return null}
function fresh(u,n){return typeof u==='number'&&isFinite(u)&&typeof n==='number'&&isFinite(n)&&n-u*1000<=5400000&&u*1000-n<=600000}
window.__wx={st:st,fresh:fresh};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
var C='<path id=wxc d="M0 50a22 22 0 0 1 20-28a32 32 0 0 1 58-12a26 26 0 0 1 48 10a20 20 0 0 1 14 30z" style="fill:var(--wxc);stroke:var(--wxl)" stroke-width="2.5" stroke-linejoin="round"/>';
function cl(x,y,s,k){return'<g class="wa '+k+'"><use href="#wxc" transform="translate('+x+' '+y+') scale('+s+')"/></g>'}
function rain(w,h,k,o){return'<pattern id=wxr'+k+' width="'+w+'" height="'+h+'" patternUnits="userSpaceOnUse"><path d="M'+(w*.3)+' 4l-6 16M'+(w*.85)+' '+(h*.55)+'l-6 16" style="stroke:var(--wxr)" stroke-width="2.2" stroke-linecap="round"/></pattern>'+'|<rect class="'+k+'" x="840" y="-140" width="820" height="480" fill="url(#wxr'+k+')" opacity="'+o+'"/>'}
function svg(s,dy){var df=C+'<linearGradient id=wxg gradientUnits="userSpaceOnUse" x1="780" x2="1080" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id=wxk maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="360"><rect width="1600" height="360" fill="url(#wxg)"/></mask>',
g='',tint=0,top='';
if(s==='sun'){top='<circle class="wa wp" cx="1400" cy="150" r="40" fill="none" style="stroke:var(--sun)" stroke-width="3" opacity=".5"/><g class="wa ws" style="stroke:var(--sun)" stroke-width="3" stroke-linecap="round" opacity=".75"><path d="M1400 104v-12M1400 196v12M1354 150h-12M1446 150h12M1367 117l-8-8M1433 183l8 8M1433 117l8-8M1367 183l-8 8"/></g>'}
if(s==='night'||(!dy&&(s==='cloud'||s==='overcast'))){df+='<mask id=wxo><rect width="1600" height="360" fill="#fff"/><circle cx="1463" cy="166" r="19" fill="#000"/></mask>';top+='<circle cx="1450" cy="174" r="22" style="fill:var(--wxm)" mask="url(#wxo)" opacity="'+(s==='night'?1:.7)+'"/>';
if(s==='night')top+='<g style="fill:var(--wxm)"><circle class="wa wt" cx="1555" cy="168" r="3"/><circle class="wa wt" cx="1515" cy="212" r="2.5"/><circle class="wa wt" cx="1180" cy="70" r="2.4"/></g>'}
if(s==='cloud')top+=cl(1000,70,.9,'d1 c2')+cl(1415,166,.95,'d2');
if(s==='overcast'){tint=.42;top+=cl(990,74,1.05,'d1 c2')+cl(1372,160,1.3,'d2')}
if(s==='fog'){tint=.2;top+='<g fill="none" style="stroke:var(--wxf)" stroke-width="7" stroke-linecap="round"><path class="wa wf" d="M1000 168H1240M1300 168H1570" opacity=".45"/><path class="wa wf" d="M1060 198H1300M1360 198H1590" opacity=".45"/><path class="wa wf" d="M980 228H1480" opacity=".45"/></g>'}
if(s==='rain'||s==='heavy'||s==='storm'){tint=s==='rain'?.4:.55;var r=s==='heavy'?rain(30,82,'wh',.65):rain(44,120,'wr',s==='storm'?.75:.6),p=r.split('|');df+=p[0];g+=p[1];
top+=cl(1040,50,1.05,'d1 c2')+cl(1400,166,1.1,'d2');
if(s==='storm')top+='<path class="wz" d="M1482 224l-24 46h20l-28 56" fill="none" style="stroke:var(--sun)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>'}
var n=dy?0:(s==='night'?.28:.22);
return'<svg class=hwxs viewBox="0 0 1600 360" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false"><defs>'+df+'</defs><g mask="url(#wxk)">'+
(tint?'<rect width="1600" height="232" style="fill:var(--wxg)" opacity="'+tint+'"/><rect y="232" width="1600" height="128" style="fill:var(--wxg)" opacity="'+(tint*.5)+'"/>':'')+(n?'<rect width="1600" height="232" style="fill:var(--wxn)" opacity="'+n+'"/><rect y="232" width="1600" height="128" style="fill:var(--wxn)" opacity="'+(n*.5)+'"/>':'')+'</g>'+
(g?'<g mask="url(#wxk)"><svg x="0" y="0" width="1600" height="300" overflow="hidden">'+g+'</svg></g>':'')+top+'</svg>'}
function sunv(s,dy){return !s?1:(!dy||s==='rain'||s==='heavy'||s==='storm')?0:s==='fog'?.35:s==='overcast'?.75:1}
function clear(){if(lay){lay.remove();lay=null}if(line){line.remove();line=null}if(pan){pan.remove();pan=null}if(sun)sun.style.opacity=''}
function town(){var t='';try{var g=JSON.parse(localStorage.getItem('yb_gps')||'null');if(g&&typeof g.town==='string'&&typeof g.t==='number'&&Date.now()-g.t<2592000000)t=g.town;if(!t){var hm=JSON.parse(localStorage.getItem('yb_home')||'null');if(hm&&typeof hm.town==='string')t=hm.town}if(!t){var q=JSON.parse(localStorage.getItem('yl_id')||'{}');t=(q&&q.town)||''}}catch(x){}return t}
function inr(x,y,r){var c=false;for(var i=0,j=r.length-1;i<r.length;j=i++){var a=r[i],e=r[j];if((a[1]>y)!==(e[1]>y)&&x<(e[0]-a[0])*(y-a[1])/(e[1]-a[1])+a[0])c=!c}return c}
function inp(x,y,g){var P=g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[];for(var k=0;k<P.length;k++){if(inr(x,y,P[k][0])){var h=false;for(var m=1;m<P[k].length;m++)if(inr(x,y,P[k][m]))h=true;if(!h)return true}}return false}
function gps(msg){if(!navigator.geolocation){msg.textContent='這個瀏覽器拿不到位置，請直接選鄉鎮。';return}msg.textContent='取得位置中…';
navigator.geolocation.getCurrentPosition(function(p){var lk=d.querySelector('link[href*="board.css"]'),u;try{u=new URL('geo/village.geojson',lk?lk.href:location.href.replace(/[^/]*$/,'')+'assets/')}catch(x){msg.textContent='找不到鄉鎮資料，請直接選鄉鎮。';return}
fetch(u.href).then(function(r){return r.json()}).then(function(g){var x=p.coords.longitude,y=p.coords.latitude,t='';for(var i=0;i<g.features.length;i++){if(inp(x,y,g.features[i].geometry)){var q=g.features[i].properties||{};t=q.town||q.TOWNNAME||'';var v=q.vill||q.VILLNAME||'';break}}
if(!t||!J||!J.towns[t]){msg.textContent='你現在的位置不在宜蘭縣內，請直接選鄉鎮。';return}try{localStorage.setItem('yb_gps',JSON.stringify({town:t,vill:v,t:Date.now()}))}catch(x){}cur=t;msg.textContent='';pan.hidden=true;draw();var b2=line&&line.querySelector('.hwt');if(b2)b2.focus()}).catch(function(){msg.textContent='找不到鄉鎮資料，請直接選鄉鎮。'})},
function(){msg.textContent='沒拿到位置（沒有同意或訊號不好），請直接選鄉鎮。'},{enableHighAccuracy:false,timeout:12000,maximumAge:600000})}
function draw(){if(!J||!fresh(J.updated,Date.now())){clear();return}var w=J.towns[cur];if(!w||typeof w.temp!=='number'||!isFinite(w.temp)){clear();return}
var s=st(w.wx,w.is_day),tx=typeof w.wx==='string'?w.wx:'';if(lay){lay.remove();lay=null}
if(s){var h=d.createElement('div');h.innerHTML=svg(s,w.is_day);lay=h.firstChild;var a=b.querySelector('.hart');b.insertBefore(lay,a?a.nextSibling:b.firstChild);if(d.hidden)lay.classList.add('wxp')}
if(sun)sun.style.opacity=String(sunv(s,w.is_day));
var bt=b.querySelector('.hbt');if(!bt)return;if(!line){line=d.createElement('p');line.className='hwx';bt.insertBefore(line,bt.firstChild)}
line.innerHTML='<button type=button class=hwt aria-expanded="'+(pan&&!pan.hidden?'true':'false')+'" aria-label="'+esc(cur)+'，換鄉鎮看天氣">'+esc(cur)+'</button> 現在 '+Math.round(w.temp)+'°C'+(tx?' '+esc(tx):'');
line.querySelector('.hwt').onclick=toggle}
function toggle(){if(!pan){pan=d.createElement('div');pan.className='hwp';pan.id='hwp';pan.hidden=true;pan.setAttribute('role','group');pan.setAttribute('aria-label','選鄉鎮看天氣');
pan.innerHTML='<p>看哪裡的天氣？</p><p class=hwl><button type=button class=hwgps>📍 用我現在的位置</button><span class=hwm role=status></span></p><div class=hwg>'+TW.map(function(t){return'<button type=button data-t="'+esc(t)+'">'+esc(t)+'</button>'}).join('')+'</div><button type=button class=hwq>收起</button>';
b.parentNode.insertBefore(pan,b.nextSibling);
[].forEach.call(pan.querySelectorAll('.hwg button'),function(x){x.onclick=function(){cur=x.getAttribute('data-t');pan.hidden=true;draw();var t=line&&line.querySelector('.hwt');if(t)t.focus()}});
pan.querySelector('.hwgps').onclick=function(){gps(pan.querySelector('.hwm'))};
pan.querySelector('.hwq').onclick=function(){pan.hidden=true;draw();var t=line&&line.querySelector('.hwt');if(t)t.focus()}}
pan.hidden=!pan.hidden;[].forEach.call(pan.querySelectorAll('.hwg button'),function(x){x.setAttribute('aria-pressed',x.getAttribute('data-t')===cur?'true':'false')});
var t=line&&line.querySelector('.hwt');if(t)t.setAttribute('aria-expanded',pan.hidden?'false':'true')}
function load(){fetch(A+'weather',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){if(!j||!j.ok||!j.towns)return;J=j;if(!cur||!J.towns[cur]){var t=town();cur=J.towns[t]?t:'宜蘭市'}draw()}).catch(function(){})}
d.addEventListener('visibilitychange',function(){if(lay)lay.classList.toggle('wxp',d.hidden);if(!d.hidden)draw()});
load();setInterval(function(){if(!d.hidden)load()},600000)})();

(function(){var d=document,K='yl_vip',A="https://yilan.zengzhisui.com/api/",cs=d.currentScript,B=(cs&&cs.src||'').replace(/assets\/board\.js.*$/,'')||'./',TU="M 196 640 C 199 639 206.2 637 214 634 C 221.8 631 232.3 627.3 243 622 C 253.7 616.7 264.2 611 278 602 C 291.8 593 310 578.8 326 568 C 342 557.2 358 545.8 374 537 C 390 528.2 406.3 522.5 422 515 C 437.7 507.5 452 499.5 468 492 C 484 484.5 509.7 473.7 518 470 C 522.7 472 536.7 476.5 546 482 C 555.3 487.5 564 495 574 503 C 584 511 595.3 521 606 530 C 616.7 539 628.3 547.8 638 557 C 647.7 566.2 655.7 577.2 664 585 C 672.3 592.8 680.7 603.5 688 604 C 695.3 604.5 701 593.5 708 588 C 715 582.5 722.7 575.7 730 571 C 737.3 566.3 745.3 563.7 752 560 C 758.7 556.3 767 550.8 770 549 C 771.8 550.5 777.8 553.2 781 558 C 784.2 562.8 786.7 570 789 578 C 791.3 586 793.3 595.7 795 606 C 796.7 616.3 798.3 634.3 799 640";
function get(){try{var v=JSON.parse(localStorage.getItem(K)||'null');if(v&&typeof v.tok!=='string'){localStorage.removeItem(K);return null}return v}catch(x){return null}}
function el(t,c,tx){var e=d.createElement(t);if(c)e.className=c;if(tx)e.textContent=tx;return e}
function hi(j,force){if(!j||!j.name||!j.label)return;try{if(!force&&sessionStorage.getItem(K))return;sessionStorage.setItem(K,'1')}catch(x){}
var old=d.querySelector('.vipw');if(old)old.remove();var last=d.activeElement;
var w=el('div','vipw');w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-labelledby','vipnm');
for(var i=0;i<18;i++){var s=el('span','vipsp');s.style.setProperty('--x',(4+Math.random()*92)+'%');s.style.setProperty('--y',(6+Math.random()*86)+'%');s.style.setProperty('--s',(3+Math.random()*5).toFixed(1)+'px');s.style.setProperty('--d',(2.4+Math.random()*2.4).toFixed(2)+'s');s.style.setProperty('--w',(.4+Math.random()*2.6).toFixed(2)+'s');w.appendChild(s)}
for(var k=0;k<14;k++){var b=el('span','vipbu'),a=k/14*Math.PI*2,r=110+Math.random()*90;b.style.setProperty('--bx',(Math.cos(a)*r).toFixed(0)+'px');b.style.setProperty('--by',(Math.sin(a)*r*.8).toFixed(0)+'px');w.appendChild(b)}
var c=el('div','vipc'),ns='http://www.w3.org/2000/svg',sv=d.createElementNS(ns,'svg');sv.setAttribute('viewBox','80 180 880 520');sv.setAttribute('class','vipm');sv.setAttribute('aria-hidden','true');
function pth(dd,cl,sw,tf){var p=d.createElementNS(ns,'path');p.setAttribute('d',dd);p.setAttribute('pathLength','1');p.setAttribute('stroke-width',sw);if(cl)p.setAttribute('class',cl);if(tf)p.setAttribute('transform',tf);sv.appendChild(p)}
pth('M100 640H924','h','30');pth(TU,'','30','translate(470 640) scale(1.22) translate(-498 -640)');var ci=d.createElementNS(ns,'circle');ci.setAttribute('cx','800');ci.setAttribute('cy','300');ci.setAttribute('r','80');ci.setAttribute('pathLength','1');ci.setAttribute('stroke-width','28');sv.appendChild(ci);
c.appendChild(sv);c.appendChild(el('p','vipk','宜蘭監控台・歡迎蒞臨'));var h=el('h2','vipn2'),nm=el('span','',j.name);h.id='vipnm';h.appendChild(nm);c.appendChild(h);
c.appendChild(el('p','vipt',j.label+'，您好'));c.appendChild(el('span','vipl'));
c.appendChild(el('p','vipp',(j.label.indexOf('當選人')>=0?'就職前，':'')+'議會、縣府施政、縣民回報都整理好了。也歡迎在首頁「到此一遊」留下您的自拍或打卡，鄉親都看得到。'));
var bs=el('div','vipb'),go=el('a','','📍 到此一遊：留下自拍');go.href=B+'vip/';var no=el('button','','進站看看');no.type='button';bs.appendChild(go);bs.appendChild(no);c.appendChild(bs);w.appendChild(c);d.body.appendChild(w);
var done=0,hold=0;function bye(){if(done)return;done=1;w.classList.add('out');setTimeout(function(){w.remove();if(last&&last.focus)try{last.focus()}catch(x){}},360);d.removeEventListener('keydown',kd)}
function kd(e){if(e.key==='Escape')bye();else if(e.key==='Tab'){hold=1;var f=[go,no],ix=f.indexOf(d.activeElement);if(e.shiftKey&&ix<=0){e.preventDefault();no.focus()}else if(!e.shiftKey&&ix===1){e.preventDefault();go.focus()}}}
no.addEventListener('click',bye);w.addEventListener('click',function(e){if(e.target===w)bye()});w.addEventListener('pointerenter',function(){hold=1});d.addEventListener('keydown',kd);
setTimeout(function(){try{no.focus({preventScroll:true})}catch(x){}},60);setTimeout(function(){if(!hold)bye()},9000)}
window.ylVipHi=hi;
var v=get();if(v&&A){var seen=0;try{seen=!!sessionStorage.getItem(K)}catch(x){}if(!seen)fetch(A+'vip_me',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({tok:v.tok})}).then(function(r){return r.json()}).then(function(j){if(j.ok)hi(j,false);else if(j.login){try{localStorage.removeItem(K)}catch(x){}}}).catch(function(){})}})();

(function(){var w=document.querySelector('.hboat');if(!w)return;var s=w.querySelector('.hbs'),q=w.querySelector('.hbq'),tm=0,dk=false,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(innerWidth<901){document.body.appendChild(q);q.classList.add('hbqm')}
function ss(v){try{if(v)sessionStorage.setItem('yb_boat_no','1');return sessionStorage.getItem('yb_boat_no')}catch(x){return null}}
var F=[{"n":"白腹鯖","sp":true,"d":"背上有藍綠色的波浪紋。宜蘭的南方澳漁港以鯖魚出名，港邊還有鯖魚節。","svg":"\u003csvg viewBox=\"0 0 64 36\" aria-hidden=\"true\" focusable=\"false\">\u003cpath d=\"M8 18C16 6 38 5 50 18C38 31 16 30 8 18Z\" fill=\"#cfe0e6\" stroke=\"#1f3b4d\" stroke-width=\"1.6\"/>\u003cpath d=\"M49 18L61 8L58 18L61 28Z\" fill=\"#4a7f96\" stroke=\"#1f3b4d\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\u003ccircle cx=\"17\" cy=\"16\" r=\"2.2\" fill=\"#1f3b4d\"/>\u003cpath d=\"M15 12q3-3 6 0t6 0 6 0 6 0\" fill=\"none\" stroke=\"#2f6b80\" stroke-width=\"1.6\"/>\u003c/svg>"},{"n":"鬼頭刀","sp":true,"d":"額頭又高又方、身體金綠色，游得很快會跳出水面。南方澳是台灣主要的鬼頭刀漁港之一，正式名字叫鱰魚。","svg":"\u003csvg viewBox=\"0 0 64 36\" aria-hidden=\"true\" focusable=\"false\">\u003cpath d=\"M8 18C16 6 38 5 50 18C38 31 16 30 8 18Z\" fill=\"#a8c24e\" stroke=\"#1f3b4d\" stroke-width=\"1.6\"/>\u003cpath d=\"M49 18L61 8L58 18L61 28Z\" fill=\"#3f8f9e\" stroke=\"#1f3b4d\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\u003ccircle cx=\"17\" cy=\"16\" r=\"2.2\" fill=\"#1f3b4d\"/>\u003cpath d=\"M10 12Q12 5 20 6Q34 4 48 13\" fill=\"none\" stroke=\"#3f8f9e\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\u003ccircle cx=\"28\" cy=\"19\" r=\"1.3\" fill=\"#3f8f9e\"/>\u003ccircle cx=\"36\" cy=\"16\" r=\"1.1\" fill=\"#3f8f9e\"/>\u003c/svg>"},{"n":"正鰹","sp":true,"d":"大家叫牠煙仔，肚子上有幾條深色直紋，是柴魚的原料。宜蘭外海到了季節就有漁船出海捕。","svg":"\u003csvg viewBox=\"0 0 64 36\" aria-hidden=\"true\" focusable=\"false\">\u003cpath d=\"M8 18C16 6 38 5 50 18C38 31 16 30 8 18Z\" fill=\"#5f7790\" stroke=\"#1f3b4d\" stroke-width=\"1.6\"/>\u003cpath d=\"M49 18L61 8L58 18L61 28Z\" fill=\"#3b4d60\" stroke=\"#1f3b4d\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\u003ccircle cx=\"17\" cy=\"16\" r=\"2.2\" fill=\"#1f3b4d\"/>\u003cpath d=\"M18 21q12 3 28 0M20 24q10 2 22 0\" fill=\"none\" stroke=\"#2b3b4c\" stroke-width=\"1.4\"/>\u003c/svg>"},{"n":"黑鯛","d":"常躲在堤防、礁石和消波塊邊，嘴巴很有力，連貝殼、螃蟹都咬得碎，是宜蘭磯釣常見的魚。","svg":"\u003csvg viewBox=\"0 0 64 36\" aria-hidden=\"true\" focusable=\"false\">\u003cpath d=\"M8 18C16 6 38 5 50 18C38 31 16 30 8 18Z\" fill=\"#59646d\" stroke=\"#1f3b4d\" stroke-width=\"1.6\"/>\u003cpath d=\"M49 18L61 8L58 18L61 28Z\" fill=\"#3f474e\" stroke=\"#1f3b4d\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\u003ccircle cx=\"17\" cy=\"16\" r=\"2.2\" fill=\"#1f3b4d\"/>\u003c/svg>"},{"n":"臭肚魚","d":"背鰭和臀鰭的硬棘有毒，被刺到會非常痛。拿牠要用毛巾或魚夾，別徒手抓。","svg":"\u003csvg viewBox=\"0 0 64 36\" aria-hidden=\"true\" focusable=\"false\">\u003cpath d=\"M8 18C16 6 38 5 50 18C38 31 16 30 8 18Z\" fill=\"#a8a266\" stroke=\"#1f3b4d\" stroke-width=\"1.6\"/>\u003cpath d=\"M49 18L61 8L58 18L61 28Z\" fill=\"#8a8550\" stroke=\"#1f3b4d\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\u003ccircle cx=\"17\" cy=\"16\" r=\"2.2\" fill=\"#1f3b4d\"/>\u003cpath d=\"M20 9l2-5 2 4 2-5 2 4 2-5 2 5\" fill=\"none\" stroke=\"#1f3b4d\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\u003c/svg>"},{"n":"花身雞魚","d":"身上有黑色弧形條紋，離水時會「咕咕」叫，所以被叫作雞魚。","svg":"\u003csvg viewBox=\"0 0 64 36\" aria-hidden=\"true\" focusable=\"false\">\u003cpath d=\"M8 18C16 6 38 5 50 18C38 31 16 30 8 18Z\" fill=\"#e6e2d3\" stroke=\"#1f3b4d\" stroke-width=\"1.6\"/>\u003cpath d=\"M49 18L61 8L58 18L61 28Z\" fill=\"#c9c4b0\" stroke=\"#1f3b4d\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\u003ccircle cx=\"17\" cy=\"16\" r=\"2.2\" fill=\"#1f3b4d\"/>\u003cpath d=\"M14 13q12-4 30 1M13 18q14-3 33 0M14 23q12 3 30-1\" fill=\"none\" stroke=\"#3a3a3a\" stroke-width=\"1.4\"/>\u003c/svg>"},{"n":"白帶魚","d":"身體細長、銀亮像一條帶子，牙齒很尖，取鉤時要小心，常在夜裡釣到。","svg":"\u003csvg viewBox=\"0 0 64 36\" aria-hidden=\"true\" focusable=\"false\">\u003cpath d=\"M3 18C14 12 46 12 58 16L62 18L58 20C46 24 14 24 3 18Z\" fill=\"#dfe6ea\" stroke=\"#1f3b4d\" stroke-width=\"1.5\"/>\u003ccircle cx=\"10\" cy=\"17\" r=\"1.6\" fill=\"#1f3b4d\"/>\u003c/svg>"},{"n":"竹莢魚","d":"身體側邊有一排硬硬的稜鱗，摸起來刺刺的，常常一大群一起游。","svg":"\u003csvg viewBox=\"0 0 64 36\" aria-hidden=\"true\" focusable=\"false\">\u003cpath d=\"M8 18C16 6 38 5 50 18C38 31 16 30 8 18Z\" fill=\"#c9d6db\" stroke=\"#1f3b4d\" stroke-width=\"1.6\"/>\u003cpath d=\"M49 18L61 8L58 18L61 28Z\" fill=\"#9fb2ba\" stroke=\"#1f3b4d\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\u003ccircle cx=\"17\" cy=\"16\" r=\"2.2\" fill=\"#1f3b4d\"/>\u003cpath d=\"M20 19q12-4 28-1\" fill=\"none\" stroke=\"#1f3b4d\" stroke-width=\"1.2\" stroke-dasharray=\"2 1.5\"/>\u003c/svg>"},{"n":"石狗公","d":"長得像一塊石頭，躲在礁石縫裡等獵物，鰭上的硬棘有毒，要小心拿。","svg":"\u003csvg viewBox=\"0 0 64 36\" aria-hidden=\"true\" focusable=\"false\">\u003cpath d=\"M8 18C16 6 38 5 50 18C38 31 16 30 8 18Z\" fill=\"#b07a5a\" stroke=\"#1f3b4d\" stroke-width=\"1.6\"/>\u003cpath d=\"M49 18L61 8L58 18L61 28Z\" fill=\"#8d5f44\" stroke=\"#1f3b4d\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\u003ccircle cx=\"17\" cy=\"16\" r=\"2.2\" fill=\"#1f3b4d\"/>\u003ccircle cx=\"28\" cy=\"15\" r=\"2\" fill=\"#7a4e36\"/>\u003ccircle cx=\"36\" cy=\"21\" r=\"1.6\" fill=\"#7a4e36\"/>\u003cpath d=\"M22 9l3-4 2 4 3-4 2 4\" fill=\"none\" stroke=\"#1f3b4d\" stroke-width=\"1.3\"/>\u003c/svg>"},{"n":"烏魚","d":"冬天會沿著台灣沿海洄游，大家熟悉的烏魚子，就是母烏魚的卵。","svg":"\u003csvg viewBox=\"0 0 64 36\" aria-hidden=\"true\" focusable=\"false\">\u003cpath d=\"M8 18C16 6 38 5 50 18C38 31 16 30 8 18Z\" fill=\"#7d8a93\" stroke=\"#1f3b4d\" stroke-width=\"1.6\"/>\u003cpath d=\"M49 18L61 8L58 18L61 28Z\" fill=\"#5e6a72\" stroke=\"#1f3b4d\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\u003ccircle cx=\"17\" cy=\"16\" r=\"2.2\" fill=\"#1f3b4d\"/>\u003c/svg>"},{"n":"寶特瓶","trash":true,"d":"釣到垃圾也算做好事！帶回岸上丟進垃圾桶，海邊就少一點垃圾。","svg":"\u003csvg viewBox=\"0 0 64 36\" aria-hidden=\"true\" focusable=\"false\">\u003crect x=\"10\" y=\"11\" width=\"38\" height=\"15\" rx=\"6\" fill=\"#d8eef2\" stroke=\"#1f3b4d\" stroke-width=\"1.5\"/>\u003crect x=\"48\" y=\"14.5\" width=\"9\" height=\"8\" rx=\"2\" fill=\"#4a90b8\" stroke=\"#1f3b4d\" stroke-width=\"1.5\"/>\u003cpath d=\"M16 15h22\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\"/>\u003c/svg>"}],fc=null,fn=0,ft=0,fh=0;
function fcard(){if(fc)return fc;fc=document.createElement('div');fc.className='hbf';fc.setAttribute('role','status');if(q.classList.contains('hbqm')){document.body.appendChild(fc);fc.classList.add('hbqm')}else w.appendChild(fc);return fc}
function fhide(){if(fc)fc.classList.remove('on');w.classList.remove('bite');clearTimeout(fh)}
function fnext(a,b){clearTimeout(ft);if(fn>=6)return;ft=setTimeout(bite,a+Math.random()*b)}
function fishOn(){if(w.classList.contains('fish'))return;w.classList.add('fish');fnext(5000,5000)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function bite(){if(document.hidden||w.classList.contains('on')||w.classList.contains('go')){fnext(8000,4000);return}
fn++;w.classList.add('bite');var c=fcard(),bb=el('span','hbqb'),y=el('button','hbgo','拉起來看看'),n=el('button','','放牠走');y.type=n.type='button';
c.textContent='';c.appendChild(el('p','','有魚上鉤了！'));bb.appendChild(y);bb.appendChild(n);c.appendChild(bb);c.classList.add('on');
y.onclick=caught;n.onclick=function(){fhide();fnext(20000,15000)};clearTimeout(fh);fh=setTimeout(function(){fhide();fnext(20000,15000)},10000)}
function caught(){w.classList.remove('bite');clearTimeout(fh);var S=F.filter(function(q){return q.sp}),P=(S.length&&Math.random()<.5)?S:F,f=P[Math.floor(Math.random()*P.length)],c=fcard(),x=el('div','hbfx'),t=el('p'),bb=el('span','hbqb'),a=el('a','hbgo','看釣友曬的魚'),k=el('button','',f.trash?'帶回岸上丟':'放回海裡');
x.innerHTML=f.svg;if(f.sp)t.appendChild(el('em','hbsp','宜蘭特色'));t.appendChild(el('b','',(f.trash?'釣到垃圾了：':'釣到了：')+f.n));t.appendChild(el('span','hbfd',f.d));x.appendChild(t);a.href='fish/';k.type='button';
c.textContent='';bb.appendChild(a);bb.appendChild(k);c.appendChild(x);c.appendChild(bb);try{k.focus({preventScroll:true})}catch(e){}
k.onclick=function(){fhide();fnext(25000,20000)};fh=setTimeout(function(){fhide();fnext(25000,20000)},20000)}
function show(){fhide();w.classList.add('on');q.classList.add('on');clearTimeout(tm);tm=setTimeout(hide,q.classList.contains('hbqm')?12000:15000)}
function hide(){w.classList.remove('on','busy');q.classList.remove('on');clearTimeout(tm)}
w.classList.add('busy');document.addEventListener('pointerdown',function(){w.classList.add('ptr')},true);document.addEventListener('keydown',function(e){if(e.key==='Tab')w.classList.remove('ptr')},true);
var ld=0;function load(cb,bad){if(window.__whale){cb();return}if(ld){ld.push(cb);return}ld=[cb];
var lk=document.querySelector('link[href*="board.css"]'),sc=document.createElement('script');try{sc.src=new URL('whale.js?v=036bb1cc78',lk.href).href}catch(x){ld=0;bad&&bad();return}
sc.onload=function(){var a=ld;ld=0;a.forEach(function(f){f()})};sc.onerror=function(){ld=0;bad&&bad()};document.head.appendChild(sc)}
function open(){window.__whale&&window.__whale.open(s)}
function play(){hide();fhide();if(w.classList.contains('go'))return;if(rm){load(open);return}
dk=true;w.classList.add('dk','go');var t0=Date.now(),off=function(){w.classList.remove('go')};
load(function(){setTimeout(function(){open();setTimeout(off,400)},Math.max(0,1900-(Date.now()-t0)))},off)}
function dock(){if(dk)return;dk=true;w.classList.add('dk');if(!ss())show();else{w.classList.remove('busy');fishOn()}}
s.addEventListener('animationend',function(e){if(e.animationName==='hbIn')dock()});setTimeout(dock,rm?1200:11000);
s.addEventListener('click',function(){if(w.classList.contains('go'))return;if(w.classList.contains('on'))play();else show()});
q.querySelector('.hbgo').addEventListener('click',play);
q.querySelector('.hbno').addEventListener('click',function(){hide();ss(1);s.focus();fishOn()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&fc&&fc.classList.contains('on')){fhide();fnext(25000,20000);return}if(e.key==='Escape'&&w.classList.contains('on')){var f=q.contains(document.activeElement);hide();if(f)s.focus()}})})();

(function(){var d=document,q=d.getElementById('tocq'),t=d.getElementById('toc');if(!q||!t)return;var L=[].slice.call(t.querySelectorAll('.tocp li')),F=d.getElementById('tocf'),FA=F&&F.querySelector('a'),FB=FA&&FA.querySelector('b'),P=FA?FA.getAttribute('data-p'):'';
function nz(s){return String(s||'').replace(/臺/g,'台').replace(/\s+/g,'').toLowerCase()}
q.addEventListener('input',function(){var k=nz(q.value),v=q.value.trim();L.forEach(function(li){if(li===F||li.classList.contains('tqs'))return;if(li.id==='tqh'){var any=0;[].forEach.call(li.querySelectorAll('a'),function(a){var ok=!k||nz(a.textContent+' '+a.getAttribute('data-k')).indexOf(k)>=0;a.hidden=!ok;if(ok)any++});li.hidden=!any;var kk=li.querySelector('.tqk');if(kk)kk.textContent=k?'是不是要找':'大家常查';return}if(li.classList.contains('tg')){li.hidden=!!k;return}
li.hidden=!!k&&nz(li.textContent+' '+(li.getAttribute('data-k')||'')).indexOf(k)<0});var g=nz(v).replace(/宜蘭縣|村里長|里長|村長|電話|地址|辦公處|聯絡|找/g,'');if(F){F.hidden=!g;if(g){FA.href=P+'?q='+encodeURIComponent(v);FB.textContent='在村里長名單找「'+v+'」'}}});
var PH=["想查什麼？例如：我能領什麼補助","例如：這週哪裡有活動","例如：店家免費上廣告","例如：開店前先看","例如：奇怪門牌在哪裡"],pi=0;setInterval(function(){if(!t.open||q.value||d.activeElement===q)return;pi=(pi+1)%PH.length;q.placeholder=PH[pi]},3000);
t.addEventListener('toggle',function(){if(t.open&&window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches)setTimeout(function(){try{q.focus({preventScroll:true})}catch(x){}},30)})})();
