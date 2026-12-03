(function(){var d=document,sec=d.getElementById('rate');if(!sec)return;
var D=JSON.parse(sec.querySelector('.rpt-j').textContent),API=D.api.replace(/\/?$/,'/'),T0=Date.now(),box=sec.querySelector('.rpt-l'),R=null;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(_){return null}}
function el(n,c,t){var x=d.createElement(n);if(c)x.className=c;if(t!=null)x.textContent=t;return x}
function roc(s){var m=/^(\d{4})-(\d\d)-(\d\d)/.exec(s||'');return m?(m[1]-1911)+'/'+(+m[2])+'/'+(+m[3]):''}
function key(p){return 'rpt:'+(R&&R.period||'')+':'+p.id}
function load(){fetch(API+'rate/results',{cache:'no-store'}).then(function(r){if(r.status===404){sec.hidden=true;throw 1}if(!r.ok)throw 0;return r.json()})
 .then(function(j){if(!j||!j.ok)throw 0;R=j;draw()}).catch(function(x){if(x===1)return;box.textContent='';box.appendChild(el('p','sub','暫時讀不到，稍後再來。'))})}
function draw(){box.textContent='';
 if(R.frozen){box.appendChild(el('p','rpt-n',R.msg||'選舉期間依法暫停。'));return}
 if(!R.polls.length){box.appendChild(el('p','sub','這個月沒有符合條件的案子（議會決議滿 6 個月、寫到鄉鎮市）。'));return}
 R.polls.forEach(function(p){var k=el('div','rpk'),mine=ls(key(p));k.appendChild(el('h4',null,p.title));
  k.appendChild(el('p','rpm',(p.no?'案號 '+p.no+'｜':'')+(p.day?'議會決議 '+roc(p.day)+'｜':'')+'這件事，你在現場看到成果了嗎？'));
  var o=el('div','rpo');o.setAttribute('role','group');o.setAttribute('aria-label','這件事，你在現場看到成果了嗎？');
  p.opts.forEach(function(x){var b=el('button',null,x.t);b.type='button';b.setAttribute('aria-pressed',mine===x.k?'true':'false');b.onclick=function(){send(p,x,k)};o.appendChild(b)});k.appendChild(o);
  var me=el('p','rpme');me.setAttribute('role','status');if(mine){p.opts.forEach(function(x){if(x.k===mine)me.textContent='你選了「'+x.t+'」，可以改。'})}k.appendChild(me);
  if(mine){k.appendChild(el('p','rpt-n',R.note));
   if(p.checking)k.appendChild(el('p',null,'檢查中：這一案最近一小時的回饋數異常，累計先暫停顯示。'));
   else if(!(p.show&&p.n!=null&&p.n>=30))k.appendChild(el('p',null,'累積中：滿 30 人後顯示累計。'));
   else p.dist.forEach(function(x){var r=el('div','rpbar');r.appendChild(el('b',null,x.t));var s=el('span'),i=el('i');i.style.width=Math.max(0,Math.min(100,+x.pct||0))+'%';s.appendChild(i);r.appendChild(s);r.appendChild(el('s',null,x.n+' 人'));k.appendChild(r)});
   k.appendChild(el('p','rpx','統計期間 '+R.period.replace('-','/')+'（每月 1 日重新開始）｜更新 '+R.asof))}
  else k.appendChild(el('p','rpx','按了之後可以看到目前的累計。'));
  var a=el('a','rpa','我要回報現場狀況（附照片、先審後上）›');a.href='../voice/#report';k.appendChild(a);
  box.appendChild(k)})}
function send(p,x,k){var hp=sec.querySelector('.rpt-hp');
 fetch(API+'rate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({poll:p.id,opt:x.k,ms:Date.now()-T0,hp:hp?hp.value:''})})
 .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(j&&j.ok){ls(key(p),x.k);load()}else{var m=k.querySelector('.rpme');if(m)m.textContent=(j&&j.msg)||'沒送出去，稍後再試。'}})
 .catch(function(){var m=k.querySelector('.rpme');if(m)m.textContent='沒送出去，稍後再試。'})}
load()})();