(function(){var d=document,q=d.getElementById('vq');if(!q)return;var C=[].slice.call(d.querySelectorAll('.vgc')),B=[].slice.call(d.querySelectorAll('.vgb')),N=d.querySelector('.vgn0'),Z=d.querySelector('.vgnone'),T='',n0=N.textContent;
function nz(s){return String(s||'').replace(/臺/g,'台').replace(/\s+/g,'').toLowerCase()}
function kw(s){return nz(s).replace(/宜蘭縣|村里長|里長|村長|電話|地址|辦公處|聯絡|找/g,'')}
function run(){var k=kw(q.value),n=0;C.forEach(function(c){var ok=(!T||c.getAttribute('data-t')===T)&&(!k||nz(c.getAttribute('data-k')).indexOf(k)>=0);c.hidden=!ok;if(ok)n++});
N.textContent=(k||T)?('找到 '+n+' 個村里'):n0;Z.hidden=n>0;if(window.ybVill)window.ybVill(k,T)}
B.forEach(function(b){b.onclick=function(){T=b.getAttribute('data-t');B.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});run()}});
q.addEventListener('input',run);var m=location.search.match(/[?&]q=([^&]*)/);if(m){try{q.value=decodeURIComponent(m[1].replace(/\+/g,' '))}catch(x){}run()}
var h=location.hash.match(/^#v-(\d+)$/);if(h){var t=d.getElementById('v-'+h[1]);if(t)t.hidden=false}})();
(function(){var d=document,m=d.getElementById('vmap'),msg=d.getElementById('vmsg'),pk=d.getElementById('vmcard'),bt=d.getElementById('vgps');if(!m||!msg)return;
function say(t){msg.textContent=t}
if(!window.L){say('地圖載不出來，請用下面的名單找。');return}
var R={},K=[],map,G=null,GW=null,sel=null,hi=null,me=null,ac=null;
function el(t,c,x){var n=d.createElement(t);if(c)n.className=c;if(x)n.textContent=x;return n}
window.ybMUX=window.ybMUX||function(map,m){try{if(!map||!m||m.getAttribute('data-mux'))return;m.setAttribute('data-mux','1');var d=document,t=window.matchMedia&&matchMedia('(pointer:coarse)').matches,h=d.createElement('div');h.className='maphint';var p=d.createElement('span');p.textContent=t?'👆 一指拖曳移動地圖，兩指張開放大、捏合縮小；要捲動頁面請滑地圖外面。':'🖱 按住拖曳移動地圖；按「＋／－」或點一下地圖後用滾輪放大縮小。';h.appendChild(p);var b=d.createElement('button');b.type='button';b.className='mapbig';b.textContent='⤢ 地圖放大';b.setAttribute('aria-pressed','false');b.onclick=function(){var on=m.classList.toggle('ybbig');b.setAttribute('aria-pressed',on?'true':'false');b.textContent=on?'⤡ 地圖縮小':'⤢ 地圖放大';setTimeout(function(){map.invalidateSize();if(on)m.scrollIntoView({block:'nearest'})},60)};h.appendChild(b);m.parentNode.insertBefore(h,m);if(!t){map.on('click focus',function(){map.scrollWheelZoom.enable()});m.addEventListener('mouseleave',function(){map.scrollWheelZoom.disable()})}}catch(x){}};map=L.map(m,{scrollWheelZoom:false}).setView([24.70,121.74],11);map.attributionControl.setPrefix(false);window.ybMUX(map,m);
L.tileLayer('https://wmts.nlsc.gov.tw/wmts/EMAP/default/GoogleMapsCompatible/{z}/{y}/{x}',{maxZoom:19,attribution:'地圖資料：<a href="https://maps.nlsc.gov.tw/">內政部國土測繪中心</a>'}).addTo(map);
[].forEach.call(d.querySelectorAll('#vfind .vgc[data-pt]'),function(c){var p=c.getAttribute('data-pt').split(','),v=c.querySelector('.vgv').textContent,o={c:c,id:c.id.slice(2),ll:L.latLng(+p[1],+p[0]),lv:c.getAttribute('data-lv'),town:c.getAttribute('data-t'),v:v,n:c.getAttribute('data-mn')||'',t:c.getAttribute('data-mt')||'',s:c.getAttribute('data-ms')||''};
var k=el('div','vmk'),w=el('div','vmp'),f,s=c.getAttribute('data-mp');o.el=k;k.title=v+' '+(o.t?o.t+' ':'')+o.n;
if(s){f=el('img','vmf');f.alt='';f.width=44;f.height=44;o.img=f;o.src=s}else f=el('span','vmf',o.n.charAt(0)||'？');
w.appendChild(f);var b=el('span','vmn',o.n||'待公告');b.appendChild(el('small','',(o.t?o.t+'・':'')+v.slice(3)));w.appendChild(b);k.appendChild(w);k.appendChild(el('i','vmd '+o.lv));
o.mk=L.marker(o.ll,{icon:L.divIcon({className:'',html:k,iconSize:[0,0]}),keyboard:false,riseOnHover:true}).addTo(map);o.mk.on('click',function(){pick(o,'')});R[o.id]=o;K.push(o)});
/* 頭像疊到的先縮成小圓點，放大就會一個一個出現；選到的那一里永遠顯示 */
function lay(){var B=map.getBounds().pad(.15),P=[],L0=K.filter(function(o){return !o.c.hidden});if(sel)L0.sort(function(a,b){return(b===sel)-(a===sel)});
K.forEach(function(o){o.mk.getElement()&&(o.mk.getElement().style.display=o.c.hidden&&o!==sel?'none':'')});
L0.forEach(function(o){var f=false;if(B.contains(o.ll)){var p=map.latLngToContainerPoint(o.ll),r=[p.x-46,p.y-94,p.x+46,p.y+8];f=o===sel||!P.some(function(q){return r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]});if(f)P.push(r)}
if(f&&o.img&&!o.img.src)o.img.src=o.src;o.el.classList.toggle('full',f);o.mk.setZIndexOffset(o===sel?2000:f?1000:0)})}
map.on('zoomend moveend resize',lay);
function geo(cb){if(G)return cb(G);if(GW){GW.push(cb);return}GW=[cb];function end(j){var w=GW;GW=null;G=j;w.forEach(function(f){f(j)})}
fetch('../assets/geo/village.geojson').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){L.geoJSON(j,{interactive:false,renderer:L.canvas(),style:{color:'#333',weight:1,opacity:.45,fill:false}}).addTo(map);end(j)}).catch(function(){end(null)})}
function inr(x,y,r){var c=false;for(var i=0,j=r.length-1;i<r.length;j=i++){var a=r[i],e=r[j];if((a[1]>y)!==(e[1]>y)&&x<(e[0]-a[0])*(y-a[1])/(e[1]-a[1])+a[0])c=!c}return c}
function inp(x,y,g){var Q=g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[];return Q.some(function(q){return inr(x,y,q[0])&&!q.slice(1).some(function(h){return inr(x,y,h)})})}
function at(ll){for(var i=0;i<G.features.length;i++)if(inp(ll.lng,ll.lat,G.features[i].geometry))return R[G.features[i].properties.code]||null;return null}
var WHY={door:'地圖標記在公所公布的辦公處門牌位置。',near:'查不到一模一樣的門牌，地圖標記在同一條路、相差 4 號以內的隔壁門牌。',old:'公所官網還沒公布地址；地圖標記的是縣府 106–109 年公開資料裡，同一位村里長的辦公處位置，可能已經搬了。',area:'還沒有可以用的辦公處位置，地圖先標在這一里的範圍中央，不是辦公處位置。'};
function pick(o,how){sel=o;var c=o.c.cloneNode(true);c.removeAttribute('id');c.hidden=false;var g0=c.querySelector('.vmgo');if(g0)g0.remove();
var ot=+o.c.getAttribute('data-mo')||0;c.appendChild(el('p','vmw',(WHY[o.lv]||'')+(ot?(ot<50?'這個門牌就在本里界線旁邊，標記會落在框外一點點。':'這個門牌在本里界線外約 '+ot+' 公尺，所以標記會在框框外面，不是標錯。'):'')));if(o.lv!=='area'){var a=el('a','vmgo','用 Google 地圖帶路');a.href='https://www.google.com/maps/search/?api=1&query='+o.ll.lat+'%2C'+o.ll.lng;a.target='_blank';a.rel='noopener';c.appendChild(a)}
pk.textContent='';pk.appendChild(c);pk.hidden=false;
K.forEach(function(x){x.el.classList.toggle('on',x===o)});say((how||'')+o.v+'：'+o.s+'。框起來的是這一里的管轄範圍。');
geo(function(g){if(sel!==o)return;if(hi){map.removeLayer(hi);hi=null}var f=g&&g.features.filter(function(x){return x.properties.code===o.id})[0];if(!f){say(o.v+'：'+o.s+'。界線載不出來，只標位置。');map.setView(o.ll,16);lay();return}
hi=L.geoJSON(f,{interactive:false,style:{color:'#111',weight:4,opacity:.95,fillColor:'#1a66d6',fillOpacity:.14}}).addTo(map);var b=hi.getBounds().extend(o.ll);if(me&&how)b.extend(me.getLatLng());map.fitBounds(b,{paddingTopLeft:[50,96],paddingBottomRight:[50,24],maxZoom:17});lay()})}
function see(){var r=msg.getBoundingClientRect();window.scrollTo(0,Math.max(0,window.pageYOffset+r.top-84))}
map.on('click',function(ev){geo(function(g){if(!g){say('村里界線載不出來，請直接點頭像或用下面的名單找。');return}var o=at(ev.latlng);if(o)pick(o,'');else say('點的位置不在宜蘭縣的村里範圍內，請再點一次。')})});
function gps(auto){if(!navigator.geolocation){say('這個瀏覽器不能定位，請在地圖上點你家附近。');return}say('正在找你的位置…');
navigator.geolocation.getCurrentPosition(function(p){var ll=L.latLng(p.coords.latitude,p.coords.longitude),r=Math.round(p.coords.accuracy||0);geo(function(g){if(!g){say('村里界線載不出來，請直接點頭像或用下面的名單找。');return}
if(me)map.removeLayer(me);if(ac)map.removeLayer(ac);me=ac=null;var o=at(ll);if(!o){say('你現在的位置不在宜蘭縣，可以在地圖上點你家附近。');return}
ac=L.circle(ll,{radius:r,interactive:false,color:'#1a66d6',weight:1,fillOpacity:.08}).addTo(map);me=L.marker(ll,{keyboard:false,interactive:false,zIndexOffset:3000,icon:L.divIcon({className:'',html:el('div','vme'),iconSize:[18,18],iconAnchor:[9,9]})}).addTo(map);
pick(o,'你現在在 ');if(r>200)msg.appendChild(d.createTextNode('（定位誤差約 '+r+' 公尺，可能是隔壁的村里，也可以自己點地圖。）'));if(!auto)see()})},function(){say('沒有拿到你的位置（沒有同意定位，或訊號不好）。可以在地圖上點你家附近，一樣找得到。')},{enableHighAccuracy:true,timeout:12000,maximumAge:60000})}
if(bt)bt.onclick=function(){gps(false)};
d.getElementById('vfind').addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('button.vmgo');if(!b)return;var o=R[b.getAttribute('data-c')];if(o){pick(o,'');see()}});
window.ybVill=function(k,t){var S=K.filter(function(o){return !o.c.hidden});if(S.length===1){if(sel!==S[0])pick(S[0],'');return}if(sel&&sel.c.hidden){sel=null;pk.hidden=true;pk.textContent='';if(hi){map.removeLayer(hi);hi=null}K.forEach(function(x){x.el.classList.remove('on')});say('點頭像或地圖，就會框出那一里的管轄範圍。')}if((k||t)&&S.length)map.fitBounds(L.latLngBounds(S.map(function(o){return o.ll})),{padding:[50,60],maxZoom:16});lay()};
map.fitBounds(L.latLngBounds(K.filter(function(o){return /宜蘭市|羅東鎮|五結鄉|壯圍鄉|冬山鄉|員山鄉/.test(o.town)}).map(function(o){return o.ll})),{padding:[0,0]});lay();
var h=location.hash.match(/^#v-(\d+)$/),q=d.getElementById('vq');if(h&&R[h[1]])pick(R[h[1]],'');else if(q&&q.value)window.ybVill(q.value,'');else{geo(function(){});try{navigator.permissions&&navigator.permissions.query({name:'geolocation'}).then(function(s){if(s.state==='granted')gps(true)}).catch(function(){})}catch(x){}}
})();