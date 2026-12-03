(function(){var d=document,sec=d.getElementById('stance');if(!sec)return;
var D=JSON.parse(sec.querySelector('.std').textContent),API=D.api.replace(/\/?$/,'/'),T0=Date.now(),box=sec.querySelector('.stl'),tw=sec.querySelector('.stt');
var TOWN='',VIEW='',R=null;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(_){return null}}
function el(n,c,t){var x=d.createElement(n);if(c)x.className=c;if(t!=null)x.textContent=t;return x}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
TOWN=ls('stc:town')||'';
function key(p){return 'stc:'+(R&&R.period||'')+':'+p.id}
function townBtns(){tw.textContent='';if(!R||!R.towns)return;R.towns.forEach(function(t){var b=el('button',null,t.t);b.type='button';b.setAttribute('aria-pressed',TOWN===t.k?'true':'false');
 b.onclick=function(){TOWN=(TOWN===t.k?'':t.k);ls('stc:town',TOWN||null);townBtns()};tw.appendChild(b)})}
function load(){var u=API+'stance/results'+(VIEW?'?town='+encodeURIComponent(VIEW):'');
 fetch(u,{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(!j||!j.ok)throw 0;R=j;townBtns();draw()}).catch(function(){box.textContent='';box.appendChild(el('p','sub','暫時讀不到表態題目，稍後再來。'))})}
function draw(){box.textContent='';
 if(R.frozen){box.appendChild(el('p','stn',R.msg||'選舉期間依法暫停。'));return}
 if(!R.polls.length){box.appendChild(el('p','sub','這個月還沒有題目。'));return}
 var tn={};(R.towns||[]).forEach(function(t){tn[t.k]=t.t});
 R.polls.forEach(function(p){var k=el('div','stk'),mine=ls(key(p));
  k.appendChild(el('h3',null,p.kind==='bill'?'議會議案：'+p.title:p.title));
  if(p.kind==='bill'){var m=el('p','stm',(p.day?p.day.replace(/-/g,'/')+' 送議會｜':'')+'你支持這個案子嗎？');
   if(/^https:\/\/www\.ilcc\.gov\.tw\//.test(p.src||'')){var a=el('a',null,'看議案原文（宜蘭縣議會）›');a.href=p.src;a.target='_blank';a.rel='noopener';m.appendChild(d.createTextNode(' '));m.appendChild(a)}
   k.appendChild(m)}
  var o=el('div','sto');o.setAttribute('role','group');o.setAttribute('aria-label',p.title);
  shuf(p.opts).forEach(function(x){var b=el('button',null,x.t);b.type='button';b.setAttribute('aria-pressed',mine===x.k?'true':'false');
   b.onclick=function(){send(p,x)};o.appendChild(b)});k.appendChild(o);
  var me=el('p','stme');me.setAttribute('role','status');
  if(mine){var t='';p.opts.forEach(function(x){if(x.k===mine)t=x.t});me.textContent='你選了「'+t+'」，可以改。'}
  k.appendChild(me);
  if(mine){var rs=el('div','str');rs.appendChild(el('p','stn',R.note));
   if(VIEW||(p.town_ok&&p.town_ok.length)){var bw=el('div','sttw');var all=el('button',null,'全縣');all.type='button';all.setAttribute('aria-pressed',VIEW?'false':'true');all.onclick=function(){VIEW='';load()};bw.appendChild(all);
    (VIEW?[VIEW]:p.town_ok).forEach(function(c){var b=el('button',null,'只看'+(tn[c]||c));b.type='button';b.setAttribute('aria-pressed',VIEW===c?'true':'false');b.onclick=function(){VIEW=c;load()};bw.appendChild(b)});rs.appendChild(bw)}
   if(p.checking){rs.appendChild(el('p',null,'檢查中：這一題最近一小時的表態數異常，累計先暫停顯示。'))}
   else if(!(p.show&&p.n!=null&&p.n>=30)){rs.appendChild(el('p',null,'累積中：'+(VIEW?(tn[VIEW]||'')+' ':'')+'還不到 30 人表態，滿 30 人後顯示累計。'))}
   else{p.dist.forEach(function(x){var r=el('div','stbar'+(x.k===mine?' me':''));r.appendChild(el('b',null,x.t));var bar=el('span');var i=el('i');i.style.width=Math.max(0,Math.min(100,+x.pct||0))+'%';bar.appendChild(i);r.appendChild(bar);r.appendChild(el('s',null,(x.pct==null?'—':x.pct+'%')+(x.n==null?'':'（'+x.n+'）')));rs.appendChild(r)})}
   rs.appendChild(el('p','stx',(VIEW?(tn[VIEW]||'')+'｜':'全縣｜')+(p.show&&p.n!=null&&p.n>=30?'表態 '+p.n+' 人｜':'')+'統計期間 '+R.period.replace('-','/')+'（每月 1 日重新開始）｜更新 '+R.asof));
   k.appendChild(rs)}
  else{k.appendChild(el('p','stx','按了之後可以看到目前的累計。'))}
  box.appendChild(k)})}
function send(p,x){var hp=sec.querySelector('.sthp');
 fetch(API+'stance',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({poll:p.id,opt:x.k,town:TOWN,ms:Date.now()-T0,hp:hp?hp.value:''})})
 .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
  if(j&&j.ok&&j.saved){ls(key(p),x.k);load()}
  else if(j&&j.ok){ls(key(p),x.k);load();setTimeout(function(){var s=sec.querySelectorAll('.stme');s.forEach(function(e){if(e.textContent.indexOf(x.t)>=0)e.textContent+='（同一個網路今天按太多次，這次沒有算進累計）'})},600)}
  else{alert1(p,(j&&j.msg)||'沒送出去，稍後再試。')}})
 .catch(function(){alert1(p,'沒送出去，稍後再試。')})}
function alert1(p,msg){var ks=box.querySelectorAll('.stk');R.polls.forEach(function(q,i){if(q.id===p.id&&ks[i]){var m=ks[i].querySelector('.stme');if(m)m.textContent=msg}})}
load()})();