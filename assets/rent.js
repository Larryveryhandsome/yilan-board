(function(){var f=document.getElementById('rtf'),L=document.getElementById('rtlist');if(!f||!L)return;var D=JSON.parse(f.querySelector('.rtd').textContent),m=f.querySelector('.rtm'),b=f.querySelector('button[type=submit]'),t0=Date.now(),busy=false,W=D.wait||3200;f.hidden=false;
var cn=f.querySelector('.rtcnt');function cnt(){cn.textContent='已寫 '+f.body.value.replace(/\s+/g,' ').trim().length+' 字'}f.body.addEventListener('input',cnt);
[].forEach.call(f.querySelectorAll('.rtqb'),function(q){q.onclick=function(){var v=f.body.value;f.body.value=(v&&!/[，。！？\s]$/.test(v)?v+'，':v)+q.textContent;f.body.focus();cnt()}});
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function show(items){L.textContent='';if(!items||!items.length){L.appendChild(el('p','sub','還沒有通過審核的分享。你遇過的狀況，可以第一個寫下來提醒大家。'));return}
items.forEach(function(r){var d=el('article','rtit'),k=el('div','rtk');k.appendChild(el('b',null,r.cat));k.appendChild(el('span',null,r.town));k.appendChild(el('span',null,r.month));d.appendChild(k);d.appendChild(el('p',null,r.body));
var w=el('div','rtw','投稿人單方說法、未經查證'),x=el('button',null,'檢舉');x.type='button';x.onclick=function(){if(x.disabled)return;x.disabled=true;
fetch(D.api+'rent_report',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:r.id,hp:'',ms:Date.now()-t0})}).then(function(q){return q.json()}).then(function(j){x.textContent=j.ok?'已收到檢舉':(j.msg||'沒有送出')}).catch(function(){x.textContent='現在連不上';x.disabled=false})};
w.appendChild(x);d.appendChild(w);L.appendChild(d)})}
if(window.fetch){fetch(D.api+'rent').then(function(r){return r.json()}).then(function(j){show(j.items)}).catch(function(){L.textContent='';L.appendChild(el('p','sub','現在連不上，分享暫時看不到。'))})}
function done(){busy=false;b.disabled=false}
f.onsubmit=function(ev){ev.preventDefault();if(busy)return;var c=(f.querySelector('input[name=cat]:checked')||{}).value||'',tw=f.town.value,w=f.body.value.replace(/\s+/g,' ').trim();
if(!c){m.textContent='先按一個最接近的狀況。';return}if(!tw){m.textContent='請選鄉鎮市。';f.town.focus();return}if(w.length<D.min){m.textContent='請寫 '+D.min+' 個字以上，讓大家看得懂發生什麼事。';f.body.focus();return}
if(!window.fetch){m.textContent='這個瀏覽器沒辦法直接送出。';return}busy=true;b.disabled=true;m.textContent='送出中…';
var go=function(){fetch(D.api+'rent',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({cat:c,town:tw,body:w,hp:f.hp.value,ms:Date.now()-t0})})
.then(function(r){return r.json()}).then(function(j){if(j.ok){m.textContent='收到了，謝謝你提醒大家！我們看過、沒有個資問題就會放上來。';f.reset();cnt();t0=Date.now()}else{m.textContent=j.msg||'沒有送出，請稍後再試。'}})
.catch(function(){m.textContent='現在連不上，請稍後再試。'}).then(done)};
setTimeout(go,Math.max(0,W-(Date.now()-t0)))};})();
