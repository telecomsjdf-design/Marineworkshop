/* Shared on every lab page:
   - the bottom bar on phones (Home · Technician · Engineer · Generator · Badges)
   - "Loading 3D model…" in a 3D view until its picture appears
   - bigger tap targets for the small chips on touch screens */
(function(){
  var page=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'')||'index';
  var css=document.createElement('style');
  css.textContent=
   '#tabbar{display:none}'+
   '@media (max-width:760px){'+
    '#tabbar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:90;justify-content:space-around;gap:2px;'+
     'padding:6px max(6px,env(safe-area-inset-right,0px)) calc(6px + env(safe-area-inset-bottom,0px)) max(6px,env(safe-area-inset-left,0px));'+
     'background:rgba(250,250,252,.94);-webkit-backdrop-filter:saturate(180%) blur(16px);backdrop-filter:saturate(180%) blur(16px);border-top:1px solid rgba(0,0,0,.08)}'+
    '#tabbar a{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;gap:2px;padding:5px 2px 3px;border-radius:12px;color:#6e6e73;text-decoration:none;'+
     'font:600 10.5px/1.1 Inter,-apple-system,system-ui,sans-serif;letter-spacing:-.01em;-webkit-tap-highlight-color:transparent;position:relative}'+
    '#tabbar a span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
    '#tabbar svg{width:24px;height:24px}'+
    '#tabbar a[aria-current="page"]{color:#1d1d1f;background:rgba(242,183,5,.22)}'+
    '#tabbar a[aria-current="page"] svg{color:#b58500}'+
    '#tabbar .dot{position:absolute;top:4px;left:calc(50% + 7px);width:8px;height:8px;border-radius:50%;background:#e8590c;box-shadow:0 0 0 2px rgba(250,250,252,.94)}'+
    'body.hasTabs{padding-bottom:calc(68px + env(safe-area-inset-bottom,0px))!important}'+
    'html.fsOn #tabbar,html.arOn #tabbar,html.kbOn #tabbar{display:none}'+
   '}'+
   '@media (max-width:760px) and (prefers-color-scheme:dark){'+
    '#tabbar{background:rgba(22,24,28,.94);border-top-color:rgba(255,255,255,.1)}#tabbar a{color:#a1a1a6}'+
    '#tabbar a[aria-current="page"]{color:#f5f5f7;background:rgba(242,183,5,.2)}#tabbar a[aria-current="page"] svg{color:#f2b705}'+
    '#tabbar .dot{box-shadow:0 0 0 2px rgba(22,24,28,.94)}'+
   '}'+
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
    TABS.forEach(function(t){ var a=document.createElement('a'); a.href=t[0]==='index'?'index.html':t[0]+'.html'; a.innerHTML=svg(I[t[2]])+'<span>'+t[1]+'</span>';
      if(t[0]===page) a.setAttribute('aria-current','page');
      if(t[0]==='badges'&&window.MW&&MW.streak){ try{ if(!MW.streak().doneToday){ var d=document.createElement('i'); d.className='dot'; d.title='Today’s questions are ready'; a.appendChild(d); a.setAttribute('aria-label','Badges, today’s questions are ready'); } }catch(e){} }
      nav.appendChild(a); });
    document.body.appendChild(nav); document.body.classList.add('hasTabs');
    // the on-screen keyboard would push the bar over the form
    document.addEventListener('focusin',function(e){ if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)&&!/^(button|checkbox|radio|range|submit)$/.test(e.target.type||'')) document.documentElement.classList.add('kbOn'); });
    document.addEventListener('focusout',function(){ setTimeout(function(){ var a=document.activeElement; if(!a||!/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) document.documentElement.classList.remove('kbOn'); },50); });
    // a 3D view still empty after 25 s has failed (no signal for three.js, or no WebGL)
    setTimeout(function(){ Array.prototype.forEach.call(document.querySelectorAll('.stage #view'),function(s){ if(!s.querySelector('canvas')&&s.offsetParent) s.classList.add('ldFail'); }); },25000);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',build); else build();
})();
