(function(){var d=document,R=d.getElementById('sbapp');if(!R)return;var F=R.querySelector('.sbf');if(!F)return;
var AL={"上班": "上班族", "創業／做生意": "自己開店／創業", "找工作": "正在找工作", "務農／漁業": "農業"},K='yl_id',S={tags:[],cats:[],lv:[],town:'',q:'',sort:''},EXP={},FL=R.querySelector('.sbflat'),SN=F.querySelector('.sbsortnote');
var NA='金額只比卡片上的大字（官網原文）；每月給和一次給的沒有換算，請看原文。貸款、信用保證是可以借的額度、不是發給你的錢，排在補助後面；沒寫金額的排最後。',NC='條件數＝「給誰」那段列了幾項；項目少的通常比較容易符合（原則上，以官網為準）。沒寫給誰的排最後。',NOTE={'amt-d':NA,'amt-a':NA,'cond-a':NC,'cond-d':NC};
function num(a,k){var v=a.getAttribute(k);return v===null||v===''?NaN:+v}
function cmp(x,y){var m=S.sort.split('-'),k=m[0]==='amt'?'data-amt':'data-cond',dn=m[1]==='d'?-1:1,a=num(x,k),b=num(y,k),la=x.hasAttribute('data-loan'),lb=y.hasAttribute('data-loan');
if(m[0]==='amt'&&la!==lb)return la?1:-1;if(isNaN(a)!==isNaN(b))return isNaN(a)?1:-1;if(!isNaN(a)&&a!==b)return (a-b)*dn;return x.getAttribute('data-ord')-y.getAttribute('data-ord')}
var A=[].slice.call(R.querySelectorAll('.sbgs .sbi')),G=[].slice.call(R.querySelectorAll('.sbgs .sbg'));
var cnt=R.querySelector('.sbcount'),none=R.querySelector('.sbnone'),TR=F.querySelector('.sbtown'),TN=F.querySelector('.sbtownnote'),MN=F.querySelector('.sbmine');
var more=F.querySelector('.sbmorebox'),mb=F.querySelector('.sbmoreb'),qin=F.querySelector('#sbqin');
function sp(x){return x?String(x).split('|'):[]}
function has(a,b){for(var i=0;i<b.length;i++)if(a.indexOf(b[i])>=0)return true;return false}
function P(b){return b.getAttribute('aria-pressed')==='true'}
var st=null;try{st=JSON.parse(localStorage.getItem(K)||'null')}catch(x){st=null}
var mine=[];if(st&&typeof st==='object'&&!st.god){(Array.isArray(st.tags)?st.tags:[]).forEach(function(t){mine.push(AL[t]||t)});if(st.age)mine.push(String(st.age));
if(st.town&&st.town!=='不住宜蘭')S.town=String(st.town)}
var qid='';try{qid=new URLSearchParams(location.search).get('id')||''}catch(x){qid=''}
if(qid)mine=[AL[qid]||qid];
var hit=0;[].forEach.call(F.querySelectorAll('button[data-k=who]'),function(b){if(has(mine,sp(b.getAttribute('data-tags')))){b.setAttribute('aria-pressed','true');hit++}});
if(more&&more.querySelector('button[aria-pressed=true]')){more.hidden=false;if(mb)mb.setAttribute('aria-expanded','true')}
if(mb&&!more)mb.hidden=true;
if(hit&&MN){MN.hidden=false;MN.textContent=qid?'從「跟我有關」連過來：先列「'+qid+'」可以申請的，按按鈕可以改。':'已帶入你在「跟我有關」選的身分，按按鈕可以改。'}
G.forEach(function(g){var c=g.getAttribute('data-cat'),b=d.createElement('button');b.type='button';b.className='sbb sbgm';b.hidden=true;
b.addEventListener('click',function(){EXP[c]=!EXP[c];render()});g.appendChild(b)});
function collect(){S.tags=[];S.cats=[];S.lv=[];[].forEach.call(F.querySelectorAll('button[aria-pressed=true]'),function(b){var k=b.getAttribute('data-k'),v=b.getAttribute('data-v')||'';
if(k==='who')sp(b.getAttribute('data-tags')).forEach(function(t){if(S.tags.indexOf(t)<0)S.tags.push(t)});else if(k==='cat')S.cats.push(v);else if(k==='lv')S.lv.push(v)})}
function txt(a){var x='';['.sbt','.sbw','.sbwho'].forEach(function(s){var n=a.querySelector(s);if(n)x+=' '+n.textContent});return x.toLowerCase()}
function ok(a){if(S.tags.length&&!has(sp(a.getAttribute('data-tags')),S.tags))return false;if(S.cats.length&&!has(sp(a.getAttribute('data-cats')),S.cats))return false;
var lv=a.getAttribute('data-lv');if(S.lv.length&&S.lv.indexOf(lv)<0)return false;if(lv==='公所'&&S.town&&a.getAttribute('data-town')!==S.town)return false;
if(S.q){var t=txt(a),w=S.q.toLowerCase().split(/\s+/);for(var i=0;i<w.length;i++)if(w[i]&&t.indexOf(w[i])<0)return false}return true}
function active(){return S.tags.length||S.cats.length||S.lv.length||S.q}
function syncTown(){var on=S.lv.indexOf('公所')>=0;if(TR){TR.hidden=!on;[].forEach.call(TR.querySelectorAll('button'),function(b){b.setAttribute('aria-pressed',(b.getAttribute('data-v')||'')===S.town?'true':'false')})}
var lb=F.querySelector('button[data-k=lv][data-v=公所]');if(lb)lb.textContent='鄉鎮市公所'+(S.town?'（'+S.town+'）':'');
if(TN){TN.hidden=!S.town;TN.textContent=S.town?'鄉鎮市公所的補助只列「'+S.town+'」的；按「鄉鎮市公所」可以換鄉鎮。':''}}
function render(){if(SN){SN.hidden=!S.sort;SN.textContent=NOTE[S.sort]||''}if(S.sort&&FL){var L2=A.filter(ok).sort(cmp);A.forEach(function(a){a.hidden=true});
L2.forEach(function(a){FL.appendChild(a);a.hidden=false});FL.hidden=false;G.forEach(function(g){g.hidden=true});
if(cnt)cnt.textContent=(active()?'符合條件的有 ':'全部 ')+L2.length+' 筆';if(none)none.hidden=L2.length>0;syncTown();return}if(FL)FL.hidden=true;var by={},n=0;G.forEach(function(g){by[g.getAttribute('data-cat')]=[]});
A.forEach(function(a){var cs=sp(a.getAttribute('data-cats')),t=cs[0];if(S.cats.length)for(var i=0;i<cs.length;i++)if(S.cats.indexOf(cs[i])>=0&&by[cs[i]]){t=cs[i];break}
(by[t]||by[G[G.length-1].getAttribute('data-cat')]).push(a)});
G.forEach(function(g){var c=g.getAttribute('data-cat'),L=g.querySelector('.sbl'),its=by[c]||[],v=0;its.sort(function(x,y){return x.getAttribute('data-ord')-y.getAttribute('data-ord')});
its.forEach(function(a){L.appendChild(a);var m=ok(a);if(m)v++;a.hidden=!m||(v>5&&!EXP[c])});n+=v;g.hidden=!v;
var sn=g.querySelector('.sbn');if(sn)sn.textContent=v+' 筆';var b=g.querySelector('.sbgm');if(b){b.hidden=v<=5;b.textContent=EXP[c]?'收起來':'看全部 '+v+' 筆';b.setAttribute('aria-expanded',EXP[c]?'true':'false')}});
if(cnt)cnt.textContent=(active()?'符合條件的有 ':'全部 ')+n+' 筆';if(none)none.hidden=n>0;syncTown()}
F.addEventListener('click',function(ev){var b=ev.target.closest?ev.target.closest('button'):null;if(!b||!F.contains(b))return;var k=b.getAttribute('data-k');
if(b===mb){var o=more.hidden;more.hidden=!o;mb.setAttribute('aria-expanded',o?'true':'false');return}
if(k==='sort'){S.sort=b.getAttribute('data-v')||'';[].forEach.call(F.querySelectorAll('button[data-k=sort]'),function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});render();return}
if(k==='who'||k==='cat'||k==='lv')b.setAttribute('aria-pressed',P(b)?'false':'true');else if(k==='town')S.town=b.getAttribute('data-v')||'';
else if(k==='clear'){[].forEach.call(F.querySelectorAll('button[data-k=who],button[data-k=cat],button[data-k=lv]'),function(x){x.setAttribute('aria-pressed','false')});S.town='';S.q='';S.sort='';[].forEach.call(F.querySelectorAll('button[data-k=sort]'),function(x){x.setAttribute('aria-pressed',x.getAttribute('data-v')?'false':'true')});if(qin)qin.value='';EXP={};if(MN)MN.hidden=true}
else return;collect();render()});
if(qin)qin.addEventListener('input',function(){S.q=qin.value.trim();render()});
F.hidden=false;collect();render()})();
