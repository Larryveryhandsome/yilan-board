(function(){var f=document.getElementById('adf');if(!f)return;var D=JSON.parse(f.querySelector('.add').textContent),m=f.querySelector('.adm'),b=f.querySelector('button[type=submit]'),t0=Date.now(),busy=false;
f.hidden=false;var pv=document.getElementById('adpv'),cn=f.querySelector('.adcnt');
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function ic(k){var s=el('span','ic');s.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(D.icon[k]||D.icon.shop)+'<\/svg>';return s}
function prev(){var c=(f.querySelector('input[name=cat]:checked')||{}).value||'food',n=f.name.value.trim(),l=f.line.value.replace(/\s+/g,' ').trim();cn.textContent='已寫 '+l.length+' 字';
pv.querySelector('.ic').replaceWith(ic(c));pv.querySelector('b').textContent=n||'你的店名';pv.querySelector('small').textContent=l||'一句話介紹會出現在這裡';pv.querySelector('.adtw').textContent='宜蘭縣'+(f.town.value||'')}
f.addEventListener('input',prev);f.addEventListener('change',prev);
function card(r){var a=el('div','adcard');a.appendChild(el('span','adtag','廣告'));if(/^\/adimg\/\d{1,8}\.jpg(\?v=[0-9a-f]{1,12})?$/.test(r.img||'')){var im=el('img','adimg');im.src=D.api.replace(/api\/$/,'')+r.img.slice(1);im.alt='';im.loading='lazy';a.appendChild(im)}a.appendChild(ic(r.cat));a.appendChild(el('b',null,r.t));a.appendChild(el('small',null,r.s));a.appendChild(el('span','adtw','宜蘭縣'+r.town));
var g=el('a','adgo','在 Google 地圖看 ›');g.href=/^https:\/\/www\.google\.com\/maps\/search\//.test(r.u)?r.u:'#';g.target='_blank';g.rel='nofollow sponsored noopener';a.appendChild(g);
var x=el('button','adrp','檢舉');x.type='button';x.onclick=function(){if(x.disabled)return;if(x.dataset.c!=='1'){x.dataset.c='1';x.textContent='確定檢舉？再按一次';return}x.disabled=true;
fetch(D.api+'ad_report',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:r.id,hp:'',ms:Date.now()-t0})}).then(function(q){return q.json()}).then(function(j){x.textContent=j.ok?'已收到檢舉':(j.msg||'沒有送出')}).catch(function(){x.textContent='現在連不上'})};
a.appendChild(x);return a}
var Q=document.getElementById('adq'),R=document.getElementById('adrun'),N=document.getElementById('adno'),NR=document.getElementById('adnr'),items=[];
function md(s){return s?(+s.slice(5,7))+'/'+(+s.slice(8,10)):''}
function load(){if(!window.fetch)return;fetch(D.api+'ad_queue').then(function(r){return r.json()}).then(function(j){items=j.items||[];Q.textContent='';
[[j.running+' / '+j.cap,'刊登中'],[j.waiting,'排隊中'],[j.reviewing,'審核中'],[j.next?md(j.next):'—','現在送出，最快排到']].forEach(function(p){var d=el('div');d.appendChild(el('b',null,String(p[0])));d.appendChild(el('span',null,p[1]));Q.appendChild(d)});look()}).catch(function(){Q.textContent='';Q.appendChild(el('p','sub','現在連不上，排隊狀況暫時看不到。'))});
fetch(D.api+'ads').then(function(r){return r.json()}).then(function(j){R.textContent='';var it=j.items||[];if(!it.length){R.appendChild(el('p','sub','現在還沒有刊登中的廣告，你可以第一個排。'));return}it.forEach(function(r){R.appendChild(card(r))})}).catch(function(){R.textContent='';R.appendChild(el('p','sub','現在連不上。'))})}
function look(){var v=N.value.replace(/\D/g,'');if(!v){NR.textContent='';return}var r=items.filter(function(x){return String(x.no)===v})[0];
NR.textContent=r?('#'+v+'：'+r.st+(r.start?'，'+md(r.start)+'–'+md(r.end)+' 刊登（'+md(r.end)+' 下檔）':'')):('#'+v+'：查不到（可能還沒送出、沒通過，或已經下檔）')}
N.addEventListener('input',look);load();
f.onsubmit=function(ev){ev.preventDefault();if(busy)return;var c=(f.querySelector('input[name=cat]:checked')||{}).value||'',n=f.name.value.trim(),l=f.line.value.replace(/\s+/g,' ').trim();
if(n.length<2){m.textContent='請寫店名。';f.name.focus();return}if(!c){m.textContent='請選一個類別。';return}if(!f.town.value){m.textContent='請選鄉鎮市。';f.town.focus();return}
if(l.length<6){m.textContent='一句話介紹請寫 6 個字以上。';f.line.focus();return}if(!/^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$/.test(f.email.value.trim())){m.textContent='請留一個收得到信的 Email。';f.email.focus();return}
if(!f.agree.checked){m.textContent='請先勾選「我確認符合刊登規則」。';return}if(!window.fetch){m.textContent='這個瀏覽器沒辦法直接送出。';return}busy=true;b.disabled=true;m.textContent='送出中…';
var go=function(){fetch(D.api+'ad',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:n,cat:c,town:f.town.value,line:l,email:f.email.value.trim(),agree:true,hp:f.hp.value,ms:Date.now()-t0})})
.then(function(r){return r.json()}).then(function(j){if(j.ok){m.textContent=j.msg||'收到了！';f.reset();prev();t0=Date.now();if(j.no){N.value=j.no}load()}else{m.textContent=j.msg||'沒有送出，請稍後再試。'}})
.catch(function(){m.textContent='現在連不上，請稍後再試。'}).then(function(){busy=false;b.disabled=false})};
setTimeout(go,Math.max(0,D.wait-(Date.now()-t0)))};prev()})();
