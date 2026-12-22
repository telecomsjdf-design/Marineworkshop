/* Marine Workshop: one layout for every 3D lab.
   - one toolbar under the model, same order and icons everywhere: View, Labels, Explain, Play/Pause, Step, Speed, Reset
   - one swipeable row of systems / label groups under it
   - the "drag to turn" hint shows over the model, then fades
   - on phones the model stays pinned at the top while the info scrolls underneath
   The page's own buttons are moved into the bar, so all their behaviour stays the same. */
(function(){
  'use strict';
  var $=function(id){ return document.getElementById(id); }, q=function(s,r){ return (r||document).querySelector(s); };
  var stage=q('main>.stage'), view=$('view'); if(!stage||!view) return;

  var SV=function(p){ return 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>')+'")'; };
  var IC={
    cut:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="#000"/>',
    full:'<path d="M12 2.5l8.5 4.8v9.4L12 21.5l-8.5-4.8V7.3z"/><path d="M3.5 7.3L12 12l8.5-4.7M12 12v9.5"/>',
    xray:'<circle cx="12" cy="12" r="9" stroke-dasharray="2.6 2.6"/><circle cx="12" cy="12" r="3.2"/>',
    labels:'<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.6" fill="#000"/>',
    play:'<path d="M7 4.5l12 7.5-12 7.5z" fill="#000"/>',
    pause:'<rect x="6" y="4.5" width="4" height="15" rx="1" fill="#000"/><rect x="14" y="4.5" width="4" height="15" rx="1" fill="#000"/>',
    step:'<path d="M5 5l10 7-10 7z" fill="#000"/><path d="M19 5v14"/>',
    speed:'<path d="M12 14l4.5-4.5"/><path d="M3.5 18.5a9.5 9.5 0 1 1 17 0"/><circle cx="12" cy="14" r="1.2" fill="#000"/>',
    reset:'<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"/><path d="M3.5 3.5v5h5"/>',
    explain:'<path d="M11 5L6 9H2.5v6H6l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
    stop:'<rect x="6" y="6" width="12" height="12" rx="2" fill="#000"/>',
    voice:'<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M19 11a7 7 0 0 1-14 0M12 18v3"/>',
    mute:'<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M19 11a7 7 0 0 1-14 0M12 18v3M3 3l18 18"/>',
    undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-4"/>',
    clear:'<path d="M3.5 6.5h17M9 6.5V4h6v2.5M6 6.5l1 13.5h10l1-13.5"/>',
    board:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 12h18M8 3v9M16 3v9M8 16v2M16 16v2"/>'
  };

  var css=''+
  /* card shown while a 3D model is being built */
  '.mwload{position:absolute;inset:0;z-index:4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:#33444e;font:650 15px/1.2 var(--body,Inter,system-ui,sans-serif);background:radial-gradient(120% 90% at 50% 30%,#e9f0f3,#c6d1d7);transition:opacity .45s;pointer-events:none}'+
  '.mwload.off{opacity:0}.mwload i{width:46px;height:46px;border-radius:50%;border:4px solid rgba(20,45,60,.16);border-top-color:#f2b705;animation:mwsp .9s linear infinite}@keyframes mwsp{to{transform:rotate(1turn)}}'+
  /* toolbar */
  'html body .mwbar{display:flex;align-items:stretch;justify-content:center;justify-content:safe center;gap:2px;margin:0;padding:4px;border:1px solid var(--line,#d5dde1);border-radius:14px;background:var(--panel,#fff);overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}'+
  '.mwbar::-webkit-scrollbar,.mwsys::-webkit-scrollbar{display:none}'+
  'html body .mwbar>:not(button),html body .mwsys>*{display:contents!important}'+
  'html body .mwbar>[hidden],html body .mwsys>[hidden],html body .mwbar>[style*="display: none"],html body .mwsys>[style*="display: none"]{display:none!important}'+
  '.mwbar>:not(button)::before,.mwbar>:not(button)::after,.mwsys>*::before,.mwsys>*::after{content:none!important;display:none!important}'+
  'html body .mwbar button{flex:1 1 0;min-width:44px;max-width:120px;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:52px;margin:0!important;padding:5px 1px!important;'+
    'border:0!important;border-radius:10px!important;background:transparent!important;color:var(--ink,#152127)!important;box-shadow:none!important;'+
    'font:650 11px/1.1 var(--body,Inter,system-ui,sans-serif)!important;letter-spacing:-.1px!important;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
  'html body .mwbar button[hidden]{display:none!important}'+
  'html body .mwbar button::before{content:"";display:block!important;flex:none;width:22px;height:22px;background:currentColor;-webkit-mask:var(--mwic) center/contain no-repeat;mask:var(--mwic) center/contain no-repeat}'+
  'html body .mwbar button[aria-pressed="true"]{background:var(--accent,#f2b705)!important;color:var(--on,#1b1500)!important}'+
  'html body .mwbar button:active{transform:scale(.95)}'+
  'html body .mwbar button:focus-visible{outline:3px solid var(--accent,#f2b705)!important;outline-offset:-3px}'+
  'html body .mwbar button:disabled{opacity:.4}'+
  '.mwbar .mwdiv{flex:none;width:1px;margin:9px 3px;background:var(--line,#d5dde1);display:block!important}'+
  /* speed / crank sliders open under the bar */
  'html body .stage details.mwpop{border:1px solid var(--line,#d5dde1);border-radius:12px;background:var(--panel,#fff);padding:0 12px;margin:0}'+
  'html body .stage details.mwpop:not([open]){display:none}'+
  'html body .stage details.mwpop>summary{display:none!important}'+
  'html body .stage details.mwpop label{padding:10px 0 4px!important;margin:0}html body .stage details.mwpop label:last-child{padding-bottom:10px!important}'+
  /* systems row */
  'html body .mwsys{display:flex;gap:6px;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:1px 0;margin:0;'+
    '-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent)}'+
  'html body .mwsys:not(:has(>:not([hidden]):not([style*="display: none"]):not(:empty))){display:none}'+
  'html body .mwsys button{flex:none!important;scroll-snap-align:start;white-space:nowrap;min-height:38px;margin:0!important;padding:7px 14px!important;border-radius:999px!important;font-size:14px!important;width:auto!important}'+
  'html body .mwsys button:last-child{margin-right:24px!important}'+
  'html body .mwsys .glab,html body .mwsys .mwoff{display:none!important}'+
  'html body .mwsys button[aria-pressed="true"]{background:var(--accent,#f2b705)!important;border-color:var(--accent,#f2b705)!important;color:var(--on,#1b1500)!important;font-weight:700!important}'+
  /* hint over the model */
  '.mwhint{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);z-index:5;max-width:calc(100% - 24px);box-sizing:border-box;padding:6px 12px;border-radius:999px;'+
    'background:rgba(16,24,28,.72);color:#fff;font:600 12.5px/1.3 var(--body,Inter,system-ui,sans-serif);text-align:center;pointer-events:none;transition:opacity .45s ease}'+
  '.mwhint.gone,#hint.mwgone{opacity:0!important;transition:opacity .45s ease}'+
  '#hint{transition:opacity .45s ease}'+
  'html body .stage .hintline{display:none!important}'+
  /* phones: keep the model pinned at the top while the info scrolls */
  '@media (max-width:820px) and (min-height:560px){'+
    'html body main>.stage.mwpin:not(.fs){position:sticky!important;top:var(--mwWhereH,0px);z-index:20;transition:top .28s cubic-bezier(.2,.9,.3,1);background:none!important;margin-top:-8px;padding:max(8px,env(safe-area-inset-top,0px)) 0 8px;gap:6px!important;'+
      'box-shadow:none}'+
    /* the shelf: solid from edge to edge and up behind the top bar, so nothing shows round the model; text fades out under it */
    'html.mwWhereOn body main>.stage.mwpin:not(.fs):not(.mwmini)::before{content:"";position:absolute;z-index:-1;left:calc(50% - 50vw);right:calc(50% - 50vw);top:calc(-1*var(--mwWhereH,0px) - 60px);bottom:0;background:var(--bg,#eef2f4)}'+
    'html.mwWhereOn body main>.stage.mwpin:not(.fs):not(.mwmini)::after{content:"";position:absolute;left:calc(50% - 50vw);right:calc(50% - 50vw);top:100%;height:22px;background:linear-gradient(var(--bg,#eef2f4),transparent);pointer-events:none}'+
    /* tucked away: one slim row, and the page scrolls like any other */
    'html body main>.stage.mwpin.mwmini:not(.fs){position:relative!important;top:auto;padding:0 0 4px}html body main>.stage.mwmini:not(.fs)>*:not(.mwshow):not(#view){display:none!important}'+
    /* shrunk, not display:none: Chrome can fail to leave a page whose 3D canvas was taken out of view just after drawing */
    'html body main>.stage.stage.mwpin.mwmini:not(.fs)>#view{position:absolute!important;left:20px;top:20px;width:4px!important;min-width:0!important;height:4px!important;min-height:0!important;overflow:hidden;opacity:.01;pointer-events:none;z-index:-1;border:0!important}html body main>.stage.mwmini:not(.fs)>#view>:not(canvas){display:none!important}html body main>.stage.mwmini:not(.fs)>.mwshow{display:flex}'+
    'html body main>.stage.mwpin>#view>#mwMini{display:inline-flex}'+

    'html body main>.stage.mwpin:not(.fs)>#view,html body main>.stage.mwpin:not(.fs)>#view.tall,html body main>.stage.mwpin:not(.fs)>#view.narrow{height:clamp(220px,40vh,400px)!important;height:clamp(220px,40svh,400px)!important}'+
    'html body main>.stage.mwpin:not(.fs) #strokeCap{max-height:22svh;overflow:auto;font-size:14px}'+
    'html body main>.stage.mwpin:not(.fs)~#panel{scroll-margin-top:calc(var(--mwpinH,0px) + 8px)}'+
    'html body main>.stage.mwpin:not(.fs)~#panel *{scroll-margin-top:calc(var(--mwpinH,0px) + 12px)}'+
    'html.mwWhereOn body main>.stage.mwpin:not(.fs){padding-top:6px}'+
  '}'+
  '.mwshow{display:none;width:100%;align-items:center;gap:10px;min-height:48px;padding:10px 16px;border:1px solid var(--line,#d5dde1);border-radius:14px;background:var(--panel,#fff);color:var(--ink,#152127);font:650 15px/1.2 var(--body,Inter,system-ui,sans-serif);cursor:pointer}.mwshow svg{width:20px;height:20px;flex:none}.mwshow svg:last-child{margin-left:auto;width:16px;height:16px;opacity:.6}'+
  'html body #view>#mwMini{display:none;position:absolute;right:8px;bottom:8px;z-index:6;width:40px;height:40px;min-height:0;padding:0;align-items:center;justify-content:center;border-radius:20px;border:0;color:var(--ink,#152127);background:var(--gl-bg);-webkit-backdrop-filter:var(--gl-fx);backdrop-filter:var(--gl-fx);box-shadow:var(--gl-in),0 0 0 .5px var(--gl-line),0 6px 18px -6px rgba(10,25,45,.28);cursor:pointer}html body #view>#mwMini svg{width:20px;height:20px}@media (min-width:821px),(max-height:559px){html body #view>#mwMini{display:none!important}}html body main>.stage.fs>#view>#mwMini,html body main>.stage>#view.mimicOn>#mwMini{display:none!important}'+
  /* the drag hint looks the same in every lab */
  'html body #view>#hint{left:50%;right:auto;top:auto;bottom:12px;transform:translateX(-50%);width:max-content;max-width:calc(100% - 116px);box-sizing:border-box;padding:6px 12px;border:0;border-radius:16px;background:rgba(16,24,28,.72);color:#fff;font:600 12.5px/1.3 var(--body,Inter,system-ui,sans-serif);text-align:center;opacity:1}.mwhint{max-width:calc(100% - 116px)!important;border-radius:16px!important;width:max-content}'+
  'html body main>.stage.mwpin.fs{position:fixed!important;margin:0;box-shadow:none}'+
  'html body details.ctl.grp>summary::after{content:none!important}'+
  /* full screen keeps the whole toolbar, not just Pause */
  'html body main .stage.fs>#view~.mwbar{display:flex!important;flex:0 0 auto;align-self:center;width:100%;max-width:640px;margin-top:8px}html body main .stage.fs>#view~details.mwpop[open]{display:block!important;align-self:center;width:100%;max-width:640px;margin-top:6px}'+
  'html body .stage.fs #fsPlay{display:none!important}'+
  '@media(min-height:600px){html body main .stage.fs>#view~.mwsys:has(button){display:flex!important;align-self:center;max-width:100%;margin-top:8px}}'+
  '@media(max-height:520px){html body main .stage.fs>#view~.mwbar button{min-height:38px;font-size:0!important;gap:0}}'+
  /* the buttons on the model: frosted, and smaller on phones so they cover less */
  'html body #view>#fsBtn,html body #view>#arBtn{background:color-mix(in srgb,var(--panel,#fff) 80%,transparent);-webkit-backdrop-filter:blur(12px) saturate(170%);backdrop-filter:blur(12px) saturate(170%);border:1px solid color-mix(in srgb,var(--ink,#152127) 12%,transparent);box-shadow:0 4px 14px -6px rgba(10,25,40,.4);font-family:var(--body,Inter,system-ui,sans-serif)}'+
  '@media(max-width:820px){html body #view>#fsBtn{width:40px;height:40px;border-radius:20px}html body #view>#arBtn{height:40px;right:54px;padding:0 13px 0 11px;border-radius:20px;font-size:12.5px;gap:5px}html body #view>#arBtn svg{width:18px;height:18px}html body #view>#fsBtn svg{width:19px;height:19px}html body #view>#arBtn span{font-size:0}html body #view>#arBtn span::after{content:"AR";font-size:13px}}'+
  'html body #view #badge{border-radius:999px;padding:6px 13px;background:color-mix(in srgb,var(--panel,#fff) 84%,transparent);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}html body #view #badge:empty{display:none}'+
  'html body #labels button{border-radius:7px;box-shadow:0 1px 4px rgba(10,25,40,.16)}';
  Object.keys(IC).forEach(function(k){ css+='.mwbar [data-ic="'+k+'"]{--mwic:'+SV(IC[k])+'}'; });
  var st=document.createElement('style'); st.id='mwbarCss'; st.textContent=css; document.head.appendChild(st);

  var el=function(t,c,h){ var e=document.createElement(t); if(c) e.className=c; if(h!=null) e.textContent=h; return e; };
  var bar=el('div','mwbar'); bar.setAttribute('role','toolbar'); bar.setAttribute('aria-label','3D controls');
  var sysRow=$('sysRow')||el('div','mwsys'); sysRow.classList.add('mwsys'); sysRow.setAttribute('aria-label','Systems');

  /* tidy a button for the bar: short label, icon, pressed state. Pages change their own button text, so keep re-applying. */
  var RULES=[];
  function tool(b,order,fn){ if(!b) return; b.style.order=order; b.type='button'; var busy=false;
    var apply=function(){ if(busy) return; busy=true; var r=fn(b, (b.textContent||'').trim()); if(r){ if(r.t!=null&&b.textContent!==r.t) b.textContent=r.t; if(r.ic&&b.dataset.ic!==r.ic) b.dataset.ic=r.ic; if(r.p!=null&&b.getAttribute('aria-pressed')!==String(r.p)) b.setAttribute('aria-pressed',String(r.p)); if(r.label&&b.getAttribute('aria-label')!==r.label) b.setAttribute('aria-label',r.label); } busy=false; };
    apply(); new MutationObserver(apply).observe(b,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']}); RULES.push(apply); }
  var fixed=function(t,ic){ return function(){ return {t:t,ic:ic}; }; };

  /* the hint fades after the first touch or a few seconds, and comes back briefly when its text changes */
  function fade(h,key){ if(!h) return; var seen=false; try{ seen=localStorage.getItem(key)==='1'; }catch(e){}
    var cls=h.id==='hint'?'mwgone':'gone', t=0, txt=h.textContent;
    var hide=function(){ h.classList.add(cls); try{ localStorage.setItem(key,'1'); }catch(e){} };
    var show=function(ms){ clearTimeout(t); h.classList.remove(cls); t=setTimeout(hide,ms); };
    if(seen) h.classList.add(cls); else show(7000);
    view.addEventListener('pointerdown',function(){ clearTimeout(t); t=setTimeout(hide,600); },{passive:true});
    new MutationObserver(function(){ if(h.textContent!==txt){ txt=h.textContent; show(5000); } }).observe(h,{childList:true,characterData:true,subtree:true}); }

  var page=(location.pathname.split('/').pop()||'').replace('.html','');

  if($('play')&&$('cam')){
    /* ---------- engines ---------- */
    var look=$('look'), sys=$('sys'), grp=$('grp'), er=q('.explainRow'), tools=$('play').parentNode, ctl=q('.stage details.ctl'), cap=$('strokeCap'), hl=q('.stage .hintline');
    view.after(bar);
    if(look){ bar.append(look); [].forEach.call(look.children,function(b,i){ var ic=['cut','full','xray'][i]||'full', tx={cut:'Cutaway',full:'Full',xray:'X-ray'}[b.dataset.v]||b.textContent; tool(b,1+i,fixed(tx,ic)); }); var dv=el('i','mwdiv'); dv.style.order=5; bar.append(dv);
      new MutationObserver(function(){ dv.hidden=look.hidden; }).observe(look,{attributes:true,attributeFilter:['hidden']}); dv.hidden=look.hidden; }
    // engines (4-stroke, 2-stroke, diesel) label their parts in groups: one Labels switch in the bar, the groups in the row below
    var mwLab=el('button',null,'Labels'); mwLab.id='mwLab'; bar.append(mwLab);
    var lastGrp=null;
    function grpBtns(){ return grp?[].slice.call(grp.querySelectorAll('button')):[]; }
    function grpOn(){ var b=grpBtns().filter(function(x){ return x.getAttribute('aria-pressed')==='true'; })[0]; return b&&!b.classList.contains('mwoff'); }
    grpBtns().forEach(function(b){ if(/^off$/i.test(b.textContent.trim())) b.classList.add('mwoff'); else b.addEventListener('click',function(){ lastGrp=b; }); });
    mwLab.onclick=function(){ var bs=grpBtns(); if(!bs.length) return; if(grpOn()){ var off=bs.filter(function(x){ return x.classList.contains('mwoff'); })[0]; if(off) off.click(); } else { (lastGrp||bs[0]).click(); } sync(); };
    tool(mwLab,10,function(){ return {t:'Labels',ic:'labels',p:grpOn()}; });
    if(er) bar.append(er);
    tool($('explain'),20,function(b){ var on=b.getAttribute('aria-pressed')==='true'; return {t:on?'Stop':'Explain',ic:on?'stop':'explain',label:on?'Stop explaining':'Explain each stroke with voice'}; });
    tool($('voiceBtn'),21,function(b,t){ var on=!/off/i.test(t)&&b.getAttribute('aria-pressed')!=='false'; return {t:'Voice',ic:on?'voice':'mute',p:on,label:on?'Voice on':'Voice off'}; });
    bar.append(tools); tools.classList.remove('row');
    tool($('lab'),10,function(b,t){ if(t==='Labels') return null; return {t:'Labels',ic:'labels',p:!/show/i.test(t)}; });
    tool($('play'),30,function(b,t){ var paused=/play/i.test(t); return {ic:paused?'play':'pause'}; });
    tool($('step'),31,fixed('Next','step'));
    tool($('cam'),90,fixed('Reset','reset'));
    if(ctl){ var mwSp=el('button',null,'Speed'); mwSp.id='mwSpeed'; bar.append(mwSp); ctl.classList.add('mwpop'); ctl.open=false; bar.after(ctl);
      mwSp.onclick=function(){ ctl.open=!ctl.open; sync(); }; tool(mwSp,40,function(){ return {t:'Speed',ic:'speed',p:ctl.open}; }); }
    (ctl||bar).after(sysRow); if(sys) sysRow.append(sys); if(grp) sysRow.append(grp);
    if(cap) sysRow.after(cap);
    if(hl){ var mh=el('div','mwhint',hl.textContent.replace(/\s+/g,' ').trim()); view.appendChild(mh); fade(mh,'mw-hint-'+page); }
    var sync=function(){ var g=grp&&grp.style.display!=='none'&&!grp.hidden; mwLab.hidden=!g; RULES.forEach(function(f){ f(); });
      if(ctl){ var spl=$('speed')&&$('speed').closest('label'); var none=spl&&spl.hidden&&(!$('angleRow')||$('angleRow').hidden); $('mwSpeed').hidden=!!none; if(none) ctl.open=false; } };
    sync(); setInterval(function(){ if(!document.hidden) sync(); },400); addEventListener('hashchange',function(){ setTimeout(sync,50); });
  }
  else if($('undo')&&$('clear')){
    /* ---------- battery bench ---------- */
    var tb=q('.stage>.tools'); tb.after(bar); bar.append(tb);
    tool($('undo'),10,fixed('Undo','undo')); tool($('clear'),20,fixed('Clear all','clear')); tool($('reset'),90,fixed('Reset','reset'));
    fade($('hint'),'mw-hint-'+page);
  }
  else if($('xrBtn')&&$('resetView')){
    /* ---------- generator ---------- */
    var tg=q('.stage>.tools'); tg.after(bar); bar.append(tg);
    if($('boardBtn')) tool($('boardBtn'),0,fixed('Board','board'));
    tool($('cutBtn'),1,function(){ return {t:'Cutaway',ic:'cut'}; }); tool($('xrBtn'),3,function(){ return {t:'X-ray',ic:'xray'}; });
    var dg=el('i','mwdiv'); dg.style.order=5; bar.append(dg);
    tool($('labBtn'),10,fixed('Labels','labels')); tool($('resetView'),90,fixed('Reset','reset'));
    bar.after(sysRow); if($('pwStrip')) sysRow.after($('pwStrip'));
    fade($('hint'),'mw-hint-'+page);
  }
  else return;

  /* pin the model on phones and tell the panel how much space the pinned part takes */
  stage.classList.add('mwpin');
  var setH=function(){ document.documentElement.style.setProperty('--mwpinH',stage.offsetHeight+'px'); };
  if('ResizeObserver' in window) new ResizeObserver(setH).observe(stage); setH();
  /* tuck the 3D model away (phones). Reading pages ask for it with body[data-model="tuck"]; the student can always bring it back */
  var X=function(p){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'; };
  var hideB=el('button'); hideB.id='mwMini'; hideB.type='button'; hideB.setAttribute('aria-label','Hide the 3D model'); hideB.innerHTML=X('<path d="M6 15l6-6 6 6"/>'); view.appendChild(hideB);
  var showB=el('button','mwshow'); showB.type='button'; showB.innerHTML=X(IC.full)+'<span>Show the 3D model</span>'+X('<path d="M6 9l6 6 6-6"/>'); stage.appendChild(showB);
  function mini(v){ stage.classList.toggle('mwmini',!!v); setH(); dispatchEvent(new Event('scroll')); }
  hideB.onclick=function(e){ e.stopPropagation(); mini(true); }; ['pointerdown','touchstart'].forEach(function(t){ hideB.addEventListener(t,function(e){ e.stopPropagation(); },{passive:true}); });
  showB.onclick=function(){ mini(false); var y=stage.getBoundingClientRect().top; if(y<0) scrollTo({top:0,behavior:'smooth'}); };
  var want=function(){ mini(document.body.dataset.model==='tuck'); };
  new MutationObserver(want).observe(document.body,{attributes:true,attributeFilter:['data-model','data-mode']}); want();
  window.MWBar={bar:bar,sys:sysRow,mini:mini,isMini:function(){ return stage.classList.contains('mwmini')&&getComputedStyle(showB).display!=='none'; }};
})();
