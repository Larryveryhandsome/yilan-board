(function(){var f=document.getElementById('ftf');if(!f)return;var D=JSON.parse(f.querySelector('.ftd').textContent),m=f.querySelector('.ftm'),b=f.querySelector('button[type=submit]'),t0=Date.now(),busy=false,W=D.wait||3200;f.hidden=false;
function done(){busy=false;b.disabled=false}
f.onsubmit=function(ev){ev.preventDefault();if(busy)return;var c=(f.querySelector('input[name=cat]:checked')||{}).value||'',w=f.what.value.replace(/\s+/g,' ').trim();
if(!c){m.textContent='先按一個你想要的類別。';return}if(c===D.free&&w.length<4){m.textContent='選了「自己打字」，請寫一下想要什麼（至少 4 個字）。';f.what.focus();return}
if(!window.fetch){m.textContent='這個瀏覽器沒辦法直接送出。';return}busy=true;b.disabled=true;m.textContent='送出中…';
var go=function(){fetch(D.api+'wish',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({cat:c,what:w,page:location.pathname.slice(0,40),hp:f.hp.value,ms:Date.now()-t0})})
.then(function(r){return r.json()}).then(function(j){if(j.ok){m.textContent='收到了，謝謝！我們每天整理，原則上會照大家最想要的先排進去做。';f.reset();t0=Date.now()}else{m.textContent=j.msg||'沒有送出，請稍後再試。'}})
.catch(function(){m.textContent='現在連不上，請稍後再試。'}).then(done)};
setTimeout(go,Math.max(0,W-(Date.now()-t0)))};})();
