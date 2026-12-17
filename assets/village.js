(function(){var d=document,q=d.getElementById('vq');if(!q)return;var C=[].slice.call(d.querySelectorAll('.vgc')),B=[].slice.call(d.querySelectorAll('.vgb')),N=d.querySelector('.vgn0'),Z=d.querySelector('.vgnone'),T='',n0=N.textContent;
function nz(s){return String(s||'').replace(/臺/g,'台').replace(/\s+/g,'').toLowerCase()}
function kw(s){return nz(s).replace(/宜蘭縣|村里長|里長|村長|電話|地址|辦公處|聯絡|找/g,'')}
function run(){var k=kw(q.value),n=0;C.forEach(function(c){var ok=(!T||c.getAttribute('data-t')===T)&&(!k||nz(c.getAttribute('data-k')).indexOf(k)>=0);c.hidden=!ok;if(ok)n++});
N.textContent=(k||T)?('找到 '+n+' 個村里'):n0;Z.hidden=n>0}
B.forEach(function(b){b.onclick=function(){T=b.getAttribute('data-t');B.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});run()}});
q.addEventListener('input',run);var m=location.search.match(/[?&]q=([^&]*)/);if(m){try{q.value=decodeURIComponent(m[1].replace(/\+/g,' '))}catch(x){}run()}
var h=location.hash.match(/^#v-(\d+)$/);if(h){var t=d.getElementById('v-'+h[1]);if(t)t.hidden=false}})();