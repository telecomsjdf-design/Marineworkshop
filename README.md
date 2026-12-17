# Marine Workshop virtual lab

Home screen (`index.html`), 3D battery wiring lab and graded test (`battery.html`), plus a boat engine lab (`engines.html`): 4-stroke, 2-stroke, diesel, outboard model, fault-finding test, service-order tasks and quiz.

`yaadadz-app/` holds the Yaad Adz Android build. The previous Prediction Lab page is at commit `e5afd2b`. The Cash Pot site is on the `backup/cashpot-before-wipe` branch.

## Layout

Home (`index.html`) groups the lab as Learn (4-stroke, 2-stroke, diesel, outboard), Practise (batteries, service order, find the fault) and Test (quiz). Engine tabs follow the same order and update the address (`engines.html#outboard`, `#service`, `#fault`, `#four`, `#two`, `#diesel`, `#quiz`) so a tab can be bookmarked or shared.

Battery lab modes: Learn, Practice, Faults (find and repair 7 wiring faults; `battery.html#faults`) and a graded Test.

## Leaderboard and sharing

The engine quiz ends with "Add your score": the player types a name and picks **Engineer** or **Technician**. The Leaderboard button shows the top 5 for each role (higher score first, faster time breaks ties). "Share this quiz" sends a link that opens the quiz with a "beat my score" banner. Link previews use the tags in `engines.html` and `index.html` and the picture `og-home.jpg`.

Scores are always saved on the device. To share them between devices, edit `board-config.js`:

1. **Supabase (recommended):** create a free project, run `supabase.sql` in its SQL editor, then paste the project URL and the public anon key into `board-config.js`.
2. **No account:** leave the keys blank. The page then tries the open Gun network using the relays listed in `board-config.js`. Those public relays are not under your control and may be offline.

The leaderboard is open: anyone can post a score, so treat it as friendly competition, not as an official result.

## Menus

Opening `battery.html` or `engines.html` with no `#` in the address shows a menu page (Learn, Practise, Test) first. Pick an activity to start it. Inside an activity the top bar has just one **Back** button (to the menu) and the activity name; the menu's own **Home** button goes to the home screen. Direct links such as `engines.html#diesel`, `engines.html#service` or `battery.html#faults` skip the menu and open that activity.

## 3D / AR view

Every engine view (4-stroke, 2-stroke, diesel, outboard) and the battery bench has a **3D / AR** button in the top-right corner of the 3D view. It opens a viewer where students can spin the model 360° and pinch to zoom. On an iPhone or iPad (Safari) it opens Apple AR Quick Look. On an Android phone with Google Play Services for AR it opens the AR camera. Either way the model is placed on a table or the floor at real size.

- The models move: each engine runs through its full cycle (pistons, rods, crank, valves, cams, timing chain, gas colour by stroke). The outboard is shown see-through so its powerhead, driveshaft and gears are visible running, and the battery bank shows current flowing round the correctly wired bank. They don't spin by themselves; drag to turn them, and use Pause/Play to stop the motion.
- `models/*.glb` (Draco-compressed, 0.4–1.2 MB) are used for the 360° view and Android AR. `models/*.usdz` (2–10 MB) are animated versions for iPhone/iPad AR Quick Look, because the viewer's automatic iPhone conversion would drop the motion.
- Both are exported from the same 3D code the labs use, so after a model change they need re-exporting.
- The viewer is Google's `<model-viewer>`, stored with the Draco decoder in `vendor/`, so it doesn't depend on another CDN.

## Sharing test results

The engine quiz, the battery test and the battery fault-finding test each have a share button on their result screen. The links go to `quiz.html`, `battery-test.html` and `fault-test.html`. Each of these pages carries its own WhatsApp/Messages preview image (`og-*.jpg`) and then opens the test.

## Engine tests

- **Quiz:** 41 questions in five topics (4-stroke, 2-stroke, diesel, outboard, safety). Each attempt draws 3 from every topic, 15 in all, with the answers shuffled. The end screen shows the score by topic and reviews every wrong answer. The leaderboard is still out of 15.
- **Find the fault:** 12 outboard faults. The test draws 5. After each one the screen lists the evidence that points to the cause and flags any of it the student never checked. The result shows cause and repair ticks for each fault and has a share button.
- **Service order:** 8 jobs (strip the top end, water pump impeller, routine service, fit the propeller, thermostat, gear oil, spark plugs, fuel filter). The test draws 4. Practice has a hint button. The result lists each wrong tap with the step that should have come next, and has a share button.

## Progress, results and certificate

- `progress.js` keeps each student's progress on their own device: sections opened and best score per test. Menu cards show "✓ Opened" or "Best 80%", and the home page shows tests passed.
- Every test ends with **Send your result to your instructor**. The student types their name, then taps Copy or Send. The slip includes a check code that changes if the score is edited.
- `instructor.html` (instructor only: password locked, not linked from the home page, and hidden from search engines): paste one or many slips (a whole WhatsApp chat works). Each slip's check code is verified, and a summary shows how many tests each student has passed. **Download spreadsheet (CSV)** exports everything. Results are kept in that browser only, until a shared database is set up.
- `badges.html`: **daily streak** (3 short questions a day from `daily.js`, the same for everyone that day) and **13 badges** for exploring the labs, streaks of 3/7/30 days and passing each test. `certificate.html` now forwards here.
- `glossary.html`: 68 parts and terms in plain words, with search and a print layout.

## Offline

`sw.js` and `manifest.webmanifest` make the site installable (Share → Add to Home Screen on iPhone) and usable without signal once it has been opened. Pages always load fresh when online. Models and libraries are kept after their first download. **Change `VERSION` in `sw.js` when you change files**, so phones drop the old cached copies.

## Labels and slow explain mode

- In the 3D / AR viewer, orange dots mark the parts. Tap one to see its name. **Hide labels** turns them off. Label positions are saved as `models/*.labels.json` when the models are exported.
- On the 4-stroke, 2-stroke and diesel, **Explain slowly** runs the engine at low speed. It pauses at each stroke with a caption explaining what is happening. **🔊 Voice** reads each caption aloud using the phone's built-in voice, and the engine waits until it has finished. The choice is remembered on the device.
