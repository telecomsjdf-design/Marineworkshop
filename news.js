/* "What's new": a floating bell on every lab page. Tap it to see every update to the lab, newest first.
   The red number counts updates you have not opened yet (remembered on this phone). */
(function(){
  // newest first; u = where "Open" goes (leave out for changes that are everywhere)
  var NEWS=[
    {id:'meter',d:'2026-12-20',tag:'Technician',t:'Multimeter lab',x:'Learn to use a multimeter on a 12 V nav-light circuit: turn the dial, put the red and black probes on the test points and read DC volts, ohms, continuity (with a beep) and amps. Eight guided steps, then hunt hidden faults: blown fuse, bad switch, broken or corroded wires, a blown lamp, a bad earth or a flat battery. The Meter fault test goes to your instructor and earns the Fault finder badge.',u:'meter.html'},
    {id:'symbols',d:'2026-12-19',tag:'Technician',t:'Circuit symbols, animated',x:'New in the Technician section: 28 circuit symbols (conductor, insulator, resistor, switch, fuse, breaker, relay, diode, LED, transistor, capacitor, coil, transformer, meters and more). Each one explains what the part is and does, how to read its symbol and where you find it on the boat, with a live circuit you can work. Then take the Circuit symbols test for your instructor and the Symbol reader badge.',u:'symbols.html'},
    {id:'csq',d:'2026-12-19',tag:'Generator',t:'LED synchroscope like the one on board',x:'When you parallel a generator, an LED synchroscope like the DEIF CSQ-3 on the ship appears on the switchboard: the red light runs clockwise when the incoming set is too fast and anticlockwise when it is too slow, φOK goes yellow in the phase window, and the U GEN lamps show the voltage too high or too low. Like a real check synchroniser, the breaker only closes when SYNC is green.',u:'generator.html#power'},
    {id:'seeit',d:'2026-12-19',tag:'Generator',t:'See every change as you make it',x:'Ship\'s power: the live switchboard now sits where the 3D model was and stays on screen while you work the controls below. Breakers glow when they change, and a line under the board says what just happened and why. Outboard: shifting gear zooms to the gears, trim turns to the side and steering looks from above, with the explanation just under the model. On phones the board, the controls and the explanation now fit on one screen, and the bottom bar slides away while you scroll down to the controls.',u:'generator.html#power'},
    {id:'tidy',d:'2026-12-19',tag:'Look',t:'Tidier labs: one toolbar everywhere',x:'Every 3D lab now has the same toolbar under the model (View, Labels, Explain, Play, Speed, Reset) and one row of systems you can swipe. On phones the model stays at the top while you scroll, so you can see it move when you shift gear or trim. Parts lists start folded, and this bell now sits in the top bar.',u:'engines.html#outboard'},
    {id:'look',d:'2026-12-19',tag:'Look',t:'3D models now look like AR',x:'Every 3D lab now uses the same studio lighting as the 3D / AR viewer, so metal shines, colours are richer and parts stand out, with the cutaway, X-ray, tap-a-part and controls still there.',u:'engines.html#outboard'},
    {id:'fullscreen',d:'2026-12-19',tag:'Fix',t:'Full screen fills the screen',x:'Full screen on the engine, battery and generator labs now hides the controls and gives the whole screen to the 3D model.',u:'engines.html#outboard'},
    {id:'f300',d:'2026-12-18',tag:'Outboard',t:'Outboard: the real Yamaha F300',x:'The outboard is now the 300 hp Yamaha F300 V6 from our boats, built to its real size. Shift forward, neutral and reverse, trim, tilt and steer it, show all three engines on the transom, and watch the V6 work in X-ray or AR.',u:'engines.html#outboard'},
    {id:'genfit',d:'2026-12-18',tag:'Generator',t:'Generator: the real fittings',x:'Bolts, gaskets, double-clamped sea water hoses, wiring harness with plugs, labelled filters, fuel shut-off valve, earth strap and rating plate. 10 new parts to tap and 5 new quiz questions.',u:'generator.html#learn'},
    {id:'news',d:'2026-12-18',tag:'App',t:'This "What\'s new" bell',x:'Tap the bell on any page to see every change to the lab. The red number shows updates you have not seen yet.'},
    {id:'navpill',d:'2026-12-18',tag:'Look',t:'New look on phones',x:'A clear glass bar along the bottom of every page (Home, Technician, Engineer, Generator, Badges), the same names on every page, one streak card and a loading message while 3D models open.'},
    {id:'results',d:'2026-12-18',tag:'Tests',t:'Results go straight to the instructor',x:'After a test, tap Send to instructor. With no signal it waits and sends by itself later.'},
    {id:'offline',d:'2026-12-18',tag:'App',t:'Save for offline',x:'Download the whole lab once from the home page, then use it with no signal, 3D and AR included.',u:'index.html'},
    {id:'android',d:'2026-12-18',tag:'AR',t:'Steadier AR on Android',x:'Android phones now open AR in Google\'s viewer, so the models stay put on the floor.'},
    {id:'visits',d:'2026-12-18',tag:'App',t:'Visits today and online now',x:'The home page shows how many people used the lab today and how many are on it now.',u:'index.html'},
    {id:'arxray',d:'2026-12-18',tag:'AR',t:'X-ray in the 3D / AR viewer',x:'An X-ray button for every engine and the generator: the casings turn to glass so the moving parts show, even in AR. The viewer is also less crowded on phones.'},
    {id:'power',d:'2026-12-18',tag:'Generator',t:'Generator: ship\'s power',x:'How the two gensets on the Stan Patrol 4207 feed the 400 V switchboard: breakers, synchronising and shore power.',u:'generator.html#power'},
    {id:'genxray',d:'2026-12-18',tag:'Generator',t:'Generator: X-ray view',x:'Watch the crankshaft, pistons, valves, timing gears, oil and cooling water working inside the genset, with turn-it-slowly and slow-motion buttons.',u:'generator.html#learn'},
    {id:'gen',d:'2026-12-18',tag:'Generator',t:'New: the Generator section',x:'A 3D model of the Stan Patrol 4207 genset (Cat C4.4, 86 ekW) with a start-up simulator, fault finding, five schematics, parts pictures, a quiz and AR.',u:'generator.html'},
    {id:'names',d:'2026-12-18',tag:'Look',t:'Technician and Engineer',x:'The home tiles are now Technician (batteries) and Engineer (engines).',u:'index.html'},
    {id:'board',d:'2026-12-18',tag:'Tests',t:'One shared leaderboard',x:'Quiz scores go to one board for everyone: the top 5 Engineers and the top 5 Technicians.',u:'engines.html#quiz'},
    {id:'arlabels',d:'2026-12-18',tag:'AR',t:'Better 3D / AR viewer',x:'Labels that ride on the moving parts, label groups, a note for each part, a stroke caption with Slow, Next stroke and Voice, and three battery layouts.'},
    {id:'daily125',d:'2026-12-18',tag:'Tests',t:'More daily questions',x:'The daily streak now draws from 125 short questions instead of 45.',u:'index.html'},
    {id:'dark',d:'2026-12-16',tag:'Look',t:'Dark mode and cleaner engine pages',x:'The lab follows your phone\'s dark mode. Easier-to-read caption under the 3D view, and labels kept clear of the buttons.'},
    {id:'voice',d:'2026-12-16',tag:'Engines',t:'Explain with voice',x:'One big button: a voice reads each stroke aloud and the engine waits for it to finish.',u:'engines.html#four'},
    {id:'badges',d:'2026-12-16',tag:'Tests',t:'Badges and a daily streak',x:'Earn badges for the tests and keep a daily streak with short questions. The instructor page is password locked.',u:'badges.html'},
    {id:'glossary',d:'2026-12-16',tag:'App',t:'Glossary, progress and install as an app',x:'Parts and terms in plain words, your progress saved on the phone, the instructor view, and the lab installs like an app.',u:'glossary.html'},
    {id:'tests',d:'2026-12-16',tag:'Tests',t:'Bigger engine tests',x:'A 41-question quiz drawn by topic with a review at the end, 4 new faults to find and 4 new service jobs with hints.',u:'engines.html#quiz'},
    {id:'armove',d:'2026-12-16',tag:'AR',t:'AR models that move',x:'In AR the engines run through their full cycle and the battery bank shows current flowing when it is wired correctly.'},
    {id:'models2',d:'2026-12-16',tag:'Engines',t:'Sharper engine models',x:'The 4-stroke rebuilt with the right valve train and timing drive, and a more detailed 2-stroke.',u:'engines.html#four'},
    {id:'ar',d:'2026-12-16',tag:'AR',t:'3D and AR viewer',x:'Every engine and the battery bench open in 3D and AR, and the battery and fault-finding tests have share buttons.'},
    {id:'detail',d:'2026-12-12',tag:'Engines',t:'More detail on every engine',x:'Turbocharger and intercooler on the diesel, throttle body and injector on the 4-stroke, carburettor on the 2-stroke, ammeter and lamps on the battery bench.'},
    {id:'watch',d:'2026-12-12',tag:'Engines',t:'Watch a service job',x:'Watch any service job done step by step, with Pause and Next step.',u:'engines.html#service'},
    {id:'menus',d:'2026-12-12',tag:'Look',t:'Lab menus',x:'Each lab opens on a menu with Learn, Practise and Test, in colour tiles.'},
    {id:'share',d:'2026-12-11',tag:'Tests',t:'Quiz leaderboard and sharing',x:'Add your quiz score to the Engineer or Technician top 5 and share a link to your result.',u:'engines.html#quiz'},
    {id:'open',d:'2026-12-11',tag:'App',t:'The lab opens',x:'Marine Workshop virtual lab: a battery lab and a boat engine lab with the 4-stroke, 2-stroke, diesel and outboard.',u:'index.html'}
  ];
  var KEY='mw-news-seen';
  var get=function(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } };
  var set=function(v){ try{ localStorage.setItem(KEY,v); }catch(e){} };
  function unreadCount(){ var s=get(); if(s===null) return NEWS.filter(function(n){ return n.d===NEWS[0].d; }).length;   // first visit: today's updates
    for(var i=0;i<NEWS.length;i++) if(NEWS[i].id===s) return i; return NEWS.filter(function(n){ return n.d===NEWS[0].d; }).length; }

  var css=document.createElement('style');
  css.textContent=
   'html body>#mwBell#mwBell{display:flex!important;position:fixed;z-index:95;right:max(16px,env(safe-area-inset-right,0px));bottom:max(18px,env(safe-area-inset-bottom,0px));width:50px;height:50px;border-radius:50%;'+
    'align-items:center;justify-content:center;padding:0;cursor:pointer;color:var(--ink,#152127);border:1px solid rgba(0,0,0,.08);'+
    'background:rgba(255,255,255,.82);-webkit-backdrop-filter:blur(12px) saturate(160%);backdrop-filter:blur(12px) saturate(160%);'+
    'box-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 8px 22px rgba(0,0,0,.18),0 1px 3px rgba(0,0,0,.12);transition:transform .15s ease,bottom .3s ease}'+
   '#mwBell:active{transform:scale(.94)}#mwBell:focus-visible{outline:3px solid var(--accent,#f2b705);outline-offset:3px}'+
   '#mwBell svg{width:24px;height:24px}'+
   '#mwBell b{position:absolute;top:-4px;right:-4px;min-width:20px;height:20px;padding:0 5px;box-sizing:border-box;border-radius:10px;background:#e8590c;color:#fff;font:800 12px/20px system-ui,sans-serif;text-align:center;box-shadow:0 0 0 2px #fff}'+
   '#mwBell b[hidden]{display:none}'+
   '#mwBell.ring svg{animation:mwRing 1.1s ease .6s 2}'+
   '@keyframes mwRing{0%,100%{transform:rotate(0)}15%{transform:rotate(16deg)}30%{transform:rotate(-14deg)}45%{transform:rotate(10deg)}60%{transform:rotate(-6deg)}75%{transform:rotate(3deg)}}'+
   '@media (prefers-reduced-motion:reduce){#mwBell.ring svg{animation:none}}'+
   '@media (max-width:760px){html body.hasTabs>#mwBell#mwBell{bottom:calc(max(12px,calc(env(safe-area-inset-bottom,0px) - 8px)) + 76px)}}'+
   'html.fsOn body>#mwBell#mwBell,html.arOn body>#mwBell#mwBell,html.kbOn body>#mwBell#mwBell,html.newsOn body>#mwBell#mwBell{display:none!important}'+
   /* the list */
   'html body>#mwNewsBack#mwNewsBack{display:block!important;position:fixed;inset:0;z-index:130;background:rgba(8,12,16,.45);opacity:0;transition:opacity .2s ease}'+
   'html body>#mwNewsBack#mwNewsBack[hidden],html body>#mwNews#mwNews[hidden]{display:none!important}'+
   'html body>#mwNews#mwNews{display:flex!important;flex-direction:column;position:fixed;z-index:131;left:0;right:0;bottom:0;max-height:84vh;max-height:84dvh;box-sizing:border-box;'+
    'background:var(--panel,#fff);color:var(--ink,#152127);border-radius:22px 22px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.25);'+
    'padding:0 0 env(safe-area-inset-bottom,0px);transform:translateY(24px);opacity:0;transition:transform .25s cubic-bezier(.2,.9,.3,1),opacity .2s ease;font-family:Inter,system-ui,-apple-system,sans-serif}'+
   'html.newsOn body>#mwNewsBack#mwNewsBack{opacity:1}html.newsOn body>#mwNews#mwNews{transform:none;opacity:1}'+
   '@media (min-width:761px){html body>#mwNews#mwNews{left:auto;right:20px;bottom:20px;width:410px;max-height:min(680px,80vh);border-radius:20px;box-shadow:0 18px 50px rgba(0,0,0,.28)}}'+
   '#mwNews .nh{display:flex;align-items:center;gap:12px;padding:16px 16px 10px 20px;border-bottom:1px solid var(--line,#dfe5e8)}'+
   '#mwNews .nh h2{margin:0;font:800 21px/1.15 var(--head,Inter,system-ui,sans-serif);flex:1}#mwNews .nh p{margin:2px 0 0;font-size:13px;color:var(--mute,#56676f)}'+
   '#mwNews .nx{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid var(--line,#dfe5e8);background:transparent;color:inherit;font:400 24px/1 system-ui;cursor:pointer;display:flex;align-items:center;justify-content:center}'+
   '#mwNews .nx:focus-visible,#mwNews .mwgo:focus-visible{outline:3px solid var(--accent,#f2b705);outline-offset:2px}'+
   '#mwNews .nb{overflow-y:auto;-webkit-overflow-scrolling:touch;padding:4px 16px 18px;overscroll-behavior:contain}'+
   '#mwNews h3{margin:16px 4px 8px;font:700 12px/1 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--mute,#56676f)}'+
   '#mwNews .it{position:relative;padding:12px 14px 12px 16px;margin:0 0 8px;border:1px solid var(--line,#dfe5e8);border-radius:14px;background:var(--bg,#f4f7f8)}'+
   '#mwNews .it.new{border-color:#e8590c;box-shadow:inset 4px 0 0 #e8590c}'+
   '#mwNews .tg{display:inline-flex;gap:6px;align-items:center;margin:0 0 5px;font:700 11px/1 system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:var(--mute,#56676f)}'+
   '#mwNews .tg i{font-style:normal;background:#e8590c;color:#fff;border-radius:6px;padding:3px 6px}'+
   '#mwNews .it strong{display:block;font-size:16px;line-height:1.3}#mwNews .it p{margin:4px 0 0;font-size:14px;line-height:1.45;color:var(--ink,#152127);opacity:.86}'+
   '#mwNews .mwgo{display:inline-flex!important;width:auto;white-space:nowrap;align-items:center;gap:4px;margin-top:9px;padding:7px 13px;border-radius:9px;background:var(--accent,#f2b705);color:var(--on,#1b1500);font:700 14px/1 system-ui,sans-serif;text-decoration:none}'+
   /* docked in the page's top bar instead of floating over the lab */
   'html body #mwBell.mwdock{position:relative;display:inline-flex!important;flex:none;align-items:center;justify-content:center;width:42px;height:42px;min-width:0;padding:0!important;margin:0 0 0 auto!important;border-radius:50%!important;'+
    'border:1px solid var(--line,#cdd6da)!important;background:var(--panel,#fff)!important;color:var(--ink,#152127)!important;box-shadow:none!important;cursor:pointer;font:inherit}'+
   'html body #mwBell.mwdock svg{width:21px;height:21px}html body #mwBell.mwdock b{top:-5px;right:-6px}'+
   'html body #mwBell.mwabs{position:absolute;top:max(14px,env(safe-area-inset-top,0px));right:max(16px,env(safe-area-inset-right,0px));margin:0!important;z-index:5}'+
   'html.fsOn #mwBell.mwdock,html.arOn #mwBell.mwdock{visibility:hidden}'+
   '@media (prefers-color-scheme:dark){html body>#mwBell#mwBell{background:rgba(28,34,40,.82);color:#eef3f5;border-color:rgba(255,255,255,.12);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 8px 22px rgba(0,0,0,.45)}#mwBell b{box-shadow:0 0 0 2px #1c2228}}';
  document.head.appendChild(css);

  var BELL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>';
  var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], DAY=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  function dayLabel(d){ var p=d.split('-'), dt=new Date(+p[0],+p[1]-1,+p[2]), now=new Date(), t0=new Date(now.getFullYear(),now.getMonth(),now.getDate()), diff=Math.round((t0-dt)/864e5);
    var s=DAY[dt.getDay()]+' '+dt.getDate()+' '+MON[dt.getMonth()]; return diff===0?'Today · '+s:diff===1?'Yesterday · '+s:s; }
  var here=(location.pathname.split('/').pop()||'index.html')+location.hash;
  var esc=function(s){ return String(s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };

  function build(){
    if(document.getElementById('mwBell')) return;
    var bell=document.createElement('button'); bell.id='mwBell'; bell.type='button'; bell.setAttribute('aria-haspopup','dialog'); bell.setAttribute('aria-controls','mwNews'); bell.setAttribute('aria-expanded','false');
    bell.innerHTML=BELL+'<b hidden></b>'; document.body.appendChild(bell);
    // put the bell in the page's top bar (labs), beside How to use (home page), or at the top right of the header; float only if there is none
    var dock=function(){ if(bell.classList.contains('mwdock')) return true;
      var tb=document.getElementById('topbar'), tour=document.getElementById('tourBtn'), hd=document.querySelector('header');
      if(tb){ tb.appendChild(bell); }
      else if(tour){ tour.before(bell); tour.style.marginLeft='8px'; }
      else if(hd&&hd.querySelector('a.home,a[href="index.html"]')){ var hl=hd.querySelector('a.home,a[href="index.html"]'); hl.before(bell); hl.style.marginLeft='8px'; }
      else if(hd&&hd.offsetHeight){ if(getComputedStyle(hd).position==='static') hd.style.position='relative'; hd.appendChild(bell); bell.classList.add('mwabs'); }
      else return false;
      bell.classList.add('mwdock'); return true; };
    if(!dock()){ var mo=new MutationObserver(function(){ if(dock()) mo.disconnect(); }); mo.observe(document.body,{childList:true,subtree:true}); setTimeout(function(){ mo.disconnect(); },6000); }
    var back=document.createElement('div'); back.id='mwNewsBack'; back.hidden=true; document.body.appendChild(back);
    var box=document.createElement('div'); box.id='mwNews'; box.hidden=true; box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true'); box.setAttribute('aria-labelledby','mwNewsT');
    box.innerHTML='<div class="nh"><div style="flex:1"><h2 id="mwNewsT">What\'s new</h2><p>Every update to the Marine Workshop lab</p></div><button type="button" class="nx" aria-label="Close">×</button></div><div class="nb"></div>';
    document.body.appendChild(box);
    var list=box.querySelector('.nb'), closeBtn=box.querySelector('.nx'), last=null;
    function badge(){ var n=unreadCount(), b=bell.querySelector('b'); b.hidden=!n; b.textContent=n>9?'9+':String(n);
      bell.setAttribute('aria-label',n?"What's new: "+n+(n===1?' new update':' new updates'):"What's new"); bell.title="What's new"; bell.classList.toggle('ring',n>0); }
    function render(){ var n=unreadCount(), html='', day='';
      NEWS.forEach(function(it,i){ if(it.d!==day){ day=it.d; html+='<h3>'+esc(dayLabel(day))+'</h3>'; }
        var isNew=i<n, go=it.u&&it.u!==here;
        html+='<div class="it'+(isNew?' new':'')+'"><span class="tg">'+(isNew?'<i>New</i>':'')+esc(it.tag)+'</span><strong>'+esc(it.t)+'</strong><p>'+esc(it.x)+'</p>'+
          (go?'<a class="mwgo" href="'+esc(it.u)+'">Open <span aria-hidden="true">›</span></a>':'')+'</div>'; });
      list.innerHTML=html; }
    function open(){ last=document.activeElement; render(); list.scrollTop=0; back.hidden=box.hidden=false; bell.setAttribute('aria-expanded','true');
      requestAnimationFrame(function(){ document.documentElement.classList.add('newsOn'); }); set(NEWS[0].id); badge(); setTimeout(function(){ closeBtn.focus(); },60); }
    function close(){ document.documentElement.classList.remove('newsOn'); bell.setAttribute('aria-expanded','false');
      setTimeout(function(){ back.hidden=box.hidden=true; },220); if(last&&last.focus) try{ last.focus(); }catch(e){} }
    bell.addEventListener('click',open); closeBtn.addEventListener('click',close); back.addEventListener('click',close);
    list.addEventListener('click',function(e){ var a=e.target.closest&&e.target.closest('a.mwgo'); if(!a) return; var u=a.getAttribute('href');
      if(u.split('#')[0]===(location.pathname.split('/').pop()||'index.html')){ e.preventDefault(); close(); location.hash=u.split('#')[1]||''; } });
    document.addEventListener('keydown',function(e){ if(box.hidden) return; if(e.key==='Escape'){ e.preventDefault(); close(); }
      if(e.key==='Tab'){ var f=box.querySelectorAll('button,a[href]'); if(!f.length) return; var a=f[0], z=f[f.length-1];
        if(e.shiftKey&&document.activeElement===a){ e.preventDefault(); z.focus(); } else if(!e.shiftKey&&document.activeElement===z){ e.preventDefault(); a.focus(); } } });
    addEventListener('storage',function(e){ if(e.key===KEY) badge(); });
    badge();
    window.MWNews={open:open,close:close,items:NEWS};
  }
  if(document.body) build(); else document.addEventListener('DOMContentLoaded',build);
})();
