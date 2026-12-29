/* "What's new": a floating bell on every lab page. Tap it to see every update to the lab, newest first.
   The red number counts updates you have not opened yet (remembered on this phone). */
(function(){
  // newest first; u = where "Open" goes (leave out for changes that are everywhere)
  var NEWS=[
    {id:'orderlyphoto',d:'2026-12-29',tag:'Orderly Cpl',t:'Update the orders from photos',x:'Take a photo of each page, or of the parade state, and the names, duties and dates are read on your own device. Each reading is shown beside a strip of the photo, and nothing changes until you accept it. If the photos are of a newer issue, it makes that week for you. It works with no internet after the first use. The logo and last issue now come in with the soldier list, and long names stay on one line in the Word file.',u:'orders.html'},
    {id:'orderlynames',d:'2026-12-29',tag:'Orderly Cpl',t:'Names come up as you type',x:'Type two letters or part of a service number and the matching soldiers come up, with the best match first. It works when you fill a duty, when you add a person, and when you type inside the text of the orders. Press Enter to take the top name. The Orderly Corporal gets the soldier list by opening a private link once on each device.',u:'orders.html'},
    {id:'orderlylock',d:'2026-12-29',tag:'Orderly Cpl',t:'Orderly Cpl is now locked',x:'The section opens only with its password. Everything you type or open there is encrypted on your device, and it locks itself after 15 minutes. You can open a locked soldier list, and it corrects ranks and names by service number without adding anyone twice. People on leave are marked away, so you are warned before you put them on a duty. Backups are locked too.',u:'orders.html'},
    {id:'orderly',d:'2026-12-28',tag:'Orderly Cpl',t:'Edit the weekly routine orders',x:'A new section for the Orderly Corporal. Open the orders, tap or drag names to swap and move people, and make the next week in one tap: the dates, serial and paragraph numbers all move on. It checks for people in two places, missing days and empty lines, then saves a Word file. It works with no internet, and you can save a copy for a computer that is never online. Names stay on your device and are never put on this website.',u:'orders.html'},
    {id:'realmsb',d:'2026-12-22',tag:'Generator',t:'Work the ship’s real switchboard',x:'Ship’s power is now a working copy of the main switchboard on board: panel 1 (shore and port generator) and panel 2 (synchronising and starboard generator). Choose the synchroscope and the generator, hold the speed switch to rise or lower, then press SEMI AUTOM. and the breaker closes by itself at SYNC. The meters, trips, standby start and heating work too. Pick a job and a yellow ring shows you the next control. The two sets are now called port and starboard everywhere.',u:'generator.html#power'},
    {id:'realgen',d:'2026-12-22',tag:'Generator',t:'The generator is now the real one on board',x:'The 3D set has been rebuilt from photos and a walk-round video of the ship’s own Cat C4.4 DITA: header tank, ribbed aftercooler, big air cleaner, lagged exhaust, belt-driven sea water pump, heat exchanger, duplex fuel filters, sump pump, guard rail, yellow generator and the control panel with a working screen. The switchboard behind it is laid out like the real MSB, with needles that move. Lessons, faults, schematics and quiz were corrected to match: the exhaust is dry, so no sea water goes into it. The AR model is new too.',u:'generator.html#learn'},
    {id:'two2',d:'2026-12-22',tag:'Engines',t:'2-stroke corrected to match a real engine',x:'Three things were wrong and are now right. The piston skirt reaches down to block the exhaust port when the piston is at the top; before, the crankcase was open to the exhaust. A little fresh mixture now slips straight out of the exhaust, as it does in a real carburettor 2-stroke. And the burn starts just after the spark, is strongest just after the top, and is over sooner, in the 4-stroke and 2-stroke; the diesel burn is shorter too. The 2-stroke AR model has the new piston as well.',u:'engines.html#two'},
    {id:'gasfire',d:'2026-12-22',tag:'Engines',t:'Real explosions and gas you can follow',x:'The 4-stroke, 2-stroke and diesel now burn with a real fireball: it bursts from the spark plug (or off the diesel sprays), rolls out in torn yellow and orange flame, throws sparks, and dies down as the piston drops. The air, fuel and exhaust are now hundreds of small shaded balls that queue in the pipe, squeeze past the valve, get crushed, burn and leave. Tap Close-up on the model to fly in and see the colour key. A blink when the 3D picture changed size is fixed in all the labs.',u:'engines.html#four'},
    {id:'glass3',d:'2026-12-22',tag:'Look',t:'Liquid glass that bends, on iPhone too',x:'The bottom bar now works like the glass on the iPhone home screen: clear in the middle, with a thin bright rim that stretches and folds the picture behind it as you scroll. The drop under the open section is a small lens of its own. The picture in the glass keeps up with your finger, even on a fast scroll. The white band and the blur are gone, and the AR and full screen buttons on the 3D model are clear to match.'},
    {id:'arplant',d:'2026-12-22',tag:'AR',t:'AR that stays where you put it',x:'If an AR model slid across the table as you moved, it was really standing on the floor underneath. Now, when you tap View in your space, you choose On a table or On the floor first. The table size is about 30 cm, so it fits a workbench; the floor size is the full model. The steps show you how to aim, and if it still slides, tap No, it slid when I moved to see why and how to fix it.',u:'engines.html#four'},
    {id:'ui3',d:'2026-12-21',tag:'Look',t:'Schematics get the whole screen',x:'On a phone, Schematics, Parts and the generator quiz now open with the 3D model tucked away, so the drawing is no longer squeezed or hidden behind it. Tap Show the 3D model to bring it back, or the arrow on the model to hide it in any lab. Tap a symbol, then Show it on the 3D model, to see the real part. Follow it step by step now sits with the drawing, so you can watch each wire light up. Colours, buttons, tabs, arrows and back buttons now match on every page.',u:'generator.html#schem'},
    {id:'glass2',d:'2026-12-21',tag:'Look',t:'Clearer liquid glass',x:'The bottom bar is much clearer, with a thicker bright rim and light that moves along the edge as you scroll. Hold and slide your finger along it: the glass drop follows, and you let go to open that section. On Android and computers the edge really bends what is behind it; iPhone browsers do not allow that yet.'},
    {id:'meter2',d:'2026-12-21',tag:'Technician',t:'Multimeter lab: new meter, better test',x:'Swiping up or down on the drawing now scrolls the page, so you no longer get stuck on it. The meter has a proper digital display with a bar graph, a dial that turns, and plugs and leads that move with the probes. Learn points at the next thing to touch, and shows the current moving round the circuit. The Fault test now has 16 faults and is marked like a real job, 5 marks each: name the part (2), prove it with a reading (1), choose the right repair (1) and work safely (1). Your readings are kept as you go, and afterwards you can see the reading that proves the fault and the boat repaired.',u:'meter.html#learn'},
    {id:'glass',d:'2026-12-21',tag:'Look',t:'Clear liquid glass',x:'The bottom bar, the top bar and the round buttons are now clear glass with a bright edge. What is behind them shows through softly, and the labels turn white over dark things so you can still read them. On the Ship\'s power switchboard, swiping on the drawing now scrolls the page too.'},
    {id:'backtotest',d:'2026-12-21',tag:'Fix',t:'Back to the test, every time',x:'Tap See it working in the symbols test and you now see just that part, with a big Back to question button that returns you to the same question. Review my mistakes leaves a Back to Review button on whatever lab you open, and carries on with the next question. Leave the engine quiz, the meter test or the lock-out test to look something up, and you carry on where you were. Schematic links in the generator have a Back button too.'},
    {id:'loto',d:'2026-12-20',tag:'Generator',t:'Lock-out / tag-out',x:'New safety lab: make equipment safe before work. Take a generator off the board without a blackout, then lock out its breaker, start battery and sea cock; or use the boat schematic to find what really feeds the bilge pump. Every step has a reason, a wrong order shows what would happen, and you prove it dead with test, prove, test. Then take the test.',u:'loto.html'},
    {id:'review',d:'2026-12-20',tag:'Tests',t:'Review my mistakes',x:'Every question you get wrong in any test is now saved, with the right answer and why. Open Review my mistakes from the Home page: each one comes back until you get it right twice. Clear 10 to earn the Second look badge.',u:'review.html'},
    {id:'where',d:'2026-12-20',tag:'App',t:'Always know where you are',x:'Scroll down on any lab page and a slim bar stays at the top: the section and page you are in, the mode (Learn, Find the fault, Test…) and the step, question or job card you are on. Tap the section to go back, or tap the task to jump back to it.'},
    {id:'boatfaults',d:'2026-12-20',tag:'Technician',t:'Fault test on a real boat schematic',x:'Find the fault and the Meter fault test now use a real 12 V boat wiring diagram: battery switch, main fuse, a breaker for the masthead and stern lights, and a bilge pump fed straight from the battery through its own fuse, with an OFF/AUTO/MAN switch and a float switch. Wires use the boat colour code (red +, yellow −, grey nav lights, brown pumps). The faults are real ones: stuck float switch, corroded pump crimp, seized pump blowing its fuse, a bad negative cable and more. The meter is now shorter and wider, with its reading right under the circuit.',u:'meter.html#practice'},
    {id:'newsui',d:'2026-12-20',tag:'Look',t:'A better What\'s new',x:'This list has a new look: the latest update up top, filters by section, a timeline with icons, and Read more for long notes. It now reads clearly in dark mode too.'},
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
    'align-items:center;justify-content:center;padding:0;cursor:pointer;color:var(--ink,var(--fg,#152127));border:1px solid rgba(0,0,0,.08);'+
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
   /* What's new panel: its own colours, so it reads well on every page in light and dark */
   'html body>#mwNewsBack#mwNewsBack{display:block!important;position:fixed;inset:0;z-index:130;background:rgba(6,10,14,.5);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);opacity:0;transition:opacity .28s ease}'+
   'html body>#mwNewsBack#mwNewsBack[hidden],html body>#mwNews#mwNews[hidden]{display:none!important}'+
   '#mwNews{--nw-bg:#f4f6f8;--nw-card:#fff;--nw-fg:#0f1418;--nw-mute:#5b676e;--nw-line:rgba(15,20,24,.09);--nw-chip:#e9edf0;--nw-acc:#f2b705;--nw-on:#1b1500;color-scheme:light}'+
   '@media (prefers-color-scheme:dark){#mwNews{--nw-bg:#0d1114;--nw-card:#171d22;--nw-fg:#eef2f4;--nw-mute:#97a3aa;--nw-line:rgba(255,255,255,.08);--nw-chip:#222a30;color-scheme:dark}}'+
   'html body>#mwNews#mwNews{display:flex!important;flex-direction:column;position:fixed;z-index:131;left:0;right:0;bottom:0;max-height:88vh;max-height:88dvh;box-sizing:border-box;margin:0;'+
    'background:var(--nw-bg);color:var(--nw-fg);border-radius:26px 26px 0 0;box-shadow:0 -12px 40px rgba(0,0,0,.28);font:400 15px/1.45 Inter,-apple-system,system-ui,sans-serif;-webkit-font-smoothing:antialiased;'+
    'padding-bottom:env(safe-area-inset-bottom,0px);transform:translateY(105%);transition:transform .42s cubic-bezier(.2,.9,.25,1)}'+
   'html.newsOn body>#mwNewsBack#mwNewsBack{opacity:1}html.newsOn body>#mwNews#mwNews{transform:none}'+
   '@media (min-width:761px){html body>#mwNews#mwNews{left:auto;right:22px;bottom:22px;top:auto;width:430px;max-height:min(720px,84vh);border-radius:24px;box-shadow:0 30px 80px rgba(0,0,0,.35),0 0 0 1px var(--nw-line);transform:translateY(24px) scale(.98);opacity:0;transition:transform .35s cubic-bezier(.2,.9,.25,1),opacity .25s ease}html.newsOn body>#mwNews#mwNews{opacity:1}}'+
   '#mwNews *{box-sizing:border-box}'+
   '#mwNews .grab{display:block;width:40px;height:5px;border-radius:3px;background:var(--nw-line);margin:9px auto 0;flex:none;cursor:grab;touch-action:none}'+
   '@media (min-width:761px){#mwNews .grab{display:none}}'+
   '#mwNews .nh{display:flex;align-items:center;gap:12px;padding:12px 16px 12px 18px;flex:none}'+
   '#mwNews .ni{flex:none;width:44px;height:44px;border-radius:13px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,#0e2a47,#16618f 60%,#1aa1a8);box-shadow:0 6px 16px rgba(14,42,71,.35)}#mwNews .ni svg{width:22px;height:22px}'+
   '#mwNews .nh h2{margin:0;font:800 22px/1.1 "Inter Tight",Inter,system-ui,sans-serif;letter-spacing:-.02em;color:var(--nw-fg)}#mwNews .nh p{margin:3px 0 0;font-size:13px;color:var(--nw-mute)}'+
   '#mwNews .nx{flex:none;margin-left:auto;width:38px;height:38px;border-radius:50%;border:0;background:var(--nw-chip);color:var(--nw-fg);font:500 20px/1 system-ui;cursor:pointer;display:grid;place-items:center;padding:0;min-height:0}'+
   '#mwNews .nf{display:flex;gap:6px;overflow-x:auto;padding:0 16px 12px;flex:none;scrollbar-width:none}#mwNews .nf::-webkit-scrollbar{display:none}'+
   '#mwNews .nf button{flex:none;border:0;border-radius:999px;padding:7px 13px;min-height:34px;background:var(--nw-chip);color:var(--nw-fg);font:600 13.5px Inter,system-ui,sans-serif;cursor:pointer;white-space:nowrap}'+
   '#mwNews .nf button[aria-pressed="true"]{background:var(--nw-fg);color:var(--nw-bg)}'+
   '#mwNews .nb{overflow-y:auto;-webkit-overflow-scrolling:touch;padding:0 16px 20px;overscroll-behavior:contain;border-top:1px solid var(--nw-line)}'+
   '#mwNews .hero{position:relative;overflow:hidden;margin:14px 0 6px;padding:18px 18px 16px;border-radius:20px;color:#fff;background:radial-gradient(120% 140% at 100% 0%,#1aa1a8 0%,rgba(26,161,168,0) 55%),linear-gradient(140deg,#0b2340 0%,#0e3a63 55%,#135b86 100%);box-shadow:0 14px 30px rgba(11,35,64,.35);animation:mwIn .5s cubic-bezier(.2,.9,.25,1) both}'+
   '#mwNews .hero::after{content:"";position:absolute;right:-30px;top:-30px;width:150px;height:150px;border-radius:50%;border:22px solid rgba(255,255,255,.06)}'+
   '#mwNews .hero .ht{display:flex;align-items:center;gap:8px;font:700 11.5px/1 Inter,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.78)}'+
   '#mwNews .hero .ht i{font-style:normal;padding:4px 8px;border-radius:999px;background:#f2b705;color:#1b1500;letter-spacing:.06em}'+
   '#mwNews .hero strong{display:block;margin:9px 0 6px;font:800 21px/1.18 "Inter Tight",Inter,system-ui,sans-serif;letter-spacing:-.01em}'+
   '#mwNews .hero p{margin:0;font-size:14.5px;line-height:1.5;color:rgba(255,255,255,.86)}'+
   '#mwNews .hero .mwgo{margin-top:14px;background:#fff;color:#0b2340}'+
   '#mwNews h3{position:sticky;top:0;z-index:1;margin:0 -16px;padding:14px 20px 8px;font:700 12px/1 Inter,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--nw-mute);background:linear-gradient(var(--nw-bg) 70%,transparent)}'+
   '#mwNews .tl{position:relative;margin:0 0 4px;padding:0;list-style:none}#mwNews .tl::before{content:"";position:absolute;left:19px;top:8px;bottom:8px;width:2px;border-radius:1px;background:var(--nw-line)}'+
   '#mwNews .it{position:relative;display:flex;gap:12px;padding:0 0 10px;animation:mwIn .45s cubic-bezier(.2,.9,.25,1) both;animation-delay:calc(var(--i,0)*35ms)}'+
   '#mwNews .ic{position:relative;z-index:1;flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;color:#fff;background:var(--c,#5b676e);box-shadow:0 0 0 4px var(--nw-bg)}#mwNews .ic svg{width:20px;height:20px}'+
   '#mwNews .bd{flex:1;min-width:0;background:var(--nw-card);border:1px solid var(--nw-line);border-radius:16px;padding:11px 13px 12px;box-shadow:0 1px 2px rgba(0,0,0,.04)}'+
   '#mwNews .it.new .bd{border-color:color-mix(in srgb,var(--c) 45%,var(--nw-line));box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 14%,transparent)}'+
   '#mwNews .tg{display:flex;align-items:center;gap:7px;margin:0 0 4px;font:700 11px/1 Inter,system-ui,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:var(--c,#5b676e)}'+
   '#mwNews .tg i{font-style:normal;display:inline-flex;align-items:center;gap:4px;color:var(--nw-mute)}#mwNews .tg i::before{content:"";width:7px;height:7px;border-radius:50%;background:#e8590c;box-shadow:0 0 0 3px rgba(232,89,12,.18)}'+
   '#mwNews .bd strong{display:block;font:700 16px/1.3 Inter,system-ui,sans-serif;color:var(--nw-fg)}'+
   '#mwNews .bd p{margin:4px 0 0;font-size:14px;line-height:1.5;color:var(--nw-mute);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}'+
   '#mwNews .bd.open p{-webkit-line-clamp:unset;display:block}'+
   '#mwNews .row{display:flex;align-items:center;gap:8px;margin-top:8px}'+
   '#mwNews .more{border:0;background:none;padding:4px 0;min-height:0;font:600 13.5px Inter,system-ui,sans-serif;color:var(--nw-mute);cursor:pointer}'+
   '#mwNews .bd .mwgo{margin-left:auto}'+
   '@keyframes mwIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}'+
   '@media (prefers-reduced-motion:reduce){#mwNews .it,#mwNews .hero{animation:none}html body>#mwNews#mwNews{transition:none}}'+
   '#mwNews .mwgo{display:inline-flex!important;width:auto;white-space:nowrap;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;background:var(--nw-fg);color:var(--nw-bg);font:700 13.5px/1 Inter,system-ui,sans-serif;text-decoration:none;min-height:34px}'+
   '#mwNews .nx:focus-visible,#mwNews .mwgo:focus-visible,#mwNews .nf button:focus-visible,#mwNews .more:focus-visible{outline:3px solid var(--nw-acc);outline-offset:2px}'+
   /* docked in the page's top bar instead of floating over the lab */
   'html body #mwBell.mwdock{position:relative;display:inline-flex!important;flex:none;align-items:center;justify-content:center;width:42px;height:42px;min-width:0;padding:0!important;margin:0 0 0 auto!important;border-radius:50%!important;'+
    'border:1px solid var(--line,#cdd6da)!important;background:var(--panel,var(--card,#fff))!important;color:var(--ink,var(--fg,#152127))!important;box-shadow:none!important;cursor:pointer;font:inherit}'+
   'html body #mwBell.mwdock svg{width:21px;height:21px}html body #mwBell.mwdock b{top:-5px;right:-6px}'+
   'html body #mwBell.mwabs{position:absolute;top:max(14px,env(safe-area-inset-top,0px));right:max(16px,env(safe-area-inset-right,0px));margin:0!important;z-index:5}'+
   'html.fsOn #mwBell.mwdock,html.arOn #mwBell.mwdock{visibility:hidden}'+
   '@media (prefers-color-scheme:dark){html body>#mwBell#mwBell{background:rgba(28,34,40,.82);color:#eef3f5;border-color:rgba(255,255,255,.12);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 8px 22px rgba(0,0,0,.45)}#mwBell b{box-shadow:0 0 0 2px #1c2228}}';
  document.head.appendChild(css);

  var BELL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>';
  var TAGS={Technician:['#c98a00','<path d="M4 12h4l2-6 4 12 2-6h4"/>'],Generator:['#1f8a4c','<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'],Engines:['#2563eb','<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>'],
    Outboard:['#0e7490','<path d="M10 3h6v9h-6zM13 12v6M9 18h8M13 18v3"/>'],Look:['#7c3aed','<path d="M12 3a9 9 0 1 0 9 9c0-1.7-1.3-2-2.5-2H16a2 2 0 0 1-2-2V6.5C14 5 13.6 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/>'],
    Fix:['#dc2626','<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.6-.6-.6-2.6z"/>'],Tests:['#db2777','<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>'],
    AR:['#0891b2','<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>'],App:['#475569','<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>']};
  var ICO=function(tag){ var t=TAGS[tag]||['#5b676e','<circle cx="12" cy="12" r="4"/>']; return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+t[1]+'</svg>'; };
  var COL=function(tag){ return (TAGS[tag]||['#5b676e'])[0]; };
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
    box.innerHTML='<span class="grab" aria-hidden="true"></span><div class="nh"><span class="ni">'+BELL+'</span><div style="min-width:0"><h2 id="mwNewsT">What\'s new</h2><p class="nsub"></p></div><button type="button" class="nx" aria-label="Close">×</button></div><div class="nf" role="group" aria-label="Show updates for"></div><div class="nb"></div>';
    document.body.appendChild(box);
    var list=box.querySelector('.nb'), closeBtn=box.querySelector('.nx'), last=null;
    function badge(){ var n=unreadCount(), b=bell.querySelector('b'); b.hidden=!n; b.textContent=n>9?'9+':String(n);
      bell.setAttribute('aria-label',n?"What's new: "+n+(n===1?' new update':' new updates'):"What's new"); bell.title="What's new"; bell.classList.toggle('ring',n>0); }
    var filt='All', filters=box.querySelector('.nf'), sub=box.querySelector('.nsub');
    (function(){ var seen={}, tags=['All']; NEWS.forEach(function(it){ if(!seen[it.tag]){ seen[it.tag]=1; tags.push(it.tag); } });
      filters.innerHTML=tags.map(function(t){ return '<button type="button" data-t="'+esc(t)+'" aria-pressed="'+(t==='All')+'">'+esc(t)+'</button>'; }).join('');
      filters.addEventListener('click',function(e){ var b=e.target.closest('button'); if(!b) return; filt=b.dataset.t; [].forEach.call(filters.children,function(x){ x.setAttribute('aria-pressed',String(x===b)); }); render(); list.scrollTop=0; }); })();
    function render(){ var n=unreadCount(), html='', day='', k=0, items=NEWS.map(function(it,i){ return {it:it,isNew:i<n}; }).filter(function(o){ return filt==='All'||o.it.tag===filt; });
      sub.textContent=NEWS.length+' updates'+(n?' · '+n+' new':'')+' · newest first';
      items.forEach(function(o,idx){ var it=o.it, go=it.u&&it.u!==here, c=COL(it.tag);
        if(idx===0&&filt==='All'){ html+='<div class="hero"><div class="ht">'+(o.isNew?'<i>New</i>':'Latest')+' · '+esc(it.tag)+'</div><strong>'+esc(it.t)+'</strong><p>'+esc(it.x)+'</p>'+(go?'<a class="mwgo" href="'+esc(it.u)+'">Open <span aria-hidden="true">→</span></a>':'')+'</div>'; return; }
        if(it.d!==day){ if(day) html+='</ul>'; day=it.d; html+='<h3>'+esc(dayLabel(day))+'</h3><ul class="tl">'; }
        html+='<li class="it'+(o.isNew?' new':'')+'" style="--c:'+c+';--i:'+(k++)+'"><span class="ic">'+ICO(it.tag)+'</span><div class="bd"><span class="tg">'+esc(it.tag)+(o.isNew?'<i>New</i>':'')+'</span><strong>'+esc(it.t)+'</strong><p>'+esc(it.x)+'</p>'+
          '<div class="row">'+(it.x.length>150?'<button type="button" class="more">Read more</button>':'')+(go?'<a class="mwgo" href="'+esc(it.u)+'">Open <span aria-hidden="true">→</span></a>':'')+'</div></div></li>'; });
      if(day) html+='</ul>';
      list.innerHTML=html; }
    list.addEventListener('click',function(e){ var m=e.target.closest&&e.target.closest('.more'); if(!m) return; var bd=m.closest('.bd'); bd.classList.toggle('open'); m.textContent=bd.classList.contains('open')?'Show less':'Read more'; });
    // drag the grabber down to close (phones)
    (function(){ var g=box.querySelector('.grab'), y0=null; g.addEventListener('pointerdown',function(e){ y0=e.clientY; g.setPointerCapture(e.pointerId); box.style.transition='none'; });
      g.addEventListener('pointermove',function(e){ if(y0==null) return; var dy=Math.max(0,e.clientY-y0); box.style.transform='translateY('+dy+'px)'; });
      g.addEventListener('pointerup',function(e){ if(y0==null) return; var dy=e.clientY-y0; y0=null; box.style.transition=''; box.style.transform=''; if(dy>90) close(); }); })();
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
