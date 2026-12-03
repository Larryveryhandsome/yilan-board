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
a.appendChild(el('circle',{cx:p.x.toFixed(1),cy:p.y.toFixed(1),r:p.r.toFixed(1),'class':cl}));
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
fetch(D.api+'opinion',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({topic:tp,body:v,hp:F.querySelector('.vbhp').value,ms:Date.now()-T0,dev:dev,pub:pub})}).then(function(r){return r.json()}).then(function(j){
if(j&&j.ok){msg.textContent=pub?'收到了，謝謝你！審核通過後大家就看得到（不會顯示你的名字）。':'收到了，謝謝你！已經算進球的數字。';tx.value='';F.querySelector('.vbcnt').textContent='0';refresh()}else{msg.textContent=(j&&j.msg)||'沒有送出，請稍後再試。'}
}).catch(function(){msg.textContent='現在連不上，請稍後再試。'}).then(function(){[].forEach.call(bs,function(x){x.disabled=false})})}});
function li(x){var l=d.createElement('li'),m=d.createElement('div'),pp=d.createElement('p');m.className='vm';m.textContent=(x.kind==='report'?'地方問題回報':'縣民意見')+'・'+(x.topic||'')+(x.where?'・'+x.where:'')+'・'+String(x.day||'').replace(/^\d{4}-/,'').replace('-','/');pp.textContent=x.body||'';l.appendChild(m);l.appendChild(pp);return l}
function showP(k){var L=(VS.items||[]).filter(function(x){return !k||x.topic===k}),pv=0,P=VS.private||{};for(var t in P){if(!k||t===k)pv+=P[t]}
PN.querySelector('.vbh3').textContent=(k||'大家說了什麼')+(L.length?'：公開 '+L.length+' 則':'');var ul=PN.querySelector('.vbpl');ul.textContent='';L.slice(0,60).forEach(function(x){ul.appendChild(li(x))});
PN.querySelector('.vbpn').textContent=(L.length?'':'還沒有公開的內容。')+(pv?'另有 '+pv+' 則選擇不公開（原文不公開，只算進球的數字）。':'')+'公開的內容是縣民匿名寫的、經審核才出現，未經本站查證，不代表本站立場。'}
function openP(k){F.hidden=true;PN.hidden=false;PN.querySelector('.vbh3').textContent=(k||'大家說了什麼')+'：讀取中…';PN.querySelector('.vbpl').textContent='';PN.querySelector('.vbpn').textContent='';
if(VS){showP(k);return}fetch(D.api+'voices',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){if(!j||!j.ok)throw 0;VS=j;showP(k)}).catch(function(){PN.querySelector('.vbh3').textContent=(k||'大家說了什麼');PN.querySelector('.vbpn').textContent='現在連不上，請稍後再試。'})}
PN.querySelector('.vbx1').onclick=function(){PN.hidden=true};var ba=sec.querySelector('.vball');if(ba)ba.onclick=function(){openP('')};
function refresh(){VS=null;try{fetch(D.api+'voice_stats',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){if(j&&j.ok){last=j;draw(j)}}).catch(function(){})}catch(x){}}
draw(D.s);var last=D.s;window.addEventListener('resize',function(){draw(last)});refresh()})})();