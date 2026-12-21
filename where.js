/* Marine Workshop: "you are here" bar.
   When the page's own title scrolls away, a slim bar slides in at the top showing
   where you are (Section › Page › Mode) and what you are doing right now (the step,
   question or job card). Tap the section to go back; tap the task to jump to it. */
(function(){
  'use strict';
  var page=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'')||'index';
  var D=document;
  /* "Back to ..." chip: a page that sends the student somewhere to look something up
     (Review my mistakes → a lab) leaves a note, and the lab shows a way straight back. */
  (function(){ var R=null; try{ R=JSON.parse(sessionStorage.getItem('mw-return')||'null'); }catch(e){}
    var here=(location.pathname.split('/').pop()||'index.html');
    if(!R||!R.url) return; if(R.url.split('#')[0]===here){ try{ sessionStorage.removeItem('mw-return'); }catch(e){} return; }
    if(Date.now()-(R.t||0)>3*3600e3){ try{ sessionStorage.removeItem('mw-return'); }catch(e){} return; }
    var st=D.createElement('style'); st.textContent='#mwReturn{position:fixed;z-index:86;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 92px);display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:999px;background:#f2b705;color:#1d1d1f;font:800 15px Inter,-apple-system,system-ui,sans-serif;text-decoration:none;box-shadow:0 10px 28px -8px rgba(0,0,0,.45);white-space:nowrap;max-width:calc(100vw - 32px);overflow:hidden;text-overflow:ellipsis;animation:mwRetIn .35s cubic-bezier(.2,.9,.3,1)}@keyframes mwRetIn{from{opacity:0;transform:translate(-50%,12px)}}html.fsOn #mwReturn,html.arOn #mwReturn,html.newsOn #mwReturn{display:none}@media(min-width:900px){#mwReturn{bottom:24px}}html.shOn #mwReturn{bottom:calc(env(safe-area-inset-bottom,0px) + 16px)}html.mwRet #sheet{padding-bottom:90px}';
    D.head.appendChild(st);
    var go=function(){ var a=D.createElement('a'); a.id='mwReturn'; a.href=R.url; a.textContent='← '+(R.label||'Go back'); a.onclick=function(){ try{ sessionStorage.removeItem('mw-return'); }catch(e){} }; D.body.appendChild(a); D.documentElement.classList.add('mwRet'); };
    if(D.readyState==='loading') D.addEventListener('DOMContentLoaded',go); else go(); })();
  if(page==='index'||page==='certificate'||page==='instructor') return;
  var SEC={battery:['Technician','battery.html#menu'],meter:['Technician','battery.html#menu'],symbols:['Technician','battery.html#menu'],
    engines:['Engineer','engines.html#menu'],generator:['Generator','generator.html#menu'],loto:['Generator','generator.html#menu']};
  var sec=SEC[page]||['Home','index.html'], hub=page==='battery'||page==='engines'||page==='generator';
  var $=function(s,r){ return (r||D).querySelector(s); }, txt=function(e){ return e?(e.textContent||'').replace(/\s+/g,' ').trim():''; };

  var css=D.createElement('style');
  css.textContent=''+
  '#mwWhere{--wb:rgba(247,248,250,.86);--wf:#14181c;--wm:#5d6971;--wl:rgba(0,0,0,.09);--wa:#a86f00;--wt:#fff6dc;'+
   'position:fixed;left:0;right:0;top:0;z-index:85;padding:calc(env(safe-area-inset-top,0px) + 6px) max(14px,env(safe-area-inset-right,0px)) 7px max(14px,env(safe-area-inset-left,0px));'+
   'background:var(--wb);-webkit-backdrop-filter:saturate(180%) blur(18px);backdrop-filter:saturate(180%) blur(18px);border-bottom:.5px solid var(--wl);'+
   'box-shadow:0 6px 18px -12px rgba(0,0,0,.35);font-family:Inter,-apple-system,system-ui,sans-serif;color:var(--wf);'+
   'transform:translateY(-105%);transition:transform .28s cubic-bezier(.2,.9,.3,1);will-change:transform}'+
  '#mwWhere.on{transform:none}'+
  '@media (prefers-color-scheme:dark){#mwWhere{--wb:rgba(18,20,23,.84);--wf:#f2f4f6;--wm:#9aa6ae;--wl:rgba(255,255,255,.1);--wa:#ffcb52;--wt:rgba(255,203,82,.12)}}'+
  '#mwWhere .wi{max-width:1100px;margin:0 auto;display:flex;flex-direction:column;gap:4px}'+
  '#mwWhere .cr{display:flex;align-items:center;gap:6px;min-width:0;font-size:13px;font-weight:600;color:var(--wm);white-space:nowrap}'+
  '#mwWhere .cr a{display:inline-flex;align-items:center;gap:3px;color:var(--wa);text-decoration:none;font-weight:700;padding:3px 0;flex:none}'+
  '#mwWhere .cr a svg{width:15px;height:15px}'+
  '#mwWhere .cr .sp{opacity:.5;flex:none}'+
  '#mwWhere .cr .pg{overflow:hidden;text-overflow:ellipsis;min-width:0}'+
  '#mwWhere .cr .md{flex:none;color:var(--wf);font-weight:700;padding:2px 8px;border-radius:999px;background:var(--wt);margin-left:2px}'+
  '#mwWhere .tk{all:unset;box-sizing:border-box;display:flex;align-items:flex-start;gap:8px;width:100%;cursor:pointer;font-size:15px;line-height:1.3;font-weight:600;color:var(--wf);-webkit-tap-highlight-color:transparent}'+
  '#mwWhere .tk[hidden]{display:none}'+
  '#mwWhere .tk .tx{flex:1;min-width:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'+
  '#mwWhere .tk .tx b{color:var(--wa);font-weight:800}'+
  '#mwWhere .tk .go{flex:none;font-size:12.5px;font-weight:700;color:var(--wa);padding-top:2px}'+
  '#mwWhere .tk:focus-visible{outline:2px solid var(--wa);outline-offset:3px;border-radius:6px}'+
  'html.fsOn #mwWhere,html.arOn #mwWhere,html.shOn #mwWhere,html.newsOn #mwWhere,html.kbOn #mwWhere,body.hubOn #mwWhere{display:none}'+
  '@media (prefers-reduced-motion:reduce){#mwWhere{transition:none}}'+
  /* a lab's own header no longer needs to stick: this bar takes over once it scrolls away */
  (hub?'html body header{position:relative!important;top:auto!important}':'');
  (D.head||D.documentElement).appendChild(css);

  var bar, crumb, tk, tx, cur='', target=null;
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }

  /* the page name, the mode and the current task */
  function info(){
    var pg='', md='', task='', tgt=null;
    if(hub){ var tt=$('#topTitle'); md=txt(tt); }
    else { pg=txt($('h1')); var t=$('[role=tab][aria-selected=true]'); md=txt(t); }
    // pages that say what the task is
    var wt=$('[data-where-task]');
    if(page==='meter'){ var m=$('#task'); task=txt(m); tgt=$('.rigwrap'); }
    else if(page==='symbols'){ var q=$('#tQ'); if(q&&!q.hidden){ task=txt($('#tNum'))+'. '+txt($('#tPrompt p')); tgt=q; }
      else { var e=$('#tEnd'); if(e&&!e.hidden){ task='Test finished: your score'; tgt=e; } } }
    else if(wt){ task=txt(wt); tgt=wt; }
    else if(hub){ var P=$('#panel'); if(P){
        var prog=null, h=null;
        Array.prototype.some.call(P.querySelectorAll('p.mute,.mute'),function(e){ if(/\b\d+ of \d+\b/.test(txt(e))&&txt(e).length<70){ prog=e; return true; } return false; });
        h=P.querySelector('h2')||P.querySelector('h3')||P.querySelector('.qh');
        var qh=P.querySelector('.qh'); if(qh&&h&&h.tagName!=='P'&&txt(h).length<30) h=qh;   // generator quizzes: the question is in .qh
        var ht=txt(h); if(ht&&ht.toLowerCase()===md.toLowerCase()) ht='';
        if(prog) task=txt(prog).replace(/\s*for\s.*$/,'')+(ht?'. '+ht:'');
        else task=ht;
        tgt=prog||h; } }
    return {pg:pg,md:md,task:task.replace(/\.\.+/g,'.'),tgt:tgt};
  }

  function build(){
    bar=D.createElement('div'); bar.id='mwWhere'; bar.setAttribute('role','navigation'); bar.setAttribute('aria-label','You are here');
    bar.innerHTML='<div class="wi"><div class="cr"></div><button type="button" class="tk" hidden><span class="tx"></span><span class="go">Show ↓</span></button></div>';
    crumb=bar.querySelector('.cr'); tk=bar.querySelector('.tk'); tx=bar.querySelector('.tx');
    tk.onclick=function(){ if(!target) return;
      var y=target.getBoundingClientRect().top+window.scrollY-bar.offsetHeight-pinH()-10;
      window.scrollTo({top:Math.max(0,y),behavior:'smooth'});
      target.classList.add('mwFlash'); setTimeout(function(){ target&&target.classList.remove('mwFlash'); },1400); };
    D.body.appendChild(bar);
    var fl=D.createElement('style'); fl.textContent='.mwFlash{animation:mwFlash 1.3s ease}@keyframes mwFlash{0%,100%{box-shadow:none}25%{box-shadow:0 0 0 3px rgba(242,183,5,.75)}}'; D.head.appendChild(fl);
  }
  function goVis(){ var g=tk&&tk.querySelector('.go'); if(!g) return; var v=false;
    if(target&&target.getClientRects().length){ var r=target.getBoundingClientRect(), top=(bar?bar.offsetHeight:0)+pinH(); v=!(r.top>=top-4&&r.top<innerHeight-60); }
    g.hidden=!v; }
  function pinH(){ var s=$('main>.stage.mwpin'); return s&&getComputedStyle(s).position==='sticky'?s.offsetHeight:0; }

  function paint(){
    if(!bar) return; var I=info(); target=I.tgt;
    var arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
    var h='<a href="'+sec[1]+'" aria-label="Back to '+esc(sec[0])+'">'+arrow+esc(sec[0])+'</a>';
    if(I.pg) h+='<span class="sp">›</span><span class="pg">'+esc(I.pg)+'</span>';
    if(I.md) h+=(I.pg?'':'<span class="sp">›</span>')+'<span class="md">'+esc(I.md)+'</span>';
    if(h!==crumb.innerHTML) crumb.innerHTML=h;
    var t=I.task;
    if(t){ var m=/^((?:Step|Question|Task|Fault|Test fault|Test job|Job card|Practice)[^.:]*[.:])\s*(.*)$/.exec(t);
      var html=m?'<b>'+esc(m[1])+'</b> '+esc(m[2]):esc(t); if(html!==cur){ cur=html; tx.innerHTML=html; } }
    tk.hidden=!t; goVis();
    setH(); }

  /* show the bar once the page's own title has scrolled away */
  var shown=false;
  function setH(){ D.documentElement.style.setProperty('--mwWhereH',shown&&bar&&getComputedStyle(bar).display!=='none'?bar.offsetHeight+'px':'0px'); }
  function watch(){
    var ref=hub?$('header'):($('h1')||$('header')); if(!ref) return;
    var on=function(v){ shown=v; bar.classList.toggle('on',v); D.documentElement.classList.toggle('mwWhereOn',v); if(v) paint(); else setH(); };
    if('IntersectionObserver' in window) new IntersectionObserver(function(es){ on(!es[0].isIntersecting); },{rootMargin:'-4px 0px 0px 0px'}).observe(ref);
    else window.addEventListener('scroll',function(){ on(ref.getBoundingClientRect().bottom<0); },{passive:true});
    var q=false, again=function(){ if(q) return; q=true; requestAnimationFrame(function(){ q=false; if(shown) paint(); }); };
    if('MutationObserver' in window){ var mo=new MutationObserver(again);
      ['#panel','#task','#tQ','#tEnd','#topTitle','.tabs','#q','[data-where-task]'].forEach(function(s){ var e=$(s); if(e) mo.observe(e,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden','aria-selected']}); }); }
    window.addEventListener('hashchange',again); window.addEventListener('scroll',function(){ if(shown) goVis(); },{passive:true}); D.addEventListener('click',function(){ setTimeout(again,60); },true);
    if('ResizeObserver' in window) new ResizeObserver(setH).observe(bar);
  }
  function start(){ build(); watch(); }
  if(D.readyState==='loading') D.addEventListener('DOMContentLoaded',start); else start();
})();
