(function(){var d=document,D=JSON.parse(d.getElementById('rdata').textContent),S={c:'',lat:null,lng:null,where:'',ph:[],n:0};
var q=(location.search.match(/[?&]c=(\w+)/)||[])[1];
function $(s){return d.querySelector(s)}function el(n,c,t){var x=d.createElement(n);if(c)x.className=c;if(t!=null)x.textContent=t;return x}
var cats=d.querySelectorAll('.rcat button'),phw=$('.rph'),out=$('.rout'),to=$('.rto'),wh=$('.rwhere');
function setc(c){S.c=c;S.ph=[];[].forEach.call(cats,function(b){b.setAttribute('aria-pressed',b.getAttribute('data-c')===c?'true':'false')});phw.textContent='';
(D.ph[c]||[]).forEach(function(t){var b=el('button',null,t);b.type='button';b.setAttribute('aria-pressed','false');b.onclick=function(){var i=S.ph.indexOf(t);if(i<0)S.ph.push(t);else S.ph.splice(i,1);b.setAttribute('aria-pressed',i<0?'true':'false');draw()};phw.appendChild(b)});draw()}
[].forEach.call(cats,function(b){b.onclick=function(){setc(b.getAttribute('data-c'))}});
var G=null,map=null,pin=null;function geo(cb){if(G)return cb(G);fetch('../assets/geo/village.geojson').then(function(r){return r.json()}).then(function(j){G=j;cb(G)}).catch(function(){cb(null)})}
function inr(x,y,r){var c=false;for(var i=0,j=r.length-1;i<r.length;j=i++){var a=r[i],b=r[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function inp(x,y,g){var P=g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[];for(var k=0;k<P.length;k++){if(inr(x,y,P[k][0])){var h=false;for(var m=1;m<P[k].length;m++)if(inr(x,y,P[k][m]))h=true;if(!h)return true}}return false}
function look(lat,lng){S.lat=+lat.toFixed(5);S.lng=+lng.toFixed(5);S.where='';wh.textContent='找鄉鎮和村里中…';draw();geo(function(g){if(!g){wh.textContent='座標 '+S.lat+', '+S.lng;draw();return}
var f=null;for(var i=0;i<g.features.length;i++){if(inp(S.lng,S.lat,g.features[i].geometry)){f=g.features[i];break}}
if(!f){S.where='';wh.textContent='這個位置不在宜蘭縣，請在地圖上重新點。';draw();return}var p=f.properties||{};S.where=(p.TOWNNAME||p.town||'')+(p.VILLNAME||p.vill||'');wh.textContent='位置：'+S.where+'（'+S.lat+', '+S.lng+'）';draw()})}
function showmap(lat,lng){var m=$('#rmap');m.hidden=false;if(!window.L){return}if(!map){map=L.map(m,{scrollWheelZoom:false}).setView([lat||24.70,lng||121.74],lat?17:11);
L.tileLayer('https://wmts.nlsc.gov.tw/wmts/EMAP/default/GoogleMapsCompatible/{z}/{y}/{x}',{maxZoom:19,attribution:'地圖資料：<a href="https://maps.nlsc.gov.tw/">內政部國土測繪中心</a>'}).addTo(map);
map.on('click',function(ev){put(ev.latlng.lat,ev.latlng.lng)})}else if(lat){map.setView([lat,lng],17)}setTimeout(function(){map.invalidateSize()},50)}
function put(lat,lng){if(!pin){pin=L.marker([lat,lng],{draggable:true,keyboard:true,title:'回報位置（可拖曳）'}).addTo(map);pin.on('dragend',function(){var p=pin.getLatLng();look(p.lat,p.lng)})}else pin.setLatLng([lat,lng]);look(lat,lng)}
$('.rpin').onclick=function(){showmap();wh.textContent='在地圖上點一下問題的位置（可以拖曳圖釘微調）。'};
$('.rgps').onclick=function(){if(!navigator.geolocation){wh.textContent='這個瀏覽器拿不到位置，請在地圖上點。';showmap();return}wh.textContent='取得位置中…';
navigator.geolocation.getCurrentPosition(function(p){showmap(p.coords.latitude,p.coords.longitude);if(map)put(p.coords.latitude,p.coords.longitude);else look(p.coords.latitude,p.coords.longitude)},function(){wh.textContent='沒拿到位置（沒有同意或訊號不好），請在地圖上點。';showmap()},{enableHighAccuracy:true,timeout:12000,maximumAge:0})};
var fi=d.querySelector('.rfile input'),pics=$('.rpics');fi.onchange=function(){pics.textContent='';S.n=0;[].forEach.call(fi.files,function(f,i){if(i>=6)return;var u=URL.createObjectURL(f),x;if(/^video\//.test(f.type)){x=el('video');x.muted=true;x.src=u}else{x=el('img');x.alt='你選的照片 '+(i+1);x.src=u}pics.appendChild(x);S.n++});draw()};
function txt(){if(!S.c||S.lat==null)return'';var t=new Date(),L2=['【宜蘭地方問題回報】','類別：'+D.cats[S.c]+(S.ph.length?'（'+S.ph.join('、')+'）':''),
'地點：'+(S.where||'宜蘭縣')+'（緯度 '+S.lat+'，經度 '+S.lng+'）','地圖：https://www.google.com/maps?q='+S.lat+','+S.lng];var r=$('#rtxt').value.trim();if(r)L2.push('狀況：'+r);if(S.n)L2.push('照片／影片：另外附上 '+S.n+' 個檔案');
L2.push('回報日期：'+t.getFullYear()+'/'+(t.getMonth()+1)+'/'+t.getDate());return L2.join('\n')}
function draw(){var t=txt();out.textContent=t||(S.c?'再選位置（第 2 步）。':'先選類別和位置。');to.textContent='';var tw=(S.where.match(/^..[市鎮鄉]/)||[''])[0];
D.mb.filter(function(m){var c=m['類別']||[],w=m['鄉鎮']||'';return(!S.c||!c.length||c.indexOf(S.c)>=0)&&(!w||w===tw)}).sort(function(a,b){return((a.r||{})[S.c]||9)-((b.r||{})[S.c]||9)}).slice(0,6).forEach(function(m){var li=el('li');li.appendChild(el('b',null,m['名稱']));if(m['管什麼'])li.appendChild(el('span','rwhy',m['管什麼']));var a=el('a',null,'打開信箱，貼上內容 ›');a.href=m['網址'];a.target='_blank';a.rel='noopener';li.appendChild(a);to.appendChild(li)})}
$('#rtxt').addEventListener('input',draw);
$('.rcopy').onclick=function(){var t=txt(),m=$('.rmsg');if(!t){m.textContent='先選類別和位置。';return}function fb(){var r=d.createRange();r.selectNodeContents(out);var s=getSelection();s.removeAllRanges();s.addRange(r);m.textContent='已幫你選好文字，請長按複製。'}
try{navigator.clipboard.writeText(t).then(function(){m.textContent='已複製。打開下面的信箱，貼上就好。'},fb)}catch(x){fb()}};

var T0=Date.now(),sb=$('.rsend'),sm=$('.rsmsg'),ck=$('#rpub');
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
P.forEach(function(p,i){var isx=i===items.length-1,a=el('a',{href:D.go+(isx?'#report':'#wish')});var cl=isx?'bx':('b'+Math.min(3,i));
a.appendChild(el('circle',{cx:p.x.toFixed(1),cy:p.y.toFixed(1),r:p.r.toFixed(1),'class':cl}));
var tc=isx?'tx':(i<2?'tl':'td'),fs=Math.max(12,Math.min(22,p.r/3.2));
if(isx){var f2=Math.max(11,Math.min(14,p.r/3.4));a.appendChild(el('text',{x:p.x,y:p.y-f2*0.6,'class':tc,'font-size':f2*1.3},'＋'));a.appendChild(el('text',{x:p.x,y:p.y+f2*0.75,'class':tc,'font-size':f2},'你的聲音'))}
else{var nm=p.k.length>5&&p.r<52?p.k.slice(0,4)+'…':p.k;a.appendChild(el('text',{x:p.x,y:p.y-fs*0.55,'class':tc,'font-size':fs},nm));a.appendChild(el('text',{x:p.x,y:p.y+fs*0.7,'class':tc,'font-size':fs*0.9},p.v+' 則'))}
a.setAttribute('aria-label',isx?'說說你的聲音':(p.k+' '+p.v+' 則'));svg.appendChild(a)});box.appendChild(svg);
T.forEach(function(t){var li=d.createElement('li'),b=d.createElement('b');b.textContent=t[0];li.appendChild(b);li.appendChild(d.createTextNode(' '+t[1]+' 則'));ul.appendChild(li)})}
draw(D.s);var last=D.s;window.addEventListener('resize',function(){draw(last)});
try{fetch(D.api+'voice_stats',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){if(j&&j.ok){last=j;draw(j)}}).catch(function(){})}catch(x){}})})();(function(){var d=document,box=d.getElementById('rplist');if(!box)return;var D=JSON.parse(d.getElementById('rdata').textContent),API=D.api,HOST=API.replace(/\/api\/?$/,'');
function el(n,c,t){var x=d.createElement(n);if(c)x.className=c;if(t!=null)x.textContent=t;return x}
fetch(API+'reports',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){var L=(j&&j.reports)||[],ul=box.querySelector('.rpl'),em=box.querySelector('.rpe');ul.textContent='';
if(!L.length){em.hidden=false;return}em.hidden=true;L.forEach(function(x){var li=el('li');li.appendChild(el('div','rh',x.cat_name+(x.ph&&x.ph.length?'｜'+x.ph.join('、'):'')));
li.appendChild(el('div','rm',(x.where||'宜蘭縣')+'・'+(x.day||'').replace(/^\d{4}-/,'').replace('-','/')));if(x.body)li.appendChild(el('p',null,x.body));
if(x.media&&x.media.length){var md=el('div','rmd');x.media.forEach(function(m){if(!/^\/rmedia\/[a-f0-9_]+\.(jpg|mp4|webm)$/.test(m))return;var v;if(/\.jpg$/.test(m)){v=el('img');v.alt='回報照片';v.loading='lazy'}else{v=el('video');v.controls=true;v.preload='metadata';v.setAttribute('playsinline','')}v.src=HOST+m;md.appendChild(v)});li.appendChild(md)}
if(x.lat!=null){var a=el('a',null,'看大概位置 ›');a.href='https://maps.nlsc.gov.tw/T09/mapshow.action?In_type=web&zoom=16&lat='+x.lat+'&lon='+x.lng;a.target='_blank';a.rel='noopener';li.appendChild(a)}ul.appendChild(li)})}).catch(function(){box.querySelector('.rpe').hidden=false})})();