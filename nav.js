/* Shared on every lab page:
   - the floating liquid glass nav pill on phones (Home · Technician · Engineer · Generator · Badges)
   - "Loading 3D model…" in a 3D view until its picture appears
   - bigger tap targets for the small chips on touch screens */
(function(){
  var page=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'')||'index';
  var css=document.createElement('style');
  css.textContent=
   ':root{--head:"Inter Tight",Inter,-apple-system,system-ui,sans-serif;--body:Inter,-apple-system,system-ui,sans-serif}'+
   '@view-transition{navigation:auto}'+
   /* Liquid glass, shared by the bar, the "you are here" bar and the round buttons.
      --gl-fx softens and evens out what is behind, so labels stay readable while colour and shape still show through */
   ':root{--gl-fx:blur(2.6px) saturate(185%) contrast(.62) brightness(1.18);--ga:0deg;--gl-in:inset 0 1px 1px rgba(255,255,255,.75),inset 0 -1px 1px rgba(255,255,255,.35),inset 0 10px 18px -12px rgba(255,255,255,.7),inset 0 -12px 18px -14px rgba(20,40,70,.22);'+
    '--gl-rim:conic-gradient(from calc(215deg + var(--ga)) at 50% 50%,rgba(255,255,255,.35),#fff 12%,rgba(255,255,255,.95) 24%,rgba(120,140,165,.30) 42%,rgba(255,255,255,.55) 58%,#fff 68%,rgba(120,140,165,.35) 86%,rgba(255,255,255,.35));--gl-bg:rgba(255,255,255,.30);--gl-line:rgba(20,40,70,.10)}'+
   '@media (prefers-color-scheme:dark){:root{--gl-fx:blur(2.6px) saturate(200%) contrast(.8) brightness(.62);--gl-in:inset 0 1px 1px rgba(255,255,255,.28),inset 0 -1px 1px rgba(255,255,255,.10),inset 0 10px 18px -12px rgba(255,255,255,.25),inset 0 -12px 18px -14px rgba(0,0,0,.5);'+
    '--gl-rim:conic-gradient(from calc(215deg + var(--ga)) at 50% 50%,rgba(255,255,255,.12),rgba(255,255,255,.75) 12%,rgba(255,255,255,.5) 24%,rgba(255,255,255,.08) 42%,rgba(255,255,255,.25) 58%,rgba(255,255,255,.6) 68%,rgba(255,255,255,.1) 86%,rgba(255,255,255,.12));--gl-bg:rgba(60,70,80,.30);--gl-line:rgba(255,255,255,.08)}}'+
   '#tabbar::after,#mwWhere .wi::after,html body header a.home::after,html body #topbar #backBtn::after,html body #topbar #homeBtn::after,html body header .back::after,html body #mwBell.mwdock::after,html body #view>#fsBtn::after,html body #view>#arBtn::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.1px;background:var(--gl-rim);pointer-events:none;'+
    '-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}'+
   'html body header a.home,html body #topbar #backBtn,html body #topbar #homeBtn,html body #mwBell.mwdock,html body #view>#fsBtn,html body #view>#arBtn{background:var(--gl-bg);border-color:transparent;-webkit-backdrop-filter:var(--gl-fx);backdrop-filter:var(--gl-fx);box-shadow:var(--gl-in),0 0 0 .5px var(--gl-line),0 6px 18px -6px rgba(10,25,45,.28)}'+
   'html body header a.home,html body #topbar #backBtn,html body #topbar #homeBtn{position:relative;border-radius:999px;font:600 15px var(--body);padding:8px 14px;min-height:42px;flex:none}html body #topbar #topTitle{font-size:21px}'+
   /* soft colour behind the page, so the glass has something to bend */
   'body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(70vmax 46vmax at 4% 2%,rgba(56,150,220,.17),transparent 70%),radial-gradient(60vmax 44vmax at 104% 34%,rgba(242,183,5,.13),transparent 70%),radial-gradient(70vmax 50vmax at 12% 104%,rgba(38,166,154,.15),transparent 70%)}'+
   '@media (prefers-color-scheme:dark){body::before{background:radial-gradient(70vmax 46vmax at 4% 2%,rgba(56,150,220,.20),transparent 70%),radial-gradient(60vmax 44vmax at 104% 34%,rgba(242,183,5,.09),transparent 70%),radial-gradient(70vmax 50vmax at 12% 104%,rgba(38,166,154,.16),transparent 70%)}}'+
   '@media print{body::before{display:none}}'+
   /* people who ask their phone for less transparency or more contrast get solid surfaces */
   '@media (prefers-reduced-transparency:reduce),(prefers-contrast:more){:root{--gl-fx:none;--gl-bg:#fff}#tabbar::before{background:#fff!important}#tabbar .lens{display:none!important}#mwWhere .wi{background:#fff!important}}'+
   '@media (prefers-color-scheme:dark) and (prefers-reduced-transparency:reduce),(prefers-color-scheme:dark) and (prefers-contrast:more){:root{--gl-bg:#1c2127}#tabbar::before{background:#1c2127!important}#mwWhere .wi{background:#1c2127!important}}'+
   '#tabbar{display:none}'+
   '@media (max-width:760px){'+
    /* Liquid Glass: a nearly clear lens. Light blur, a bright rim and a soft bevel; on Android
       Chrome the rim also bends what is behind it (SVG displacement, see refract() below) */
    'html body>#tabbar#tabbar{display:block!important;position:fixed;z-index:90;left:max(12px,env(safe-area-inset-left,0px));right:max(12px,env(safe-area-inset-right,0px));'+
     'bottom:max(12px,calc(env(safe-area-inset-bottom,0px) - 8px));height:64px;padding:5px;border-radius:32px;isolation:isolate;'+
     'background:none;'+
     'box-shadow:0 12px 34px -6px rgba(10,25,45,.26),0 2px 8px rgba(10,25,45,.10);'+
     'transition:height .3s cubic-bezier(.3,1.3,.6,1),bottom .3s ease,left .3s cubic-bezier(.3,1.3,.6,1),right .3s cubic-bezier(.3,1.3,.6,1),transform .3s ease,opacity .25s ease}'+
    /* two layers of real glass: the middle softens what is behind, the rim shows it sharper and brighter, like the edge of a lens */
    '#tabbar::before{content:"";position:absolute;inset:0;border-radius:inherit;z-index:-1;pointer-events:none;'+
     'background:linear-gradient(180deg,rgba(255,255,255,.20),rgba(255,255,255,.05) 45%,rgba(255,255,255,.12));'+
     '-webkit-backdrop-filter:var(--gl-fx);backdrop-filter:var(--gl-fx);box-shadow:var(--gl-in)}'+
    '#tabbar .lens{position:absolute;inset:0;border-radius:32px;z-index:-1;pointer-events:none;-webkit-backdrop-filter:blur(7px) saturate(260%) brightness(1.18);backdrop-filter:blur(7px) saturate(260%) brightness(1.18);'+
     'box-shadow:inset 0 0 9px rgba(255,255,255,.55),inset 0 0 2px rgba(255,255,255,.6);padding:7px;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}'+
    '#tabbar::after{border-radius:32px}'+
    'html.mwRefract #tabbar::before{-webkit-backdrop-filter:url(#mwPill) var(--gl-fx);backdrop-filter:url(#mwPill) var(--gl-fx)}html.mwRefract #tabbar .lens{-webkit-backdrop-filter:none;backdrop-filter:none}'+
    '#tabbar .tb{position:relative;display:flex;height:100%;gap:2px}'+
    /* the drop of glass under the open tab */
    '#tabbar .drop{position:absolute;top:0;bottom:0;left:0;width:20%;border-radius:27px;'+
     'background:linear-gradient(180deg,rgba(120,135,150,.20),rgba(120,135,150,.10));'+
     'box-shadow:inset 0 1px 1px rgba(255,255,255,.9),inset 0 -1px 1px rgba(255,255,255,.55),inset 0 0 0 .5px rgba(255,255,255,.5),0 2px 10px rgba(10,25,45,.10);'+
     'transition:transform .42s cubic-bezier(.3,1.35,.6,1),width .42s cubic-bezier(.3,1.35,.6,1),opacity .2s ease;pointer-events:none}'+
    '#tabbar a{position:relative;z-index:1;flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border-radius:27px;color:#1d1d1f;text-decoration:none;'+
     'font:700 10.5px/1.05 Inter,-apple-system,system-ui,sans-serif;letter-spacing:-.01em;-webkit-tap-highlight-color:transparent;transition:color .25s ease,transform .2s ease;'+
     'text-shadow:0 0 8px rgba(255,255,255,.95),0 0 3px rgba(255,255,255,.95)}'+
    '#tabbar a svg{filter:drop-shadow(0 0 3px rgba(255,255,255,.9))}'+
    /* press and slide along the bar: the drop swells and follows the finger, the tab under it grows */
    '#tabbar{touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}'+
    '#tabbar.lq .drop{transition:width .2s ease;top:-5px;bottom:-5px;border-radius:32px}#tabbar.lq a{transition:transform .16s ease,color .16s ease}#tabbar.lq a.on{transform:scale(1.16)}'+
    '#tabbar a:active{transform:scale(.95)}'+
    '#tabbar a span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;transition:opacity .2s ease,max-height .3s ease;max-height:14px}'+
    '#tabbar svg{width:23px;height:23px;flex:none}'+
    '#tabbar a.on{color:#8a6400}#tabbar a.on span{font-weight:800}'+
    '#tabbar .dot{position:absolute;top:7px;left:calc(50% + 7px);width:8px;height:8px;border-radius:50%;background:#e8590c;box-shadow:0 0 0 1.5px rgba(255,255,255,.9)}'+
    /* scrolling down: a slimmer pill, icons only (just as clear) */
    /* labs with the model pinned: the bar slides away while you scroll down to the controls, and back when you scroll up */
    'html body>#tabbar#tabbar.away{transform:translateY(calc(100% + 40px));opacity:0;pointer-events:none}'+
    'html body>#tabbar#tabbar.mini{height:52px;left:max(34px,env(safe-area-inset-left,0px));right:max(34px,env(safe-area-inset-right,0px))}'+
    '#tabbar.mini a span{opacity:0;max-height:0}#tabbar.mini a{gap:0}'+
    '#tabbar.onDark a{color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.6),0 0 10px rgba(0,0,0,.35)}#tabbar.onDark a svg{filter:drop-shadow(0 1px 2px rgba(0,0,0,.55))}#tabbar.onDark a.on{color:#FFD27A}'+
    '#tabbar.onDark::before{background:linear-gradient(180deg,rgba(20,28,36,.16),rgba(14,20,27,.10))}'+
    '#tabbar.onDark .drop{background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.06));box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 0 0 .5px rgba(255,255,255,.22)}'+
    'body.hasTabs{padding-bottom:calc(92px + env(safe-area-inset-bottom,0px))!important}'+
    'html.fsOn body>#tabbar#tabbar,html.arOn body>#tabbar#tabbar,html.kbOn body>#tabbar#tabbar{display:none!important}'+
   '}'+
   '@media (max-width:760px) and (prefers-color-scheme:dark){'+
    'html body>#tabbar#tabbar{box-shadow:0 12px 34px -6px rgba(0,0,0,.6),0 2px 8px rgba(0,0,0,.35)}'+
    '#tabbar::before{background:linear-gradient(180deg,rgba(150,170,190,.14),rgba(20,26,32,.12) 50%,rgba(120,140,160,.10))}'+
    '#tabbar .lens{-webkit-backdrop-filter:blur(7px) saturate(240%) brightness(1.5);backdrop-filter:blur(7px) saturate(240%) brightness(1.5);box-shadow:inset 0 0 9px rgba(190,215,240,.20),inset 0 0 2px rgba(255,255,255,.35)}'+
    '#tabbar a{color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.95),0 0 8px rgba(0,0,0,.8)}#tabbar a svg{filter:drop-shadow(0 1px 2px rgba(0,0,0,.55))}'+
    '#tabbar a.on{color:#FFD27A}'+
    '#tabbar .drop{background:linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,255,255,.06));box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 0 0 .5px rgba(255,255,255,.2)}'+
    '#tabbar .dot{box-shadow:0 0 0 1.5px rgba(0,0,0,.5)}'+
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
   /* one look on every page: same colours, corners, button size, titles, arrows */
   'html:root:root{--bg:#f5f5f7;--line:#dfe2e7;--mute:#62666d}'+
   'html:root:root{--panel:#fff;--ink:#1d1d1f}'+
   '@media (prefers-color-scheme:dark){html:root:root{--bg:#000;--line:#2e3034;--mute:#a1a1a6;--panel:#1c1c1e;--ink:#f5f5f7}}'+
   'html body #panel{border-radius:18px}html body #panel h2{font-size:22px}'+
   'html :where(#panel) button{min-height:44px;border-radius:12px;font-size:15px}html body #panel .chips button,html body #panel .plist button{min-height:40px}'+
   'html body #panel details:not(.grp):not(.ctl)>summary,html body .keyd>summary{list-style:none;display:flex;align-items:center;gap:10px;min-height:44px;cursor:pointer}'+
   'html body #panel details>summary::-webkit-details-marker,html body .keyd>summary::-webkit-details-marker{display:none}'+
   'html body #panel details:not(.grp):not(.ctl)>summary::after,html body .keyd>summary::after{content:"";flex:none;width:8px;height:8px;margin:-4px 4px 0 auto;border:0;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);transition:transform .18s ease}'+
   'html body #panel details[open]:not(.grp):not(.ctl)>summary::after,html body .keyd[open]>summary::after{transform:rotate(225deg);margin-top:4px}'+
   'html body .tabs button[aria-selected="true"]{background:#f2b705!important;color:#1b1500!important}'+
   /* section menus: the lab behind them is shrunk away, not display:none, or Chrome can fail to leave a page whose 3D canvas has just been drawn */
   'html body.hubOn.hubOn>main:has(#view){display:block!important;position:absolute!important;left:0;top:0;width:4px!important;height:4px!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;opacity:.01;pointer-events:none;z-index:-1}html body.hubOn.hubOn>main:has(#view) :is(button,a,input,select,summary){visibility:hidden}'+
   /* back button on the left, bell on the right, on every page */
   'html body header:has(>a.home)>svg{display:none}html body header>a.home{order:-1;margin-left:0!important}html body header:has(>a.home)+h1{font-size:28px}'+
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
  var SECT={meter:'battery',symbols:'battery',loto:'generator'};   // labs that live inside a section
  function svg(p){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'; }
  function refract(){
    var ua=navigator.userAgent||'', webkit=/iPhone|iPad|iPod/.test(ua)||(/Safari\//.test(ua)&&!/Chrome\/|Chromium\//.test(ua));
    if(webkit||!/Chrome\/\d+|Chromium\/\d+/.test(ua)||(navigator.deviceMemory&&navigator.deviceMemory<3)) return;
    if(window.matchMedia&&matchMedia('(prefers-reduced-transparency: reduce)').matches) return;
    try{ // a displacement map for a pill: neutral in the middle, pulling inwards near the edge
      var W=256,H=64,r=H/2,band=18,c=document.createElement('canvas'); c.width=W; c.height=H; var x=c.getContext('2d'), im=x.createImageData(W,H), d=im.data;
      for(var j=0;j<H;j++) for(var i=0;i<W;i++){ var px=i+.5, py=j+.5, cx=Math.min(Math.max(px,r),W-r), vx=px-cx, vy=py-r, l=Math.sqrt(vx*vx+vy*vy)||1, e=r-l, R=.5, G=.5;
        if(e>0&&e<band){ var k=Math.pow(1-e/band,2); R=.5-(vx/l)*k*.5*(H/W); G=.5-(vy/l)*k*.5; }
        var o=(j*W+i)*4; d[o]=Math.round(R*255); d[o+1]=Math.round(G*255); d[o+2]=128; d[o+3]=255; }
      x.putImageData(im,0,0);
      var ns='http://www.w3.org/2000/svg', sv=document.createElementNS(ns,'svg'); sv.setAttribute('width','0'); sv.setAttribute('height','0'); sv.setAttribute('aria-hidden','true'); sv.style.cssText='position:absolute;width:0;height:0';
      sv.innerHTML='<filter id="mwPill" x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" color-interpolation-filters="sRGB">'+
        '<feImage href="'+c.toDataURL()+'" x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="m"/>'+
        '<feDisplacementMap in="SourceGraphic" in2="m" scale="0.24" xChannelSelector="R" yChannelSelector="G"/></filter>';
      document.body.appendChild(sv); document.documentElement.classList.add('mwRefract');
    }catch(e){}
  }
  function build(){
    if(document.getElementById('tabbar')) return;
    var nav=document.createElement('nav'); nav.id='tabbar'; nav.setAttribute('aria-label','Labs');
    var lens=document.createElement('i'); lens.className='lens'; lens.setAttribute('aria-hidden','true'); nav.appendChild(lens); var row=document.createElement('div'); row.className='tb'; var drop=document.createElement('i'); drop.className='drop'; drop.setAttribute('aria-hidden','true'); row.appendChild(drop);
    var cur=null;
    TABS.forEach(function(t){ var a=document.createElement('a'); a.draggable=false; a.href=t[0]==='index'?'index.html':t[0]+'.html'; a.innerHTML=svg(I[t[2]])+'<span>'+t[1]+'</span>';
      if(t[0]===page||SECT[page]===t[0]){ a.setAttribute('aria-current',t[0]===page?'page':'true'); a.className='on'; cur=a; }
      if(t[0]==='badges'&&window.MW&&MW.streak){ try{ if(!MW.streak().doneToday){ var d=document.createElement('i'); d.className='dot'; a.appendChild(d); a.setAttribute('aria-label','Badges, today’s questions are ready'); } }catch(e){} }
      a.addEventListener('click',function(e){ if(a===cur||e.metaKey||e.ctrlKey||e.shiftKey) return;   // let the glass slide over first
        if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        e.preventDefault(); if(cur) cur.classList.remove('on'); a.classList.add('on'); cur=a; place(); setTimeout(function(){ location.href=a.href; },190); });
      row.appendChild(a); });
    // the glass drop sits under the open tab; sizes in % so it follows the pill when it slims down
    function place(){ if(!cur){ drop.style.opacity='0'; return; } var i=[].indexOf.call(row.querySelectorAll('a'),cur); drop.style.opacity='1'; drop.style.width='calc((100% - 8px) / 5)'; drop.style.transform='translateX(calc('+i+' * (100% + 2px)))'; }
    (function(){ var sx=0, on=false, id=null, eat=false, L=function(){ return [].slice.call(row.querySelectorAll('a')); };
      row.addEventListener('pointerdown',function(e){ if(e.button) return; sx=e.clientX; id=e.pointerId; on=false; eat=false; });
      row.addEventListener('pointermove',function(e){ if(id!==e.pointerId) return; if(!on){ if(Math.abs(e.clientX-sx)<9) return; on=true; nav.classList.add('lq'); try{ row.setPointerCapture(id); }catch(x){} }
        var r=row.getBoundingClientRect(), w=r.width/5, x=Math.max(0,Math.min(r.width-w,e.clientX-r.left-w/2)), v=Math.min(1,Math.abs(e.movementX||0)/14); drop.style.opacity='1'; drop.style.width=w+'px'; drop.style.transform='translateX('+x+'px) scale('+(1+v*.12)+','+(1-v*.07)+')';
        var a=L()[Math.min(4,Math.floor((x+w/2)/w))]; L().forEach(function(q){ q.classList.toggle('on',q===a); }); });
      var end=function(e){ if(id!==e.pointerId) return; id=null; if(!on) return; on=false; nav.classList.remove('lq'); var a=L().filter(function(q){ return q.classList.contains('on'); })[0]; eat=true; setTimeout(function(){ eat=false; },60);
        if(e.type==='pointerup'&&a&&a!==cur){ cur=a; place(); setTimeout(function(){ location.href=a.href; },170); } else { L().forEach(function(q){ q.classList.toggle('on',q===cur); }); place(); } };
      row.addEventListener('pointerup',end); row.addEventListener('pointercancel',end); row.addEventListener('click',function(e){ if(eat){ e.preventDefault(); e.stopPropagation(); } },true); })();
    nav.appendChild(row); document.body.appendChild(nav); document.body.classList.add('hasTabs'); refract();
    drop.style.transition='none'; place(); requestAnimationFrame(function(){ drop.style.transition=''; });
    // like iOS, the labels turn white when the pill floats over something dark (light mode only)
    var dark=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;
    function lum(c){ var m=/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/.exec(c||''); if(!m||(m[4]!=null&&+m[4]<.5)) return null; return (.2126*m[1]+.7152*m[2]+.0722*m[3])/255; }
    function under(x,y){ var l=document.elementsFromPoint?document.elementsFromPoint(x,y):[]; for(var i=0;i<l.length;i++){ var e=l[i]; if(nav.contains(e)) continue;
      for(var n=e;n&&n.nodeType===1;n=n.parentElement){ if(n.classList.contains('dark')) return 0.1; if(n.tagName==='CANVAS') return 0.9; var cs=getComputedStyle(n), v=lum(cs.backgroundColor); if(v==null&&/gradient/.test(cs.backgroundImage)&&n!==document.body){ var g=(cs.backgroundImage.match(/rgba?\([^)]*\)/g)||[]).map(lum).filter(function(q){ return q!=null; }); if(g.length) v=g.reduce(function(a,b){ return a+b; },0)/g.length; } if(v!=null) return v; } } return 1; }
    function tone(){ if(dark&&dark.matches){ nav.classList.remove('onDark'); return; } var r=nav.getBoundingClientRect(), n=0;
      [.2,.5,.8].forEach(function(f){ [.22,.5,.78].forEach(function(g){ if(under(r.left+r.width*f,r.top+r.height*g)<.42) n++; }); }); nav.classList.toggle('onDark',n>=(nav.classList.contains('onDark')?4:5)); }
    // slimmer while scrolling down, full size again when scrolling up or near the top
    var last=window.scrollY||0, tick=false;
    window.addEventListener('scroll',function(){ if(tick) return; tick=true; requestAnimationFrame(function(){ tick=false; var y=window.scrollY||0;
      var pin=document.querySelector('main>.stage.mwpin')||document.body.classList.contains('navAway'); if(y>last+6&&y>(pin?24:120)) nav.classList.add(pin?'away':'mini'); else if(y<last-6||y<(pin?8:60)){ nav.classList.remove('mini'); nav.classList.remove('away'); } last=y; document.documentElement.style.setProperty('--ga',(y*.22%360).toFixed(1)+'deg'); tone(); }); },{passive:true});
    setTimeout(tone,300); setTimeout(tone,1500); window.addEventListener('resize',tone); document.addEventListener('click',function(){ setTimeout(tone,160); setTimeout(tone,900); },true);
    // the on-screen keyboard would push the bar over the form
    document.addEventListener('focusin',function(e){ if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)&&!/^(button|checkbox|radio|range|submit)$/.test(e.target.type||'')) document.documentElement.classList.add('kbOn'); });
    document.addEventListener('focusout',function(){ setTimeout(function(){ var a=document.activeElement; if(!a||!/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) document.documentElement.classList.remove('kbOn'); },50); });
    // a 3D view still empty after 25 s has failed (no signal for three.js, or no WebGL)
    setTimeout(function(){ Array.prototype.forEach.call(document.querySelectorAll('.stage #view'),function(s){ if(!s.querySelector('canvas')&&s.offsetParent) s.classList.add('ldFail'); }); },25000);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',build); else build();
})();
