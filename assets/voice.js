(function(){var d=document,D=JSON.parse(d.getElementById('rdata').textContent),S={c:'',lat:null,lng:null,where:'',ph:[],n:0};
var q=(location.search.match(/[?&]c=(\w+)/)||[])[1];
function $(s){return d.querySelector(s)}function el(n,c,t){var x=d.createElement(n);if(c)x.className=c;if(t!=null)x.textContent=t;return x}
var cats=d.querySelectorAll('.rcat button'),phw=$('.rph'),out=$('.rout'),to=$('ul.rsend'),mo=$('.rmore'),wh=$('.rwhere');
function setc(c){S.c=c;S.ph=[];[].forEach.call(cats,function(b){b.setAttribute('aria-pressed',b.getAttribute('data-c')===c?'true':'false')});phw.textContent='';
(D.ph[c]||[]).forEach(function(t){var b=el('button',null,t);b.type='button';b.setAttribute('aria-pressed','false');b.onclick=function(){var i=S.ph.indexOf(t);if(i<0)S.ph.push(t);else S.ph.splice(i,1);b.setAttribute('aria-pressed',i<0?'true':'false');draw()};phw.appendChild(b)});draw()}
[].forEach.call(cats,function(b){b.onclick=function(){setc(b.getAttribute('data-c'))}});
var G=null,map=null,pin=null,gpsNext=false;function geo(cb){if(G)return cb(G);fetch('../assets/geo/village.geojson').then(function(r){return r.json()}).then(function(j){G=j;cb(G)}).catch(function(){cb(null)})}
function inr(x,y,r){var c=false;for(var i=0,j=r.length-1;i<r.length;j=i++){var a=r[i],b=r[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function inp(x,y,g){var P=g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[];for(var k=0;k<P.length;k++){if(inr(x,y,P[k][0])){var h=false;for(var m=1;m<P[k].length;m++)if(inr(x,y,P[k][m]))h=true;if(!h)return true}}return false}
function look(lat,lng){S.lat=+lat.toFixed(5);S.lng=+lng.toFixed(5);S.where='';wh.textContent='找鄉鎮和村里中…';draw();geo(function(g){if(!g){wh.textContent='座標 '+S.lat+', '+S.lng;draw();return}
var f=null;for(var i=0;i<g.features.length;i++){if(inp(S.lng,S.lat,g.features[i].geometry)){f=g.features[i];break}}
if(!f){S.where='';wh.textContent='這個位置不在宜蘭縣，請在地圖上重新點。';draw();return}var p=f.properties||{};S.where=(p.TOWNNAME||p.town||'')+(p.VILLNAME||p.vill||'');if(gpsNext){try{localStorage.setItem('yb_gps',JSON.stringify({town:p.TOWNNAME||p.town||'',vill:p.VILLNAME||p.vill||'',t:Date.now()}))}catch(x){}}gpsNext=false;wh.textContent='位置：'+S.where+'（'+S.lat+', '+S.lng+'）';draw()})}
function showmap(lat,lng){var m=$('#rmap');m.hidden=false;if(!window.L){return}if(!map){window.ybMUX=window.ybMUX||function(map,m){try{if(!map||!m||m.getAttribute('data-mux'))return;m.setAttribute('data-mux','1');var d=document,t=window.matchMedia&&matchMedia('(pointer:coarse)').matches,h=d.createElement('div');h.className='maphint';var p=d.createElement('span');p.textContent=t?'👆 一指拖曳移動地圖，兩指張開放大、捏合縮小；要捲動頁面請滑地圖外面。':'🖱 按住拖曳移動地圖；按「＋／－」或點一下地圖後用滾輪放大縮小。';h.appendChild(p);var b=d.createElement('button');b.type='button';b.className='mapbig';b.textContent='⤢ 地圖放大';b.setAttribute('aria-pressed','false');b.onclick=function(){var on=m.classList.toggle('ybbig');b.setAttribute('aria-pressed',on?'true':'false');b.textContent=on?'⤡ 地圖縮小':'⤢ 地圖放大';setTimeout(function(){map.invalidateSize();if(on)m.scrollIntoView({block:'nearest'})},60)};h.appendChild(b);m.parentNode.insertBefore(h,m);if(!t){map.on('click focus',function(){map.scrollWheelZoom.enable()});m.addEventListener('mouseleave',function(){map.scrollWheelZoom.disable()})}}catch(x){}};map=L.map(m,{scrollWheelZoom:false}).setView([lat||24.70,lng||121.74],lat?17:11);map.attributionControl.setPrefix(false);window.ybMUX(map,m);
L.tileLayer('https://wmts.nlsc.gov.tw/wmts/EMAP/default/GoogleMapsCompatible/{z}/{y}/{x}',{maxZoom:19,attribution:'地圖資料：<a href="https://maps.nlsc.gov.tw/">內政部國土測繪中心</a>'}).addTo(map);
map.on('click',function(ev){put(ev.latlng.lat,ev.latlng.lng)})}else if(lat){map.setView([lat,lng],17)}setTimeout(function(){map.invalidateSize()},50)}
function put(lat,lng){if(!pin){pin=L.marker([lat,lng],{draggable:true,keyboard:true,title:'回報位置（可拖曳）'}).addTo(map);pin.on('dragend',function(){var p=pin.getLatLng();look(p.lat,p.lng)})}else pin.setLatLng([lat,lng]);look(lat,lng)}
$('.rpin').onclick=function(){showmap();wh.textContent='在地圖上點一下問題的位置（可以拖曳圖釘微調）。'};
$('.rgps').onclick=function(){if(!navigator.geolocation){wh.textContent='這個瀏覽器拿不到位置，請在地圖上點。';showmap();return}wh.textContent='取得位置中…';
navigator.geolocation.getCurrentPosition(function(p){gpsNext=true;showmap(p.coords.latitude,p.coords.longitude);if(map)put(p.coords.latitude,p.coords.longitude);else look(p.coords.latitude,p.coords.longitude)},function(){wh.textContent='沒拿到位置（沒有同意或訊號不好），請在地圖上點。';showmap()},{enableHighAccuracy:true,timeout:12000,maximumAge:0})};
var fi=d.querySelector('.rfile input'),pics=$('.rpics');fi.onchange=function(){pics.textContent='';S.n=0;[].forEach.call(fi.files,function(f,i){if(i>=6)return;var u=URL.createObjectURL(f),x;if(/^video\//.test(f.type)){x=el('video');x.muted=true;x.src=u}else{x=el('img');x.alt='你選的照片 '+(i+1);x.src=u}pics.appendChild(x);S.n++});draw()};
function txt(){if(!S.c||S.lat==null)return'';var t=new Date(),L2=['【宜蘭地方問題回報】','類別：'+D.cats[S.c]+(S.ph.length?'（'+S.ph.join('、')+'）':''),
'地點：'+(S.where||'宜蘭縣')+'（緯度 '+S.lat+'，經度 '+S.lng+'）',];var r=$('#rtxt').value.trim();if(r)L2.push('狀況：'+r);if(S.n)L2.push('照片／影片：另外附上 '+S.n+' 個檔案');
L2.push('回報日期：'+t.getFullYear()+'/'+(t.getMonth()+1)+'/'+t.getDate());return L2.join('\n')}
function card(m,go,tag){var li=el('li');if(tag)li.appendChild(el('span','rtag',tag));li.appendChild(el('b',null,m['名稱']));if(m['管什麼'])li.appendChild(el('span','rwhy',m['管什麼']));var a=el('a',null,go);a.href=m['網址'];a.target='_blank';a.rel='noopener';li.appendChild(a);return li}
/* 12/03 Fable 判斷書 §1.1：只秀 1 個最對的機關＋在地的村里長，其他收進「其他管道」；沒選位置不列 */
function draw(){var t=txt();out.textContent=t||(S.c?'再選位置（第 2 步）。':'先選類別和位置。');to.textContent='';mo.textContent='';var tw=(S.where.match(/^..[市鎮鄉]/)||[''])[0];
if(!S.c||!tw){to.appendChild(el('li','rnone',S.c?'先選位置（第 2 步），我們幫你挑一個最對的。':'先選類別和位置，我們幫你挑一個最對的。'));return}
var bi=((D.best||{})[S.c]||{})[tw];if(typeof bi==='number'&&D.mb[bi])to.appendChild(card(D.mb[bi],'打開信箱，貼上內容 ›','主要寄這裡'));else{bi=-1;var nb=el('li');nb.appendChild(el('span','rtag','主要'));nb.appendChild(el('b',null,D.t1999||'打 1999'));to.appendChild(nb)}
var lo=el('li');lo.appendChild(el('span','rtag','在地的人'));lo.appendChild(el('b',null,'你那一里的村里長'));lo.appendChild(el('span','rwhy','下面「找你住的那一里的村里長」可以看到是誰'));var la=el('a',null,'看村里長是誰 ›');la.href='#who';lo.appendChild(la);to.appendChild(lo);
mo.appendChild(el('p','sub r1999',D.t1999||''));
var rest=D.mb.map(function(m,i){return[m,i]}).filter(function(x){var m=x[0],c=m['類別']||[],w=m['鄉鎮']||'';return x[1]!==bi&&(!c.length||c.indexOf(S.c)>=0)&&(!w||w===tw)}).sort(function(a,b){return((a[0].r||{})[S.c]||9)-((b[0].r||{})[S.c]||9)});
if(rest.length){var dt=el('details'),ul=el('ul','rto');dt.appendChild(el('summary',null,'其他管道（'+rest.length+'）'));if(S.c!=='other')dt.appendChild(el('p','sub','如果是台 2、台 7、台 9 這些省道，歸公路局東區分局。'));rest.forEach(function(x){ul.appendChild(card(x[0],'打開網頁 ›'))});dt.appendChild(ul);mo.appendChild(dt)}}
$('#rtxt').addEventListener('input',draw);
$('.rcopy').onclick=function(){var t=txt(),m=$('.rmsg');if(!t){m.textContent='先選類別和位置。';return}function fb(){var r=d.createRange();r.selectNodeContents(out);var s=getSelection();s.removeAllRanges();s.addRange(r);m.textContent='已幫你選好文字，請長按複製。'}
try{navigator.clipboard.writeText(t).then(function(){m.textContent='已複製。要自己寄給機關，打開最下面「要自己寄信給機關」。'},fb)}catch(x){fb()}};

var T0=Date.now(),sb=$('.rpubgo'),sm=$('.rsmsg'),ck=$('#rpub');
if(sb)sb.onclick=function(){if(!S.c||S.lat==null){sm.textContent='先選類別和位置（第 1、2 步）。';return}if(!ck.checked){sm.textContent='請先勾選同意公開。';return}
var fs=[].slice.call(fi.files||[]),im=fs.filter(function(f){return/^image\//.test(f.type)}).slice(0,3),vd=fs.filter(function(f){return/^video\//.test(f.type)}).slice(0,1);
if(vd[0]&&vd[0].size>40e6){sm.textContent='影片太大了（40MB 以內，大約 30 秒）。請剪短或換一支。';return}
if(im.some(function(f){return f.size>8e6})){sm.textContent='有照片太大了（8MB 以內）。';return}
var API=D.api,skip=[];sb.disabled=true;sm.textContent='送出中…';
function js(u,o){return fetch(API+u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)}).then(function(r){return r.json()})}
js('report',{cat:S.c,ph:S.ph,lat:S.lat,lng:S.lng,where:S.where,body:$('#rtxt').value.trim(),ok_public:true,ms:Date.now()-T0,hp:$('#rhp').value,n_img:im.length,n_vid:vd.length}).then(function(j){
if(!j||!j.ok)throw new Error((j&&j.msg)||'送出失敗，請再試一次。');var L=im.concat(vd),i=0;
function next(){if(i>=L.length){return js('report_done',{id:j.id,up:j.up,ms:9999}).then(function(){return j})}var f=L[i++];sm.textContent='上傳第 '+i+' / '+L.length+' 個檔案…（影片比較久）';
return fetch(API+'report_media?id='+j.id+'&up='+encodeURIComponent(j.up),{method:'POST',headers:{'Content-Type':f.type||'application/octet-stream'},body:f}).then(function(r){return r.json()}).then(function(x){if(!x.ok)skip.push(f.name+'：'+(x.msg||'沒傳上去'))}).catch(function(){skip.push(f.name+'：沒傳上去')}).then(next)}
return next()}).then(function(j){sm.textContent='';var b=el('div','rsres');b.appendChild(el('p',null,j.msg));b.appendChild(el('p',null,'查詢碼：'+j.code));if(skip.length)b.appendChild(el('p',null,'沒傳上去的檔案：'+skip.join('；')));sm.appendChild(b)})
.catch(function(x){sm.textContent=x.message||'網路不穩，請再試一次。';sb.disabled=false})};if(q&&D.cats[q])setc(q);draw()})();(function(){var d=document;[].forEach.call(d.querySelectorAll('.vbub'),function(sec){
var D=JSON.parse(sec.querySelector('.vbd').textContent),box=sec.querySelector('.vbc'),ul=sec.querySelector('.vbl'),nn=sec.querySelector('.vbn'),NS='http://www.w3.org/2000/svg';
function el(n,a,t){var x=d.createElementNS(NS,n);for(var k in a)x.setAttribute(k,a[k]);if(t!=null)x.textContent=t;return x}
function lay(items,W,H){var vmax=items.length?items[0][1]:1,R=Math.min(W,H)*(W>700?0.38:0.30),P=[];
items.forEach(function(it,i){var r=Math.max(it[2]||22,R*Math.sqrt(it[1]/vmax));var a=i*2.4,dd=i?R*0.9+i*8:0;P.push({k:it[0],v:it[1],r:r,x:W/2+Math.cos(a)*dd,y:H/2+Math.sin(a)*dd})});
for(var t=0;t<260;t++){for(var i=0;i<P.length;i++){var p=P[i];p.x+=(W/2-p.x)*0.02;p.y+=(H/2-p.y)*0.03;
for(var j=i+1;j<P.length;j++){var q=P[j],dx=q.x-p.x,dy=q.y-p.y,dist=Math.sqrt(dx*dx+dy*dy)||0.01,m=p.r+q.r+6-dist;if(m>0){var ux=dx/dist,uy=dy/dist,w=q.r/(p.r+q.r);p.x-=ux*m*w;p.y-=uy*m*w;q.x+=ux*m*(1-w);q.y+=uy*m*(1-w)}}}}
var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;P.forEach(function(p){x0=Math.min(x0,p.x-p.r);y0=Math.min(y0,p.y-p.r);x1=Math.max(x1,p.x+p.r);y1=Math.max(y1,p.y+p.r)});
var s=Math.min(1,(W-8)/(x1-x0),(H-8)/(y1-y0)),cx=(x0+x1)/2,cy=(y0+y1)/2;P.forEach(function(p){p.x=W/2+(p.x-cx)*s;p.y=H/2+(p.y-cy)*s;p.r*=s});return P}
function draw(S){var T=(S.topics||[]).filter(function(t){return t[1]>0}).slice(0,10),W=box.clientWidth||600,H=box.clientHeight||260;box.textContent='';ul.textContent='';box.setAttribute('aria-label','縣民的聲音各主題數量：'+(T.length?T.map(function(t){return t[0]+' '+t[1]+' 則'}).join('、'):'目前還沒有人說'));
nn.textContent=S.total?('目前 '+S.total+' 則'+(S.asof?'（'+S.asof+'）':'')+'。'):'目前還沒有人說，第一個說的就是最大顆的球。';
var items=T.concat([['＋ 你的聲音',0]]),vmax=T.length?T[0][1]:1,P=lay(items.map(function(t){return t[1]?[t[0],t[1]]:[t[0],vmax*0.12,32]}),W,H);
var svg=el('svg',{viewBox:'0 0 '+W+' '+H,'aria-hidden':'true'});
P.forEach(function(p,i){var isx=i===items.length-1,a=el('a',{href:isx?'#':'#','role':'button','tabindex':'0'});a.addEventListener('click',function(ev){ev.preventDefault();isx?openF():openP(p.k)});a.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();isx?openF():openP(p.k)}});var cl=isx?'bx':('b'+Math.min(3,i));
var hs=Math.max(W/Math.max(1,box.clientWidth||W),H/Math.max(1,box.clientHeight||H));if(p.r<22*hs)a.appendChild(el('circle',{cx:p.x.toFixed(1),cy:p.y.toFixed(1),r:(22*hs).toFixed(1),'class':'hit'}));a.appendChild(el('circle',{cx:p.x.toFixed(1),cy:p.y.toFixed(1),r:p.r.toFixed(1),'class':cl}));
var tc=isx?'tx':(i<2?'tl':'td'),fs=Math.max(12,Math.min(22,p.r/3.2));
if(isx){var f2=Math.max(11,Math.min(14,p.r/3.4));a.appendChild(el('text',{x:p.x,y:p.y-f2*0.6,'class':tc,'font-size':f2*1.3},'＋'));a.appendChild(el('text',{x:p.x,y:p.y+f2*0.75,'class':tc,'font-size':f2},'你的聲音'))}
else{var nm=p.k.length>5&&p.r<52?p.k.slice(0,4)+'…':p.k;a.appendChild(el('text',{x:p.x,y:p.y-fs*0.55,'class':tc,'font-size':fs},nm));a.appendChild(el('text',{x:p.x,y:p.y+fs*0.7,'class':tc,'font-size':fs*0.9},p.v+' 則'))}
a.setAttribute('aria-label',isx?'說說你的聲音':(p.k+' '+p.v+' 則'));svg.appendChild(a)});box.appendChild(svg);
T.forEach(function(t){var li=d.createElement('li'),b=d.createElement('b');b.textContent=t[0];li.appendChild(b);li.appendChild(d.createTextNode(' '+t[1]+' 則'));ul.appendChild(li)})}
var F=sec.querySelector('.vbf'),PN=sec.querySelector('.vbp'),tx=F.querySelector('.vbtx'),msg=F.querySelector('.vbmsg'),T0=0,tp='',VS=null,dev='';
try{dev=localStorage.getItem('yb_dev')||'';if(!dev){dev=(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now());localStorage.setItem('yb_dev',dev)}}catch(x){}
function openF(){PN.hidden=true;F.hidden=false;T0=Date.now();msg.textContent='';setTimeout(function(){(tp?tx:F.querySelector('.vbt')).focus()},30)}
[].forEach.call(F.querySelectorAll('.vbt'),function(b){b.onclick=function(){tp=b.textContent;[].forEach.call(F.querySelectorAll('.vbt'),function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});tx.focus()}});
tx.addEventListener('input',function(){F.querySelector('.vbcnt').textContent=tx.value.length});
F.querySelector('.vbx0').onclick=function(){F.hidden=true};
[].forEach.call(F.querySelectorAll('[data-pub]'),function(b){b.onclick=function(){var v=tx.value.replace(/\s+/g,' ').trim();
if(!tp){msg.textContent='請先點一個「跟什麼有關」。';return}if(v.length<10){msg.textContent='請寫 10 個字以上。';return}
var bs=F.querySelectorAll('[data-pub]');[].forEach.call(bs,function(x){x.disabled=true});msg.textContent='送出中…';var pub=b.getAttribute('data-pub')==='1';
fetch(D.api+'opinion',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({topic:tp,body:v,hp:F.querySelector('.vbhp').value,ms:Date.now()-T0,dev:dev,pub:pub,lat:GEO&&GEO.lat,lng:GEO&&GEO.lng,town:GEO&&GEO.town||'',vill:GEO&&GEO.vill||''})}).then(function(r){return r.json()}).then(function(j){
if(j&&j.ok){msg.textContent=pub?'收到了，謝謝你！審核通過後大家就看得到（不會顯示你的名字）。':'收到了，謝謝你！已經算進球的數字。';tx.value='';F.querySelector('.vbcnt').textContent='0';GEO=null;gm.textContent='';refresh()}else{msg.textContent=(j&&j.msg)||'沒有送出，請稍後再試。'}
}).catch(function(){msg.textContent='現在連不上，請稍後再試。'}).then(function(){[].forEach.call(bs,function(x){x.disabled=false})})}});
var PL={};try{PL=JSON.parse(localStorage.getItem('yb_plus')||'{}')||{}}catch(x){}
function NL(a,b){return'https://www.google.com/maps/search/?api=1&query='+(+a).toFixed(3)+'%2C'+(+b).toFixed(3)}
function SV(a,b){return'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+(+a).toFixed(3)+'%2C'+(+b).toFixed(3)}
function WH(w){var tw=(String(w||'').match(/^(宜蘭市|羅東鎮|蘇澳鎮|頭城鎮|礁溪鄉|壯圍鄉|員山鄉|冬山鄉|五結鄉|三星鄉|大同鄉|南澳鄉)/)||[''])[0];if(!tw)return null;var r=String(w).slice(tw.length),vm=r.match(/^[^\s（(]{1,4}[村里]$/),v=vm?vm[0]:'';var a=d.createElement('a');a.className='whhelp';a.textContent=v?'找'+v+'的村里長、議員 ›':'找'+tw+'的協助（議員、村里長）›';var lk=d.querySelector('link[href*="board.css"]'),on=!!d.getElementById('who');try{a.href=on?'#who':new URL('voice/#who',lk.href).href}catch(x){a.href='#who'}a.onclick=function(){try{sessionStorage.setItem('yb_whohint',JSON.stringify({town:tw,vill:v}))}catch(x){}if(on)window.dispatchEvent(new Event('yb-whohint'))};return a}
function XA(a){a.target='_blank';a.rel='noopener';var vh=d.createElement('span');vh.className='vh';vh.textContent='（另開新視窗）';a.appendChild(vh);return a}
function plus(x,b){if(b.getAttribute('aria-pressed')==='true')return;b.disabled=true;
fetch(D.api+'agree',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({theme:'v-'+x.id,dev:dev,hp:'',ms:Math.round((window.performance&&performance.now())||5000)})}).then(function(r){return r.json()}).then(function(j){
if(j&&j.ok){if(typeof j.n==='number')x.agree=j.n;PL[x.id]=1;try{localStorage.setItem('yb_plus',JSON.stringify(PL))}catch(e){}pl(x,b)}else{b.title=(j&&j.msg)||'沒有送出，請稍後再試。';b.disabled=false}}).catch(function(){b.title='現在連不上，請稍後再試。';b.disabled=false})}
function pl(x,b){var on=!!PL[x.id],n=x.agree|0;b.textContent='';b.appendChild(d.createTextNode(on?'✓ 同意':'+1'));var sm=d.createElement('small');sm.textContent=n?n+' 人同意':'同意';b.appendChild(sm);
b.setAttribute('aria-pressed',on?'true':'false');b.setAttribute('aria-label',(on?'你同意了這一則':'同意這一則')+'，目前 '+n+' 人同意');b.disabled=on}
function li(x){var l=d.createElement('li'),bx=d.createElement('div'),m=d.createElement('div'),pp=d.createElement('p'),lo=d.createElement('p');l.className='vbit';bx.className='vbtxt';m.className='vm';
m.textContent=(x.kind==='report'?'地方問題回報':'縣民意見')+'・'+(x.topic||'')+'・'+String(x.day||'').replace(/^\d{4}-/,'').replace('-','/');pp.textContent=x.body||'';bx.appendChild(m);bx.appendChild(pp);
var w=x.where||'宜蘭縣',tw=(w.match(/^..[市鎮鄉]/)||[''])[0],c=(D.tc||{})[tw],a=null;lo.className='vloc';
if(typeof x.lat==='number'&&typeof x.lng==='number'){lo.textContent='📍 '+w+'（位置約 100 公尺）';a=d.createElement('a');a.textContent='Google 地圖 ›';a.href=NL(x.lat,x.lng);lo.appendChild(XA(a));a=d.createElement('a');a.textContent='看街景 ›';a.href=SV(x.lat,x.lng)}
else{lo.textContent='📍 '+w+(c?'（沒附精確位置）':'');if(c){a=d.createElement('a');a.textContent='看'+tw+'在哪 ›';a.href=NL(c[0],c[1])}}
if(a)lo.appendChild(XA(a));var hp=WH(w);if(hp)lo.appendChild(hp);bx.appendChild(lo);l.appendChild(bx);
if(x.id&&/^(o\d{1,9}|r[0-9a-f]{16})$/.test(x.id)){var b=d.createElement('button');b.type='button';b.className='vplus';pl(x,b);b.onclick=function(){plus(x,b)};l.appendChild(b)}return l}
var GEO=null,gm=F.querySelector('.vbgm'),GJ=null;
function inr(x,y,r){var c=false;for(var i=0,j=r.length-1;i<r.length;j=i++){var a=r[i],e=r[j];if((a[1]>y)!==(e[1]>y)&&x<(e[0]-a[0])*(y-a[1])/(e[1]-a[1])+a[0])c=!c}return c}
function inp(x,y,g){var Q=g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[];for(var k=0;k<Q.length;k++){if(inr(x,y,Q[k][0])){var h=false;for(var m=1;m<Q[k].length;m++)if(inr(x,y,Q[k][m]))h=true;if(!h)return true}}return false}
F.querySelector('.vbgeo').onclick=function(){if(GEO){GEO=null;gm.textContent='';this.textContent='📍 附上位置（可不附）';return}var bt=this;
if(!navigator.geolocation){gm.textContent='這個瀏覽器拿不到位置，可以直接在文字裡寫地點。';return}gm.textContent='取得位置中…';
navigator.geolocation.getCurrentPosition(function(p){var lk=d.querySelector('link[href*="board.css"]'),u;try{u=new URL('geo/village.geojson',lk.href)}catch(x){gm.textContent='找不到村里資料，可以直接在文字裡寫地點。';return}
(GJ?Promise.resolve(GJ):fetch(u.href).then(function(r){return r.json()})).then(function(g){GJ=g;var f=null,X=p.coords.longitude,Y=p.coords.latitude;for(var i=0;i<g.features.length;i++){if(inp(X,Y,g.features[i].geometry)){f=g.features[i].properties||{};break}}
if(!f){gm.textContent='你現在的位置不在宜蘭縣內，可以直接在文字裡寫地點。';return}GEO={lat:Math.round(Y*1000)/1000,lng:Math.round(X*1000)/1000,town:f.town||f.TOWNNAME||'',vill:f.vill||f.VILLNAME||''};
gm.textContent='已附上：'+GEO.town+GEO.vill+'（公開時只到約 100 公尺；不在家附近就按「拿掉位置」）';bt.textContent='拿掉位置'}).catch(function(){gm.textContent='找不到村里資料，可以直接在文字裡寫地點。'})},
function(){gm.textContent='沒拿到位置（沒有同意或訊號不好），可以直接在文字裡寫地點。'},{enableHighAccuracy:true,timeout:12000,maximumAge:0})};
function showP(k){var L=(VS.items||[]).filter(function(x){return !k||x.topic===k}),pv=0,P=VS.private||{};for(var t in P){if(!k||t===k)pv+=P[t]}
PN.querySelector('.vbh3').textContent=(k||'大家說了什麼')+(L.length?'：公開 '+L.length+' 則':'');var ul=PN.querySelector('.vbpl');ul.textContent='';L.slice(0,60).forEach(function(x){ul.appendChild(li(x))});
PN.querySelector('.vbpn').textContent=(L.length?'':'還沒有公開的內容。')+(pv?'另有 '+pv+' 則選擇不公開（原文不公開，只算進球的數字）。':'')+'公開的內容是縣民匿名寫的、經審核才出現，未經本站查證，不代表本站立場。'}
function openP(k){F.hidden=true;PN.hidden=false;PN.querySelector('.vbh3').textContent=(k||'大家說了什麼')+'：讀取中…';PN.querySelector('.vbpl').textContent='';PN.querySelector('.vbpn').textContent='';
if(VS){showP(k);return}fetch(D.api+'voices',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){if(!j||!j.ok)throw 0;VS=j;showP(k)}).catch(function(){PN.querySelector('.vbh3').textContent=(k||'大家說了什麼');PN.querySelector('.vbpn').textContent='現在連不上，請稍後再試。'})}
PN.querySelector('.vbx1').onclick=function(){PN.hidden=true};var ba=sec.querySelector('.vball');if(ba)ba.onclick=function(){openP('')};
function refresh(){VS=null;try{fetch(D.api+'voice_stats',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){if(j&&j.ok){last=j;draw(j)}}).catch(function(){})}catch(x){}}
draw(D.s);var last=D.s;window.addEventListener('resize',function(){draw(last)});refresh()})})();(function(){var d=document,box=d.getElementById('rplist');if(!box)return;var D=JSON.parse(d.getElementById('rdata').textContent),API=D.api,HOST=API.replace(/\/api\/?$/,'');
function el(n,c,t){var x=d.createElement(n);if(c)x.className=c;if(t!=null)x.textContent=t;return x}
function WH(w){var tw=(String(w||'').match(/^(宜蘭市|羅東鎮|蘇澳鎮|頭城鎮|礁溪鄉|壯圍鄉|員山鄉|冬山鄉|五結鄉|三星鄉|大同鄉|南澳鄉)/)||[''])[0];if(!tw)return null;var r=String(w).slice(tw.length),vm=r.match(/^[^\s（(]{1,4}[村里]$/),v=vm?vm[0]:'';var a=d.createElement('a');a.className='whhelp';a.textContent=v?'找'+v+'的村里長、議員 ›':'找'+tw+'的協助（議員、村里長）›';var lk=d.querySelector('link[href*="board.css"]'),on=!!d.getElementById('who');try{a.href=on?'#who':new URL('voice/#who',lk.href).href}catch(x){a.href='#who'}a.onclick=function(){try{sessionStorage.setItem('yb_whohint',JSON.stringify({town:tw,vill:v}))}catch(x){}if(on)window.dispatchEvent(new Event('yb-whohint'))};return a}
fetch(API+'reports',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){var L=(j&&j.reports)||[],ul=box.querySelector('.rpl'),em=box.querySelector('.rpe');ul.textContent='';
if(!L.length){em.hidden=false;return}em.hidden=true;L.forEach(function(x){var li=el('li');li.appendChild(el('div','rh',x.cat_name+(x.ph&&x.ph.length?'｜'+x.ph.join('、'):'')));
li.appendChild(el('div','rm',(x.where||'宜蘭縣')+'・'+(x.day||'').replace(/^\d{4}-/,'').replace('-','/')));if(x.body)li.appendChild(el('p',null,x.body));
if(x.media&&x.media.length){var md=el('div','rmd');x.media.forEach(function(m){if(!/^\/rmedia\/[a-f0-9_]+\.(jpg|mp4|webm)$/.test(m))return;var v;if(/\.jpg$/.test(m)){v=el('img');v.alt='回報照片';v.loading='lazy'}else{v=el('video');v.controls=true;v.preload='metadata';v.setAttribute('playsinline','')}v.src=HOST+m;md.appendChild(v)});li.appendChild(md)}
if(typeof x.lat==='number'&&typeof x.lng==='number'){var ll=x.lat.toFixed(3)+'%2C'+x.lng.toFixed(3),lp=el('p','rploc');[['Google 地圖看大概位置 ›','https://www.google.com/maps/search/?api=1&query='+ll],['看街景 ›','https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+ll]].forEach(function(q){var a=el('a',null,q[0]);a.href=q[1];a.target='_blank';a.rel='noopener';lp.appendChild(a)});li.appendChild(lp)}var hp=WH(x.where);if(hp){var hq=li.querySelector('.rploc');if(!hq){hq=el('p','rploc');li.appendChild(hq)}hq.appendChild(hp)}ul.appendChild(li)})}).catch(function(){box.querySelector('.rpe').hidden=false})})();(function(){var d=document,s=d.getElementById('who');if(!s)return;var B=s.querySelectorAll('.wht'),P=s.querySelectorAll('.whp'),M=s.querySelector('.whme'),G=null,map=null,pin=null;
/* 12/03 使用者回饋「定位要精確到村里才能顯示村里長」「要跟他確認定位點對不對，也要考慮他不知道正確定位點的時候」：
   定位或地圖點到的村里一律先問「這是你住的地方嗎」，按「對」才記成 yb_home；不知道住哪一里可以自己選或在地圖上點家附近。只存在這支手機。 */
function esc(x){return String(x).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function ls(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(x){return null}}
function ok(g){return g&&typeof g.town==='string'&&typeof g.vill==='string'&&!!s.querySelector('.whp[data-t="'+g.town+'"]')}
function pick(t,keep){[].forEach.call(B,function(b){b.setAttribute('aria-pressed',b.getAttribute('data-t')===t?'true':'false')});[].forEach.call(P,function(p){p.hidden=p.getAttribute('data-t')!==t});if(!keep)try{localStorage.setItem('yb_etown',t)}catch(x){}}
[].forEach.call(B,function(b){b.onclick=function(){pick(b.getAttribute('data-t'))}});
function chief(t,v){var p=s.querySelector('.whp[data-t="'+t+'"]'),li=null;if(p)[].forEach.call(p.querySelectorAll('li[data-v]'),function(x){if(x.getAttribute('data-v')===v)li=x});return li?'<ul class=whvl>'+li.outerHTML+'</ul>':'<p class=sub>這一里的村里長名單整理中。</p>'}
function mine(t,v){var p=s.querySelector('.whp[data-t="'+t+'"]'),h=chief(t,v),L=p?p.querySelector(':scope>ul.elkl'):null,R=null;
if(p)[].forEach.call(p.querySelectorAll('.whrep'),function(u){if(('|'+u.getAttribute('data-vs')+'|').indexOf('|'+v+'|')>=0)R=u});
h='<p class=whst2>① 你這一里的村里長</p>'+h;if(R)h+='<p class=whst2>② 你這區的鄉鎮市民代表</p>'+R.outerHTML;
if(L)h+='<p class=whst2>'+(R?'③':'②')+' '+esc(t)+'的鄉鎮市長、你這區的縣議員</p><ul class=elkl>'+L.innerHTML+'</ul>';return h}
function btn(a,t,c){return'<button type=button class="whb'+(c?' '+c:'')+'" data-a="'+a+'">'+t+'</button>'}
var cand=null,HN=null;
function show(st,msg){if(map){map.remove();map=null;pin=null}var h='',H=ls('yb_home');
if(st==='hint'&&HN){h='<p class=whmt>這則在 <b>'+esc(HN.town+HN.vill)+'</b>，可以找：</p>'+(HN.vill?mine(HN.town,HN.vill):'')+'<p class=sub>地方的事直接找他們最快。</p><p class=whbt>'+btn('back',ok(H)?'回到我住的地方':'找我住的那一里','sm')+'</p>';pick(HN.vill?'':HN.town,true)}else
if(st==='home'&&ok(H)){h='<p class=whmt>你住的地方：<b>'+esc(H.town+H.vill)+'</b> '+btn('pick','改','sm')+'</p>'+mine(H.town,H.vill)+'<p class=sub>想看別的鄉鎮，點下面的鄉鎮名。</p>';pick('',true)}
else if(st==='ask'&&cand){h='<p class=whmt>'+esc(cand.how)+'<b>'+esc(cand.town+cand.vill)+'</b>。這是你住的地方嗎？</p><p class=whbt>'+btn('yes','對，就是這裡','pri')+btn('pick','不對，我自己選')+'</p><p class=sub>手機定位可能差一兩百公尺，住在村里交界附近容易判錯；不確定就按「不對，我自己選」。</p>';pick(cand.town,true)}
else if(st==='pick'){var o='<option value="">選鄉鎮</option>';[].forEach.call(B,function(b){var t=b.getAttribute('data-t');o+='<option>'+esc(t)+'</option>'});
h='<p class=whmt>你住在哪一里？</p><p class=whbt><label>鄉鎮 <select class=whst>'+o+'</select></label><label>村里 <select class=whsv disabled><option value="">先選鄉鎮</option></select></label>'+btn('set','確定','pri')+'</p>'+
'<p class=sub>不知道住哪一里？身分證背面的住址、水電或瓦斯帳單的地址上都有寫村里。也可以'+btn('map','在地圖上點你家附近','sm')+btn('gps','📍 用我現在的位置','sm')+'</p><div class=whmap hidden></div>'}
else{h='<p class=whmt>先找你住的那一里的村里長：</p><p class=whbt>'+btn('gps','📍 用我現在的位置找','pri')+btn('pick','自己選村里')+'</p>'}
M.innerHTML=h+'<p class=whgm role=status>'+(msg?esc(msg):'')+'</p>';
var st2=M.querySelector('.whst'),sv=M.querySelector('.whsv');if(st2)st2.onchange=function(){var p=s.querySelector('.whp[data-t="'+st2.value+'"]'),o2='<option value="">選村里</option>';if(p)[].forEach.call(p.querySelectorAll('.whv li[data-v]'),function(x){o2+='<option>'+esc(x.getAttribute('data-v'))+'</option>'});sv.innerHTML=o2;sv.disabled=!p;if(p)pick(st2.value,true)};
[].forEach.call(M.querySelectorAll('[data-a]'),function(x){x.onclick=function(){act(x.getAttribute('data-a'))}})}
function say(m){var e=M.querySelector('.whgm');if(e)e.textContent=m}
function save(t,v){try{localStorage.setItem('yb_home',JSON.stringify({town:t,vill:v,t:Date.now()}))}catch(x){}show('home')}
function geo(cb){if(G)return cb(G);var lk=d.querySelector('link[href*="board.css"]'),u;try{u=new URL('geo/village.geojson',lk.href)}catch(x){return cb(null)}fetch(u.href).then(function(r){return r.json()}).then(function(j){G=j;cb(G)}).catch(function(){cb(null)})}
function inr(x,y,r){var c=false;for(var i=0,j=r.length-1;i<r.length;j=i++){var a=r[i],e=r[j];if((a[1]>y)!==(e[1]>y)&&x<(e[0]-a[0])*(y-a[1])/(e[1]-a[1])+a[0])c=!c}return c}
function inp(x,y,g){var Q=g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[];for(var k=0;k<Q.length;k++){if(inr(x,y,Q[k][0])){var h=false;for(var m=1;m<Q[k].length;m++)if(inr(x,y,Q[k][m]))h=true;if(!h)return true}}return false}
function find(lat,lng,how){say('找村里中…');geo(function(g){if(!g){say('找不到村里資料，請自己選村里。');return}var f=null;for(var i=0;i<g.features.length;i++){if(inp(lng,lat,g.features[i].geometry)){f=g.features[i].properties||{};break}}
var c=f?{town:f.town||f.TOWNNAME||'',vill:f.vill||f.VILLNAME||'',how:how}:null;if(!ok(c)){say('這個位置不在宜蘭縣內，請再點一次或自己選村里。');return}cand=c;if(how==='定位到 ')try{localStorage.setItem('yb_gps',JSON.stringify({town:c.town,vill:c.vill,t:Date.now()}))}catch(x){}show('ask')})}
function hint(){var h=null;try{h=JSON.parse(sessionStorage.getItem('yb_whohint')||'null');sessionStorage.removeItem('yb_whohint')}catch(x){}if(!h||typeof h.town!=='string'||typeof h.vill!=='string'||!s.querySelector('.whp[data-t="'+h.town+'"]'))return false;HN={town:h.town,vill:h.vill};show('hint');return true}
window.addEventListener('yb-whohint',hint);
function act(a){if(a==='back'){HN=null;return show(ok(ls('yb_home'))?'home':'start')}if(a==='yes'&&cand)return save(cand.town,cand.vill);if(a==='pick')return show('pick');
if(a==='set'){var t=M.querySelector('.whst').value,v=M.querySelector('.whsv').value;if(!t||!v){say('鄉鎮和村里都要選。');return}return save(t,v)}
if(a==='gps'){if(!navigator.geolocation){say('這個瀏覽器拿不到位置，請自己選村里。');return}say('取得位置中…');navigator.geolocation.getCurrentPosition(function(p){
find(p.coords.latitude,p.coords.longitude,'定位到 ')},function(){say('沒拿到位置（沒有同意或訊號不好），請自己選村里，或在地圖上點你家附近。')},{enableHighAccuracy:true,timeout:12000,maximumAge:0});return}
if(a==='map'){var m=M.querySelector('.whmap');if(!m)return;if(!window.L){say('地圖還沒載入，請自己選村里。');return}m.hidden=false;say('在地圖上點一下你家的位置（放大看比較準）。');
window.ybMUX=window.ybMUX||function(map,m){try{if(!map||!m||m.getAttribute('data-mux'))return;m.setAttribute('data-mux','1');var d=document,t=window.matchMedia&&matchMedia('(pointer:coarse)').matches,h=d.createElement('div');h.className='maphint';var p=d.createElement('span');p.textContent=t?'👆 一指拖曳移動地圖，兩指張開放大、捏合縮小；要捲動頁面請滑地圖外面。':'🖱 按住拖曳移動地圖；按「＋／－」或點一下地圖後用滾輪放大縮小。';h.appendChild(p);var b=d.createElement('button');b.type='button';b.className='mapbig';b.textContent='⤢ 地圖放大';b.setAttribute('aria-pressed','false');b.onclick=function(){var on=m.classList.toggle('ybbig');b.setAttribute('aria-pressed',on?'true':'false');b.textContent=on?'⤡ 地圖縮小':'⤢ 地圖放大';setTimeout(function(){map.invalidateSize();if(on)m.scrollIntoView({block:'nearest'})},60)};h.appendChild(b);m.parentNode.insertBefore(h,m);if(!t){map.on('click focus',function(){map.scrollWheelZoom.enable()});m.addEventListener('mouseleave',function(){map.scrollWheelZoom.disable()})}}catch(x){}};map=L.map(m,{scrollWheelZoom:false}).setView([24.70,121.74],11);map.attributionControl.setPrefix(false);window.ybMUX(map,m);L.tileLayer('https://wmts.nlsc.gov.tw/wmts/EMAP/default/GoogleMapsCompatible/{z}/{y}/{x}',{maxZoom:19,attribution:'地圖資料：<a href="https://maps.nlsc.gov.tw/">內政部國土測繪中心</a>'}).addTo(map);
map.on('click',function(ev){if(!pin)pin=L.marker(ev.latlng,{keyboard:true,title:'你家附近'}).addTo(map);else pin.setLatLng(ev.latlng);var ll=ev.latlng;setTimeout(function(){find(ll.lat,ll.lng,'你點的位置在 ')},350)})}}
var H=ls('yb_home'),g=ls('yb_gps');if(hint()){}else if(ok(H))show('home');else if(g&&ok(g)&&g.vill&&typeof g.t==='number'&&Date.now()-g.t<2592000000){cand={town:g.town,vill:g.vill,how:'你剛剛在回報頁定位到 '};show('ask')}else{show('start');try{navigator.permissions&&navigator.permissions.query({name:'geolocation'}).then(function(q){if(q.state==='granted'&&!ok(ls('yb_home')))act('gps')}).catch(function(){})}catch(x){}var t='';try{t=localStorage.getItem('yb_etown')||'';if(!t){var q=ls('yl_id');t=(q&&q.town)||''}}catch(x){}if(t&&s.querySelector('.whp[data-t="'+t+'"]'))pick(t,true)}})();