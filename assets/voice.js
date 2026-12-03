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
if(q&&D.cats[q])setc(q);draw()})();