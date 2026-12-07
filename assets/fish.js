(function(){var d=document,f=d.getElementById('fsf'),L=d.getElementById('fslist');if(!f||!L)return;var D=JSON.parse(f.querySelector('.fsd').textContent),A=D.api,m=f.querySelector('.fsm'),b=f.querySelector('.fsgo'),pv=f.querySelector('.fsprev'),t0=Date.now(),IMG='',busy=false;f.hidden=false;
function el(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function show(items){L.textContent='';if(!items||!items.length){L.appendChild(el('p','sub','還沒有通過審核的漁獲。你最近釣到什麼？可以第一個曬上來。'));return}
items.forEach(function(r){if(!/^[a-f0-9]{16}$/.test(r.id||''))return;var fg=el('figure','fsit'),im=el('img');im.src='../photo/'+r.id+'.jpg';im.alt=(r.caption||'釣友的漁獲');im.loading='lazy';im.decoding='async';if(r.w&&r.h){im.width=r.w;im.height=r.h}fg.appendChild(im);
var c=el('figcaption'),p=String(r.caption||'').split('｜');c.appendChild(el('b',null,p[0]||'漁獲'));c.appendChild(el('span','fsk',(r.town||'')+(p[1]?'・'+p[1]:'')+'　'+(r.name||'')));
var x=el('button',null,'檢舉');x.type='button';x.onclick=function(){if(x.disabled)return;x.disabled=true;fetch(A+'photo_report',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:r.id,ms:Date.now()-t0})}).then(function(q){return q.json()}).then(function(j){x.textContent=j.ok?'已收到檢舉':(j.msg||'沒有送出')}).catch(function(){x.textContent='現在連不上';x.disabled=false})};
c.appendChild(d.createElement('br'));c.appendChild(x);fg.appendChild(c);L.appendChild(fg)})}
if(window.fetch){fetch(A+'fish').then(function(r){return r.json()}).then(function(j){show(j.photos)}).catch(function(){L.textContent='';L.appendChild(el('p','sub','現在連不上，照片暫時看不到。'))})}
f.f.addEventListener('change',function(){IMG='';pv.hidden=true;var x=f.f.files[0];if(!x)return;if(!/^image\//.test(x.type)){m.textContent='請選一張照片。';return}m.textContent='處理照片中…';
(window.createImageBitmap?createImageBitmap(x):Promise.reject()).then(function(bm){if(Math.min(bm.width,bm.height)<D.min){m.textContent='照片太小了，請換一張清楚一點的。';return}
var k=Math.min(1,1600/Math.max(bm.width,bm.height)),c=d.createElement('canvas');c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);IMG=c.toDataURL('image/jpeg',.86);pv.src=IMG;pv.hidden=false;m.textContent=''})
.catch(function(){m.textContent='讀不到這張照片，請換一張（建議 JPG）。'})});
f.addEventListener('submit',function(ev){ev.preventDefault();if(busy)return;var fs=(f.querySelector('input[name=fish]:checked')||{}).value||'';
if(!IMG){m.textContent='請先選一張照片。';return}if(!fs){m.textContent='選一下釣到什麼魚（不知道就選「其他魚種」）。';return}if(!f.town.value){m.textContent='請選鄉鎮市。';f.town.focus();return}if(!f.ok.checked){m.textContent='請勾選同意。';return}
if(!window.fetch){m.textContent='這個瀏覽器沒辦法直接送出。';return}busy=true;b.disabled=true;m.textContent='上傳中…';
fetch(A+'photo',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({cat:'fish',fish:fs,spot:f.spot.value,town:f.town.value,name:f.nm.value,img:IMG,ok_rights:1,hp:f.hp.value,ms:Date.now()-t0})})
.then(function(r){return r.json()}).then(function(j){if(j.ok&&j.code){m.textContent=j.msg+' 查詢碼：'+j.code+'（請截圖保存）';try{localStorage.setItem('yl_photo_code',j.code)}catch(x){}var q=d.querySelector('.fsq');if(q)q.code.value=j.code;f.reset();IMG='';pv.hidden=true}else m.textContent=j.msg||'沒有送出，請再試一次。'})
.catch(function(){m.textContent='網路連不上，請稍後再試。'}).then(function(){busy=false;b.disabled=false})});
var q=d.querySelector('.fsq');if(q){try{var sc=localStorage.getItem('yl_photo_code');if(sc)q.code.value=sc}catch(x){}
q.addEventListener('submit',function(ev){ev.preventDefault();var k2=(ev.submitter&&ev.submitter.value)||'status',qm=q.querySelector('.uqm');qm.textContent='查詢中…';
fetch(A+(k2==='withdraw'?'photo_withdraw':'photo_status'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:q.code.value,ms:Date.now()-t0})}).then(function(r){return r.json()}).then(function(j){qm.textContent=j.msg||''}).catch(function(){qm.textContent='網路連不上，請稍後再試。'})})}})();
