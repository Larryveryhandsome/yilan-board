(function(){if(window.__whale)return;var d=document,R=d.documentElement;
var SP={c:[{k:'spin',n:'飛旋海豚',L:66,c:'#7f93a5',w:5,t:'會跳出水面轉圈，宜蘭外海賞鯨很常看到。'},
{k:'risso',n:'花紋海豚',L:78,c:'#aab7c1',w:3,t:'身上有很多白色刮痕，頭圓圓的、沒有長嘴巴。',scar:1,nob:1},
{k:'bottle',n:'瓶鼻海豚',L:84,c:'#8796a3',w:3,t:'嘴巴短短的像瓶口，個子比飛旋海豚大。'},
{k:'spot',n:'熱帶斑海豚',L:64,c:'#6f8292',w:3,t:'長大以後身上會出現斑點。',spot:1},
{k:'sperm',n:'抹香鯨',L:170,c:'#4d5b68',w:1,t:'頭又大又方，比較少見，看到算運氣好。',big:1}],
f:[{k:'mack',n:'鯖魚',L:30,c:'#4f7fa0',p:1,w:6,t:'背上有波浪花紋，南方澳漁港很有名的魚。',str:1},
{k:'hair',n:'白帶魚',L:58,c:'#c4cfd7',p:2,w:3,t:'身體又長又扁，全身銀白色。',thin:1},
{k:'mahi',n:'鬼頭刀',L:44,c:'#d4ac36',p:3,w:2,t:'顏色鮮豔、額頭高高的，游得很快。'},
{k:'fly',n:'飛魚',L:30,c:'#5c86b3',p:2,w:3,t:'胸鰭很大，會飛出水面滑翔。',fly:1}]};
var ISL=new Path2D('M196 640C199 639 206 637 214 634C222 631 232 627 243 622C254 617 264 611 278 602C292 593 310 579 326 568C342 557 358 546 374 537C390 528 406 523 422 515C438 508 452 500 468 492C484 485 510 474 518 470C523 472 537 477 546 482C555 488 564 495 574 503C584 511 595 521 606 530C617 539 628 548 638 557C648 566 656 577 664 585C672 593 681 604 688 604C695 605 701 594 708 588C715 583 723 576 730 571C737 566 745 564 752 560C759 556 767 551 770 549C772 551 778 553 781 558C784 563 787 570 789 578C791 586 793 596 795 606C797 616 798 634 799 640Z');
var st=d.createElement('style');st.textContent='.wg{position:fixed;inset:0;z-index:200;background:var(--bg);color:var(--fg);display:flex;flex-direction:column;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)}'+
'.wgbar{display:flex;align-items:center;gap:10px;padding:8px max(12px,env(safe-area-inset-left,0px));border-bottom:1px solid var(--line);min-height:52px}.wgbar b{font-size:1rem}.wghud{flex:1;text-align:right;font-variant-numeric:tabular-nums;color:var(--muted);font-size:.92rem}'+
'.wgx{width:44px;height:44px;border:0;background:none;color:var(--fg);font-size:1.2rem;cursor:pointer}.wgc{position:relative;flex:1;min-height:0}.wgc canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}'+
'.wgm{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:16px;background:color-mix(in srgb,var(--bg) 70%,transparent)}.wgm[hidden]{display:none}'+
'.wgp{max-width:440px;width:100%;max-height:100%;overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px 18px;box-shadow:0 10px 30px rgba(0,0,0,.18)}'+
'.wgp h2{margin:0 0 8px;font-size:1.25rem}.wgp p{margin:6px 0;line-height:1.6}.wgp ul{margin:6px 0;padding-left:1.2em;line-height:1.6}.wgp small{color:var(--muted)}'+
'.wgg{min-height:48px;padding:0 22px;border-radius:24px;border:0;background:var(--accent);color:var(--card);font:inherit;font-weight:700;cursor:pointer;margin:8px 8px 0 0}.wgg.s{background:var(--chip);color:var(--fg);border:1px solid var(--line)}';
d.head.appendChild(st);
var ov=null,cv,cx,hud,mp,W=0,H=0,WL=0,K=1,dpr=1,run=false,raf=0,last=0,T=0,score=0,photos=0,fishN=0,F=[],C=[],FX=[],seen={},nextC=0,trig=null,col={};
function css(n,f){var v=getComputedStyle(R).getPropertyValue(n).trim();return v||f}
function rnd(a,b){return a+Math.random()*(b-a)}
function pickW(a){var s=0,i;for(i=0;i<a.length;i++)s+=a[i].w;var r=Math.random()*s;for(i=0;i<a.length;i++){r-=a[i].w;if(r<=0)return a[i]}return a[0]}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function best(v){try{if(v!=null)localStorage.setItem('yb_whale_best',String(v));return +localStorage.getItem('yb_whale_best')||0}catch(x){return 0}}
function size(){var r=cv.parentNode.getBoundingClientRect();dpr=Math.min(window.devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cx.setTransform(dpr,0,0,dpr,0,0);WL=H*.34;K=Math.max(.55,Math.min(1.25,Math.min(W,H*1.5)/900))}
function build(){ov=d.createElement('div');ov.className='wg';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','龜山島賞鯨捕魚');
ov.innerHTML='<div class=wgbar><b>🐋 龜山島賞鯨捕魚</b><span class=wghud aria-live=off></span><button type=button class=wgx aria-label="關閉遊戲">✕</button></div><div class=wgc><canvas aria-label="遊戲畫面：點跳出水面的鯨豚拍照，點水裡的魚撒網"></canvas><div class=wgm></div></div>';
d.body.appendChild(ov);cv=ov.querySelector('canvas');cx=cv.getContext('2d');hud=ov.querySelector('.wghud');mp=ov.querySelector('.wgm');
ov.querySelector('.wgx').onclick=close;ov.addEventListener('keydown',function(e){if(e.key==='Escape')close();if(e.key==='Tab'){var f=ov.querySelectorAll('button'),a=f[0],z=f[f.length-1];if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}}});
cv.addEventListener('pointerdown',tap);window.addEventListener('resize',function(){if(ov&&!ov.hidden){size();if(!run)draw()}});
d.addEventListener('visibilitychange',function(){if(d.hidden&&run){run=false;cancelAnimationFrame(raf);panel('pause')}})}
function colors(){col={sky:css('--sky','#8ec9e6'),wat:css('--water','#e4f2f4'),isl:css('--island','#506f84'),fg:css('--fg','#1d2b33'),card:css('--card','#fff'),acc:css('--accent','#1f6f93')}}
function open(b){trig=b||null;if(!ov)build();colors();ov.hidden=false;R.style.overflow='hidden';size();reset();draw();panel('start')}
function close(){run=false;cancelAnimationFrame(raf);if(ov)ov.hidden=true;R.style.overflow='';if(trig)trig.focus()}
function reset(){T=45;score=0;photos=0;fishN=0;F=[];C=[];FX=[];seen={};nextC=1.2;for(var i=0;i<6;i++)F.push(fish(true))}
function panel(k){var h='';if(k==='start')h='<h2>龜山島賞鯨捕魚</h2><ul><li><b>鯨豚跳出水面</b>時點牠＝拍照，＋5 分</li><li><b>水裡的魚</b>點下去＝撒網撈魚，依魚種 ＋1～3 分</li><li>鯨豚是保育類，<b>撒網撈到鯨豚會扣 3 分</b>，要等牠跳出水面再拍</li></ul><p>時間 45 秒。</p><button type=button class=wgg data-g=go>開始</button><p><small>遊戲是示意。真的出海賞鯨，鯨豚出不出現要看天氣和海況。</small></p>';
else if(k==='pause')h='<h2>暫停中</h2><button type=button class=wgg data-g=on>繼續</button><button type=button class="wgg s" data-g=x>離開</button>';
else{var b0=best(),nb=score>b0;if(nb)best(score);var L=[];SP.c.concat(SP.f).forEach(function(s){if(seen[s.k])L.push('<li><b>'+esc(s.n)+'</b>：'+esc(s.t)+'</li>')});
h='<h2>時間到！'+score+' 分'+(nb?'（新紀錄）':'')+'</h2><p>拍到鯨豚 '+photos+' 次、撈到魚 '+fishN+' 條。'+(nb||!b0?'':'你的最高分 '+b0+' 分。')+'</p>'+(L.length?'<p>這次看到的：</p><ul>'+L.join('')+'</ul>':'')+'<button type=button class=wgg data-g=re>再玩一次</button><button type=button class="wgg s" data-g=x>離開</button><p><small>最高分只存在你這支手機。</small></p>'}
mp.innerHTML='<div class=wgp>'+h+'</div>';mp.hidden=false;[].forEach.call(mp.querySelectorAll('[data-g]'),function(x){x.onclick=function(){var g=x.getAttribute('data-g');if(g==='x')return close();if(g==='re'){reset()}mp.hidden=true;run=true;last=performance.now();raf=requestAnimationFrame(loop)}});var f=mp.querySelector('.wgg');f&&f.focus()}
function fish(init){var s=pickW(SP.f),dir=Math.random()<.5?1:-1,L=s.L*K;return{s:s,dir:dir,x:init?rnd(0,W):(dir>0?-L:W+L),y:rnd(WL+34*K,H-24*K),v:rnd(40,95)*K*(s.k==='mahi'?1.6:1),ph:rnd(0,6),jt:s.fly?rnd(2,6):0,j:0,vy:0}}
function cet(){var s=Math.random()<.12?SP.c[4]:pickW(SP.c.slice(0,4)),dir=Math.random()<.5?1:-1,L=s.L*K;return{s:s,dir:dir,x:dir>0?-L:W+L,y:WL+rnd(28,60)*K,v:rnd(55,85)*K*(s.big?.55:1),tj:rnd(.8,2.2),jp:-1,jd:s.big?2.2:1.25,gone:0}}
function up(o){return o.jp>=0}
function cy(o){if(!up(o))return o.y;var p=o.jp;return o.s.big?WL-Math.sin(Math.PI*Math.min(1,p*1.6))*10*K+ (p>.8?(p-.8)*60*K:0):WL+18*K-Math.sin(Math.PI*p)*(H*.17+18*K)}
function loop(t){if(!run)return;var dt=Math.min(.05,(t-last)/1000);last=t;step(dt);draw();if(T<=0){run=false;panel('end');return}raf=requestAnimationFrame(loop)}
function step(dt){T-=dt;var i,o;for(i=F.length-1;i>=0;i--){o=F[i];o.x+=o.dir*o.v*dt;o.ph+=dt*6;if(o.s.fly){if(o.j){o.vy+=520*K*dt;o.y+=o.vy*dt;if(o.y>=o.by){o.y=o.by;o.j=0;o.jt=rnd(3,7)}}else{o.jt-=dt;if(o.jt<=0&&o.y<WL+120*K){o.j=1;o.by=o.y;o.vy=-Math.sqrt(2*520*K*(o.y-WL+50*K))}}}
if(o.x<-120*K||o.x>W+120*K)F.splice(i,1)}while(F.length<6+Math.floor((45-T)/12))F.push(fish());
nextC-=dt;if(nextC<=0&&C.length<2){C.push(cet());nextC=rnd(2,4.5)}
for(i=C.length-1;i>=0;i--){o=C[i];o.x+=o.dir*o.v*dt;if(o.jp>=0){o.jp+=dt/o.jd;if(o.jp>=1){o.jp=-1;o.tj=rnd(1.2,2.6)}}else{o.tj-=dt;if(o.tj<=0&&o.x>40&&o.x<W-40)o.jp=0}if(o.x<-220*K||o.x>W+220*K)C.splice(i,1)}
for(i=FX.length-1;i>=0;i--){FX[i].t+=dt;if(FX[i].t>FX[i].d)FX.splice(i,1)}
hud.textContent='剩 '+Math.max(0,Math.ceil(T))+' 秒｜'+score+' 分'}
function pop(x,y,txt,good){FX.push({k:'t',x:x,y:y,txt:txt,g:good,t:0,d:1.3})}
function tap(e){if(!run)return;var r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,i,o,hit=false;
for(i=0;i<C.length;i++){o=C[i];if(up(o)&&cy(o)<WL+8*K&&Math.abs(x-o.x)<o.s.L*K*.62+16&&Math.abs(y-cy(o))<(o.s.big?44:34)*K+16){score+=5;photos++;seen[o.s.k]=1;pop(o.x,cy(o)-30*K,'📸 拍到'+o.s.n+' +5',1);FX.push({k:'f',t:0,d:.25});return}}
if(y<WL){pop(x,y,'等鯨豚跳出水面再拍',0);return}
FX.push({k:'n',x:x,y:y,t:0,d:.45});var rr=46*K;
for(i=C.length-1;i>=0;i--){o=C[i];if(!up(o)&&Math.abs(x-o.x)<o.s.L*K*.55+rr*.6&&Math.abs(y-o.y)<rr){score=Math.max(0,score-3);pop(o.x,o.y-24*K,o.s.n+'是保育類，放牠走 −3',0);o.v*=2.4;hit=true}}
if(hit)return;var n=0;for(i=F.length-1;i>=0;i--){o=F[i];if(Math.hypot(o.x-x,o.y-y)<rr+o.s.L*K*.3){score+=o.s.p;fishN++;n++;seen[o.s.k]=1;pop(o.x,o.y-16*K,o.s.n+' +'+o.s.p,1);F.splice(i,1)}}if(!n)pop(x,y,'沒撈到',0)}
function drawFish(o){var s=o.s,L=s.L*K,h=s.thin?L*.09:L*.22,w=Math.sin(o.ph)*.12;cx.save();cx.translate(o.x,o.y);cx.scale(o.dir,1);if(o.j)cx.rotate(o.vy<0?-.35:.3);
cx.fillStyle=s.c;cx.beginPath();cx.ellipse(0,0,L/2,h,0,0,7);cx.fill();cx.beginPath();cx.moveTo(-L/2+2,0);cx.lineTo(-L/2-h*1.3,-h*1.1+w*h*4);cx.lineTo(-L/2-h*1.3,h*1.1+w*h*4);cx.closePath();cx.fill();
if(s.fly){cx.globalAlpha=.75;cx.beginPath();cx.moveTo(L*.05,-1);cx.lineTo(-L*.25,-h*2.6);cx.lineTo(-L*.12,0);cx.closePath();cx.fill();cx.globalAlpha=1}
if(s.k==='mahi'){cx.fillStyle='#4fa36b';cx.beginPath();cx.ellipse(L*.1,-h*.55,L*.32,h*.45,0,0,7);cx.fill()}
if(s.str){cx.strokeStyle='rgba(20,40,60,.55)';cx.lineWidth=1.4;cx.beginPath();for(var k=0;k<3;k++){cx.moveTo(-L*.2+k*L*.14,-h*.8);cx.quadraticCurveTo(-L*.13+k*L*.14,-h*.2,-L*.06+k*L*.14,-h*.8)}cx.stroke()}
cx.fillStyle='#1d2b33';cx.beginPath();cx.arc(L*.34,-h*.2,Math.max(1.4,h*.16),0,7);cx.fill();cx.restore()}
function drawCet(o){var s=o.s,L=s.L*K,y=cy(o),u=up(o),a=0;if(u&&!s.big){a=-Math.cos(Math.PI*o.jp)*.9}cx.save();cx.translate(o.x,y);cx.scale(o.dir,1);cx.rotate(a);cx.globalAlpha=u?1:.32;cx.fillStyle=s.c;
if(s.big){cx.beginPath();cx.moveTo(L*.5,-L*.1);cx.lineTo(L*.5,L*.08);cx.quadraticCurveTo(0,L*.16,-L*.45,L*.03);cx.lineTo(-L*.62,-L*.06);cx.lineTo(-L*.62,L*.08);cx.lineTo(-L*.45,0);cx.quadraticCurveTo(0,-L*.16,L*.5,-L*.1);cx.fill();
if(u){cx.strokeStyle=col.card;cx.lineWidth=2;cx.globalAlpha=.85;cx.beginPath();cx.moveTo(L*.38,-L*.12);cx.quadraticCurveTo(L*.36,-L*.3,L*.3,-L*.36);cx.moveTo(L*.38,-L*.12);cx.quadraticCurveTo(L*.42,-L*.3,L*.48,-L*.34);cx.stroke()}}
else{var h=L*.13;cx.beginPath();cx.ellipse(0,0,L/2,h,0,0,7);cx.fill();if(!s.nob){cx.beginPath();cx.ellipse(L*.5,h*.15,L*.09,h*.32,0,0,7);cx.fill()}
cx.beginPath();cx.moveTo(-L*.05,-h*.8);cx.lineTo(-L*.2,-h*2.1);cx.lineTo(-L*.24,-h*.8);cx.closePath();cx.fill();cx.beginPath();cx.moveTo(-L*.46,0);cx.lineTo(-L*.62,-h*.9);cx.lineTo(-L*.58,0);cx.lineTo(-L*.62,h*.9);cx.closePath();cx.fill();
if(s.scar){cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(-L*.2,-h*.3);cx.lineTo(L*.05,h*.2);cx.moveTo(-L*.02,-h*.5);cx.lineTo(L*.2,h*.1);cx.moveTo(L*.1,-h*.6);cx.lineTo(L*.3,-h*.1);cx.stroke()}
if(s.spot){cx.fillStyle='rgba(255,255,255,.7)';for(var k=0;k<7;k++){cx.beginPath();cx.arc(-L*.3+k*L*.09,(k%2?-1:1)*h*.35,1.6,0,7);cx.fill()}}
cx.fillStyle='#1d2b33';cx.beginPath();cx.arc(L*.38,-h*.15,1.8,0,7);cx.fill()}cx.restore()}
function draw(){var g=cx.createLinearGradient(0,0,0,WL);g.addColorStop(0,col.sky);g.addColorStop(1,col.wat);cx.fillStyle=g;cx.fillRect(0,0,W,WL);
var s=Math.min(W*.38,520)/603;cx.save();cx.translate(W*.7,WL);cx.scale(s,s);cx.translate(-498,-640);cx.fillStyle=col.isl;cx.fill(ISL);cx.restore();
var g2=cx.createLinearGradient(0,WL,0,H);g2.addColorStop(0,col.wat);g2.addColorStop(1,col.sky);cx.fillStyle=g2;cx.fillRect(0,WL,W,H-WL);
cx.save();cx.globalAlpha=.16;cx.translate(W*.7,WL);cx.scale(s,-s*.6);cx.translate(-498,-640);cx.fillStyle=col.isl;cx.fill(ISL);cx.restore();
cx.strokeStyle=col.acc;cx.globalAlpha=.3;cx.lineWidth=2;cx.beginPath();cx.moveTo(0,WL);cx.lineTo(W,WL);cx.stroke();cx.globalAlpha=1;
var i;for(i=0;i<C.length;i++)if(!up(C[i]))drawCet(C[i]);for(i=0;i<F.length;i++)drawFish(F[i]);for(i=0;i<C.length;i++)if(up(C[i]))drawCet(C[i]);
for(i=0;i<FX.length;i++){var f=FX[i],p=f.t/f.d;if(f.k==='n'){cx.strokeStyle=col.fg;cx.globalAlpha=1-p;cx.lineWidth=2;cx.setLineDash([4,4]);cx.beginPath();cx.arc(f.x,f.y,46*K*(.4+.6*p),0,7);cx.stroke();cx.setLineDash([]);cx.globalAlpha=1}
else if(f.k==='f'){cx.fillStyle='#fff';cx.globalAlpha=.5*(1-p);cx.fillRect(0,0,W,H);cx.globalAlpha=1}
else{cx.globalAlpha=Math.max(0,1-p*p);cx.font='700 '+Math.round(15+3*K)+'px system-ui,sans-serif';cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle=col.card;cx.strokeText(f.txt,f.x,f.y-p*26);cx.fillStyle=f.g?col.fg:'#b04a3a';cx.fillText(f.txt,f.x,f.y-p*26);cx.globalAlpha=1}}}
window.__whale={open:open,_t:{SP:SP,best:best}}})();
