(function(){var d=document;[].forEach.call(d.querySelectorAll('.vbub'),function(sec){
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
draw(D.s);var last=D.s;window.addEventListener('resize',function(){draw(last)});refresh()})})();