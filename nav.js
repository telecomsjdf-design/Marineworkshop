/* Shared on every lab page:
   - the floating glass nav pill on phones (Home · Technician · Engineer · Generator · Badges)
   - "Loading 3D model…" in a 3D view until its picture appears
   - bigger tap targets for the small chips on touch screens */
(function(){
  var page=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'')||'index';
  var css=document.createElement('style');
  css.textContent=
   '#tabbar{display:none}'+
   '@media (max-width:760px){'+
    /* a floating glass pill, like the Yaad Adz tab bar */
    'html body>#tabbar#tabbar{display:block!important;position:fixed;z-index:90;left:max(12px,env(safe-area-inset-left,0px));right:max(12px,env(safe-area-inset-right,0px));'+
     'bottom:max(12px,calc(env(safe-area-inset-bottom,0px) - 8px));height:64px;padding:5px;border-radius:32px;'+
     'background:linear-gradient(180deg,rgba(255,255,255,.84),rgba(250,250,252,.7));-webkit-backdrop-filter:blur(22px) saturate(180%);backdrop-filter:blur(22px) saturate(180%);'+
     'box-shadow:inset 0 1px 0 rgba(255,255,255,.9),inset 0 0 0 1px rgba(255,255,255,.45),0 0 0 1px rgba(0,0,0,.06),0 12px 32px rgba(0,0,0,.16);'+
     'transition:height .3s cubic-bezier(.3,1.3,.6,1),bottom .3s ease,left .3s cubic-bezier(.3,1.3,.6,1),right .3s cubic-bezier(.3,1.3,.6,1)}'+
    '#tabbar .tb{position:relative;display:flex;height:100%;gap:2px}'+
    '#tabbar .drop{position:absolute;top:0;bottom:0;left:0;width:20%;border-radius:27px;background:rgba(242,183,5,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 0 0 1px rgba(242,183,5,.28);'+
     'transition:transform .42s cubic-bezier(.3,1.35,.6,1),width .42s cubic-bezier(.3,1.35,.6,1),opacity .2s ease;pointer-events:none}'+
    '#tabbar a{position:relative;z-index:1;flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border-radius:27px;color:#55606a;text-decoration:none;'+
     'font:600 10.5px/1.05 Inter,-apple-system,system-ui,sans-serif;letter-spacing:-.01em;-webkit-tap-highlight-color:transparent;transition:color .25s ease,transform .2s ease}'+
    '#tabbar a:active{transform:scale(.94)}'+
    '#tabbar a span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;transition:opacity .2s ease,max-height .3s ease;max-height:14px}'+
    '#tabbar svg{width:23px;height:23px;flex:none}'+
    '#tabbar a.on{color:#8a6400}#tabbar a.on span{font-weight:800}'+
    '#tabbar .dot{position:absolute;top:7px;left:calc(50% + 7px);width:8px;height:8px;border-radius:50%;background:#e8590c;box-shadow:0 0 0 2px rgba(255,255,255,.9)}'+
    /* scrolling down: a slimmer pill, icons only; scrolling up brings the names back */
    'html body>#tabbar#tabbar.mini{height:52px;left:max(34px,env(safe-area-inset-left,0px));right:max(34px,env(safe-area-inset-right,0px))}'+
    '#tabbar.mini a span{opacity:0;max-height:0}#tabbar.mini a{gap:0}'+
    'body.hasTabs{padding-bottom:calc(92px + env(safe-area-inset-bottom,0px))!important}'+
    'html.fsOn body>#tabbar#tabbar,html.arOn body>#tabbar#tabbar,html.kbOn body>#tabbar#tabbar{display:none!important}'+
   '}'+
   '@media (max-width:760px) and (prefers-color-scheme:dark){'+
    'html body>#tabbar#tabbar{background:linear-gradient(180deg,rgba(62,66,74,.78),rgba(22,24,28,.74));'+
     'box-shadow:inset 0 1px 0 rgba(255,255,255,.16),inset 0 0 0 1px rgba(255,255,255,.08),0 0 0 1px rgba(0,0,0,.4),0 12px 32px rgba(0,0,0,.5)}'+
    '#tabbar a{color:#c3c8ce}#tabbar a.on{color:#FFD27A}'+
    '#tabbar .drop{background:rgba(255,255,255,.13);box-shadow:inset 0 1px 0 rgba(255,255,255,.18)}'+
    '#tabbar .dot{box-shadow:0 0 0 2px rgba(30,32,36,.9)}'+
   '}'+
   '@media (prefers-reduced-motion:reduce){#tabbar,#tabbar *{transition:none!important}}'+
   /* 3D views: a message until the picture is drawn */
   '.stage #view:not(:has(canvas)){position:relative}.stage #view:not(:has(canvas))::before{content:"";position:absolute;left:calc(50% - 15px);top:calc(50% - 38px);width:30px;height:30px;border-radius:50%;'+
    'border:3px solid rgba(127,140,150,.28);border-top-color:#f2b705;animation:mwSpin 1s linear infinite;pointer-events:none}'+
   '.stage #view:not(:has(canvas))::after{content:"Loading 3D model…";position:absolute;left:12px;right:12px;top:calc(50% + 4px);text-align:center;'+
    'font:600 14px Inter,system-ui,sans-serif;color:#7d8a94;pointer-events:none}'+
   '.stage #view.ldFail:not(:has(canvas))::before{display:none}'+
   '.stage #view.ldFail:not(:has(canvas))::after{content:"The 3D view could not load. Check the signal, then reload the page.";top:calc(50% - 12px)}'+
   '@keyframes mwSpin{to{transform:rotate(360deg)}}'+
   '@media (prefers-reduced-motion:reduce){.stage #view::before{animation:none!important}}'+
   /* easier to hit with a thumb */
   '@media (pointer:coarse){.chips button,#grp button,#sys button,#look button{min-height:40px}}';
  (document.head||document.documentElement).appendChild(css);

  var I={
   home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
   battery:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M7 7V5h3v2M14 7V5h3v2M6.5 13.5h4M15 11.5v4M13 13.5h4"/>',
   engines:'<rect x="7" y="3" width="10" height="9" rx="1.5"/><rect x="8.5" y="7.5" width="7" height="3" rx=".8"/><path d="M12 12v4.5"/><circle cx="12" cy="18.5" r="2.5"/>',
   generator:'<path d="M13 2 4.5 13.5H11l-1 8.5 8.5-11.5H12z"/>',
   badges:'<circle cx="12" cy="9" r="6"/><path d="m8.5 13.8-1.8 7.2 5.3-2.7 5.3 2.7-1.8-7.2"/><path d="m12 6 1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2L8.8 8.3 11 8z"/>'
  };
  var TABS=[['index','Home','home'],['battery','Technician','battery'],['engines','Engineer','engines'],['generator','Generator','generator'],['badges','Badges','badges']];
  function svg(p){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'; }
  function build(){
    if(document.getElementById('tabbar')) return;
    var nav=document.createElement('nav'); nav.id='tabbar'; nav.setAttribute('aria-label','Labs');
    var row=document.createElement('div'); row.className='tb'; var drop=document.createElement('i'); drop.className='drop'; drop.setAttribute('aria-hidden','true'); row.appendChild(drop);
    var cur=null;
    TABS.forEach(function(t){ var a=document.createElement('a'); a.href=t[0]==='index'?'index.html':t[0]+'.html'; a.innerHTML=svg(I[t[2]])+'<span>'+t[1]+'</span>';
      if(t[0]===page){ a.setAttribute('aria-current','page'); a.className='on'; cur=a; }
      if(t[0]==='badges'&&window.MW&&MW.streak){ try{ if(!MW.streak().doneToday){ var d=document.createElement('i'); d.className='dot'; a.appendChild(d); a.setAttribute('aria-label','Badges, today’s questions are ready'); } }catch(e){} }
      a.addEventListener('click',function(e){ if(a===cur||e.metaKey||e.ctrlKey||e.shiftKey) return;   // let the glass slide over first
        if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        e.preventDefault(); if(cur) cur.classList.remove('on'); a.classList.add('on'); cur=a; place(); setTimeout(function(){ location.href=a.href; },190); });
      row.appendChild(a); });
    // the glass drop sits under the open tab; sizes in % so it follows the pill when it slims down
    function place(){ if(!cur){ drop.style.opacity='0'; return; } var i=[].indexOf.call(row.querySelectorAll('a'),cur); drop.style.opacity='1'; drop.style.width='calc((100% - 8px) / 5)'; drop.style.transform='translateX(calc('+i+' * (100% + 2px)))'; }
    nav.appendChild(row); document.body.appendChild(nav); document.body.classList.add('hasTabs');
    drop.style.transition='none'; place(); requestAnimationFrame(function(){ drop.style.transition=''; });
    // slimmer while scrolling down, full size again when scrolling up or near the top
    var last=window.scrollY||0, tick=false;
    window.addEventListener('scroll',function(){ if(tick) return; tick=true; requestAnimationFrame(function(){ tick=false; var y=window.scrollY||0;
      if(y>last+6&&y>120) nav.classList.add('mini'); else if(y<last-6||y<60) nav.classList.remove('mini'); last=y; }); },{passive:true});
    // the on-screen keyboard would push the bar over the form
    document.addEventListener('focusin',function(e){ if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)&&!/^(button|checkbox|radio|range|submit)$/.test(e.target.type||'')) document.documentElement.classList.add('kbOn'); });
    document.addEventListener('focusout',function(){ setTimeout(function(){ var a=document.activeElement; if(!a||!/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) document.documentElement.classList.remove('kbOn'); },50); });
    // a 3D view still empty after 25 s has failed (no signal for three.js, or no WebGL)
    setTimeout(function(){ Array.prototype.forEach.call(document.querySelectorAll('.stage #view'),function(s){ if(!s.querySelector('canvas')&&s.offsetParent) s.classList.add('ldFail'); }); },25000);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',build); else build();
})();
