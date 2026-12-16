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

- Models live in `models/` as Draco-compressed `.glb` files (about 0.2–0.5 MB each). They are exported from the same 3D code the labs use, so after a model change they need re-exporting.
- The viewer is Google's `<model-viewer>`, stored with the Draco decoder in `vendor/`, so it doesn't depend on another CDN.

## Sharing test results

The engine quiz, the battery test and the battery fault-finding test each have a share button on their result screen. The links go to `quiz.html`, `battery-test.html` and `fault-test.html`. Each of these pages carries its own WhatsApp/Messages preview image (`og-*.jpg`) and then opens the test.
