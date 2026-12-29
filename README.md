# Marine Workshop virtual lab

Home screen (`index.html`), 3D battery wiring lab and graded test (`battery.html`), plus a boat engine lab (`engines.html`): 4-stroke, 2-stroke, diesel, outboard model, fault-finding test, service-order tasks and quiz.

`yaadadz-app/` holds the Yaad Adz Android build. The previous Prediction Lab page is at commit `e5afd2b`. The Cash Pot site is on the `backup/cashpot-before-wipe` branch.

## Layout

Home (`index.html`) groups the lab as Learn (4-stroke, 2-stroke, diesel, outboard), Practise (batteries, service order, find the fault) and Test (quiz). Engine tabs follow the same order and update the address (`engines.html#outboard`, `#service`, `#fault`, `#four`, `#two`, `#diesel`, `#quiz`) so a tab can be bookmarked or shared.

Battery lab modes: Learn, Practice, Faults (find and repair 7 wiring faults; `battery.html#faults`) and a graded Test.

## Leaderboard and sharing

The engine quiz ends with "Add your score": the player types a name and picks **Engineer** or **Technician**. The Leaderboard button shows the top 5 for each role (higher score first, faster time breaks ties). "Share this quiz" sends a link that opens the quiz with a "beat my score" banner. Link previews use the tags in `engines.html` and `index.html` and the picture `og-home.jpg`.

Scores are always saved on the device. To share them between devices, edit `board-config.js`:

1. In the Supabase project, open **SQL Editor → New query**, paste all of `supabase.sql`, and press **Run**. It creates the `quiz_scores` table, lets visitors read scores and add one (never edit or delete), rejects impossible scores, and grants the website access (newer Supabase projects don't expose new tables automatically). It is safe to run again.
2. Put the **Project URL** (`https://….supabase.co`) and the **Publishable key** (`sb_publishable_…`, or the older "anon" key) into `board-config.js`. Both are meant to be public. Never use the **secret** key (`sb_secret_…` or "service_role"): the page refuses it and stays phone-only.

While the keys are blank, each phone keeps its own scores and the leaderboard says "Scores saved on this phone only". Once they are set, the board says "Shared board".

The leaderboard is open: anyone can post a score, so treat it as friendly competition, not as an official result.

## Menus

Opening `battery.html` or `engines.html` with no `#` in the address shows a menu page (Learn, Practise, Test) first. Pick an activity to start it. Inside an activity the top bar has just one **Back** button (to the menu) and the activity name; the menu's own **Home** button goes to the home screen. Direct links such as `engines.html#diesel`, `engines.html#service` or `battery.html#faults` skip the menu and open that activity.

`hub.js` (shared by the three lab pages) draws these menus: activities grouped into **Learn**, **Practise** and **Test yourself**, a progress bar, ticks on what is done and **Next up** on what to try next. The Home page (`index.html`) has a **Continue** card (the last lab opened, saved by `MW.last()` in `progress.js`) and one card per section. The pictures in `img/*.webp` are renders of the lab's own 3D models; make them again after a model change.

## Moving around (phones)

- **Model shelf** (`labbar.js`): the pinned model sits on a solid shelf up to the top bar. `MWBar.mini(true)` tucks it away; pages for reading ask for that with `body[data-model="tuck"]` (Schematics, Parts, Quiz). Never hide a 3D canvas with `display:none` right after drawing: Chrome can then fail to leave the page. Shrink it instead, as the shelf and section menus do.
- **One look** (`nav.js`): the shared colours, corners, button size, tabs, arrows and back buttons for every page are set there.

`nav.js` (on every lab page) adds a floating liquid glass nav pill on phones (clear in the middle, bent at the rim; a light veil keeps the labels readable, and they turn white over dark content; solid when the phone asks for less transparency or more contrast): Home · Technician · Engineer · Generator · Badges. A glass drop sits under the open lab and slides to the one you tap; the pill slims to icons while you scroll down and comes back when you scroll up; a dot on Badges means today's questions are waiting. It hides in full screen, in the AR viewer and while typing, and also shows on the lab menus. Inside a lab, the top-left button names the lab menu it goes back to ("← Technician", "← Engineer", "← Generator"). 3D views show "Loading 3D model…" until the picture appears, and say so if it fails to load. Chips are at least 40 px tall on touch screens.

`glass.js` (loaded by `nav.js`) does the bending with an SVG displacement filter. Chrome and Android bend the live page (`backdrop-filter`). iPhone browsers cannot (WebKit bug 245510), so there a copy of the page sits inside the bar in a closed shadow root, lined up with the real page, and the copy is bent. Rules learned the hard way for that copy: move it with `left`/`top`, never a transform; clip it before the filter; no shadow or blur filter inside it; pictures `decoding="sync"`. It draws only while something moves, and switches itself off if a phone is too slow. An iPhone shows a bent frame about two frames (35 ms) after the page has moved, so the copy is drawn where the page will be by then (`ahead()`); the copy is never rebuilt during a scroll, and the fine smoothing is off until the page rests.

## Results straight to the instructor

At the end of every test the result box has **Send to instructor**. Students type their full name (and a class, if you give them one) once; after that every finished test is sent by itself. With no signal the result is kept on the phone and goes out on its own when the phone is back online. **Copy result** and **Share…** still work as before.

On the instructor page, **Results sent from phones** loads them (enter the instructor password once on each device; only a token made from it is kept, never the password). They join the same table as pasted results, with the class under the student's name, a class filter, a 📱 mark, and the same check-code test, so an edited score still shows as invalid. **Clear all** also deletes them online. Needs the **Test results** part of `supabase.sql`. Phones can only add results; reading or clearing them needs the instructor password. If the instructor password is changed, the fingerprint in `supabase.sql` (in `mw_result_ok`) must change too.

## Save for offline

The home page has **Use it with no signal → Save for offline**. It downloads every page, script, 3D model, label file and part photo (about 12 MB; about 35 MB on iPhone/iPad, which also get the table-size AR files; the full-size ones need signal) into a separate cache that survives site updates. `offline.json` lists each file with a fingerprint, so **Check for updates** (and an automatic check whenever the home page opens with signal) downloads only files that changed. After changing any page or model, re-run the offline list (`build_offline.py` in the build tools) so phones pick up the change. AR may still need signal: Android's AR viewer always downloads the model itself.

## 3D models: how they are built

- The 4-stroke, 2-stroke and diesel are workshop cutaways: castings cut at the front face with red cut surfaces, drawn from cross-sections in `lab/eng/sections.py`. All three come from one function, `engine(two, diesel)`, in `lab/eng/engine.js`.
- The gas is in `lab/eng/gas.js`: about 1,150 balls (700 in the 2-stroke), each with one life per cycle, drawn as lit spheres by a point shader. The explosion is in `lab/eng/gasfire.js`: fire ray-marched through the space above the piston, using one 64³ noise texture made in the browser. Everything depends only on the crank angle, so Pause, Next and turning the crank by hand always show the true picture. `gasui0.js` and `gasui.js` are the Close-up button and colour key. The AR models are exported with `window.__noGas=1` and keep the simpler gas, because AR viewers cannot run these shaders.
- 2-stroke facts the model must keep: exhaust opens 100° and transfer 120° after the top; the skirt (0.622 below the pin on the exhaust side) covers the exhaust port floor (`PX` in `sections.py`) whenever the crown is above the port, so the crankcase never sees the exhaust; the crank wheel is 0.64 so the skirt clears it; 84 of the 700 balls (12%) are fresh mixture lost through the exhaust. Flame start: 10° (4-stroke) and 13° (2-stroke) before the top, full just after it.
- Resizing a WebGL canvas wipes it. Change the resolution before drawing, or draw again straight after a resize, or the model blinks off for a frame.
- Only the engine that is opened is built (`modelOf(m)`), behind a "Loading the 3D model" card, so the page starts sooner on phones.
- Do not edit `engines.html` or `battery.html` by hand for model or toolbar changes: `lab/eng/make.sh` writes them from the `*.before.html` files plus `splice.py`, `battery_patch.py` and `ui_patch.py`. The generator is `lab/gen/patch_models.py`, then `lab/gen/build_gen.py`, then `ui_patch.py`. Its 3D model is assembled by `make_real.py`: the outside is in `real_ext.js`, `real_gen.js`, `real_term.js` and `real_msb.js`; the lesson text is in `real_text.py`.
- After a model change: export the AR files again (`lab/v2/build_models3.sh`), render the pictures again, rebuild `offline.json` and raise `VERSION` in `sw.js`.

## Visits and who is online

The home page shows **online now** and **visitors today**; the instructor page has a **Site visits** card with those, pages opened today, the last 7 days as bars, and which pages people are on right now. `visits.js` (on every page) checks in through the same Supabase project as the leaderboard: once when a page opens and every minute while it is on screen. Each phone or computer is a random id made by the page (no names, no IP addresses); a visitor counts once a day, by Jamaica time, and is "online" if they checked in within the last 2½ minutes. It needs the **Visits** part at the end of `supabase.sql` (run the whole file again in the SQL Editor; it is safe to re-run). Until then the counters stay hidden. The page can only call the `mw_ping` function; it cannot read or change the visit tables directly. Anyone determined could still inflate the numbers, so treat them as a guide.

## 3D / AR view

Every engine view (4-stroke, 2-stroke, diesel, outboard) and the battery bench has a **3D / AR** button in the top-right corner of the 3D view. It opens a viewer where students can spin the model 360° and pinch to zoom. On an iPhone or iPad (Safari) it opens Apple AR Quick Look. On an Android phone with Google Play Services for AR it opens the AR camera. On a phone, **View in your space** first asks **On a table or On the floor?** (see *Placing it* below).

- The models move: each engine runs through its full cycle (pistons, rods, crank, valves, cams, timing chain, gas colour by stroke). The outboard is the Yamaha F300 at its real size (1.89 m tall): the normal model is the complete engine, and its X-ray shows the V6 running. The battery bench has three models, **Series**, **Parallel** and **Series-parallel**, each correctly wired with current flowing, the lamp lit and the meters reading (36 V 5 A, 12 V 15 A, 24 V 10 A). They don't spin by themselves; drag to turn them.
- **X-ray** (first button in the viewer, on every engine and the generator set): swaps in an X-ray copy of the model where everything that stays still is blue glass and the moving parts stay solid, so students can walk round it in AR and watch the insides work from any side, even from behind. The generator set's X-ray shows the crankshaft, pistons and rods, camshaft and valve gear, timing gears, flywheel, impeller, turbo and generator rotor turning through one full 720° cycle, with a caption that follows cylinder 1 (firing order 1-3-4-2) and labels for the inside parts. The view stays where it was when you switch. On a phone, choose X-ray before tapping “View in your space”. Files: `models/*-xray.glb/.usdz/.android.glb/.labels.json`.
- **Placing it** (`arplace.js`): the phone's own AR viewer stands a model on the first flat surface it is sure of, and a web page cannot tell it which one. Beside a table that is often the floor. The model is then drawn over the table but stands about 90 cm lower, so it slides when the phone moves. So students choose first: **On a table** opens a copy whose longest side is 30 cm (`*.table.usdz`, `*.table.android.glb`), **On the floor** opens the full size. The sheet shows how to aim, then asks **Did it stay where you put it?** and explains what to do if it did not. `lab/v2/placing.py` makes both sizes and writes them into `arplace.js`. Every iPhone file is anchored to a horizontal surface, stands exactly on its lowest point and carries its true size (`glb2usdz.py`).
- **Android AR** opens Google’s own AR viewer (Scene Viewer) instead of AR inside the browser: it anchors the model to the floor, so it stays put. It loads `models/<name>.android.glb`, the same lighter, uncompressed model the iPhone gets (Scene Viewer can’t read the compressed web files). Like the iPhone, the phone’s AR view has no labels or buttons.
- Controls inside the viewer (they stay on screen in Android AR too): **Pause/Play**, **Slow** (quarter speed), **Next stroke** (steps through the strokes and stops on each), and **Voice** (reads each stroke aloud, in slow motion). On the 4-stroke, 2-stroke and diesel a caption names the stroke as it happens, with a coloured bar showing where it is in the cycle.
- `models/*.glb` (Draco-compressed, 0.4–1.2 MB) are used for the 360° view and Android AR. `models/*.usdz` (0.6–2.1 MB) are animated versions for iPhone/iPad AR Quick Look, because the viewer's automatic iPhone conversion would drop the motion. The iPhone copies are simplified part by part, with the sharp edges kept, so they download quickly on mobile data.
- Both are exported from the same 3D code the labs use, so after a model change they need re-exporting.
- The viewer is Google's `<model-viewer>`, stored with the Draco decoder in `vendor/`, so it doesn't depend on another CDN.

## Generator (generator.html)

The ship’s generator set of the **Damen Stan Patrol 4207**. Damen’s product sheet lists two generator sets of **86 ekW** on a 400/230 V 50 Hz network. The model is built to the **Caterpillar C4.4 marine generator set**, which is rated exactly 86 ekW (107 kVA) at 50 Hz, 1500 rpm: open set 1589 × 724 × 1132 mm, mounting holes 1050 × 476.5 mm, single-side service on the left, heat exchanger cooled, brushless AREP generator. The main engines are Caterpillar too, but the yard can fit other makes, so check the nameplate on your own vessel.

- **Explore:** the ship's own Cat C4.4 DITA set in 3D with 93 named parts, laid out by eye from the owner's photos and walk-round video (22 Dec 2026), not from a survey: header tank, ribbed aftercooler, air cleaner, dry lagged exhaust, belt-driven sea water pump, heat exchanger, duplex fuel filters, electric lift pump, sump pump, guard rail and drip tray, yellow generator, and the control panel with a working screen. No maker's logos, serial numbers or photos of the ship are used on the site. Pick a system (cooling, fuel, air and exhaust, oil, electrical, generator, frame) to fade the rest and see the flows (sea water blue, coolant green, fuel amber, power yellow). **Cut-away** opens the generator: stator, rotor, exciter, rotating diodes, AVR. **X-ray** turns every casing into a glass outline and shows the working insides: crankshaft, pistons and rods, camshaft, pushrods, rockers and valves (timed to the 1-3-4-2 firing order), timing gears, flywheel, oil pump and oil, water jacket, sea water pump impeller, heat exchanger tubes and turbo wheels. “Turn it slowly” rotates the engine by hand so students can follow each stroke; while running, “Slow motion” slows the view.
- **Start it up:** a working control panel. Start (pre-heat, crank, run-up), wait for 400 V / 50 Hz, close the breaker, add load and watch rpm, Hz, V, A, kW, oil pressure, coolant temperature and battery volts. **Set a hidden fault** gives a random fault (blocked sea water, low oil, overspeed, no fuel, flat batteries, broken belt) to diagnose from the gauges and alarms.
- **Ship’s power:** how this genset connects to the ship’s 400 V system. The 3D scene includes the main switchboard, laid out like the ship's own three panels (shore and port generator; synchronising and starboard generator; transformers) with moving needles and lamps, and the shore connection box, and the power cables run from the terminal box to the switchboard.
  - *Switchboard:* a working copy of the front of the ship's own main switchboard, drawn from photos (panel 1: shore supply and port generator; panel 2: synchronising and starboard generator). It takes the place of the 3D view, and phones show one panel at a time.
    - A strip on top always shows the three supplies, their breakers and the busbar. Things done away from the board are here: start and stop at each set, AVR voltage, shore cable and phase sequence.
    - Synchronising works as on board: SYNCHRO DEVICE picks the synchroscope (1 or 2), SYNCHRO SELECTION picks the generator (1 port, 2 stbd), the speed switches are hold-to-turn and spring back to 0, and SEMI AUTOM. SYNCHRO closes the breaker by itself at SYNC. The check synchroniser blocks ON when a live busbar is not matched.
    - Also working: voltage and current selection switches (0 reads nothing), double voltmeter and double frequency meter (I = busbar, II = incoming set), OFF / ON / TRIPPED (OFF resets a trip), standstill heating, standby selection (starts the chosen set on a dead busbar) and speedlock.
    - Behind it: interlocks, droop load sharing, reverse power, undervoltage and overload trips, preferential trip and blackout. Consumers are example loads, not the ship's load list.
    - How **speedlock**, **standby selection** and **semi-automatic synchronising** behave in the lab is our reading of the labels, not taken from the ship's manual. Panel 3 (transformers) is only in the 3D model, because its labels cannot be read in the photo.
    - The 3D switchboard follows the same switches, lamps and needles. The starboard set is the one in the 3D view (its panel is marked SB. GENERATOR SET).
  - *How it connects:* windings → terminal box → cables → Q1 → busbar → consumers / shore, each linked to the 3D view, plus the generator protection.
  - *400 V or 420 V?* 400 V is nominal (Damen standard 400/230 V 50 Hz); class rules allow −10% to +6% (360–424 V), so 420 V (+5%) is within limits, usually an AVR setting or no-load reading. Paralleled sets must match. Damen also offers 440 V 60 Hz on this class, so check the plates.
  - *Guide me through a job* (on the switchboard tab): dead board, synchronise the port set, take it off, change over to shore, standby start. The next control gets a yellow ring and steps tick themselves. *Check yourself* asks 12 questions from a set of 17.
- **Schematics:** six drawings: the 24 V start/stop circuit as a ladder diagram, the AREP excitation, the ship’s one-line diagram, the terminal box (12 leads linked as a series star for 400 V), the cooling water piping and the fuel system. Tap any symbol to see what it is and where it is on the 3D genset above. “Follow it step by step” traces each sequence; each drawing has questions, and **Test yourself** is a 10-question schematic reading test.
- **Parts and photos:** a picture of every part taken from the model, plus links to Caterpillar’s and Damen’s own photos (those are not copied onto this site).
- **Quiz:** 17 questions, scored, with a result slip for the instructor.
- Two new tests (Generator quiz, Schematic reading test) appear on the instructor page and earn badges, plus a “Lights on” badge for putting the genset on load.
- The AR model (`models/genset.*`) is real size and shows the engine turning and the water, fuel, exhaust and power flowing.

## Circuit symbols (symbols.html)

- In the Technician menu: **Symbols** (learn) and **Symbols test**.
- 28 parts in 7 groups, each with its IEC symbol, what it is, what it does, how to read the symbol, where it is on the boat and a tip, plus a live circuit to work (switches, sliders, hold buttons).
- The test draws 15 new questions each time (name the symbol, pick the symbol, what the parts do), needs 70%, records as “Circuit symbols test” for the instructor and earns the Symbol reader badge.
- Source: `lab/sym` (`sym_data.js` parts and questions, `sym_demo.js` animations, `sym_app.js` page, `sym.css`); `python3 build.py` writes symbols.html.

## Multimeter lab (meter.html)

- **Learn**: eight guided steps on a simple 12 V nav-light circuit. The drawing points at the next thing to touch and shows the current moving.
- **Find the fault** and **Fault test**: a real boat schematic (nav lights and bilge pump) with 16 faults. The meter readings are worked out from the circuit, so any two points can be measured.
- **Marks**: 5 faults, 5 marks each: part 2, proof 1, repair 1, safe working 1. Pass is 70% of 25.
- **Proof**: every steady reading is kept. For each fault that would give the same job card, the lab works out what the same reading would be. The mark is given when the readings leave only one part and at least one shows the fault. **Safe** is lost by blowing a fuse with the probes or leaving the meter on ohms on a live circuit.
- To add a fault, add it to `BOAT_FAULTS` with its `part`, `sym` (job card), `how`, `fix` (right repair first) and `demo` (the reading that proves it), and use its key in `BOAT.elements`.
- The page scrolls when you swipe on the drawing; only the two probes hold the finger (`touch-action`).
- Source: `lab/meter` (`meter.js`, `meter.css`); `python3 build.py` writes meter.html.

## Sharing test results

The engine quiz, the battery test and the battery fault-finding test each have a share button on their result screen. The links go to `quiz.html`, `battery-test.html` and `fault-test.html`. Each of these pages carries its own WhatsApp/Messages preview image (`og-*.jpg`) and then opens the test.

## Engine tests

- **Outboard (Yamaha F300):** the 300 hp, 4.2-litre V6 from the coast guard boat, built 1:1 from Yamaha's published figures for the 2010 to 2020 F300 on a 25 in shaft (958 mm long, 634 mm wide, 1890 mm tall, about 260 kg). Inside: a 60° V6 with an upright crankshaft and split crankpins firing 1-2-3-4-5-6, six pistons and rods, 24 valves and four camshafts with VCT, timing belt, flywheel and alternator, intake silencer, throttle valve and six long runners, fuel filter, low-pressure pump, vapour separator and six injectors, ECM, coil-on-plug ignition, oil pump, filter and oil pan, thermostats and pressure control valve, water pump, water tube and tell-tale, exhaust out through the propeller hub, and a gearcase with a 12-tooth pinion, 21-tooth forward and reverse gears (1.75 : 1), dog clutch and shift rod. Outside: cowling, upper case, gearcase, anti-ventilation plate, trim tab, skeg, 15¼ in stainless propeller, clamp brackets, swivel bracket, rubber mounts, power trim and tilt (two trim rams, one tilt ram), front-mount steering cylinder, remote control with kill switch, and fuel hose with primer bulb. **Work the engine:** shift forward, neutral and reverse (the dog clutch moves and the propeller stops or reverses), trim from −3° to 16° and tilt to 67° (the rams extend), and steer 32° each way. **Show all three engines** puts three F300s on the transom like the boat, the port one counter-rotating.
- **Quiz:** 45 questions in five topics (4-stroke, 2-stroke, diesel, outboard, safety). Each attempt draws 3 from every topic, 15 in all, with the answers shuffled. The end screen shows the score by topic and reviews every wrong answer. The leaderboard is still out of 15.
- **Find the fault:** 12 outboard faults. The test draws 5. After each one the screen lists the evidence that points to the cause and flags any of it the student never checked. The result shows cause and repair ticks for each fault and has a share button.
- **Service order:** 8 jobs (strip the top end, water pump impeller, routine service, fit the propeller, thermostat, gear oil, spark plugs, fuel filter). The test draws 4. Practice has a hint button. The result lists each wrong tap with the step that should have come next, and has a share button.

## Progress, results and certificate

- `progress.js` keeps each student's progress on their own device: sections opened and best score per test. Menu cards show "✓ Opened" or "Best 80%", and the home page shows tests passed.
- Every test ends with **Send your result to your instructor**. The student types their name, then taps Copy or Send. The slip includes a check code that changes if the score is edited.
- `instructor.html` (instructor only: password locked, not linked from the home page, and hidden from search engines): paste one or many slips (a whole WhatsApp chat works). Each slip's check code is verified, and a summary shows how many tests each student has passed. **Download spreadsheet (CSV)** exports everything. Results are kept in that browser only, until a shared database is set up.
- `badges.html`: **daily streak** (3 short questions a day from the 125 in `daily.js`, the same for everyone that day; the whole bank is used before any question repeats) and **16 badges** for exploring the labs, streaks of 3/7/30 days and passing each test. `certificate.html` now forwards here.
- `glossary.html`: 68 parts and terms in plain words, with search and a print layout.

## Offline

`sw.js` and `manifest.webmanifest` make the site installable (Share → Add to Home Screen on iPhone) and usable without signal once it has been opened. Pages always load fresh when online. Models and libraries are kept after their first download. **Change `VERSION` in `sw.js` when you change files**, so phones drop the old cached copies.

## Labels and slow explain mode

- In the 3D / AR viewer, orange dots mark the parts. Tap one to see its name and a one-line explanation of what it does (taken from the parts glossary); the view centres on that part until you close the note. The chips along the top pick which labels show: **Key parts** (the default), **Engine**, **Air & exhaust**, **Fuel**, **All** or **Off**; on the outboard: Powerhead, Fuel & spark, Cooling and Drive.
- Labels on moving parts (piston, rings, wrist pin, connecting rod, crank pin, counterweight, valves, tappets, diesel combustion bowl) are pinned to the part, so they ride up and down with it.
- Label positions, groups and explanations are saved as `models/*.labels.json` when the models are exported. iPhone AR Quick Look can't show labels, so students should look at them in the 3D view first.
- On the 4-stroke, 2-stroke and diesel, **Explain slowly** runs the engine at low speed. It pauses at each stroke with a caption explaining what is happening. **🔊 Voice** reads each caption aloud using the phone's built-in voice, and the engine waits until it has finished. The choice is remembered on the device.

## Review my mistakes (review.html)
- Every wrong answer in any of the ten tests is saved on the device (progress.js, `MW.review`, localStorage `mw-review`) with the right answer, the reason and a link to practise it.
- Each item comes back until it is answered right twice (a right answer in the test itself counts as one). Rounds of up to 8, most-missed first; wrong ones are asked again at the end of the round.
- Shows symbols (Circuit symbols test) and drawings (Schematic reading test). Home shows a "Review my mistakes" card with the count; every test result links to it. Badge: Second look (clear 10).

## Lock-out / tag-out (loto.html, built from lab/loto)
- Learn: the six steps (plan and tell, stop, isolate every source, lock and tag, prove dead, work and undo in reverse).
- Practice: two jobs. starboard generator impeller change (move the load to the port set, open its breaker, cool down and stop, mode OFF, start battery isolator, sea cock, lock and tag, try a start, test-prove-test). Bilge pump change on the boat 12 V system (S2 OFF, pull F2 because the pump is fed before S1, lock, prove with the meter).
- Each step is checked against the steps that must come first; a wrong order explains what would happen (blackout, reverse power, overheating, live pump). The picture changes with every step.
- Test: both jobs, one unsafe step ends a job, both must be safe to pass. Recorded as "Lock-out / tag-out test", badge Locked out.

## "You are here" bar (where.js)
- On every lab page: when the page title scrolls away, a bar shows Section › Page › Mode and the current step, question or job card. Tap the task to jump back to it.

## Orderly Cpl (orders.html, built from lab/orders)
An editor for the weekly routine orders, laid out like the printed page.
- **No personal data in this repository.** The page has no names, service numbers, order text or crest in it. The user opens their own Word file, and everything is kept in that browser's storage (`mw-orders-v1`). The page's content policy blocks it from sending data to any other site, and it does not load `visits.js`. Never commit a real orders file, a backup or a screenshot that shows names.
- **Moving people:** tap a name, then another name to swap or an empty place to move. With a mouse, drag names on the page or from the people list. The list puts free people first: those who have done the duty, then the same rank, longest wait first.
- **Make next week:** every date moves on 7 days, names already down for a date stay, the second column of a two-week duty becomes the first, and the serial, last serial and paragraph numbers follow. A duty that has already been moved on is left alone.
- **Checks:** same person in two places (duties marked "away from base" clash with everything; two duties on base are an amber note), missing days, dates that do not join, empty lines, missing rank or initial, repeated numbers, people marked not available.
- **Word files:** made in the browser for Word 2007 and later (Legal, Letter or A4). The week is stored inside the file (`customXml`), so the same file opens again here. Changes typed in Word are not read back, and the page says so.
- **Offline:** the service worker keeps `orders.html`, so it opens with no signal once any page of the site has been visited. The no-internet copy (More menu) is the same page as one self-contained file for a computer that is never online: it opens from disk in Chrome or Edge, and its content policy allows no network at all.
- **Lock:** the page opens only with the section password. The repository holds a salted, slow one-way check of it (PBKDF2-SHA256, 600,000 rounds), never the password. Browser data is always stored encrypted (AES-GCM) and older open or PIN-locked data is converted on the first unlock. It locks after 15 minutes without use. "Change the password" applies to that device and its later backups.
- **What the lock does not do:** this repository is public, so anyone can copy the check and guess at the password. Never commit a backup, orders or a readable soldier list here, and never encrypt anything here with the section password.
- **Soldier list on the site:** `orders.html` carries the nominal roll, the last issue and the crest encrypted (AES-GCM) with a random 100-bit list code, through 600,000 PBKDF2 rounds. The code is not in this repository. It reaches a device in a private link (`orders.html#list-…`), which the page takes off the address before any other script runs, or it is typed under "Bring in the soldier list". It is then kept inside that device's encrypted data. Anyone who has the link can read the list, so treat the link like the list. To take access away, make a new list with a new code; copies of the old one stay in the repository history.
- **Update from photos** (`photo.js`, `photoui.js`): each picture is flattened, straightened line by line and cleared of underlines, then read on the device by Tesseract (Apache 2.0, in `vendor/ocr/`, fetched on first use and kept in its own `mw-ocr` cache). Lines are matched to the soldier list by number and surname together, and to a duty by climbing the column to its heading. Anything unsure, unplaced or not on the list waits for a yes. Pictures are never uploaded or stored. A parade state sets who is away and until when, never why. Printed pages only.
- **Names as you type:** the picker, the new-person form and every line of text share one lookup (surname start, then number, then any part). Tab or a tap puts `JDF/number rank name` in the text.
- **Backup** saves every week in one locked JSON file. A **soldier list** (`mw-orders-pack` inside a locked file) adds and corrects people by service number and never removes anyone.
