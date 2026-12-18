/**
 * Visual check: drives two real browsers through menu → lobby → running
 * mission and captures the result at several window sizes, so layout work
 * can be looked at instead of guessed.
 *
 *   PLAYWRIGHT_BROWSERS_PATH=$PWD/.playwright-browsers \
 *     [SHOTS_MISSION=Systemcheck] [SHOTS_FRAME_P95_MS=40] [SHOTS_CPU_SLOWDOWN=4] \
 *     [SHOTS_SOFTWARE_GL=1] [SHOTS_WEBGL=1] [SHOTS_HEADED=1] [SHOTS_AUDIO_OFF=beds,music] \
 *     [SHOTS_PROFILE=1] [SHOTS_SERVER=packages/server/src/index.ts] \
 *     [SHOTS_ONLY=screens,intro] [SHOTS_SKIP=perf] \
 *     node tools/shots.mjs [baseUrl] [outDir]
 *
 * Groups (tools/groups.mjs): every capture, and every label a skip line carries, belongs to one of
 * twenty-three groups; SHOTS_ONLY and SHOTS_SKIP, each a comma-separated list of their names, pick
 * those a run plays — a quick proof of one part. The drills, each in a room of its own before the
 * walkthrough: editor, art, drones (the danger sense, a drone close by), reconnect, restart, three
 * (Blackout for a crew of three as far as the Paketfilter) — and in a Systemcheck run the
 * Serverraum's scratch mission, devices', the Zugangskontrolle's, access, the
 * Anlaufsteuerung's, startup, hall (the Übungshalle played to its won card), rotation (the
 * Wechselplatz's scratch mission on two seeds) and demo (the room the server plays itself,
 * watched from the menu and by its link). The walkthrough's own stages:
 * screens (the menu and its sound, the history, the lobby, the run started from it), intro (the
 * opening to blackout.png, the cold open at density 2 with it) and run (the mission to the won
 * card: the lit rooms, the finds, the audience's way in, the escape, the end, and after the won
 * Systemcheck the account's runs and its deletion). Within the run: devices (every station's panel
 * and its phone held sideways), reading (the sources, the sign, the notes, the notepad, the books,
 * highlight.png), hud (the game at every window size, its panels, controls, minimap and sprint),
 * graphics (the light, the glow at a console, the figures, panel-close.png, the camera and
 * density 2), audio (the beds, the radio's lines, the partner's side, the music, the nudge), voice
 * (the microphones and the links) and perf (the frame windows). These need run and pull it in;
 * SHOTS_SKIP=run refuses them. Every group left out, refused or pulled in gets one line as the run
 * begins, and what it would have captured counts as neither skipped nor failed. The walkthrough
 * plays its stages only as far as the groups on reach — screens alone stops once the run is up,
 * intro after blackout.png — a stage whose group is off still opening the pages and the room,
 * starting the run, skipping the opening or walking on, as the next one needs. A capture or a check
 * belongs to the group of the step that takes it — checkGroup holds every capture to its step's
 * gate, so that every run proves the table — and where that step is another group's, it comes only
 * with that group on as well: perf's frame windows in screens' step (the menu), in intro's (the
 * opening's shot, the lit lab and its look at density 2) and in graphics' (the open panel and the
 * escape at density 2); voice's links after the guest's reload, which reading's notepad does; and
 * hud's Info button after a sign read on the way, reading's too, where nobody starts at the sign.
 * Without either variable every group plays, as before; the summary names the groups played, the
 * line before it the seconds each took. What each costs on a machine: the README, „Nur ein Teil des
 * Rundgangs (Gruppen)".
 *
 * SHOTS_MISSION names the mission card to start (default Blackout); the
 * crew is two players. Where the first station is a sync station, both
 * press it together, and the run fails unless it solves and each page's
 * LED strip shows it done — as the page noted on its own clock from before
 * the presses, so that the radio's banner over a phone's strip later hides
 * nothing; right after the
 * presses device-solved.png catches the solved device, its status strip
 * sweeping green, before it closes itself — the run fails where any sync
 * station never shows solved, is gone before it is looked at, lies under an
 * overlay, or does not close itself. A shot that lands only after the device
 * closed itself — the machine under load — fails nothing: the next sync
 * station of the run is shot instead, and where that one is late too, or
 * none follows, device-solved.png is skipped with the times measured.
 * Where the station after it has two consoles, each takes one and
 * both panels are captured; a Signalkette, as in the Systemcheck, they work
 * from both sides until it solves too.
 * Where the first station has two consoles, or the one after the lever, as Blackout's
 * Anlaufsteuerung, the guest holds the plate door for the host on the way to console A where
 * needed, then both consoles are captured; at a terminal worked by keys the notepad beside
 * the device waits for that player's next device (`devicePadOwed`). At a fuse box — Blackout's
 * Notstromkasten, in a run whose seed draws it at the Wechselplatz — the meter measures every
 * wire once before anything is cut. The first reading that moves the needle is shot
 * with its swing held 60 ms in by the page — the needle's own transition
 * paused there as it begins, so that a shot coming late under load still
 * shows it on its way — and the page has to say the needle swung, stood still
 * through the shot and on its way to the reading (meter-swing.png), or the
 * run fails. A probe is held only once the page shows the last reading; where
 * it does not within 3 s, the next probe tries.
 *
 * The opening: a title comes on as a phosphor screen does, once a page
 * load — the game's on the start screen, the mission's in the lobby
 * (lobby-title.png). Every run opens on a location card (intro-card.png): the
 * plant, the wing and the shift for a mission with an intro, a mission's name
 * without one, the HUD out under it — a name card lets it back as it goes.
 * Blackout's intro shows the lab with its power on as a film:
 * intro-pan.png once the loudspeakers' first line stands subtitled between the
 * two black bars, the skip beside it, the camera running across the lab — the
 * host's frames over the shot sampled for information alone. The host skips
 * with Space and the guest's phone counts it (intro-skip.png, „(1/2)"); the
 * guest's phone, turned sideways as a large phone is (932×430), shows the shot
 * between its two bars, the skip line and a subtitle whole in the window and
 * nothing of the HUD (intro-phone-932.png), or the run fails.
 *
 * Cold open: while NORMALBETRIEB shows, the host's window grows to 1440×1000
 * and the host, free, steps into its room — its frames meanwhile the sample
 * of the lit scene — and cold-open.png catches the host's room lit whole and
 * warm: the run fails unless the floor of the host's own room comes out
 * bright on the canvas and the Serverraum's and the Labor's dark, tile by
 * tile through the camera the traced page reports. A player spawned at the
 * Laborkennung gets its note once its opening no longer fills the screen
 * (sign.png). Then the guest taps the opening away too: the whole crew done,
 * the lights go out at once, long before the intro's own end, and the
 * mission's title lands — on the guest's phone between the bars of the shot
 * it cut (intro-title-phone.png), on the host's window at the bang after the
 * flicker (intro-title.png), nothing of the HUD under either. On the host's
 * window the HUD comes back once the title has gone, the clock flashing as it
 * comes and mission control waiting for it. Two seconds after the clock comes
 * into sight comes blackout.png, the emergency lamps red. Then both go to the first station,
 * a main switch — whoever is locked in let out over a plate first — where the lamp over it turns
 * as a beacon: beacon-sweep-a.png and beacon-sweep-b.png a second apart, its lobe turned between
 * them as far as the page's probe says its clock turned it and the picture round the lamp
 * changed (sweep.mjs), or the run fails; grade-blackout.png shows the host's window in the
 * blackout's cool grade, which the probe has to name; beam-core.png the host's beam turned down
 * the longest free floor, its core brighter than its flanks (beamcheck.mjs); pose-console.png
 * the host back at the switch, both hands up on its panel, as the probe has to pose it. E
 * opens its panel for each (lever.png, every lamp lit, the player's own name
 * under the own lever). Where the view gives a press its expiry, the host throws alone:
 * lever-ring.png catches the ring round its grip draining; 1.3 s in,
 * lever-countdown.png and lever-countdown-partner.png catch the count beside
 * the levers on both pages — the digits no more than one apart, the partner's
 * naming who pulled, its crew strip tagging the host „zieht" — and the lever
 * has to spring back once the window shuts, the device saying so and the
 * count gone from both. Then both
 * throw together, the run fails unless the lights come up, and lit-flur.png
 * shows the room it lit, the panel closed by itself. The log says how long
 * the lever took from the blackout. A mission without an intro skips all of
 * this.
 *
 * The menu: the host's page opens on the start screen as a game's menu over its living scene — the
 * lit lab of the first mission baked for the window and drifting (client world/menu/) — menu.png,
 * walked by the keys: an arrow down and up the items, Enter opening „Einsatz starten" with the
 * picked mission's card in the focus, Esc back on the item. Its quiet window, the scene drifting,
 * is gated like every other and under SHOTS_SOFTWARE_GL has to keep the screen's pace (16.8 ms
 * p95) where the run keeps the gate's budget — with SHOTS_FRAME_P95_MS raised, as a proof run
 * raises it, it is logged with its load as every window is. At 1280×720 it has to fit as at
 * 1440×820 (menu-1280.png), the scene baked anew for each
 * size. menu-missions.png shows „Einsatz starten" open, the tutorial's card saying „Erster Einsatz?
 * Hier starten" in a line of its own and no tooltip over the cards; the mission picked comes in as
 * the scene behind. „Runde eröffnen" closes the lab's doors over the menu and opens them on the
 * lobby: menu-to-lobby.png holds them two thirds shut, the menu between them (the pause trick of
 * the device's fade); the lobby has to stand over the menu's scene drifting on. The account stands
 * at the top bar's end (menu-account.png): the avatar — the figure's head in its colour — and the
 * name; a press opens the settings on „Konto". The guest's phone shows the menu upright
 * (menu-phone.png), the menu under the title, and turned sideways — 932×430 (menu-phone-932.png),
 * 844×390, and what an iPhone's notch leaves, 750×369 and 667×375 — the menu left whole beside the
 * scene, the title right, the bar's account its avatar alone; every target a fingertip's 44 px at
 * least, nothing cut off. A second crew's room — Cem's, of the other mission — and the
 * host's stand in a fourth page's „Offene Runden", every crew member as a figure, painted
 * (menu-open-rounds.png); Cem's door wipes are timed as his page draws them, into the lobby and,
 * „Raum verlassen", out of it — shut over the lobby, the page loaded anew, open on the menu — none
 * asking more than 400 ms. The audience types the room's code in small letters into „Beitreten"
 * (menu-join.png): it has to stand in capitals, in a field no browser fills from its passwords. In
 * the reconnect drill a new tab of Anna's browser, her run going on while Ben is away, opens the
 * menu on the run's card, its clock running, first and lit, every other item dimmed
 * (menu-bound.png). The hero — the player's own
 * figure standing large at the stage's right (client screens/MenuHero.tsx) — has to stand there at
 * 1440×820 and at 1280×720 about five of the scene's tiles tall, its canvas clear of the menu's
 * column, its lead line and the title, or the run fails. menu-hero.png shows it with its hand
 * lamp on in the lab at night, in the plant's workwear, a companion of the crew behind it where
 * the stage has room, the beam lighting the lab in its cone and ending short of the menu's
 * column. On the first menu of a page it walks in: a page of its own holds it 600 ms into its
 * walk, as the pause trick holds a device's fade (menu-hero-entrance.png), its lamp off; a key
 * wakes the menu's sound, and let go, the hero has to stop, click the cold open's click and
 * switch its lamp on. Hovered, „Beitreten" turns the hero's head to it, its visor catching the
 * item's glow, and its beam to the item's room of Blackout's lab, which the scene's camera has to
 * come to (menu-hero-hover.png); „Handbuch" and „Einstellungen" hovered, the camera has to come
 * to their rooms (menu-place-handbook.png, menu-place-settings.png), and with nothing hovered or
 * in the focus go back to its drift (menu-place-idle.png). „Bestenliste" pressed, the hero's
 * clock held 110 ms after the press: half way through its step toward the menu, its lamp flared
 * (menu-hero-click.png); then the menu's short shutter held half shut over the menu
 * (menu-shutter.png), its leaves 80 ms. „Einsatz starten" open, the hero stands half a tile
 * aside, clear of the panel (menu-hero-missions.png); as the doors close for the lobby it has
 * turned away to the lab; and in the reconnect drill's tab it looks at the run's card. At
 * 1280×720 it stands as at 1440×820
 * (menu-hero-1280.png); at 1100×700 three and a half tiles tall at least, beside a panel open too;
 * at 1024×768, where the room beside the widest panel holds fewer, it is left out, the bar's
 * avatar standing for it (menu-hero-1024.png), and on the guest's phone, upright and sideways.
 * The menu's sound waits for
 * the first key, the speaker's lamp lit, and plays after it; the lobby keeps it at its weight,
 * chimes as the round comes up and chirps as Ben says ready; the run's start ends it. The won card
 * asks for its sting and its theme (end music), which go as the next run opens.
 *
 * On the way, both open the Bestenliste from the menu (history.png,
 * history-phone.png): measured like the menu, at 1280×720 too, and on
 * the phone for running out sideways; where the run owns its server, whose run log it starts
 * with runs of Blackout's chain before the Wechselplatz, the host opens Blackout's tab and its
 * „Frühere Anlage" under the live board (history-archive.png). The host's lobby, with its strip of
 * mission cards, is captured on a phone held sideways as well
 * (lobby-landscape.png). Once the sign is read, the guest's phone is turned
 * sideways and the HUD's Info button has to lie whole inside the window —
 * where the host read the sign, in the host's window at that size too — or
 * the run fails: the Laborkennung's chip may never push it off the screen.
 * With the game's screenshots the guest's phone held sideways
 * (game-phone-landscape.png) has to fold the objective bar and the crew strip
 * into one row of 44 px at most, the band of world below it 65 % of the
 * window's height at least, its right thumb's buttons two by two, see-through
 * until touched, the controls 30 % of the band at most (pad-left.png) — and so
 * on a large phone held sideways, 932×430 (game-phone-932.png) — or the run
 * fails.
 *
 * The Systemcheck on its pinned seed is played to the end: after the
 * Signalprobe the guest holds the Kontrolle's plate beside the locker, its
 * door open, while the host cuts the wiring box's wire; the seed pins the box,
 * so the walkthrough carries its answer (PINNED_WIRING) and fails, naming the
 * seed, where the box shows other wires. Both press the Synchronkalibrierung
 * together, the hatch opens and the siren sounds: the guest steps onto the
 * hatch, the host's frames are sampled on the way to it, and escape.png
 * shows the red light, the open hatch, the clock amber and the checklist
 * with the guest ticked off. The host steps on, the run is won: pullback.png
 * catches the world lit and the camera pulling back, won.png the title card
 * with the crew outside, end.png the whole end screen, won-phone.png the
 * guest's card on a phone, won-landscape.png on the phone held sideways — in
 * two columns, the facts in the window, the top bar on one line; the
 * audience's page has to show the same card (won-audience.png).
 * The won tutorial leads on to Blackout: next-mission.png shows the end
 * screen's „Weiter: Blackout im Labor" beside „Nochmal", both click it — the
 * guest first, the host's click naming the mission — and the run fails
 * unless Blackout opens on both pages with the power on. Then a second tab of
 * the host's browser opens „Meine Einsätze" off the menu (my-runs.png): the
 * Systemcheck just won leads the list with its crew and a rank, the page fits
 * a phone sideways. Its settings' „Konto" sets a Kennwort, the Ausweisnummer
 * minted shown large (account-password.png); the guest's tab sets one too. A
 * second browser of the guest's — another device — signs into the host's
 * account from its „Konto"'s „Anmelden" (account-signin.png) and finds the run
 * in „Meine Einsätze" with the host's seat marked, then switches to the
 * guest's account (account-switch.png) on a new pass and finds the guest's
 * seat marked — each Ausweis readable, its texts 12 px or more and 4.5:1, its
 * way on in sight. Then the host's settings delete the account at the second
 * word (account-delete.png the first answered), the top bar's account says it
 * has no name and no runs, and „Meine Einsätze" lists nothing more — or the
 * run fails.
 *
 * Blackout on its pinned seed is played to the won card too, with the
 * answers tools/fixtures/blackout-plan.json carries (core's
 * test/blackoutPlan.ts keeps them the solvers' own), each instance checked
 * against them first — the run fails naming the seed where one differs: the
 * Anlaufsteuerung's stages, each load and its lamps, the first value typed (anlauf-terminal.png),
 * the pulse in the duct under the Flur from the audience (anlauf-duct.png) and on the ladder's
 * marked steps (anlauf-ladder.png); the Paketfilter followed on its pages, the guest's phone
 * held upright at the Analysepult — FREIGABE, a mark on every packet the plan says the policy
 * drops, a trip under every ring (filter-headers.png, filter-gate.png), the wave held once the
 * host steps off the Sperrpult (filter-held.png) — and the Serverschott as its solve opens it
 * (schott-open.png); then, past the Serverraum, the station the seed draws at the Wechselplatz
 * — on the pinned seed the Signalkette, on SHOTS_SEED=56 the Funkpult, on 93 the Notstromkasten
 * with its wires, serial, readings and cuts (meter-swing.png there) — the host first walking up
 * to a console out of service this run (out-of-service.png: its tag on the page, E opening
 * nothing); for the Signalkette
 * every stage at consoles with the legend (a key a row
 * and a shape; the deliberate wrong one gives figure-flinch.png) — its last
 * one without colour, the sending console's device shot as it starts in the
 * host's window (signal-grey.png) and with that window held as a large phone
 * sideways, under a finger (signal-grey-phone-932.png): the strip grey, its
 * signs grey at 64 px, ANZEIGE · FARBLOS lit, nothing of the colour in the
 * device and the phone holding it whole, or the run fails — the
 * Serverraum's table and moves (servers-manual.png from its locker, the
 * host's window showing the guest reading it as pose-reading.png,
 * servers-a.png and servers-b.png from its consoles, servers-solved.png),
 * the cabinet read at the large text size (book-morse-1.15.png: the
 * Morsetafel whole on its page, the Frequenztabelle facing it, no line cut)
 * and then on the guest's phone held sideways (book-phone-landscape.png: one
 * page at a time, the body 14 px at least, the text scrolling inside the
 * sheet to its last line on every page and past its edge on none) and held
 * upright, the notepad's drawer down and then up under the frame
 * (book-phone-notepad.png: the same, the drawer along the foot),
 * (where the Funkpult has the place) the radio panel's lamp and dial; the spare fuse carried
 * from the Archiv to the reactor and the reactor pressed together. Every device the guest's
 * phone opens on the way — the lever, console B of the Anlaufsteuerung, the Analysepult, the
 * rack, its console of the Wechselplatz's station, the reactor and the relay console where an
 * emergency comes — is also shot with the phone held sideways
 * (device-phone-<station>.png): the device whole in the window, nothing of
 * it scrolling, every control in view and 44 px at least each way once the
 * device's opening has ended on the page's clock — the
 * first of them on a large phone too (device-phone-932-<station>.png) — or the
 * run fails. From the Paketfilter's solve on the
 * drones are awake: every walk goes from haven to haven past them — the
 * tiles no drone ever looks at — as a crew times its run past a patrol:
 * their flights foretold from the positions stream as the server steps them
 * (tools/patrol.mjs), each stretch run in one go once no cone would meet it,
 * and every sighting logged as it comes. A relay
 * emergency is weathered from both pages, each instruction carried out at
 * the console it names, and a station that has to stay open is opened only
 * once the next emergency will not cut it short (a station resting through one is the
 * Paketfilter drill's matter, rest-goal.png and rest-kept.png). Then both run for the
 * hatch round the loop, and escape.png, pullback.png, won.png, end.png and
 * won-phone.png come from Blackout as they do from the Systemcheck; the log
 * says how long the win took from the blackout, what was left on the clock
 * and how many alarms it cost. Blackout leads on to no other mission. In a
 * Blackout run the Serverraum's scratch mission below is left to the
 * Systemcheck's: Blackout's own Serverraum takes its captures.
 *
 * The Übungshalle's drill (hall), in a Systemcheck run: a room of its own on the seed
 * tools/fixtures/hall-plan.json pins, opened from the menu, is played to the won card, every
 * station type once, with the moves the plan carries (core's test/hallPlan.ts keeps them the
 * solvers' own); the draw and the Laborkennung have to be the plan's. As the briefing ends,
 * hall-player.png is the host's own world, lit the way a player's light takes — the run fails
 * where it burns to a white sheet or lies black (`seeTheHall`) — and an audience joins:
 * hall-overview.png is its world, the whole hall lit from the start, every station in its bay —
 * or the run fails. Both walk past the sign; while every station stands armed, a beacon over
 * each console, the host's frames are sampled for information between two
 * rows of bays (21,13) and the audience's on the whole hall, each log line counting the stations
 * armed and the beacons and books in view. Then, station by station in the
 * plan's order — the host at it alone or at its console A, the guest at console B, both at the
 * one the whole crew presses — the host's device has to open on what the plan pins, is
 * shot as it opens (hall-<type>.png), and the plan's moves are made on the devices as a hand
 * makes them, the button held until the clock counting up shows the plan's digit, a token read
 * off the guest's device as it comes round, the Paketfilter followed on its pages, marking what
 * the plan says its policy drops; every station has to solve without an alarm. The
 * hall has no hatch: its last station wins the run, every station counted, and hall-won.png is
 * the won card — GESCHAFFT on the host's and the audience's, its grade in the words of a run
 * without a clock.
 *
 * Notes of the last shift: after the lever, the host walks up to the nearest
 * note the crew has found and presses E; note.png shows its slip, which has
 * to carry the words the view gives the reader there, and the run report
 * has to log it read for nothing, or the run fails. A map without notes
 * skips it. A note asked for at a source (hint-*.png) is taken down with
 * the slip's own „Notieren" once it is written in: it has to come into the
 * notepad word for word under „… · Notizen der letzten Schicht", or the run
 * fails.
 *
 * A first crew: the host's device has won no run, so the mission panel labels
 * the tutorial's card „Erster Einsatz? Hier starten" and the room it opens
 * stands on „entspannt", the lobby saying why (lobby-first.png); the host
 * picks „Normal", which the walkthrough plays. The editor's, the Serverraum's
 * and the art tour's pages stand for devices that have won a run before.
 *
 * Writing while reading: each player reads an open source — a clipboard
 * first — brings the notepad up beside it (N, or its tab on the guest's
 * phone) and takes a block down with „Notieren" (reading-notepad.png,
 * reading-notepad-phone.png); at the first station with two consoles the pad
 * comes up beside each open device (device-notepad.png,
 * device-notepad-phone.png). The pad has to stand beside the page — a strip
 * down the right edge from top to foot, a drawer along a phone's foot from
 * side to side — the block has to come in at the pad's foot as a capture
 * under a head naming the source („Klemmbrett · Legende"), and E has to put
 * the source down again, or the run fails. Before it is put down the guest
 * turns the phone sideways (reading-notepad-landscape.png): a book on its
 * pages one at a time, the body 14 px at least, the text scrolling inside the
 * sheet to its last line and past its edge nowhere, the frame not scrolling,
 * the pad a strip beside it — or the run fails. The host, who noted the
 * Signalkette's legend, then takes the
 * Laborkennung over too: notepad-captured.png shows both in the pad's own
 * look, and notepad-captured-phone.png at the phone's size — the writing in
 * the hand shipped with the game, the legend's columns whole on their ruled
 * lines, every text 15 px or more and 4.5:1 against the paper, or the run
 * fails. After the station step the crew leaves the station that is
 * up quiet until the Leitstelle names the next place (nudge.png,
 * nudge-phone.png): its line in both banners, spoken by its recording —
 * skipped, saying when each came, where every line the station has went out
 * on the way, as a walkthrough slowed by load lets them.
 *
 * Stepping back: the first player to step back with Esc from a station standing
 * open — the station step's operator, else the Signalkette's sender — sees the
 * device fade out as it came, over 150 ms: the page records the panel on its own
 * clock meanwhile — when it began to leave and when it was gone, as its DOM
 * changed, and at each frame it drew the panel's opacity and how far the fade
 * had run — and it has to leave inert, its opacity only falling, gone within
 * 100 to 600 ms of the page's clock, and show midway on one frame at least:
 * where none does, a frame drawn between half and nine tenths into the fade,
 * where a fade that falls as it should has the panel midway, fails it; where
 * the page, under load, drew no frame there, the midway frames are skipped
 * with the times it drew them (the shot below still judges the fade). For the
 * shot (panel-close.png)
 * the station is opened anew and stepped back from with the fade held 120 ms
 * in and the game's timer that lets the panel go kept back until it is taken —
 * a screenshot asked for at once draws the fade's first frame, the panel whole,
 * and one under load can come after the panel has gone — and it has to lie
 * between the panel open and gone, taken again where it does not, up to three
 * times — or the run fails.
 *
 * The glow: what the E prompt names glows in its own shape, no box round it
 * (client world/render/highlight.ts). As each player stands in reach of the
 * source it is about to note from — a clipboard first — highlight.png (and
 * highlight-phone.png on the guest's phone) catches it glowing, and the
 * traced page hands back the halo's bake and the silhouette it was baked
 * from (`window.__escapelab.highlight`, checked by tools/glowcheck.mjs): the
 * halo has to come out strong, every pixel of it that glows within its
 * spread and three sigma of its blur of the silhouette, and the corners of
 * the box the old outline drew round the source's tile dark — or the run
 * fails; where no glow comes within 3 s a step re-sends the player's place
 * and it gets 4 s more. At the first station with two consoles,
 * highlight-console.png checks console A the same way as its player arrives:
 * in Blackout the Maschinenraum is still dark there, the console lit by the
 * player's own lamp alone. Before figure-carry.png the host stands beside the
 * fuse, 0.6 tiles off its middle, well in reach, not on it: it bobs a pixel
 * of the art over two seconds, and fuse-bob-1.png, taken as it stands highest
 * or lowest, and fuse-bob-2.png, taken as it next stands the other way, have
 * to show it on either side of its middle — the page's lifts, and the part's
 * own pixels on the canvas, its silhouette off the glow's probe, moved down
 * or up by as much (glowcheck.mjs `bobVerdict`). Where they show no bob the
 * host steps back onto its spot and a second pair is taken within 4 s; where
 * that shows none either, the run fails.
 *
 * Settings, minimap, sprint: after info-panel.png — the controller's Start opening the run's menu
 * over it, the D-pad stepping in the menu and not in the panel under it — the host opens the
 * settings with the gear in the top bar and the menu under it, on „Ton" (settings.png): the clock
 * has to run on under them, Esc has to close them; then the run's menu by Esc (pause-menu.png).
 * Off the run's clock, in the lobby: the host's settings, „Gesamt"'s mute turning the top bar's
 * sound switch and back, „Musik" muting alone (settings-ton.png), the arrows and the D-pad
 * stepping along the tab bar (settings-steuerung.png); Ben's phone held sideways opens the lobby's
 * menu (pause-menu-phone-932.png) and its settings (settings-phone-932.png): every item and tab
 * 44 px high, the tab bar whole and still, the card in the window. In the reconnect drill Cem goes
 * to the main menu and back (menu-bound-after-leave.png) and gives his seat up, asked once
 * (leave-ask.png), his page loading anew with its doors open.
 * minimap-goal.png shows the world with the minimap pointing at the goal, a pulsing dot at each
 * console of the station up next, which has to show in the goal's colour on the canvas where the
 * traced page puts it (`window.__escapelab.minimap`), unless the crew stands on it. Then the host
 * runs out along the longest open stretch from its tile, Shift held — sprint.png catches the run,
 * the camera leading — and walks back: the log gives both paces and both footfall rates, timed
 * in the page (`self`, `footfalls`), and the run fails unless the sprint is about 1.3 times the
 * walk and its footfalls come faster. The Serverraum's terminal (servers-a.png) has to end its
 * table on BRAUCHT, what each service needs running first, and the rack has to show none of it.
 * The first command at the terminal is typed as a player types it: the prompt has to hold the
 * focus as the terminal opened, a click on its screen takes the focus away and the keys typed
 * next have to land at the prompt all the same, Tab completes the command and then the service,
 * and once Enter has sent it the prompt has to hold the focus again, or the run fails; in a
 * Blackout run terminal-typing.png catches the line half typed, the cursor after it.
 *
 * The base URL is the Vite dev server by default (`pnpm dev`), or the
 * production server (`pnpm build && pnpm start`, http://localhost:3001) as in
 * CI. The host's page opens with `?trace=1`, so the world keeps its frame
 * durations (animation frame to animation frame, 16.7 ms at 60 Hz). Four
 * times the run resets them and samples two quiet seconds, with no
 * screenshot, resize or click in them: the host pacing inside its tile after
 * the game screenshots, idle at an open station panel, pacing again after the
 * station step, and pacing beside the open hatch in the escape — and in a
 * mission with an intro once more, shorter, in the lit lab before the
 * blackout, and over the opening's shot for information alone. Each sample
 * measures what a frame costs one client: while it runs, every other page of
 * the run — the guest's phone, the audience — stands frozen, its animations
 * stopped, its main thread paused in the debugger and its CPU throttle lifted
 * (freeze.mjs; Chromium's own freeze leaves a page on screen running, and a
 * paused page's compositor plays its animations on), and is thawed once it is
 * over, its messages waiting for it; a line `frozen` names them. Otherwise a
 * runner's few cores and its one compositor would be shared by every page
 * drawing the same scene, and a window would measure the sharing, not the
 * game. Each sample
 * logs p50 and p95, and a line `light` with what the host's light worked out
 * anew meanwhile — the sights a frame and the bakes (client
 * world/render/census.ts, lightwork.mjs): a lamp on the move takes a sight a
 * frame, the host's own as it paces and each drone's as it flies, and nothing
 * is baked while the light holds still. A window may reach SHOTS_FRAME_P95_MS
 * (default 40) at p95, or twice the p95 of the run's own pacing window — the
 * first, after the game screenshots — whichever is more (framegate.mjs): a
 * slow runner draws every scene at its own pace, the pacing included, and
 * only what a scene costs beyond twice that pace is the game's, while a scene
 * that grows dearer on a runner at the screen's rate still trips the 40 ms.
 * Every window before the pacing window, and that window itself, keeps the
 * 40 ms alone; a line `pace` says what the pacing window set. A p95 over the
 * allowance has the window sampled once more after a second's pause, the
 * same scene for as long, and fails the run only when that one is over too:
 * a runner's hiccup spoils one window, the game's cost both. The line logs
 * the p95, what it was allowed and why — „p95 50.0 ms, allowed 66.8 (2 ×
 * pacing 33.4)" — and the second look's p95. Any step that throws fails the
 * run too.
 * SHOTS_CPU_SLOWDOWN (default 1) slows every page's main thread that
 * many times (Chromium's CPU throttling), so a fast machine measures the
 * frames as a CI runner without a GPU would; SHOTS_SOFTWARE_GL=1 composes the
 * pages on SwiftShader, so that the compositor's share shows too.
 * SHOTS_PROFILE=1 opens the traced pages with `?profile=1` as well: every
 * sample then logs a line `passes` with what each pass of the world's picture
 * cost a frame, p50 and p95 (client world/render/profile.ts). The first
 * line says what draws the pages. A capture the draw leaves out is logged as
 * `skipped:` with why, and fails nothing. A line `walking` says how long each
 * avatar walked, keys held down, against the time since the run came up: the
 * walking share a mission's time limit is weighed by. A walk whose way is
 * shut on its page waits up to 10 s for a door the server opened — after a
 * solve, a plate or a key — to open there too, and a line `door` says how
 * long it waited; where no way comes, the walk fails naming the doors as the
 * page shows them. E at a console, a source or a note of the last shift waits
 * up to 6 s for the page's view to count the player there — the server writes
 * that a stream tick and a round trip after the avatar stops — then gets up to
 * 6 presses over 6 s (tools/presence.mjs). A line `presence` names a count
 * that took a second or more, or never came; where nothing comes up, it says
 * where the server has the player and facing which way, what the view counts
 * them at, and how far each place of the target lies, whether a console's lies
 * in sight and whether the player has found it. Each step after a solve that
 * plans its walks from both pages' views first waits up to 10 s for both to
 * show the solve, and a line `catch-up` says how long one lagged. The last
 * line counts the captures taken, skipped and failed; the exit code is 1 when
 * any failed.
 *
 * Camera: the world's frame is fixed in CSS pixels (client world/viewport.ts),
 * so a window shows the same tiles at every density. After the game
 * screenshots camera-1440.png, camera-1280.png and camera-phone.png show the
 * host's window at 1440×820 and 1280×720 and the guest's phone sideways, and
 * camera-dpr2.png the host's 1440×820 drawn at density 2, each with a line
 * giving its CSS px a tile, its tiles across × down and the band below the
 * objective bar. In Blackout its key scenes — the lit lab before the
 * blackout, the first station's open panel, the escape — are looked at on the
 * host's page drawn at density 2 as well, right after their own window: a
 * frame window there for information alone, and a shot (cold-open-dpr2.png,
 * panel-dpr2.png, escape-dpr2.png). The run fails where a window's tiles
 * across or down at density 2 lie more than 0.2 from density 1's. The page is
 * drawn at 2 through CDP, its window's size kept: Playwright fixes a context's
 * density once it is made, and a player of a context of its own would change
 * the crew the pinned draw is played by.
 *
 * Light: every world's light takes the WebGL light layer or the Canvas pass
 * (client world/gl/path.ts): a software renderer — headless Chromium's
 * SwiftShader, as on CI — keeps the Canvas pass. Before the frame sample
 * after the game screenshots the host's light probe is read and logged; under
 * SHOTS_SOFTWARE_GL anything but the Canvas pass fails the run. SHOTS_WEBGL=1
 * adds ?gl=1 to every page, which forces the layer on, software renderer or
 * not: the probe then has to report it, or the run fails. At the blackout.png
 * and lit-flur.png moments the host's world is measured both ways — the mean
 * luma of its canvas on the layer and, three frames later, on the Canvas pass,
 * which may lie at most 10 % apart, or the run fails — and light-gl.png and
 * light-gl-flur.png are shot on the layer, right before blackout.png and
 * lit-flur.png, which under SHOTS_WEBGL are shot on the Canvas pass: each pair
 * shows the same moment both ways. On SwiftShader the layer's frames may well
 * pass the budget (raise SHOTS_FRAME_P95_MS to log them without failing);
 * SHOTS_HEADED=1 opens real windows instead, drawn on the machine's GPU, to
 * measure the same frame windows there.
 *
 * Voice: Chromium runs with a fake microphone that needs no prompt (its beeps
 * are the voice), and both players switch theirs on in the lobby. Both pages
 * open with `?trace=1`, so their voice links can be read off
 * `window.__escapelab.voice`. In the run both ends of the link have to reach
 * `connected`, and while the host holds V for two seconds the speaking mark
 * has to show for the host on both pages (voice.png, voice-phone.png). After
 * the guest's reload the link has to come up again. Any of these that fails,
 * fails the run. At the first station with two consoles, both manned, the
 * station's intercom has to carry each player's voice to the other in full,
 * and each device's PARTNER LED has to say „· Funk" (partner-funk.png).
 *
 * Sound: the pages' audio probe (`window.__escapelab.audio`, client
 * world/ambience.ts, music.ts, radioVoice.ts, spatial.ts) is read as the run
 * goes. After the blackout — in a mission without an intro, once the briefing
 * is over — the bed of the host's room has to be dead, its powered layer
 * down; once the lever or a sync station has lit the room its player stands
 * in, that bed has to be alive again. The line that comes over the radio with
 * each of those solves — and the Leitstelle's first line, heard on the guest's
 * page from the blackout or the briefing's end on — has to be spoken by a
 * recording from the manifest the server hands out, saying the banner's line,
 * for 200 ms a word at least and a second at the least; the first line after
 * the Leitstelle's opening squelch, and no other line. In the lobby, once the
 * host can start, the host's page has to ask for the Funkprobe its view names
 * (`window.__escapelab.radioCheck`, client world/radioCheck.ts) and put it on
 * the air — or log that it awaits its render where the manifest has none. In the
 * escape the music's pressure has to stand at 0.8 or more, a pressure stem
 * up and the calm stem gone under the siren. Wherever the partner stands half a tile
 * or more to one side (after the blackout, at the hatch — and after the lever,
 * where the guest walks three to five tiles along the corridor for it and
 * back) the probe's pan has to point there, and that has to be checked once a
 * run at least. Once a run the radio's chain is rendered offline in the page on
 * white noise: above 4 kHz it has to come out at least 10 dB under the band
 * from 300 Hz to 3.4 kHz, and 15 dB further down than the noise was
 * (spectrum.mjs); and on the mission's opening line, its first three seconds:
 * above 4 kHz and below 300 Hz each at least 10 dB further down against that
 * band than in the recording. Any of these that fails, fails the run.
 *
 * What the sound costs: after every frame sample a line `cpu` gives the cores
 * each kind of the browser's processes kept busy meanwhile (CDP SystemInfo)
 * and what the host's audio thread renders (the probe's census: sources
 * playing, nodes wired into the output, beds built); a line `pages` gives each
 * page's renderer CPU, its main thread's task time — for a page frozen
 * meanwhile only `frozen` and its CPU, its pause counting as one long task —
 * Chrome's count of its live audio nodes (wired, or waiting to be collected)
 * and its heap; a line `sound
 * js` the main thread's milliseconds a second each sound system took. With
 * SHOTS_AUDIO_OFF=beds,music,spatial,reverb those systems stay off on every page
 * (`?audio-off=`), to tell their cost apart — their sound checks then fail.
 *
 * What the sound keeps: at the first station and in the escape a line `audio` gives, for each
 * page, the PCM it keeps decoded (`audio.decodedBytes`, client world/audioMemory.ts) by who
 * holds it, the voices and loops of the budget against their caps, the buffer sources playing,
 * the music's streams with how late the latest came in and how far one lags, the room's reverb
 * and the brickwall's hold. A page over 30 MB, or a budget over its caps, fails the run.
 *
 * Editor: before the walkthrough a page of its own opens the editor from the
 * menu, paints a 7 × 5 room, places a start and a station and
 * captures what the validator says (editor.png, and the layout at
 * 1280×720 and on a phone); the „Notiz" tool is refused deep in the rock,
 * with the status line's word why, and pins a note to the wall over the room;
 * a second start and a book make the mission sound, it is saved as
 * custom-probe and has to show among the menu's missions.
 * Then the editor, opened at /editor, imports tools/fixtures/probe-mission.json
 * („Probe", custom-probe) and starts a test run from it: the lobby has to
 * show the probe (editor-play.png), „Zurück zum Editor" in the top bar has
 * to bring the editor back with the draft, and the link „Teilen" makes —
 * off the clipboard, or out of the box the editor marks it in — has to open
 * the same mission in a page of its own (editor-shared.png). custom-probe is
 * deleted again through the API whatever happened before.
 *
 * Serverraum (a Systemcheck run): the editor, opened at /editor?seed=4, imports
 * tools/fixtures/servers-probe.json („Serverprobe", custom-serverprobe) and
 * starts its test run, pinned to that seed; a second page joins by code.
 * The player nearer the terminal searches the locker and reads the rules
 * (servers-manual.png), both man their console (servers-a.png, the
 * terminal; servers-b.png, the rack — each has to fit sideways at
 * 1440×820, 1280×720 and 420×760), and the terminal has to open on the
 * table tools/fixtures/servers-plan.json was made for, or the run fails,
 * naming the seed. Then the plan — core's solver's own, as core's test of
 * the module keeps it — is played to the solve, the first command typed at
 * the prompt and the rest put together on the keys; the run fails unless it
 * solves without an alarm, and servers-solved.png catches the device as it
 * stands done. The log says how long the moves took. The mission is deleted
 * again whatever happened.
 *
 * Zugangskontrolle (a Systemcheck run): the editor, opened at /editor?seed=4,
 * imports tools/fixtures/access-probe.json („Zugangsprobe",
 * custom-zugangsprobe) and starts its test run; a second page joins by code,
 * both touch screens. The player nearer console B switches the station on at
 * the token device; the other reads the list of this shift's accounts at the
 * clipboard (access-list.png) — it has to be the one
 * tools/fixtures/access-plan.json was made for — and takes the terminal,
 * which has to ask for the plan's doors (access-terminal.png; the device in
 * access-token.png, its digits the view's token). On a large phone held
 * sideways the terminal has to stand whole, nothing scrolling, every control
 * 44 px (access-phone-932.png), the token device the same. Then each door of
 * the plan: the login — the first typed letter by letter, Tab completing
 * `login` —, the token read off the device once it shows the account with
 * four seconds left at least and sent — the first typed in two groups, the
 * next on the pad —, the door released on its key; the station has to solve
 * without an alarm. The device never opens on the first door's account, so
 * the first door waits a period or two (15 s each in the probe). The log says
 * how long the device kept each account waiting. The mission is deleted again
 * whatever happened.
 *
 * Paketfilter (a Systemcheck run): the editor, opened at /editor?seed=4, imports
 * tools/fixtures/firewall-probe.json („Filterprobe", custom-filterprobe) and starts its test run;
 * a second page joins by code, both touch screens. The player nearer console B walks past the
 * Laborkennung — the plan's serial —, switches the station on at the Analysepult, which has to
 * stand whole on a large phone held sideways, and goes to the binder; the other takes the
 * Sperrpult meanwhile: the wave has to hold, the device saying that nobody stands at the
 * Analysepult, and the Sperrpult has to stand whole on the phone too (firewall-phone-932.png). The
 * binder shows the Sicherheitsrichtlinie, seven rules (firewall-policy.png). Back at the
 * Analysepult the crew follows the pages, never the plan's seconds: FREIGABE pressed where a wave
 * waits; a card tapped where it stands once its packet — one tools/fixtures/firewall-plan.json
 * says the policy drops, in any wave the run may deal — is on the Analysepult (the cards shot at a
 * mark, firewall-headers.png), the ring at the Sperrpult awaited (firewall-gate.png at the first);
 * a line tapped and SPERREN once its lowest packet wears a ring. With two cards on the lines each
 * console steps back once and the wave holds (firewall-held.png): the Analysepult, the audience's
 * page — a third joins by code to watch — and the Sperrpult are held upright then, 430×932 and
 * 360×640 — whole, nothing scrolling, every key and card 44 px, five lines side by side in the
 * window, no header cut; a card of the rightmost line tapped on the smallest has to take its mark,
 * its point ringed and ticked at the Sperrpult (firewall-phone-upright-b, -audience, -a.png). The
 * station has to solve, with one alarm at most — a slow runner's late tap, the wave it calls off
 * followed on. The mission is deleted again whatever happened.
 *
 * Anlaufsteuerung (a Systemcheck run): the editor, opened at /editor?seed=5,
 * imports tools/fixtures/startup-probe.json („Anlaufprobe",
 * custom-anlaufprobe) and starts its test run; a second page joins by code,
 * both touch screens, and a third watches as the audience. The player nearer
 * console B switches the station on at its Schaltfeld, the other takes the
 * terminal of console A; each stage has to deal what
 * tools/fixtures/startup-plan.json says. The first value is typed, Tab
 * completing `setze` and the gap, the rest pressed on the terminal's keys; before
 * `start` the terminal is shot at laptop size (startup-terminal.png) and on a
 * large phone held sideways — whole, nothing scrolling, every control 44 px
 * (startup-phone-932.png), the Schaltfeld the same —; the audience's world
 * catches the pulse in the duct (startup-duct.png), and the Schaltfeld its
 * ladder with the pulse on the marked steps (startup-ladder.png), where the
 * plan's breaker closes. The second stage swaps the sides; the station has to
 * solve without an alarm. The mission is deleted again whatever happened.
 *
 * Wechselplatz (a Systemcheck run): the editor, opened at /editor?seed=<seed>, imports
 * tools/fixtures/rotation-probe.json („Wechselprobe", custom-wechselprobe) — a chain of three
 * places whose middle one is a pool of three stations — and starts its test run, once on each
 * of the two seeds tools/fixtures/rotation-plan.json pins, which draw different stations. In
 * each room the first station is played by the plan; Ben walks past every console out of
 * service, each of which has to stand so on his map with the drawn one armed and three stations
 * counted, and stands at one beside the live console (rotation-out-of-service-<drawn>.png): its
 * tag's words have to stand under it, E has to open nothing there, and its book has to be out
 * of service without a page. The second room is played to its won card (rotation-won.png): the
 * drawn station has to open the door the pool opens. The mission is deleted again whatever
 * happened, and the log says how long the drill took.
 *
 * Art (a Blackout run only): before the walkthrough, a scratch copy of
 * Blackout — custom-blackout, ten seconds of power before the lights fail,
 * its two starts in the Archiv and the Maschinenraum — is saved through the
 * editor's route and played by two, the audience watching from the lobby on:
 * art-overview.png catches the audience's whole lab lit, room-archive.png and
 * room-machine.png each player in the room it starts in, lit (1440×1000) —
 * decals-lab.png the Labor beside the Maschinenraum, the marks on its floor — and
 * art-dark.png the Maschinenraum two seconds into the dark, its standby glows
 * and the flashlight; then its player walks to the room's east end and
 * standby-dark.png shows the generators asleep behind them, out of the lamp's
 * reach, glowing in the dark. The copy is deleted again whatever happened. Every walk
 * goes round the map's furniture (map.decor), which nobody walks through.
 *
 * Reconnect (a Blackout run only): before the walkthrough, a room of its own for three —
 * Anna, Ben and Cem, each in a browser context of its own, the microphones on, the opening
 * skipped. Ben's network goes (`context.setOffline`): no card may stand over Anna's world — her
 * crew strip has to grey Ben, counting his time away (away-badge.png) —, her clock has to run on
 * as the wall's clock does, 2 s apart at most over the minute, and her bar has to offer the way
 * on without him 60 s into his absence, 3 s late at most; she presses it, and the clock runs on
 * (continue-without.png). Ben's own page has to say its line is lost, the next try counted, and
 * offer its three ways on (reconnect-overlay.png). His network back, Anna's page has to say „Ben
 * ist zurück" (back-toast.png) and the voice links have to come up again. A new tab of Ben's
 * browser has to open on the run's card (rejoin-card.png) and go back to the run, his first tab
 * told that the seat went to the other; his network gone once more, a phone named Ben asks for
 * the seat by the room's code and his name, Anna's card at the top asks her (takeover-ask.png)
 * and she lets it in; it has to sit down, and his browser, back, has to be refused
 * (takeover.png). Any step that fails, fails the run; the log says how long the drill took.
 *
 * Restart (a Blackout run that owns its server, SHOTS_SERVER): after the reconnect drill, the
 * same crew of three in a room of its own; Cem's tab goes first, and Anna's page has to see him
 * away. The server gets SIGTERM, as Render sends it before a deploy, and has to exit 0, the own
 * cards of Anna and Ben saying „WARTUNG · Der Server startet neu" (restart-maintenance.png);
 * started again on the same port with the same ROOM_SECRET, both have to be back in the run
 * within 15 s, the clock going on where it stood, without waiting for Cem, whom Anna's strip
 * still greys (restart-recovered.png); Cem's tab back, he has to be back in the run. Where the
 * run does not own its server, the drill is skipped, the reason logged.
 *
 * Figures: the crew stands as client world/figure.ts poses it, and four shots
 * at 1440×1000 show it. lobby-idle.png catches a lobby figure turned in a
 * glance round the room, when the figures' probe (`?trace=1`,
 * `window.__escapelab.figures`) says one is — the page holding its frames from
 * that one through the shot — and says so again after it (figureShot). After Blackout's lever
 * the host picks up the fuse lying in the Archiv, is shot holding it before
 * the chest (figure-carry.png) and puts it down again with Q; then it walks into the aisle behind
 * the nearest shelf and stands pressed up to it (depth-behind-shelf.png): the shelf drawn again
 * over its lower part, its name over all of it — the graphics probe has to say the shelf hides
 * it, or the run fails (client world/depth.ts). At the
 * Systemcheck's Signalkette the sending side closes its panel and the pressing
 * side presses one wrong sign on purpose — the one alarm the run spends — and
 * the sender's world is shot the moment the alarm comes in, asked for within
 * 200 ms of it, the crew mid-flinch (figure-flinch.png). The won card, scrolled
 * back to its top so that its figures move in the window, is shot with a
 * figure in the air, held there through the shot (figure-celebrate.png), and
 * the audience's card has to show its crew celebrating too. A mission the
 * walkthrough does not take that far skips what it leaves out.
 */
import { Buffer } from 'node:buffer';
import { spawn } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';
import { createWriteStream, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { loadavg } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import { chromium, request } from 'playwright';
import { lineContrast, TEXT_CONTRAST } from './contrast.mjs';
import {
  AGAIN_AFTER_MS,
  allowanceOf,
  gateWindow,
  loadText,
  p95Text,
  paceOf,
} from './framegate.mjs';
import { withOthersFrozen } from './freeze.mjs';
import { ART_PX, bobVerdict, GLOWING, glowAtCorners, haloAgainst } from './glowcheck.mjs';
import {
  GROUP_NAMES,
  groupClock,
  misfiled,
  planGroups,
  reaches,
  spentText,
  stepGates,
  summaryText,
} from './groups.mjs';
import { lightWorkText } from './lightwork.mjs';
import { drawnText, fadeOf, fadeVerdict, meanLuma, midway } from './panelfade.mjs';
import { movesTaken } from './planleft.mjs';
import { REST_LEAD_S, restTiming } from './rest.mjs';
import { beamLight, beamPatches, beamVerdict } from './beamcheck.mjs';
import { changedShare, sweepOf, sweepVerdict } from './sweep.mjs';
import {
  allowanceAt,
  arrivals,
  cornersOf,
  flights,
  gapWithin,
  havens,
  LOOK_EVERY_S,
  RUN,
  spottedOn,
  LATE_S,
  STEP_WAIT_S,
  stretchOf,
} from './patrol.mjs';
import {
  deviceVerdict,
  figureHeld,
  nudgesSpent,
  strideHeld,
  stripVerdict,
  swingVerdict,
} from './pageclock.mjs';
import { HALL_WAYS, unworked, waysMatch } from './hallWays.mjs';
import { percentile } from './percentile.mjs';
import { decodePng } from './pixeldiff.mjs';
import {
  armedTarget,
  consoleTarget,
  COUNT_WAIT,
  lagging,
  noteTarget,
  presentAt,
  PRESSES,
  pressSaid,
  pressUntilShown,
  sourceTarget,
  stateSaid,
  targetSaid,
} from './presence.mjs';
import { bandPowers, decibels } from './spectrum.mjs';

const BASE = process.argv[2] ?? 'http://localhost:5173';
const OUT = process.argv[3] ?? '/tmp/escapelab-shots';
const MISSION = process.env.SHOTS_MISSION || 'Blackout';
/** The p95 a window may reach where SHOTS_FRAME_P95_MS is unset, ms: the gate's own budget. */
const DEFAULT_FRAME_P95_MS = 40;
const FRAME_P95_MS = frameBudget(process.env.SHOTS_FRAME_P95_MS);
/**
 * How many times slower than this machine every page runs: SHOTS_CPU_SLOWDOWN,
 * 1 when unset. Chromium's own throttle (CDP Emulation.setCPUThrottlingRate)
 * slows each page's main thread, so a fast machine measures the frame budget
 * as a CI runner, with no GPU and little CPU, would.
 */
const CPU_SLOWDOWN = cpuSlowdown(process.env.SHOTS_CPU_SLOWDOWN);
/**
 * Whether the pages are composed without a GPU, SHOTS_SOFTWARE_GL=1: on
 * SwiftShader, ANGLE's GPU in the CPU, so that what composing costs — off the
 * page's main thread, where SHOTS_CPU_SLOWDOWN does not reach — shows here as
 * on a CI runner. The canvas and the tiles are still drawn in software, as
 * there: a canvas on SwiftShader makes every frame of the world take some
 * 120 ms on this kind of machine, while CI's runner keeps the world at 60 fps.
 */
const SOFTWARE_GL = switchedOn('SHOTS_SOFTWARE_GL', process.env.SHOTS_SOFTWARE_GL);
const SOFTWARE_GL_FLAGS = [
  '--use-gl=angle',
  '--use-angle=swiftshader',
  '--disable-accelerated-2d-canvas',
  '--disable-gpu-rasterization',
];
/**
 * Whether every page asks for the WebGL light layer, SHOTS_WEBGL=1: ?gl=1
 * forces it on even on a software renderer, so that its look and its frames
 * can be told apart from the Canvas pass's.
 */
const WEBGL = switchedOn('SHOTS_WEBGL', process.env.SHOTS_WEBGL);
/** Whether the browser opens real windows, SHOTS_HEADED=1: drawn on this machine's GPU. */
const HEADED = switchedOn('SHOTS_HEADED', process.env.SHOTS_HEADED);
/**
 * Whether the traced pages time each pass of the world's picture, SHOTS_PROFILE=1: ?profile=1
 * (client world/render/profile.ts), and every frame sample logs a line `passes` with each
 * pass's p50 and p95 per frame. A profiled frame reads a pixel back after every pass, which
 * costs a little of its own: its frame windows run a little slower than without.
 */
const PROFILE = switchedOn('SHOTS_PROFILE', process.env.SHOTS_PROFILE);
/**
 * The client's sound systems switched off on every page, SHOTS_AUDIO_OFF=beds,music,spatial
 * (`?audio-off=`, client world/audio.ts): to tell what each costs the frames. None when unset;
 * the sound checks fail for a system switched off.
 */
const AUDIO_OFF = audioOff(process.env.SHOTS_AUDIO_OFF);
/**
 * The groups this run plays (tools/groups.mjs `planGroups`): those SHOTS_ONLY names, or every
 * group, less those SHOTS_SKIP names — a group that needs another pulls it in, or is refused
 * where SHOTS_SKIP names that one. `lines` say which groups the run leaves out or pulls in.
 */
const PLAN = planGroups(process.env.SHOTS_ONLY, process.env.SHOTS_SKIP);
/** The time each group of the run takes (`inGroup`), for the line before the summary. */
const timeByGroup = groupClock();
/** The gate of the step running now (`inGroup`, `whenOn`), which `checkGroup` holds captures to. */
const gates = stepGates();
/**
 * The server the run starts and owns, SHOTS_SERVER=<entry>: node runs the entry — one in
 * TypeScript with the tsx loader — from packages/server, on BASE's port with ALLOW_SEED=1 and TLS
 * off, its rooms' snapshots sealed with a ROOM_SECRET of this run's own; its log goes to
 * server.log under OUT, and the run stops it at its end. Only a server the run owns can the
 * restart drill take down and bring back; without one the run talks to whatever answers at BASE,
 * and the drill is skipped.
 */
const SERVER_ENTRY = process.env.SHOTS_SERVER ? resolve(process.env.SHOTS_SERVER) : null;
const SERVER_DIR = fileURLToPath(new URL('../packages/server/', import.meta.url));
/** The key every start of the owned server seals with: a restart opens what the last sealed. */
const ROOM_SECRET = randomBytes(32).toString('hex');
/** How long the owned server may take to answer /health once started, ms. */
const SERVER_UP_MS = 60_000;
/** How far a frame's mean luma on the light layer may lie from the Canvas pass's, as a share. */
const LUMA_TOLERANCE = 0.1;
/**
 * The Übungshalle's drill as core's test/hallPlan.ts makes it on the seed it pins: who starts
 * where, the Laborkennung, and every station in the order the crew takes it — what its console
 * opens on and the moves that solve it. Node cannot load core's TypeScript, so the plan is
 * carried; core's hall.test.ts keeps it the solvers' own.
 */
const HALL_PLAN = JSON.parse(
  readFileSync(fileURLToPath(new URL('fixtures/hall-plan.json', import.meta.url)), 'utf8'),
);
/** The Übungshalle as its mission file has it: where each station's consoles and book stand. */
const HALL_MISSION = JSON.parse(
  readFileSync(fileURLToPath(new URL('../missions/uebungshalle.json', import.meta.url)), 'utf8'),
);
/**
 * The seed the host's room is pinned to (`?seed=`, taken by a server with
 * ALLOW_SEED=1 as `pnpm dev` and CI set it), so that who starts where, where
 * the sources lie and every station repeat from run to run. SHOTS_SEED
 * overrides it; another mission goes unpinned, and the skips below still say
 * what its draw left out. Found by printing the core's draw of a crew of two
 * for seeds 1…50 and replaying the steps below that depend on it, in a room:
 *
 * - Blackout 12, which draws the Signalkette at the Wechselplatz (core
 *   test/blackoutPlan.ts `DRAW_SEEDS`; 56 the Funkpult, 93 the Notstromkasten, the same start):
 *   Anna starts in the Archiv by the sign (3,3; sign.png, once she
 *   has skipped the opening), Ben at the Flur's west end (1,12); the book lies
 *   at (8,1), the Richtlinie at (17,12), the Klemmbrett at (8,12), the locker at (16,2),
 *   the cabinet at (18,14), out of service. With the power on, Anna's step into the Archiv
 *   lights it round her while Ben watches the opening on (cold-open.png).
 *   Nobody starts behind a door: both walk up to the lever in the middle of
 *   the Flur (lever.png). Then Ben reads the book (reading), holds the plate
 *   for Anna on her way to console A of the Anlaufsteuerung, works console B
 *   and asks for the notes (console-*, hint-*). The map grew twice — to 27×17,
 *   then to 36×22 — and kept three spawns in this order — Archiv, the Flur's
 *   west end, its east end (29,12) — and as many spots for every source, so
 *   the spawns draw as before. Anna and Ben by seed: 1 Flur west and Archiv, 3 Flur
 *   east and Archiv, 5 and 12 Archiv and Flur west, 7 Flur west and Flur east, 8
 *   Archiv and Flur east, 9 Flur east and Flur west.
 * - Systemcheck 1: the usual, Ben by the first station and the sign works it,
 *   Anna by the locker reads it.
 */
const SEEDS = new Map([
  ['blackout', 12],
  ['systemcheck', 1],
]);
const SEED = seedFor(process.env.SHOTS_SEED, SEEDS.get(MISSION.toLowerCase()));
/**
 * Blackout as its mission file has it: its drones' beats, its emergencies' schedule, and every
 * place its walks and captures go to — read from here, never carried as tiles of their own.
 */
const BLACKOUT = JSON.parse(
  readFileSync(fileURLToPath(new URL('../missions/blackout.json', import.meta.url)), 'utf8'),
);
/**
 * The Systemcheck's wiring box (Kabelprüfung) as its pinned seed draws it:
 * the wires' colours from the top, and the one the printed list for three
 * wires says to cut, counted from the top — gelb, gelb, gelb: rule 2, the
 * last wire is yellow, cut the first. Found by drawing the box from the
 * seed with the core's own module; a seed that draws another box fails the
 * run by name.
 */
const PINNED_WIRING = new Map([[1, { colors: ['gelb', 'gelb', 'gelb'], cut: 1 }]]);

/**
 * The host's window for cold-open.png: as wide as a laptop's, a little
 * taller, so that both starts of Blackout's draw fit in it.
 */
const COLD_OPEN = { width: 1440, height: 1000 };

const SIZES = [
  { name: 'laptop-13', width: 1440, height: 820 },
  { name: 'split-screen', width: 960, height: 760 },
  { name: 'phone', width: 420, height: 760 },
  // A phone held sideways, as a run turns it. Only a touch window shows its layout (the query
  // asks for a coarse pointer), so the guest's phone is turned, not the host's window.
  { name: 'phone-landscape', width: 844, height: 390, hasTouch: true },
  // A large phone held sideways, as today's largest are: the game, one device and the opening.
  { name: 'phone-932', width: 932, height: 430, hasTouch: true },
];

/** Avatar speed in tiles per second, as the client walks. */
const SPEED = 4.2;
/** How much faster it runs with Shift held (core map.ts SPRINT_FACTOR). */
const SPRINT_FACTOR = 1.3;
/** How close to a tile centre a step has to land, in tiles. */
const STEP_TOLERANCE = 0.15;
/** How far the glow's halo spreads, then how wide it blurs: px at 64 px a tile (client HALO). */
const HALO_SPREAD = 1.5;
const HALO_BLUR = 6;
/** The box the old outline drew round a source: its tile and 0.06 more, tiles round its middle. */
const OLD_BOX = { x: -0.56, y: -0.56, w: 1.12, h: 1.12 };
/** How long a frame sample runs, in ms. */
const SAMPLE_MS = 2000;
/**
 * Chromium's switches for the voice: a fake microphone (it beeps) handed out
 * without a prompt, links between two pages on this one machine even with no
 * network, and sound that plays without a click first.
 */
const VOICE_FLAGS = [
  '--use-fake-ui-for-media-stream',
  '--use-fake-device-for-media-stream',
  '--allow-loopback-in-peer-connection',
  '--autoplay-policy=no-user-gesture-required',
];
/** How long the voice links get to come up, in ms. */
const LINK_MS = 15_000;
/** How long a page gets to switch its microphone on, in ms. */
const MIC_MS = 15_000;
/** How long a started run gets to show on both pages, in ms. */
const START_MS = 20_000;
/** How long the host holds V, in ms. */
const TALK_MS = 2000;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * The p95 frame duration the run fails above, in ms: SHOTS_FRAME_P95_MS, or
 * 40 when unset, loose enough for a shared CI machine.
 */
function frameBudget(text) {
  if (text === undefined || text === '') {
    return DEFAULT_FRAME_P95_MS;
  }
  const ms = Number(text);
  if (!(ms > 0)) {
    throw new Error(`SHOTS_FRAME_P95_MS has to be a number of milliseconds above 0, not "${text}"`);
  }
  return ms;
}

/** The slowdown of every page: SHOTS_CPU_SLOWDOWN, a factor from 1 up, or 1 when unset. */
function cpuSlowdown(text) {
  if (text === undefined || text === '') {
    return 1;
  }
  const rate = Number(text);
  if (!(rate >= 1)) {
    throw new Error(`SHOTS_CPU_SLOWDOWN has to be a factor of 1 or more, not "${text}"`);
  }
  return rate;
}

/** The sound systems SHOTS_AUDIO_OFF names, comma-separated; throws for one it does not know. */
function audioOff(text) {
  const named = (text ?? '').split(',').filter((name) => name !== '');
  const unknown = named.find((name) => !['beds', 'music', 'spatial', 'reverb'].includes(name));
  if (unknown !== undefined) {
    throw new Error(`SHOTS_AUDIO_OFF names beds, music, spatial and reverb, not "${unknown}"`);
  }
  return named;
}

/** Whether the switch `name` (`text`, its value) is on: 1 is on, 0 or unset off. */
function switchedOn(name, text) {
  if (text === undefined || text === '' || text === '0') {
    return false;
  }
  if (text !== '1') {
    throw new Error(`${name} has to be 1 (on) or 0 (off), not "${text}"`);
  }
  return true;
}

/**
 * Logs what draws the pages — the GL renderer, and whether compositing and the
 * 2D canvas run on it or in software. Under SOFTWARE_GL anything but pages
 * composed on SwiftShader stops the run: its frames would not measure that.
 */
async function logRendering() {
  const cdp = await browser.newBrowserCDPSession();
  const { gpu } = await cdp.send('SystemInfo.getInfo');
  await cdp.detach();
  const renderer = gpu.auxAttributes?.glRenderer ?? gpu.devices?.[0]?.deviceString ?? 'unknown';
  const status = gpu.featureStatus ?? {};
  const compositing = status.gpu_compositing ?? 'unknown';
  console.log(
    `gpu                ${renderer}: compositing ${compositing}, ` +
      `2d canvas ${status['2d_canvas'] ?? 'unknown'}` +
      (SOFTWARE_GL ? ' (SHOTS_SOFTWARE_GL)' : '') +
      (WEBGL ? ' (SHOTS_WEBGL: ?gl=1 on every page)' : '') +
      (HEADED ? ' (SHOTS_HEADED: real windows)' : ''),
  );
  if (SOFTWARE_GL && (!/SwiftShader/.test(renderer) || compositing !== 'enabled')) {
    throw new Error(
      `SHOTS_SOFTWARE_GL=1, but the pages are not composed on SwiftShader (renderer ` +
        `"${renderer}", compositing ${compositing}): check that ` +
        `${SOFTWARE_GL_FLAGS.join(' ')} still selects it in this Playwright build`,
    );
  }
}

/**
 * A device that has won a run before (client firstRun.ts): a room it opens starts on normal,
 * as the scratch runs of the editor, the Serverraum and the art tour are counted. Only the
 * walkthrough's own host plays a first run, and picks normal in its lobby (`captureFirstRun`).
 */
async function wonBefore(context) {
  await context.addInitScript(() => globalThis.localStorage.setItem('escapelab.won', '1'));
}

/** Each page's CDP session holding its CPU throttle, under SHOTS_CPU_SLOWDOWN (`openPage`). */
const throttleSessions = new WeakMap();

/** A new page in `context`, its main thread slowed down CPU_SLOWDOWN times before it loads. */
async function openPage(context, name = 'page') {
  const page = await context.newPage();
  named.set(page, name);
  if (CPU_SLOWDOWN > 1) {
    const cdp = await context.newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU_SLOWDOWN });
    throttleSessions.set(page, cdp);
  }
  return page;
}

/**
 * The seed of the host's room: SHOTS_SEED where set, else `pinned`, the
 * mission's; null for none, which leaves the room to chance.
 */
function seedFor(text, pinned) {
  if (text === undefined || text === '') {
    return pinned ?? null;
  }
  if (!/^\d{1,10}$/.test(text) || Number(text) > 0xffffffff) {
    throw new Error(`SHOTS_SEED has to be a whole number from 0 to 4294967295, not "${text}"`);
  }
  return Number(text);
}

/**
 * `url` with `?seed=` where there is a seed — this run's, or `seed`: the room the host opens there
 * is pinned to it.
 */
function seeded(url, seed = SEED) {
  if (seed === null) {
    return url;
  }
  const withSeed = new URL(url);
  withSeed.searchParams.set('seed', String(seed));
  return withSeed.href;
}

/** What the run did, for the summary at its end. */
const tally = { taken: 0, skipped: 0, failures: [] };

/** The browser of this run; closed at its end, however that comes. */
let browser = null;

/** Whether a frame sample was taken at an open station panel; a run without one says so. */
let panelSampled = false;

/** Saves what `page` shows as `name` in the output folder, and counts it. */
async function capture(page, name) {
  await page.screenshot({ path: join(OUT, name) });
  taken(name);
}

/** Counts a capture saved as `name`, its group checked (`checkGroup`). */
function taken(name) {
  checkGroup(name);
  tally.taken += 1;
}

/** Logs a capture this run leaves out, and why, its group checked (`checkGroup`). Fails nothing. */
function skip(label, why) {
  checkGroup(label);
  console.log(`${label.padEnd(18)} skipped: ${why}`);
  tally.skipped += 1;
}

/**
 * Fails the run where a capture, or the label of a skip line, belongs to no group
 * (tools/groups.mjs), or to another than the step that took it runs under (`gates`): a step
 * left ungated, or a capture misfiled — so that every run, a full one too, proves the table.
 * A name the scan of the source cannot read (tools/groups.test.mjs) is held to it here.
 */
function checkGroup(label) {
  const wrong = misfiled(label, gates.now());
  if (wrong !== null) {
    fail(wrong);
  }
}

/** Whether the group `name` is on in this run; throws for a name no group has. */
function groupOn(name) {
  if (!GROUP_NAMES.includes(name)) {
    throw new Error(`no capture group is called "${name}" (tools/groups.mjs)`);
  }
  return PLAN.on.has(name);
}

/**
 * Runs `step` where the group `name` is on in this run, under the group's gate (`gates`) and its
 * time counted to the group — a step of another group within it under that one's; where the
 * group is off, runs `otherwise` instead, nothing by default. Returns what ran.
 */
async function inGroup(name, step, otherwise = () => undefined) {
  if (!groupOn(name)) {
    return otherwise();
  }
  return gates.run(name, async () => {
    timeByGroup.enter(name);
    try {
      return await step();
    } finally {
      timeByGroup.leave();
    }
  });
}

/**
 * Starts `start` where the group `name` is on, under the group's gate (`gates`) — work going on
 * beside the steps, its time counted to none — and returns what it returns; where the group is
 * off, `otherwise`.
 */
function whenOn(name, start, otherwise = null) {
  return groupOn(name) ? gates.run(name, start) : otherwise;
}

/** Notes a check that fails the run; the walkthrough goes on, so every capture is still taken. */
function fail(what) {
  tally.failures.push(what);
}

/**
 * `url` with `?trace=1` added: the world then keeps its frame durations for `sampleFrames` —
 * and under SHOTS_PROFILE with `?profile=1`, what each of its passes costs.
 */
function traced(url) {
  const withFlag = new URL(url);
  withFlag.searchParams.set('trace', '1');
  if (PROFILE) {
    withFlag.searchParams.set('profile', '1');
  }
  return paged(withFlag.href);
}

/**
 * `url` as every page of this run opens it: with `?gl=1` under SHOTS_WEBGL, and the sound
 * systems SHOTS_AUDIO_OFF names switched off.
 */
function paged(url) {
  if (!WEBGL && AUDIO_OFF.length === 0) {
    return url;
  }
  const withFlags = new URL(url);
  if (WEBGL) {
    withFlags.searchParams.set('gl', '1');
  }
  if (AUDIO_OFF.length > 0) {
    withFlags.searchParams.set('audio-off', AUDIO_OFF.join(','));
  }
  return withFlags.href;
}

/** The run's pages by the name they were opened under: the per-page cost is logged by it. */
const named = new Map();

/** Each page's CDP session for its performance metrics, opened once: they count from then on. */
const metricSessions = new WeakMap();

/**
 * A page's renderer as Chrome counts it: CPU seconds, main-thread task seconds, live audio
 * nodes (wired or awaiting collection) and the JS heap in use, MB.
 */
async function pageCost(page) {
  let cdp = metricSessions.get(page);
  if (cdp === undefined) {
    cdp = await page.context().newCDPSession(page);
    await cdp.send('Performance.enable');
    metricSessions.set(page, cdp);
  }
  const { metrics } = await cdp.send('Performance.getMetrics');
  const value = (name) => metrics.find((metric) => metric.name === name)?.value ?? 0;
  return {
    cpu: value('ProcessTime'),
    main: value('TaskDuration'),
    audio: value('AudioHandlers'),
    heap: value('JSHeapUsedSize') / 1e6,
  };
}

/** Every open page of the run, with its cost so far. */
async function pageCosts() {
  const open = [...named.keys()].filter((page) => !page.isClosed());
  return new Map(await Promise.all(open.map(async (page) => [page, await pageCost(page)])));
}

/**
 * Each page's cores busy between two readings `seconds` apart, and its audio nodes, as text; a
 * page of `frozen` is marked so, without its main thread's task time — its pause counts as one
 * task, as long as the window.
 */
function pageCostText(before, after, seconds, frozen) {
  return [...after]
    .map(([page, now]) => {
      const was = before.get(page) ?? now;
      const cores = ((now.cpu - was.cpu) / seconds).toFixed(2);
      const main = ((now.main - was.main) / seconds).toFixed(2);
      const heap = now.heap.toFixed(0);
      const busy = frozen.has(page) ? `frozen ${cores}` : `${cores} (main ${main})`;
      return `${named.get(page)} ${busy}, ${now.audio} audio nodes, ${heap} MB`;
    })
    .join('; ');
}

/** CPU seconds the browser's processes have used so far, summed by their type (CDP SystemInfo). */
async function processCpu() {
  const cdp = await browser.newBrowserCDPSession();
  try {
    const { processInfo } = await cdp.send('SystemInfo.getProcessInfo');
    const byType = {};
    for (const { type, cpuTime } of processInfo) {
      byType[type] = (byType[type] ?? 0) + cpuTime;
    }
    return byType;
  } finally {
    await cdp.detach();
  }
}

/** The cores each type of process kept busy between two readings `seconds` apart, as text. */
function busyCores(before, after, seconds) {
  return Object.keys(after)
    .sort()
    .map((type) => {
      const busy = (after[type] - (before[type] ?? 0)) / seconds;
      return `${type.replace(/\.mojom\./, ' ')} ${busy.toFixed(2)}`;
    })
    .join(', ');
}

/** How long a page being frozen gets to come to its next line of script and pause there, ms. */
const FREEZE_WAIT_MS = 1000;

/** Each page's CDP session for freezing it (`freezePage`), opened once. */
const freezeSessions = new WeakMap();

/**
 * Stops the animations of `page` (`cdp`, its session): the compositor plays a page's
 * animations on a thread of its own, past any pause of the main thread, and composes every
 * frame of them in the one GPU process all pages share — the frozen guest's red edge breathing
 * cost the escape's window half its GPU process. A stopped timeline reaches the compositor with
 * the next frame the page draws, so the page draws one more, given FREEZE_WAIT_MS for it.
 */
async function stopAnimations(cdp, page) {
  await cdp.send('Animation.enable');
  await cdp.send('Animation.setPlaybackRate', { playbackRate: 0 });
  const twoFrames = () =>
    new Promise((drawn) => {
      globalThis.requestAnimationFrame(() => globalThis.requestAnimationFrame(drawn));
    });
  await Promise.race([page.evaluate(twoFrames), sleep(FREEZE_WAIT_MS)]);
}

/**
 * Freezes the page of `other` (`othersOf`): its animations stopped (`stopAnimations`), then its
 * main thread paused in the debugger at its next line of script, so that it draws nothing,
 * takes nothing in and fires no timer until it is thawed — what the server sends meanwhile
 * waits for it, its audio plays on, and the browser answers the server's pings for it (a socket
 * goes only after twenty silent seconds, server heartbeat.ts). Chromium's own freeze, CDP
 * Page.setWebLifecycleState, leaves a page on screen running, and every page of a headless run
 * is on screen. Under SHOTS_CPU_SLOWDOWN its throttle is lifted while it stands frozen:
 * Chromium's throttle holds a thread back by keeping it spinning, which would keep a core busy
 * for a page with nothing to run. Says 'paused', or 'idle' where no script ran within
 * FREEZE_WAIT_MS: then the first that runs pauses.
 */
async function freezePage({ page }) {
  let cdp = freezeSessions.get(page);
  if (cdp === undefined) {
    cdp = await page.context().newCDPSession(page);
    freezeSessions.set(page, cdp);
  }
  await stopAnimations(cdp, page);
  let onPaused = () => {};
  const paused = new Promise((resolve) => {
    onPaused = () => resolve('paused');
    cdp.once('Debugger.paused', onPaused);
  });
  await cdp.send('Debugger.enable');
  await cdp.send('Debugger.pause');
  const how = await Promise.race([paused, sleep(FREEZE_WAIT_MS).then(() => 'idle')]);
  cdp.off('Debugger.paused', onPaused);
  await throttleSessions.get(page)?.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  return how;
}

/**
 * Thaws the page of `other`: its throttle back on, the debugger switched off — it runs on, or
 * the pause still pending is called off — and its animations playing again.
 */
async function thawPage({ page }) {
  const cdp = freezeSessions.get(page);
  await throttleSessions.get(page)?.send('Emulation.setCPUThrottlingRate', { rate: CPU_SLOWDOWN });
  await cdp.send('Debugger.disable');
  await cdp.send('Animation.setPlaybackRate', { playbackRate: 1 });
  await cdp.send('Animation.disable');
}

/** Every page open in the run's browser but `page`, each with the name it was opened under. */
function othersOf(page) {
  return browser
    .contexts()
    .flatMap((context) => context.pages())
    .filter((other) => other !== page && !other.isClosed())
    .map((other) => ({ name: named.get(other) ?? 'page', page: other }));
}

/**
 * One look at a window of a page opened with `traced`, every other page of the run frozen
 * meanwhile (freeze.mjs): what `lookAlone` saw, with the pages frozen and how (`frozen`). Null,
 * the run failed, for a page without a trace or a window without frames.
 */
async function lookAt(page, when, quiet) {
  const others = othersOf(page);
  const frozenPages = new Set(others.map((other) => other.page));
  const { value, frozen } = await withOthersFrozen(
    others,
    { freeze: freezePage, thaw: thawPage },
    () => lookAlone(page, when, quiet, frozenPages),
  );
  return value === null ? null : { ...value, frozen };
}

/**
 * One look at a window of a page opened with `traced`, the pages of `frozen` standing still:
 * resets its frame trace, lets `quiet` fill the window and reads the durations recorded
 * meanwhile, their p50, p95 and count, with how long the window ran (`ms`), what the machine's
 * processes, the pages and the host's sound did meanwhile, and under SHOTS_PROFILE what each
 * pass of the world's picture cost. Null, the run failed, for a page without a trace or a
 * window without frames.
 */
async function lookAlone(page, when, quiet, frozen) {
  // The probes hold the voice as well: the frames are there only while a world is up.
  const found = await page.evaluate(() => {
    const probe = globalThis.__escapelab;
    if (typeof probe?.resetFrames !== 'function') {
      return false;
    }
    probe.resetFrames();
    probe.resetPasses?.();
    probe.resetLightWork?.();
    return true;
  });
  if (!found) {
    console.log(`frames             !! no trace ${when}: the page keeps none under ?trace=1`);
    fail(`no frame trace ${when}`);
    return null;
  }
  const cpuBefore = await processCpu();
  const pagesBefore = await pageCosts();
  const spentBefore = await page.evaluate(() => globalThis.__escapelab?.audio?.spent ?? null);
  const quietSince = Date.now();
  await quiet();
  const ms = Date.now() - quietSince;
  const cores = busyCores(cpuBefore, await processCpu(), ms / 1000);
  const perPage = pageCostText(pagesBefore, await pageCosts(), ms / 1000, frozen);
  const frames = await page.evaluate(() => globalThis.__escapelab?.frames ?? []);
  const nodes = await page.evaluate(() => globalThis.__escapelab?.audio?.nodes ?? null);
  const spentAfter = await page.evaluate(() => globalThis.__escapelab?.audio?.spent ?? null);
  const passes = PROFILE
    ? await page.evaluate(() => globalThis.__escapelab?.passes ?? null)
    : null;
  const light = await page.evaluate(() => globalThis.__escapelab?.lightWork ?? null);
  if (frames.length === 0) {
    console.log(`frames             !! no frames recorded ${when}`);
    fail(`no frames recorded ${when}`);
    return null;
  }
  return {
    p50: percentile(frames, 50),
    p95: percentile(frames, 95),
    count: frames.length,
    ms,
    cores,
    perPage,
    sound: soundSources(nodes),
    js: soundJs(spentBefore, spentAfter, ms / 1000),
    passes,
    light,
  };
}

/** Which pages a look froze while it measured the page named `measured`, for the log. */
function frozenText(frozen, measured) {
  if (frozen.length === 0) {
    return `none: the ${measured}'s page is the only one open`;
  }
  const pages = frozen.map(({ name, how }) => (how === 'paused' ? name : `${name} (${how})`));
  return `${pages.join(', ')} while the ${measured}'s frames ran`;
}

/**
 * The run's quiet pacing window — the host pacing after the game screenshots — once it is
 * measured and within the budget: its p95, ms, and the machine's 1-minute load as it ran
 * (framegate.mjs `paceOf`); null before. Every gated window after it may reach twice this p95
 * where that is more than the budget.
 */
let runPace = null;

/** The machine's 1-minute load average as the run began: the summary names it. */
const LOAD_AT_START = loadavg()[0];

/**
 * Samples a window of a page opened with `traced` (`lookAt`), every other page frozen while
 * each look runs, and logs p50 and p95 of its frame durations and which pages stood frozen.
 * Nothing in `quiet` may screenshot, resize or click: those stalls are the harness's, not the
 * game's. The window may reach the budget at p95, or twice the run's pace (`runPace`) where
 * that is more (framegate.mjs `allowanceOf`); the run's pacing window (`setsPace`) sets that
 * pace for the windows after it. A p95 over the allowance has the window looked at once more a
 * second later, the other pages thawed in between, `again` filling it for as long as the first
 * look ran — the same scene, `quiet` itself unless that would not stay the same — and fails the
 * run only where both looks are over; the line logs both, with the allowance and why and the
 * machine's 1-minute load as the window began. A window for information only (`gating` false)
 * is looked at once and logged alone, its load too. A page without a
 * trace or a window without frames fails the run. The machine's, the pages' and the sound's
 * lines are the first look's. Returns that first look — its p50, p95 and count, and the load —
 * or null where there was none.
 */
async function sampleFrames(
  page,
  when,
  quiet,
  { gating = true, again = quiet, setsPace = false } = {},
) {
  const load = loadavg()[0];
  const first = await lookAt(page, when, quiet);
  if (first === null) {
    return null;
  }
  const allowed = allowanceOf(FRAME_P95_MS, runPace);
  const gate = gating
    ? await gateWindow(
        first,
        allowed.ms,
        () => lookAt(page, when, () => again(first.ms)),
        () => sleep(AGAIN_AFTER_MS),
      )
    : { again: null, over: false, verdict: 'for information, gating nothing' };
  const p95s = gating
    ? p95Text(first, gate.again, allowed, load)
    : `p95 ${first.p95.toFixed(1)} ms at ${loadText(load)}`;
  const counts = [first, gate.again].flatMap((look) => (look === null ? [] : [look.count]));
  console.log(
    `frames             p50 ${first.p50.toFixed(1)} ms · ${p95s} (${counts.join(', ')}) ` +
      `${when}: ${gate.verdict}`,
  );
  if (setsPace && runPace === null) {
    runPace = paceOf(first, gate, load);
    console.log(`pace               ${paceText(runPace)}`);
  }
  console.log(`frozen             ${frozenText(first.frozen, named.get(page))}`);
  console.log(`cpu                cores busy: ${first.cores}; sound: ${first.sound}`);
  console.log(`pages              ${first.perPage}`);
  console.log(`sound js           ms a second on the host's main thread: ${first.js}`);
  console.log(`light              ${lightWorkText(first.light)} ${when}`);
  if (PROFILE) {
    logPasses(first.passes, when);
  }
  // A second look that found no frames has failed the run itself (`lookAt`).
  if (gate.over && gate.again !== null) {
    fail(`frame ${p95s} ${when}, over the allowance both times`);
  }
  return { ...first, load };
}

/**
 * A frame window, perf's (`sampleFrames`): where the run leaves perf out, `quiet` fills the
 * window's time all the same — a walk or a pace the steps after it may stand on — and nothing is
 * measured. Returns the first look, or null.
 */
function frameWindow(page, when, quiet, options = {}) {
  const unmeasured = async () => {
    await quiet();
    return null;
  };
  return inGroup('perf', () => sampleFrames(page, when, quiet, options), unmeasured);
}

/** The run's pace as the log names it, and what it lets the windows after it reach. */
function paceText(measured) {
  if (measured === null) {
    return `none: the pacing window failed, so every window after it keeps ${FRAME_P95_MS} ms`;
  }
  const { text } = allowanceOf(FRAME_P95_MS, measured);
  const pace = `${measured.p95.toFixed(1)} ms p95 at ${loadText(measured.load)}`;
  return `${pace}; every window after it ${text}`;
}

/**
 * Under SHOTS_PROFILE, what each pass of the world's picture cost a frame over a window
 * (`window.__escapelab.passes`, read by `lookAt`), p50/p95 in ms; a page without the probe
 * (`passes` null) fails.
 */
function logPasses(passes, when) {
  if (passes === null) {
    const why = `no pass profile ${when}: the page keeps none under ?profile=1`;
    console.log(`passes             !! ${why}`);
    fail(`no pass profile ${when}`);
    return;
  }
  const parts = Object.entries(passes).map(
    ([name, { p50, p95 }]) => `${name} ${p50.toFixed(2)}/${p95.toFixed(2)}`,
  );
  console.log(`passes             ms a frame, p50/p95, ${when}: ${parts.join(' · ')}`);
}

/** What the host's audio thread renders, from the probe's census (`audio.nodes`), as text. */
function soundSources(nodes) {
  if (nodes?.playing === undefined) {
    return 'no audio probe';
  }
  const { playing, total, wired, beds } = nodes;
  return (
    `playing ${playing.oscillator} oscillators, ${playing.buffer} buffer sources; ` +
    `${total} nodes wired (${countsOf(wired)}); ${beds} beds`
  );
}

/** The main thread's ms a second each sound system took between two readings of `audio.spent`. */
function soundJs(before, after, seconds) {
  if (after === null) {
    return 'none';
  }
  return Object.keys(after)
    .sort()
    .map((name) => `${name} ${((after[name] - (before?.[name] ?? 0)) / seconds).toFixed(2)}`)
    .join(', ');
}

/**
 * The run's last lines: the seconds each group played took (`groups`), then the summary — the
 * captures taken, skipped and failed, the groups played, the machine's 1-minute load as the run
 * began and as it ends, and what failed (`summaryText`).
 */
function summarize() {
  const load = { start: LOAD_AT_START, end: loadavg()[0] };
  console.log(`groups             ${spentText(timeByGroup.spent(), PLAN.on)}`);
  console.log(`summary            ${summaryText(tally, PLAN.on, load)}`);
}

/**
 * Reports how far the main area overflows its window. A screen that scrolls
 * is a layout bug here, so this is printed next to every capture.
 */
async function overflow(page, label) {
  const { scroll, client, parts } = await page.evaluate(() => {
    const el = document.querySelector('.content');
    // An SVG icon's className is an SVGAnimatedString, so read the attribute.
    const name = (n) =>
      `${n.tagName.toLowerCase()}.${(n.getAttribute('class') ?? '').split(' ')[0] || '-'}`;
    const measure = (node, depth) =>
      depth === 0
        ? []
        : Array.from(node.children).flatMap((c) => [
            `${'  '.repeat(3 - depth)}${name(c)} ${Math.round(c.getBoundingClientRect().height)}`,
            ...measure(c, depth - 1),
          ]);
    return {
      scroll: el.scrollHeight,
      client: el.clientHeight,
      parts: measure(el.firstElementChild ?? el, 2),
    };
  });
  const over = scroll - client;
  console.log(`${over > 1 ? '!! scrolls' : 'ok  fits  '} ${label}: ${scroll}/${client} (+${over})`);
  if (over > 1) {
    console.log(parts.join('\n'));
  }
}

/** How far a modal's panel runs out sideways, in px; 0 when it fits. */
async function sideways(page, selector) {
  return page.evaluate((sel) => {
    const panel = document.querySelector(sel);
    return panel === null ? 0 : panel.scrollWidth - panel.clientWidth;
  }, selector);
}

/** Opens the Bestenliste from the menu as a player does: its item pressed. */
const pressHistory = (page) => page.locator('.menu-item', { hasText: 'Bestenliste' }).click();

/**
 * The Bestenliste off the menu — opened by `open`, its item pressed — captured as `shot` once it
 * is loaded: measured like the menu — at 1280×720 too where the window is a laptop's, sideways on
 * a phone — and left the way a player goes back.
 */
async function captureHistory(page, shot, open = pressHistory) {
  const name = shot.replace(/\.png$/, '');
  await open(page);
  const loaded = page.locator('.history-board, .history [role="alert"]').first();
  await loaded.waitFor({ timeout: 10_000 });
  await sleep(300);
  await capture(page, shot);
  const { width, height } = page.viewportSize();
  await overflow(page, `${name} @ ${width}x${height}`);
  if (width >= 1280) {
    await page.setViewportSize({ width: 1280, height: 720 });
    await sleep(400);
    await overflow(page, `${name} @ 1280x720`);
    await page.setViewportSize({ width, height });
    await sleep(300);
  } else {
    const over = await sideways(page, '.content');
    console.log(shot.padEnd(19) + (over > 0 ? `!! +${over}px sideways` : 'fits sideways'));
  }
  await clickText(page, 'Zurück');
  await page.locator('.menu-item').first().waitFor({ timeout: 10_000 });
}

/** What history-archive.png has to show: its heading, its line, and its crews in their order. */
const ARCHIVE_SHOWS = {
  heading: 'Frühere Anlage · Normal',
  note: 'Das Labor wurde umgebaut. Diese Zeiten liefen noch auf der früheren Anlage.',
  crews: ['Ada, Bo', 'Cem, Dana', 'Eli, Fe'],
};

/** In the page: the archive's heading, line, crews and the line's type size; null for none. */
function archiveShown() {
  const board = document.querySelector('.history-archive');
  if (board === null) {
    return null;
  }
  const note = board.querySelector('.history-archive-note');
  return {
    heading: board.querySelector('h2')?.textContent ?? '',
    note: note?.textContent ?? '',
    noteSize: note === null ? 0 : parseFloat(globalThis.getComputedStyle(note).fontSize),
    crews: [...board.querySelectorAll('tbody th')].map((th) => th.textContent),
  };
}

/**
 * history-archive.png: the Bestenliste on Blackout's tab, its „Frühere Anlage" — the runs of the
 * chain before the Wechselplatz the owned server's log starts with (ARCHIVE_RUNS) — scrolled into
 * view under the live board; then the page on a phone upright and sideways, nothing running out
 * sideways. Skipped where the run owns no server, whose log it could start; fails where the board
 * is missing there or shows other than ARCHIVE_SHOWS.
 */
async function captureArchive(page) {
  if (SERVER_ENTRY === null || process.env.RUNS_LOG) {
    const why = 'the run keeps no run log of its own (SHOTS_SERVER unset, or RUNS_LOG set)';
    skip('history-archive.png', why);
    return;
  }
  await pressHistory(page);
  await page.locator('.history-tab', { hasText: 'Blackout im Labor' }).click();
  const board = page.locator('.history-archive');
  if (!(await board.waitFor({ timeout: 10_000 }).then(() => true, () => false))) {
    fail('history-archive.png: Blackout\'s Bestenliste shows no „Frühere Anlage"');
    await clickText(page, 'Zurück');
    return;
  }
  await board.scrollIntoViewIfNeeded();
  await sleep(300);
  await capture(page, 'history-archive.png');
  const shown = await page.evaluate(archiveShown);
  const before = page.viewportSize();
  const over = [];
  for (const { width, height } of [SIZES[2], SIZES[3]]) {
    await page.setViewportSize({ width, height });
    await sleep(300);
    over.push(await sideways(page, '.content'));
  }
  await page.setViewportSize(before);
  await sleep(300);
  await clickText(page, 'Zurück');
  await page.locator('.menu-item').first().waitFor({ timeout: 10_000 });
  const wrong =
    shown.heading !== ARCHIVE_SHOWS.heading ||
    shown.note !== ARCHIVE_SHOWS.note ||
    shown.crews.join(' | ') !== ARCHIVE_SHOWS.crews.join(' | ') ||
    shown.noteSize < 14 ||
    over.some((px) => px > 0);
  console.log(
    `history-archive.png "${shown.heading}", crews ${shown.crews.join(' | ')}, ` +
      `line ${shown.noteSize}px, phone ${over.map((px) => `+${px}px`).join(' / ')} sideways`,
  );
  if (wrong) {
    fail(`history-archive.png: ${JSON.stringify(shown)}, ${over.join('/')}px sideways on a phone`);
  }
}

/**
 * How long after an item is taken menu-hero-click.png holds the hero, ms: half way through its
 * step toward the menu, its lamp flared (client hero.ts STEP_MS, FLARE_MS).
 */
const HERO_BEAT_HOLD_MS = 110;
/** The hero's beat before the shutter closes, and the shutter's close, ms (client DoorWipe.tsx). */
const SHUTTER = { beat: 100, close: 80 };
/** How far into its close menu-shutter.png holds the shutter, ms: a little over half shut. */
const SHUTTER_SHOT_MS = 55;

/** In the page: holds the hero's clock `ms` after the next item taken (heroStage.ts). */
function holdHeroBeat(ms) {
  globalThis.__heroBeat = ms;
}

/** In the page: lets the hero's clock run again. */
function releaseHeroBeat() {
  delete globalThis.__heroBeat;
}

/** In the page: whether the hero stands held half way through its step to the menu, flared. */
const midStep = () => {
  const hero = globalThis.__escapelab?.hero;
  return hero?.step < -0.2 && hero.step > -0.9 && hero.beam?.flare > 0.5;
};

/** In the page: how long the leaves of the wipe that shows ask for, ms, each once. */
const leafLengths = () => [
  ...new Set(
    [...document.querySelectorAll('.door-wipe .door-leaf')].flatMap((leaf) =>
      leaf.getAnimations().map((move) => move.effect.getTiming().duration),
    ),
  ),
];

/** The hero's beat as menu-hero-click.png holds it (`hero`, its probe), and whether it stepped. */
const beatOf = (hero, stepped) => ({
  stepped,
  step: hero?.step ?? 0,
  flare: hero?.beam?.flare ?? 0,
});

/**
 * The shutter as menu-shutter.png holds it: whether it came, how far shut, 0 to 1, how long its
 * leaves ask for, ms, and whether the menu still stands under it.
 */
async function heldShutter(page) {
  const came = await attached(page.locator('.door-wipe--shutter.door-wipe--closing'), 5000);
  await sleep(150);
  return {
    came,
    shut: (await doorShut(page)) ?? 0,
    lengths: await page.evaluate(leafLengths),
    under: (await page.locator('.menu').count()) === 1,
  };
}

/** What the log says of the shutter held (`heldShutter`). */
function shutterText({ came, shut, lengths, under }) {
  if (!came) {
    return '!! no shutter';
  }
  const over = under ? 'the menu' : '!! the page';
  const leaves = lengths.join(' + ');
  return `the shutter ${Math.round(shut * 100)} % shut over ${over}, its leaves ${leaves} ms`;
}

/** What the log says of the held press (`beat`, beatOf) and the shutter (`shutter`). */
function heldClickText(beat, shutter) {
  const [step, flare] = [beat.step, beat.flare].map((n) => n.toFixed(2));
  const hero = beat.stepped
    ? `the hero ${step} of its step to the menu, its lamp flared ${flare}`
    : `!! the hero not mid-step (${step}, flare ${flare})`;
  const held = `held ${HERO_BEAT_HOLD_MS} ms after „Bestenliste" was pressed`;
  return `${held}: ${hero}; ${shutterText(shutter)}`;
}

/**
 * „Bestenliste" pressed with the hero's clock held HERO_BEAT_HOLD_MS after it and the wipe's
 * beat kept back (holdWipeAt): menu-hero-click.png shows the hero half way through its step
 * toward the menu, its lamp flared; let on, the shutter held SHUTTER_SHOT_MS into its close
 * over the menu (menu-shutter.png); let go, the Bestenliste opens — or the run fails where the
 * hero did not step and flare, or no shutter of its own length came over the menu.
 */
async function heldClick(page) {
  await page.evaluate(holdHeroBeat, HERO_BEAT_HOLD_MS);
  await page.evaluate(holdWipeAt, { ms: SHUTTER_SHOT_MS, delay: SHUTTER.beat });
  await pressHistory(page);
  const stepped = await page.waitForFunction(midStep, null, { timeout: 5000 }).then(
    () => true,
    () => false,
  );
  await capture(page, 'menu-hero-click.png');
  const beat = beatOf(await heroOf(page), stepped);
  await page.evaluate(holdWipeAt, { ms: SHUTTER_SHOT_MS, delay: SHUTTER.close });
  const shutter = await heldShutter(page);
  await capture(page, 'menu-shutter.png');
  await page.evaluate(releaseWipe);
  await page.evaluate(releaseHeroBeat);
  console.log(`menu-shutter.png   ${heldClickText(beat, shutter)}`);
  if (!stepped || !shutter.came || !shutter.under || shutter.lengths[0] !== SHUTTER.close) {
    fail('menu-hero-click.png, menu-shutter.png: no step and flare, or no shutter over the menu');
  }
}

/** Click a button whose visible text contains `text`. */
async function clickText(page, text) {
  const button = page.locator('button', { hasText: text }).first();
  await button.waitFor({ state: 'visible', timeout: 10_000 });
  await button.click();
}

/**
 * The menu (client screens/Join.tsx): opens the panel behind the item `label` — „Einsatz
 * starten", „Beitreten", „Offene Runden" — and waits for it.
 */
async function openMenuPanel(page, label) {
  await page.locator('.menu-item', { hasText: label }).click();
  const panel = page.locator('.menu-panel');
  await panel.waitFor({ timeout: 10_000 });
  // It slides in: what follows reads it where it comes to rest.
  await panel.evaluate((el) =>
    Promise.all(el.getAnimations().map((slide) => slide.finished.catch(() => undefined))),
  );
}

/** Steps back out of the menu's panel with Esc, as a player does. */
async function closeMenuPanel(page) {
  await page.keyboard.press('Escape');
  await page.locator('.menu-panel').waitFor({ state: 'detached', timeout: 5000 });
}

/**
 * Types `name` as the page's profile name, which the panels that seat the pass carry at their
 * head (client screens/MenuPanels.tsx `NameField`, profileName.ts): „Beitreten" opened, the name
 * filled in, and the panel left by its „Zurück" — each by an event the page takes as no gesture,
 * so that the menu's sound still waits for the first key (`menuSoundAtFirstKey`). A panel the
 * menu came up on, an invite's, takes the name where it stands, and stays.
 */
async function typeName(page, name) {
  await page.locator('.menu-item').first().waitFor({ timeout: 10_000 });
  const open = (await page.locator('.menu-panel').count()) > 0;
  if (!open) {
    await page.locator('.menu-item', { hasText: 'Beitreten' }).dispatchEvent('click');
  }
  await page.locator('.menu-panel .menu-name-field').fill(name);
  if (!open) {
    await page.locator('.menu-panel .menu-back').dispatchEvent('click');
    await page.locator('.menu-panel').waitFor({ state: 'detached', timeout: 5000 });
  }
}

/** Opens a round of the mission whose card reads `title`: its card picked, „Runde eröffnen". */
async function openRound(page, title) {
  await openMenuPanel(page, 'Einsatz starten');
  await page.locator('.mission', { hasText: title }).first().click();
  await page.locator('.menu-panel button', { hasText: 'Runde eröffnen' }).click();
}

/** Joins room `code` by the menu's „Beitreten" — or watches it, `watch`. */
async function byCode(page, code, watch = false) {
  await openMenuPanel(page, 'Beitreten');
  await page.getByLabel('Raumcode').fill(code);
  const way = watch ? 'Zuschauen' : 'Beitreten';
  await page.locator('.join-with-code button', { hasText: way }).click();
}

/**
 * Listens in on one player's socket: the newest view the server sent it,
 * where its avatar last reported itself and where the drones awake fly, and
 * when it heard that. The walks below steer by these, so they depend neither
 * on the map's layout nor on how fast the page renders. On the audience's
 * socket it keeps the spectator view, which places every source before the
 * crew has come across it. It notes when each view of a run on came, for the
 * views line (`reportViews`).
 */
function eavesdrop(page) {
  // `sent`: the quick-chat lines and pings the page sent, in order; `heard`: the quick-chat
  // lines it was told of, as said.
  const seen = { view: null, pos: null, crew: {}, drones: {}, dronesAt: null, sent: [] };
  seen.viewsAt = [];
  seen.heard = [];
  page.on('websocket', (socket) => {
    if (!socket.url().endsWith('/ws')) {
      return;
    }
    socket.on('framereceived', ({ payload }) => {
      const msg = JSON.parse(String(payload));
      if (msg.kind === 'ping') seen.lastPing = msg;
      if (msg.kind === 'chat') {
        seen.heard.push({ playerId: msg.playerId, text: msg.text });
      }
      if (msg.kind === 'view' || msg.kind === 'spectator-view') {
        seen.view = msg.view;
        if (msg.view.phase === 'playing') {
          seen.viewsAt.push(Date.now());
        }
      }
      if (msg.kind === 'positions') {
        seen.crew = msg.players;
        seen.drones = msg.drones;
        seen.dronesAt = Date.now();
      }
    });
    socket.on('framesent', ({ payload }) => {
      const msg = JSON.parse(String(payload));
      if (msg.kind === 'pos') {
        seen.pos = { x: msg.x, y: msg.y };
      }
      if (msg.kind === 'chat' || msg.kind === 'ping') {
        seen.sent.push(msg);
      }
    });
  });
  return seen;
}

/** Where the avatar is, in tiles: its last report, or its spawn before it ever moved. */
function whereIs(seen) {
  const spawn = seen.view?.map?.yourSpawn;
  return seen.pos ?? (spawn === undefined ? null : { x: spawn.x + 0.5, y: spawn.y + 0.5 });
}

/** The tiles the map's furniture stands on, by key: solid for every step, as walls are. */
function furniture(map) {
  return new Set((map.decor ?? []).map((piece) => `${piece.x},${piece.y}`));
}

/**
 * Shortest walk over floor and open doors, round the furniture — and round
 * the tiles of `avoid` (keys), but onto `to` — as tiles from `from` to `to`;
 * null if none.
 */
function route(map, from, to, avoid = new Set()) {
  const key = (x, y) => `${x},${y}`;
  const closed = new Set(map.doors.filter((d) => !d.open).map((d) => key(d.x, d.y)));
  const solid = furniture(map);
  const walkable = (x, y) =>
    map.tiles[y]?.[x] === '.' &&
    !closed.has(key(x, y)) &&
    !solid.has(key(x, y)) &&
    (!avoid.has(key(x, y)) || (x === to.x && y === to.y));
  const cameFrom = new Map([[key(from.x, from.y), null]]);
  const queue = [from];
  for (let i = 0; i < queue.length; i++) {
    const at = queue[i];
    if (at.x === to.x && at.y === to.y) {
      const path = [];
      for (let step = at; step !== null; step = cameFrom.get(key(step.x, step.y))) {
        path.unshift(step);
      }
      return path;
    }
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const next = { x: at.x + dx, y: at.y + dy };
      if (walkable(next.x, next.y) && !cameFrom.has(key(next.x, next.y))) {
        cameFrom.set(key(next.x, next.y), at);
        queue.push(next);
      }
    }
  }
  return null;
}

/** The tile the avatar stands on. */
function tileOf(seen) {
  const at = whereIs(seen);
  return at === null ? null : { x: Math.floor(at.x), y: Math.floor(at.y) };
}

/**
 * Each floor tile's room on `map` ({ tiles, labels, doors }), by key: the floor no door cuts off,
 * shared out to the label nearest by walking — the first of two as near — as the clients dress
 * the rooms (client world/dress.ts) and core's tests count them.
 */
function roomsOf(map) {
  const doors = new Set(map.doors.map((door) => `${door.x},${door.y}`));
  const rooms = new Map();
  const queue = [];
  const claim = (x, y, room) => {
    const key = `${x},${y}`;
    if (map.tiles[y]?.[x] === '.' && !doors.has(key) && !rooms.has(key)) {
      rooms.set(key, room);
      queue.push({ x, y, room });
    }
  };
  map.labels.forEach((label) => claim(label.x, label.y, label.text));
  for (let i = 0; i < queue.length; i++) {
    const { x, y, room } = queue[i];
    for (const [dx, dy] of NEIGHBOURS) {
      claim(x + dx, y + dy, room);
    }
  }
  return rooms;
}

/** A tile's four neighbours, as steps: south, north, east, west. */
const NEIGHBOURS = [
  [0, 1],
  [0, -1],
  [1, 0],
  [-1, 0],
];

/**
 * How long each page's avatar has walked in the run, ms with its keys down,
 * and when the run came up: the walking share the log ends on.
 */
const walking = { since: null, ms: new Map() };

/** The walking share in the log: each player's walk against the time since the run came up. */
function reportWalking() {
  if (walking.since === null) {
    return;
  }
  const total = Date.now() - walking.since;
  const walks = [...walking.ms].map(
    ([page, ms]) => `${named.get(page)} ${seconds(ms)} (${Math.round((ms / total) * 100)} %)`,
  );
  console.log(`walking            ${walks.join(', ')} of the ${seconds(total)} since the start`);
}

/**
 * Steers the avatar onto a tile centre with short key presses, checking each
 * result. An emergency that locks the world meanwhile is weathered first.
 */
async function stepTo(page, seen, tx, ty) {
  for (let i = 0; i < 30; i++) {
    if (relayCrew.length > 0 && emergencyOn(seen)) {
      await weather();
    }
    const at = whereIs(seen);
    const dx = tx - at.x;
    const dy = ty - at.y;
    if (Math.abs(dx) < STEP_TOLERANCE && Math.abs(dy) < STEP_TOLERANCE) {
      return true;
    }
    const keys = [];
    if (Math.abs(dx) >= STEP_TOLERANCE) keys.push(dx > 0 ? 'd' : 'a');
    if (Math.abs(dy) >= STEP_TOLERANCE) keys.push(dy > 0 ? 's' : 'w');
    // Never more than a tile's worth at once, so a slow frame cannot carry it far off.
    const ms = Math.min(240, (Math.hypot(dx, dy) / SPEED) * 1000);
    for (const key of keys) await page.keyboard.down(key);
    await sleep(ms);
    for (const key of keys) await page.keyboard.up(key);
    walking.ms.set(page, (walking.ms.get(page) ?? 0) + ms);
    await sleep(140); // the avatar reports itself every 80 ms
  }
  return false;
}

/**
 * Walks `player` to and fro inside the tile it stands on for `ms`, then back
 * to the tile's centre. The lamp moves, so every moving frame works its light
 * out anew, as in play, where a lamp standing still reuses its last sight.
 * A fifth of a tile each way presses no plate on a tile next door, and stays
 * inside the radius that keeps the player present wherever it already was.
 */
async function pace(player, ms) {
  const home = tileOf(player.seen);
  if (home === null) {
    await sleep(ms);
    return;
  }
  const [x, y] = [home.x + 0.5, home.y + 0.5];
  const end = Date.now() + ms;
  for (let leg = 0; Date.now() < end; leg++) {
    await stepTo(player.page, player.seen, x + (leg % 2 === 0 ? 0.2 : -0.2), y);
  }
  await stepTo(player.page, player.seen, x, y);
}

/**
 * How long a step waits for a change the server made to reach a page, in
 * ms: a door opened after a solve, a plate or a key, a wire cut at the other
 * console — a moment later, on a slow machine a long one.
 */
const CATCH_UP_MS = 10_000;

/** The doors as `seen`'s page shows them, for a walk that found no way. */
function doorsSaid(seen) {
  const doors = (seen.view?.map?.doors ?? []).map(
    (d) => `${d.id} ${d.x},${d.y} ${d.open ? 'open' : 'shut'}`,
  );
  const whose = seen.view?.you?.name ?? 'the';
  return `doors as ${whose}'s page sees them: ${doors.join(', ') || 'none'}`;
}

/**
 * The way from where `seen`'s avatar stands to `target` (`route`, round
 * `avoid` where it can), once the page's map shows one: where none leads
 * there yet, it looks again every 100 ms for up to CATCH_UP_MS — a door
 * opened on the server may not have reached the page — and logs how long it
 * waited for the door. Null where no way comes.
 */
async function wayThere(seen, target, avoid = new Set()) {
  const since = Date.now();
  for (let looks = 0; ; looks++) {
    const from = tileOf(seen);
    const map = seen.view?.map;
    const path =
      from === null || map == null
        ? null
        : (route(map, from, target, avoid) ?? (avoid.size > 0 ? route(map, from, target) : null));
    const waited = Date.now() - since;
    if (path !== null && looks > 0) {
      console.log(
        `door               ${seen.view?.you?.name ?? 'the walker'} waited ${waited} ms for ` +
          `the door on the way to ${target.x},${target.y}`,
      );
    }
    if (path !== null || waited >= CATCH_UP_MS) {
      return path;
    }
    await sleep(100);
  }
}

/**
 * Waits until every page of `crew` shows the station the furthest of them shows (presence.mjs
 * `lagging`), for up to CATCH_UP_MS: a solve reaches the pages one after the other, on a slow
 * runner a while apart, and a step that plans its walks from a page still showing the station
 * before walks there — on CI (f8a38a1) Ben went back to the Notstrom-Kasten's console A
 * instead of the Signalkette's. Logs how long a page lagged; throws naming it where it never
 * caught up.
 */
async function viewsCaughtUp(crew) {
  const behind = () => lagging(crew.map((player) => player.seen.view)).map((i) => crew[i]);
  const late = behind().map((player) => player.name);
  if (late.length === 0) {
    return;
  }
  const since = Date.now();
  if (!(await until(() => behind().length === 0, CATCH_UP_MS))) {
    const at = crew.map((player) => `${player.name} ${player.seen.view?.currentPuzzleIndex}`);
    throw new Error(
      `${late.join(' and ')}'s view still lags the solve after ${seconds(CATCH_UP_MS)} ` +
        `(station index ${at.join(', ')})`,
    );
  }
  console.log(
    `catch-up           ${late.join(' and ')}'s view caught up with the solve ` +
      `${Date.now() - since} ms after the step`,
  );
}

/**
 * Walks the avatar to the tile before `target` on the way there, or leaves it
 * where it is when it already stands next to it — once a way leads there on
 * the page (`wayThere`). False when none does, with the doors as the page
 * shows them in the log, or when the avatar gets stuck.
 */
async function walkNear(page, seen, target) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const path = await wayThere(seen, target);
    if (path === null) {
      const from = tileOf(seen);
      console.log(
        `door               no way from ${from?.x},${from?.y} to ${target.x},${target.y} ` +
          `after ${seconds(CATCH_UP_MS)} — ${doorsSaid(seen)}`,
      );
      return false;
    }
    let arrived = true;
    for (const tile of path.slice(1, -1)) {
      if (!(await stepTo(page, seen, tile.x + 0.5, tile.y + 0.5))) {
        arrived = false;
        break;
      }
    }
    if (arrived) {
      return true;
    }
  }
  return false;
}

/** Polls `check` until it holds or `ms` have passed; whether it held in the end. */
async function until(check, ms) {
  const end = Date.now() + ms;
  while (!check() && Date.now() < end) {
    await sleep(100);
  }
  return check();
}

/**
 * E where `player` stands until `shows` holds (presence.mjs `pressUntilShown`): once the page's
 * view counts the player at `target` — the server writes that a stream tick and a round trip
 * after the avatar stops, a slow runner later — or 6 s have passed, up to 6 presses over 6 s,
 * an emergency on meanwhile weathered before each. A count that took a second or more, or
 * never came, gets a line in the log; where nothing comes up, the line says where the server
 * has the player and what it counts them at (`stateSaid`). Whether `shows` holds.
 *
 * @param {{ what: string, now: () => Promise<boolean>, within: (ms: number) => Promise<void> }}
 *   shows what E brings up as the log names it; whether it is up now; a wait of at most `ms`
 *   for it
 */
async function pressAt(player, target, shows) {
  const { page, seen, name } = player;
  const outcome = await pressUntilShown({
    counted: () => presentAt(seen.view, target),
    shown: shows.now,
    press: async () => {
      await weather();
      await page.keyboard.press('e');
    },
    waitShown: shows.within,
    sleep,
    now: Date.now,
  });
  const said = pressSaid(outcome, shows.what);
  if (said !== null) {
    const server = seen.crew?.[seen.view?.you?.id];
    const state = { name, view: seen.view, server, sent: seen.pos, target, now: Date.now() };
    const where = outcome.shown ? '' : ` — ${stateSaid(state)}`;
    console.log(`presence           ${name} at ${targetSaid(target)}: ${said}${where}`);
  }
  return outcome.shown;
}

/** What E brings up at each kind of target, as the log names it. */
const BROUGHT_UP = { station: 'the panel', source: 'the pages', note: 'the slip' };

/** Presses E at `target` until `locator` shows (`pressAt`); whether it does. */
async function interactUntil(player, locator, target) {
  return pressAt(player, target, {
    what: BROUGHT_UP[target.of],
    now: () => locator.isVisible(),
    within: (ms) => locator.waitFor({ state: 'visible', timeout: ms }).catch(() => undefined),
  });
}

/** Presses E at `target` until `done` holds on the views (`pressAt`); whether it does. */
async function pressUntil(player, target, what, done) {
  return pressAt(player, target, {
    what,
    now: async () => done(),
    within: (ms) => until(done, ms),
  });
}

/** How many presses E gets, for the errors of a step whose E opened nothing. */
const TRIES = `${PRESSES.tries} presses`;

/** Steps from where a player stands to `target` over floor and open doors; Infinity if none. */
function stepsTo(seen, target) {
  const from = tileOf(seen);
  const path = from === null ? null : route(seen.view.map, from, target);
  return path === null ? Infinity : path.length;
}

/**
 * Nobody has a role: as in the smoke script, whoever the draw put nearer the
 * armed station works it, and the other one reads.
 */
function operatorFirst(players) {
  const station = players[0].seen.view.map.stations.find((s) => s.status === 'armed');
  return station === undefined
    ? players
    : [...players].sort((a, b) => stepsTo(a.seen, station) - stepsTo(b.seen, station));
}

/** Whether a source gives pages this run: not one of a station out of service alone. */
const inService = (manual) => manual.outOfService !== true;

/**
 * The open manual object the crew has come across that a player can walk to soonest, one
 * covering the armed station first, one with pages before a wall chart — never one out of
 * service this run, which gives no page.
 */
function nearestManual(seen) {
  const map = seen.view.map;
  const from = tileOf(seen);
  const armed = map.stations.find((s) => s.status === 'armed')?.puzzleId;
  const options = map.manuals
    .filter((manual) => manual.known && manual.opened && inService(manual))
    .map((manual) => ({ manual, path: from === null ? null : route(map, from, manual) }))
    .filter((option) => option.path !== null)
    .sort(
      (a, b) =>
        Number(b.manual.puzzleIds.includes(armed)) - Number(a.manual.puzzleIds.includes(armed)) ||
        // One with pages to turn before a wall chart's one sheet (reading-page2.png).
        Number(a.manual.kind === 'chart') - Number(b.manual.kind === 'chart') ||
        a.path.length - b.path.length,
    );
  return options[0]?.manual ?? null;
}

/** Text of the first match, trimmed; null when nothing matches. */
async function textOf(locator) {
  return (await locator.count()) === 0 ? null : (await locator.first().innerText()).trim();
}

/** Book pages whose text runs past their foot: the pagination estimate fell short there. */
async function pagesRunningOver(page) {
  return page.evaluate(
    () =>
      [...document.querySelectorAll('.reading-modal .page-text')].filter(
        (text) => text.scrollHeight - text.clientHeight > 1,
      ).length,
  );
}

/**
 * reading-page2.png: one page turned — by a swipe across the pages, falling
 * back to the arrow key if the swipe did nothing — forwards unless the
 * source opened at its end. A wall chart has nothing to turn.
 */
async function capturePageTurn(page, overlay, who) {
  const where = overlay.locator('.book-where, .terminal-status');
  const before = await textOf(where);
  if (before === null) {
    skip('reading-page2.png', `${who} reads a wall chart, it has no pages`);
    return;
  }
  const forwards = !(await overlay.locator('.turn-next').isDisabled());
  if (!forwards && (await overlay.locator('.turn-back').isDisabled())) {
    skip('reading-page2.png', `"${before}" is the whole source, no page to turn either way`);
    return;
  }
  const box = await overlay.locator('.book-pages, .terminal-body').first().boundingBox();
  if (box !== null) {
    const y = box.y + box.height / 2;
    const [from, to] = forwards ? [0.75, 0.2] : [0.25, 0.8];
    await page.mouse.move(box.x + box.width * from, y);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * to, y, { steps: 6 });
    await page.mouse.up();
  }
  await sleep(450);
  let after = await textOf(where);
  let how = 'swiped';
  if (after === before) {
    await page.keyboard.press(forwards ? 'ArrowRight' : 'ArrowLeft');
    await sleep(450);
    after = await textOf(where);
    how = '!! the swipe did nothing, turned by key';
  }
  await capture(page, 'reading-page2.png');
  console.log(
    `reading-page2.png  ${who}: "${before}" → "${after}" ` +
      `(${after === before ? '!! did not turn' : how}), ` +
      `${await pagesRunningOver(page)} page(s) run over`,
  );
}

/**
 * reading.png: a player walks to a manual object, presses E and reads; then
 * turns a page. False when no manual object is in reach for this player.
 */
async function captureReading(page, seen, who) {
  const manual = nearestManual(seen);
  if (manual === null || !(await walkNear(page, seen, manual))) {
    return false;
  }
  const overlay = page.locator('.reading-modal');
  if (!(await interactUntil({ page, seen, name: who }, overlay, sourceTarget(manual)))) {
    throw new Error(`${who} stands at "${manual.id}", but no .reading-modal opened after ${TRIES}`);
  }
  await sleep(400); // past the page's fade-in
  await capture(page, 'reading.png');
  const shows = await textOf(overlay.locator('.book-where, .terminal-status'));
  const over = await sideways(page, '.reading-modal .panel');
  console.log(
    `reading.png        ${who}: "${manual.label}" (${manual.kind}), ${shows ?? 'one sheet'}, ` +
      `${await pagesRunningOver(page)} page(s) run over, ` +
      `panel ${over > 0 ? `!! +${over}px sideways` : 'fits sideways'}`,
  );
  await capturePageTurn(page, overlay, who);
  await page.keyboard.press('Escape');
  await overlay.waitFor({ state: 'hidden', timeout: 3000 });
  return true;
}

/**
 * In the page, before a sync station's presses: from now on it notes on its own clock when its
 * strip first shows station `index` done (`led-done`) and when its own press went down
 * (`window.__stripWatch`, pageclock.mjs `StripSeen`) — however late the walkthrough looks, and
 * whatever takes the strip's place by then: on a phone held sideways, the radio's banner takes
 * it over in the row a moment after a solve (client screens/Game.tsx `StageTop`). The watch
 * ends once the strip shows it done, its listeners after 20 s.
 */
function watchStrip(index) {
  const t0 = globalThis.performance.now();
  const seen = { done: null, pressed: null };
  globalThis.__stripWatch = seen;
  const press = (event) => {
    seen.pressed ??= event.timeStamp - t0;
  };
  const look = () => {
    const led = document.querySelector('.led-strip')?.children[index];
    if (seen.done === null && led?.classList.contains('led-done') === true) {
      seen.done = globalThis.performance.now() - t0;
      watch.disconnect();
    }
  };
  const watch = new globalThis.MutationObserver(look);
  watch.observe(document.body, { subtree: true, childList: true, attributeFilter: ['class'] });
  document.addEventListener('pointerdown', press, true);
  globalThis.setTimeout(() => {
    watch.disconnect();
    document.removeEventListener('pointerdown', press, true);
  }, 20_000);
  look();
}

/** What `page`'s strip watch noted (watchStrip) once it saw the station done, or after `ms`. */
async function stripSeen(page, ms) {
  await pageHolds(page, () => globalThis.__stripWatch?.done != null, ms);
  return page.evaluate(() => globalThis.__stripWatch ?? null);
}

/**
 * A sync station takes every press within its window: both players click
 * its button at the same moment, and the station has to solve — the run
 * moves on past it, and the LED strip moves on for both, as each page noted
 * it on its own clock (watchStrip); the rooms it lights, if any, come up.
 * Throws when it does not.
 */
async function pressTogether(players, station) {
  const [first] = players;
  const litBefore = first.seen.view.map.litRooms.length;
  const index = first.seen.view.currentPuzzleIndex;
  await Promise.all(players.map(({ page }) => page.evaluate(watchStrip, index)));
  await Promise.all(players.map(({ page }) => page.locator('.station-modal .big-button').click()));
  // The line that comes with the solve speaks a second after it: listen from the presses on.
  const listening = whenOn('audio', () => hearRadio(first, RADIO_LISTEN_MS));
  if (station.look !== 'lever') {
    await inGroup('devices', () => captureSolved(first, station));
  }
  const solved = await until(() => first.seen.view.currentPuzzleIndex > index, 5000);
  const seen = await Promise.all(players.map(({ page }) => stripSeen(page, 5000)));
  const strips = stripVerdict(players.map(({ name }, i) => ({ name, seen: seen[i] })));
  if (!solved || strips.stuck.length > 0) {
    const why = [
      ...(solved ? [] : ['the run did not move on']),
      ...(strips.stuck.length === 0 ? [] : [`the LED strip stood still (${strips.text})`]),
    ];
    // The radio still listens on: once this throw has closed the browser its page is gone, and
    // that error, left unheard, would end the process before the summary could name this one.
    listening?.catch((error) => console.log(`radio voice        stopped: ${firstLine(error)}`));
    throw new Error(`both pressed "${station.title}", but it did not solve: ${why.join(', ')}`);
  }
  console.log(
    `sync               ${players.map(({ name }) => name).join(' and ')} pressed ` +
      `"${station.title}" together: solved, ` +
      `${first.seen.view.map.litRooms.join(', ') || 'no room'} lit; the strip showed it done, ` +
      `on each page's clock: ${strips.text}`,
  );
  return { listening, lit: first.seen.view.map.litRooms.slice(litBefore) };
}

/** How long after a solve a device closes itself, as puzzles/Device.tsx says (SOLVED_CLOSE_MS). */
const SOLVED_CLOSE_MS = 500;

/**
 * device-solved.png as the run takes it: whether a shot landed while the
 * device still showed solved, and when those that landed after its close did,
 * ms after it showed solved. The first sync station the run solves is shot; a
 * late shot is taken again at the next one, and one late there too is skipped.
 */
const solvedShot = { taken: false, late: [] };

/** Whether device-solved.png is still to be shot: none in time yet, no second chance spent. */
function shootingSolved() {
  return !solvedShot.taken && solvedShot.late.length < 2;
}

/**
 * Counts the shot of a solved device, `shot` ms after it showed solved (null
 * where none was taken): in time before its close; after it, late — and the
 * second late one is skipped at once.
 */
function noteShot(shot) {
  if (shot === null) {
    return;
  }
  if (shot < SOLVED_CLOSE_MS) {
    solvedShot.taken = true;
  } else {
    solvedShot.late.push(shot);
    if (solvedShot.late.length === 2) {
      skipLateShot();
    }
  }
}

/** Logs device-solved.png as skipped: its shots landed after the device's close, at these times. */
function skipLateShot() {
  const times = solvedShot.late.map((ms) => `${ms} ms`).join(', ');
  skip('device-solved.png', `the solved-device shot landed late under load (${times})`);
}

/**
 * What a solved device shows at its shot: the status strip's LEDs gone green
 * so far, and any overlay lying over the device — nothing may cover it, its
 * own sweep is the solve's whole show.
 */
function solvedLook(page) {
  return page.evaluate(() => {
    const view = document.defaultView;
    const device = document.querySelector('.station-modal .device--solved');
    const strip = [...document.querySelectorAll('.station-modal .device-strip-led')];
    const green = (led) => {
      const [r, g] = (view.getComputedStyle(led).backgroundColor.match(/\d+/g) ?? []).map(Number);
      return g > 150 && g > r;
    };
    const box = device?.getBoundingClientRect();
    const over = (el) => {
      const r = el.getBoundingClientRect();
      const meets = box !== undefined && r.left < box.right && r.right > box.left;
      return meets && r.top < box.bottom && r.bottom > box.top;
    };
    const covers = [...document.querySelectorAll('.overlay')]
      .filter((el) => over(el) && Number(view.getComputedStyle(el).opacity) > 0.05)
      .map((el) => el.getAttribute('class'));
    return { lit: strip.filter(green).length, all: strip.length, covers };
  });
}

/**
 * A sync station right after the crew's presses: it has to show solved — its
 * status strip sweeping green along the bezel's foot, its plate dimmed — with
 * nothing over it, and close itself SOLVED_CLOSE_MS later. The first one the
 * run solves is shot as it sweeps (device-solved.png), the next one again
 * where that shot landed after the close (noteShot). Fails where it never
 * shows solved, is gone before it is looked at, lies covered, or does not
 * close itself.
 */
async function captureSolved(player, station) {
  const solved = player.page.locator('.station-modal .device--solved');
  const since = Date.now();
  if (!(await attached(solved, 3000))) {
    console.log(`device-solved      !! "${station.title}" never showed solved for ${player.name}`);
    fail(`device-solved: "${station.title}" never showed solved`);
    return;
  }
  const seen = Date.now();
  await sleep(120); // the sweep under way along the strip
  const look = await solvedLook(player.page);
  const looked = Date.now() - seen;
  const shooting = shootingSolved();
  if (shooting) {
    await capture(player.page, 'device-solved.png');
  }
  const shot = shooting ? Date.now() - seen : null;
  const gone = await solved.waitFor({ state: 'detached', timeout: SOLVED_CLOSE_MS + 1500 }).then(
    () => Date.now() - seen,
    () => null,
  );
  noteShot(shot);
  const timing = { since: seen - since, looked, shot, gone };
  reportSolved(`${player.name}: "${station.title}"`, look, timing);
}

/**
 * A solved sync station in the log — when it showed solved after the presses,
 * when it was looked at and shot, what lay over it, when it closed itself —
 * and in the failures where it was gone before it was looked at, covered, or
 * never closed itself. A shot after its close is no failure (noteShot).
 */
function reportSolved(what, look, { since, looked, shot, gone }) {
  const late = shot !== null && shot >= SOLVED_CLOSE_MS;
  const lateSaid = late ? ' (late: after its close)' : '';
  const shotSaid = shot === null ? '' : `, shot ${shot} ms${lateSaid}`;
  const covered = look.covers.length > 0;
  const strip = `${look.lit} of ${look.all} strip LEDs green`;
  console.log(
    `${shot === null ? 'device-solved     ' : 'device-solved.png '} ${what} solved ${since} ms ` +
      `after the presses, looked at ${looked} ms into it${shotSaid} — ${strip}, ` +
      `${covered ? `!! under ${look.covers.join(', ')}` : 'nothing over it'}; ` +
      (gone === null ? '!! it stayed open' : `it closed itself after ${gone} ms`),
  );
  const why = [
    ...(look.all === 0 ? ['was gone before it was looked at'] : []),
    ...(covered ? ['lay covered'] : []),
    ...(gone === null ? ['stayed open'] : []),
  ];
  if (why.length > 0) {
    fail(`device-solved: ${what} ${why.join(', ')}`);
  }
}

/**
 * station-both.png: while the operator keeps the station open, the reader
 * walks up as well and presses E — the panel has to show for both of them.
 * At a sync station both then press it together — at a main switch with a
 * window after the operator's lone pull, its ring and both pages' count
 * (captureLeverRing). Then the reader leaves it and walks back to where it
 * stood.
 */
async function captureBothAtStation(reader, operator, station, sync) {
  const back = tileOf(reader.seen);
  if (!(await walkNear(reader.page, reader.seen, station))) {
    if (sync) {
      throw new Error(`${reader.name} has no way to the sync station "${station.title}"`);
    }
    const why = `${reader.name} has no way to "${station.puzzleId}"`;
    await inGroup('devices', () => skip('station-both.png', why));
    return;
  }
  const readerSees = await interactUntil(
    reader,
    reader.page.locator('.station-modal'),
    consoleTarget(station),
  );
  const operatorSees = await operator.page.locator('.station-modal').isVisible();
  await sleep(400); // past the panel's fade-in
  const missing = [
    ...(readerSees ? [] : [reader.name]),
    ...(operatorSees ? [] : [operator.name]),
  ];
  await inGroup('devices', () => shootBothAtStation(reader, operator, station, missing));
  if (sync) {
    await pressBoth(reader, operator, station, missing);
  }
  // Whatever E opened instead of the panel locks the avatar too.
  await escapeWorld(reader.page);
  await sleep(300);
  const returned = back !== null && (await walkNear(reader.page, reader.seen, back));
  console.log(
    `station-both       ${reader.name}: ` +
      (returned ? `back near ${back.x},${back.y}` : '!! could not walk back'),
  );
}

/** station-both.png on the reader's page, and whether the panel showed for both (`missing`). */
async function shootBothAtStation(reader, operator, station, missing) {
  await capture(reader.page, 'station-both.png');
  console.log(
    `station-both.png   ${reader.name} joins ${operator.name} at "${station.title}": ` +
      (missing.length === 0
        ? 'panel up for both'
        : `!! no .station-modal for ${missing.join(' and ')}`),
  );
}

/**
 * Both press the sync station `station` together — at a main switch with a window after the
 * operator's lone pull, its ring and both pages' count (captureLeverRing) — and the room it lights
 * comes up alive, its line spoken. Throws where one of them (`missing`) has no panel to press.
 */
async function pressBoth(reader, operator, station, missing) {
  if (missing.length > 0) {
    const who = missing.join(' and ');
    throw new Error(`"${station.title}" wants both presses, but ${who} has no panel`);
  }
  if (station.look === 'lever') {
    await inGroup('devices', () => captureLeverRing(operator, [operator, reader]));
  }
  const solved = await pressTogether([operator, reader], station);
  await inGroup('audio', () => soundAfterTheSync([operator, reader], station, solved));
}

/**
 * After a sync station `players` pressed (`solved`, from pressTogether): the bed of the room it
 * lit alive, its line spoken by its recording, and what each page keeps decoded.
 */
async function soundAfterTheSync(players, station, solved) {
  const [operator] = players;
  await bedAlive(operator, solved.lit, `after "${station.title}"`);
  await checkRadioVoice(operator, solved.listening, `"${station.title}"`);
  await audioKept(players, 'at the first station');
}

/**
 * One step from where `player` stands into its room — north, east, south or
 * west, the first that is floor — as a player does first, which brings more
 * of the room into sight. The player stays there.
 */
async function stepIntoRoom(player) {
  const home = tileOf(player.seen);
  const map = player.seen.view.map;
  const solid = furniture(map);
  const step = [
    [0, -1],
    [1, 0],
    [0, 1],
    [-1, 0],
  ].find(
    ([dx, dy]) =>
      home !== null &&
      map.tiles[home.y + dy]?.[home.x + dx] === '.' &&
      !solid.has(`${home.x + dx},${home.y + dy}`),
  );
  if (home === null || step === undefined) {
    return;
  }
  await stepTo(player.page, player.seen, home.x + step[0] + 0.5, home.y + step[1] + 0.5);
}

/**
 * The floor of the room round `from`, as tiles: every floor tile reachable
 * without crossing a door, open or not — the room the power lights whole.
 */
function roomFloorOf(map, from) {
  const key = (x, y) => `${x},${y}`;
  const doors = new Set(map.doors.map((d) => key(d.x, d.y)));
  const inside = (x, y) => map.tiles[y]?.[x] === '.' && !doors.has(key(x, y));
  if (!inside(from.x, from.y)) {
    return [];
  }
  const seen = new Set([key(from.x, from.y)]);
  const room = [{ x: from.x, y: from.y }];
  for (let i = 0; i < room.length; i++) {
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const next = { x: room[i].x + dx, y: room[i].y + dy };
      if (inside(next.x, next.y) && !seen.has(key(next.x, next.y))) {
        seen.add(key(next.x, next.y));
        room.push(next);
      }
    }
  }
  return room;
}

/**
 * How bright the floor of a room comes out on a traced page's world canvas: the
 * mean luma, 0 to 255, of a few pixels at the middle of each of its tiles on
 * the canvas — mapped by the camera the page reports — and how many tiles
 * that was; a mean of null where none of them is on the canvas.
 */
async function roomBrightness(page, tiles) {
  return page.evaluate((spots) => {
    const camera = globalThis.__escapelab?.camera;
    const canvas = document.querySelector('.world-canvas');
    const g = canvas?.getContext('2d');
    if (camera === undefined || g == null) {
      return { mean: null, tiles: 0 };
    }
    const { width: w, height: h } = canvas;
    let sum = 0;
    let pixels = 0;
    let counted = 0;
    for (const { x, y } of spots) {
      const px = Math.round(w / 2 + (x + 0.5 - camera.x) * camera.scale);
      const py = Math.round(h / 2 + (y + 0.5 - camera.y) * camera.scale);
      if (px < 3 || py < 3 || px > w - 4 || py > h - 4) {
        continue;
      }
      counted += 1;
      const data = g.getImageData(px - 2, py - 2, 5, 5).data;
      for (let i = 0; i < data.length; i += 4) {
        sum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
        pixels += 1;
      }
    }
    return { mean: pixels === 0 ? null : sum / pixels, tiles: counted };
  }, tiles);
}

/** The floor of a lit room comes out at least this bright with the power on, mean luma 0–255. */
const ROOM_LIT_LUMA = 45;
/** A room left in the dark comes out at most this bright. */
const ROOM_DARK_LUMA = 20;

/**
 * With the power on the host's own room is lit whole and warm, and the
 * Serverraum and the Labor — rooms of its map it is not in — stay dark: each
 * by the brightness of its floor on the host's canvas. Fails where one is
 * not; a room of these the map lacks, or the canvas does not show, is left
 * out of the check with a word.
 */
async function checkPowerRooms(host) {
  const map = host.seen.view.map;
  const own = roomFloorOf(map, tileOf(host.seen));
  const named = (text) => map.labels.find((label) => label.text === text);
  // The furniture's tiles show its sprites, not the floor: only bare floor is measured.
  const solid = furniture(map);
  const bare = (floor) => floor.filter((tile) => !solid.has(`${tile.x},${tile.y}`));
  const rooms = [
    { name: 'own room', floor: bare(own), lit: true },
    ...['SERVERRAUM', 'LABOR'].map((text) => {
      const label = named(text);
      const floor = label === undefined ? [] : bare(roomFloorOf(map, label));
      return { name: text, floor, lit: false };
    }),
  ];
  const said = [];
  for (const room of rooms) {
    const { mean, tiles } = await roomBrightness(host.page, room.floor);
    if (mean === null) {
      said.push(`${room.name} not on the canvas`);
      continue;
    }
    const ok = room.lit ? mean >= ROOM_LIT_LUMA : mean <= ROOM_DARK_LUMA;
    const luma = mean.toFixed(0);
    said.push(`${room.name} ${room.lit ? 'lit' : 'dark'} ${ok ? '' : '!! '}${luma} (${tiles} tiles)`);
    if (!ok) {
      const should = room.lit ? `be lit (≥ ${ROOM_LIT_LUMA})` : `be dark (≤ ${ROOM_DARK_LUMA})`;
      fail(`cold-open.png: the ${room.name} comes out at luma ${luma} with the power on — should ${should}`);
    }
  }
  return said.join(', ');
}

/**
 * cold-open.png: a mission with an intro opens with the power on, and a
 * player who has skipped its opening walks the lit lab — NORMALBETRIEB where
 * the clock will be, the room the player stands in lit whole and warm, the
 * rest of the lab dark. The host's window grows to COLD_OPEN; the host steps
 * into its room, and the host's frames meanwhile are the sample of the lit
 * scene, while the guest still watches the opening. Fails unless the shot
 * shows the host's own room lit and the Serverraum and the Labor dark
 * (`checkPowerRooms`); throws when NORMALBETRIEB never shows or the lights
 * are out before the shot.
 */
async function captureColdOpen(host) {
  if (!(await attached(host.page.locator('.stage-clock .power-status'), 5000))) {
    throw new Error('the run opened with the power on, but no NORMALBETRIEB shows');
  }
  await host.page.setViewportSize(COLD_OPEN);
  await sleep(250);
  // A second look paces where the step ended: one more step could leave the host's room.
  await frameWindow(host.page, 'in the lit lab, the power still on', () => stepIntoRoom(host), {
    again: (ms) => pace(host, ms),
  });
  if (host.seen.view.lights.out) {
    throw new Error('the lights went out before cold-open.png');
  }
  await capture(host.page, 'cold-open.png');
  const status = await textOf(host.page.locator('.stage-clock .power-status'));
  const room = await textOf(host.page.locator('.stage-goal--power .stage-sub'));
  const rooms = await checkPowerRooms(host);
  const found =
    host.seen.view.map.manuals.filter((m) => m.found).map((m) => m.kind).join(', ') || 'none';
  console.log(
    `cold-open.png      ${host.name} @ ${COLD_OPEN.width}x${COLD_OPEN.height}: "${status}", ` +
      `"${room}"; ${rooms}; sources found: ${found}`,
  );
  const lit = 'in the lit lab, the power still on';
  await keySceneAtTwo(host, lit, () => pace(host, SAMPLE_MS), 'cold-open-dpr2.png');
  await host.page.setViewportSize(SIZES[0]);
}

/** The run's opening as a traced page has it (client world/intro/useIntro.ts); null for none. */
function introOf(page) {
  return page.evaluate(() => globalThis.__escapelab?.intro ?? null);
}

/** Where a traced page's camera looks, tiles; null without one. */
function cameraOf(page) {
  return page.evaluate(() => {
    const camera = globalThis.__escapelab?.camera;
    return camera === undefined ? null : { x: camera.x, y: camera.y };
  });
}

/** The black bars of the opening's shot standing in `page`'s picture. */
function barsIn(page) {
  return page.locator('.intro-bar:not(.intro-bar--out)').count();
}

/**
 * How much of the HUD a traced page shows: the most of the objective bar, the crew's strip and
 * the control cluster by their opacity (`page`), and of what the canvas draws of it, the
 * minimap and the marks (`canvas`, the opening's probe; null without an opening).
 */
function hudOf(page) {
  return page.evaluate(() => {
    const shown = ['.stage-top', '.hud', '.world-controls'].flatMap((selector) => {
      const element = document.querySelector(selector);
      return element === null ? [] : [Number(globalThis.getComputedStyle(element).opacity)];
    });
    const intro = globalThis.__escapelab?.intro;
    return { page: Math.max(0, ...shown), canvas: intro?.phase == null ? null : intro.hud };
  });
}

/** Whether `hud` (from hudOf) shows nothing of the HUD. */
const hudOut = (hud) => hud.page < 0.01 && (hud.canvas ?? 0) === 0;

/** How long after the title has gone hudReturn looks for the clock's flash, ms. */
const FLASH_LOOK_MS = 1200;

/**
 * Waits in a traced page for what the opening holds over its world to go — the title, or for
 * `card`, a mission's name card — then for the HUD to come back whole: how much of the objective
 * bar showed as it went (`atGone`), how long it took to come back (`ms`), whether the clock's
 * digits flashed as it came (looked for up to FLASH_LOOK_MS on) and whether a radio line stood
 * on the bar while the HUD was out. Null where it never came back within `limit` ms.
 */
function hudReturn(page, card = false, limit = 8000) {
  return page.evaluate(
    ([nameCard, most, look]) =>
      new Promise((resolve) => {
        const start = globalThis.performance.now();
        const top = () => {
          const bar = document.querySelector('.stage-top');
          return bar === null ? 0 : Number(globalThis.getComputedStyle(bar).opacity);
        };
        const seen = { gone: null, atGone: null, whole: null, flashed: false, banner: false };
        const step = () => {
          const now = globalThis.performance.now();
          const over = nameCard
            ? document.querySelector('.intro-card') === null
            : (globalThis.__escapelab?.intro?.title ?? 0) === 0;
          if (seen.gone === null && over) {
            seen.gone = now;
            seen.atGone = top();
          }
          seen.banner ||= top() < 0.01 && document.querySelector('.radio-banner') !== null;
          if (seen.gone !== null) {
            seen.flashed ||= document.querySelector('.countdown--start') !== null;
            seen.whole ??= top() >= 0.99 ? now : null;
            if (seen.whole !== null && (seen.flashed || nameCard || now - seen.gone > look)) {
              const { atGone, flashed, banner } = seen;
              resolve({ atGone, ms: Math.round(seen.whole - seen.gone), flashed, banner });
              return;
            }
          }
          if (now - start > most) {
            resolve(null);
            return;
          }
          globalThis.requestAnimationFrame(step);
        };
        step();
      }),
    [card, limit, FLASH_LOOK_MS],
  );
}

/**
 * intro-card.png: a run opens on the location card, on black — the plant, and for a mission
 * with an intro its wing and the shift with its time; a mission without one names itself
 * there. The card stands 1.5 s (2.5 s without an intro): waited for from before the run starts
 * and shot as soon as it is up whole, the HUD out under it; a mission's name card lets the HUD
 * come back as it goes. Fails where none comes up, or the HUD shows under it or stays away.
 */
async function captureIntroCard(player) {
  const up = await player.page
    .waitForFunction(
      () => {
        const card = document.querySelector('.intro-card');
        return card !== null && Number(globalThis.getComputedStyle(card).opacity) > 0.9;
      },
      null,
      { timeout: START_MS + 2500 },
    )
    .then(
      () => true,
      () => false,
    );
  if (!up) {
    console.log('intro-card.png     !! no location card came up as the run started');
    fail('intro-card.png: no location card as the run started');
    return;
  }
  await capture(player.page, 'intro-card.png');
  const hud = await hudOf(player.page);
  const lines = await player.page.locator('.intro-card p, .intro-card h1').allInnerTexts();
  const named = (await player.page.locator('.intro-card .intro-name').count()) > 0;
  const back = named ? await hudReturn(player.page, true) : undefined;
  const after =
    back === undefined
      ? ''
      : back === null
        ? '; !! the HUD never came back after it'
        : `; the HUD back over ${back.ms} ms once the card had gone`;
  console.log(
    `intro-card.png     ${player.name}: ${lines.join(' / ')}; ` +
      `${hudOut(hud) ? 'the HUD out' : `!! the HUD showing (${hud.page}, ${hud.canvas})`}${after}`,
  );
  if (!hudOut(hud) || back === null) {
    fail(`intro-card.png: the HUD at ${hud.page} under the card, back ${back?.ms ?? 'never'}`);
  }
}

/**
 * intro-pan.png: the opening's shot once the lab has faded in, its power on, and the
 * loudspeakers' first line stands subtitled in the lower bar between the two black bars, the
 * skip beside it, nobody of the crew skipped yet. The camera runs from the reactor end towards
 * the spawn meanwhile; the host's frames over the shot are sampled for information, gating
 * nothing. Fails where the bars, the subtitle, the skip or the camera's run are missing.
 */
async function captureIntroShot(player) {
  const subtitle = player.page.locator('.intro-subtitle');
  const said = await attached(subtitle, 8000);
  await capture(player.page, 'intro-pan.png');
  const line = said ? await textOf(subtitle) : null;
  const hint = await textOf(player.page.locator('.intro-skip'));
  const bars = await barsIn(player.page);
  const from = await cameraOf(player.page);
  await frameWindow(player.page, 'over the opening’s shot', () => sleep(SAMPLE_MS), {
    gating: false,
  });
  const to = await cameraOf(player.page);
  const intro = await introOf(player.page);
  const ran = from === null || to === null ? 0 : Math.hypot(to.x - from.x, to.y - from.y);
  console.log(
    `intro-pan.png      ${player.name}: ${bars} bars, „${line ?? '!! no subtitle'}", ` +
      `„${hint ?? '!! no skip'}"; the camera ran ${ran.toFixed(2)} tiles in ` +
      `${SAMPLE_MS / 1000} s; ${intro?.pa?.played ?? 0} line(s) over the loudspeakers so far, ` +
      `music ${intro?.cue?.playing ? 'playing' : 'none'}`,
  );
  const fine = bars === 2 && line !== null && hint === 'Überspringen · Leertaste (0/2)';
  if (!fine || intro?.phase !== 'shot' || !(ran > 0.05)) {
    fail(`intro-pan.png: ${bars} bars, subtitle ${line !== null}, „${hint}", ran ${ran} tiles`);
  }
}

/**
 * intro-skip.png: the host skips the opening with Space — the bars leave its picture, the lit
 * lab is its to walk — and the guest's lower bar counts it, „(1/2)". Fails where the count
 * does not come or the host's opening is not cut.
 */
async function captureIntroSkip(host, guest) {
  await host.page.keyboard.press('Space');
  const counted = await attached(guest.page.locator('.intro-skip', { hasText: '(1/2)' }), 5000);
  await capture(guest.page, 'intro-skip.png');
  const hint = await textOf(guest.page.locator('.intro-skip'));
  await sleep(500); // the host's bars leave over 0.4 s
  const intro = await introOf(host.page);
  const bars = await barsIn(host.page);
  console.log(
    `intro-skip.png     ${host.name} skipped with Space (${intro?.phase}, ${bars} bars left), ` +
      `${guest.name}'s lower bar: „${hint ?? '!! nothing'}"; the lights ` +
      (host.seen.view.lights.out ? '!! went out' : 'still on'),
  );
  if (!counted || intro?.skipped !== true || bars !== 0 || host.seen.view.lights.out) {
    fail(`intro-skip.png: counted ${counted}, ${host.name} ${intro?.phase} with ${bars} bars`);
  }
}

/** Whether `box`, a locator's bounding box, lies whole inside a window `size` big. */
function insideWindow(box, size) {
  return (
    box !== null &&
    box.x >= 0 &&
    box.y >= 0 &&
    box.x + box.width <= size.width + 0.5 &&
    box.y + box.height <= size.height + 0.5
  );
}

/**
 * intro-phone-932.png: the opening's shot on the guest's phone, turned sideways as a large phone
 * is (SIZES[4]) while the shot still plays there — the host has skipped, the guest not: its two
 * bars, the skip line and a subtitle on now whole inside the window, nothing of the HUD. The run
 * fails where it is not so. The phone goes back to how it was held.
 */
async function captureOpeningLarge(player) {
  const { page, name } = player;
  const held = page.viewportSize();
  const size = SIZES[4];
  await page.setViewportSize({ width: size.width, height: size.height });
  await sleep(500);
  const bars = await barsIn(page);
  const skip = insideWindow(await page.locator('.intro-skip').boundingBox(), size);
  const subtitle = page.locator('.intro-subtitle');
  const said = (await subtitle.count()) === 0 || insideWindow(await subtitle.boundingBox(), size);
  const hud = await hudOf(page);
  await capture(page, `intro-${size.name}.png`);
  await page.setViewportSize(held);
  await sleep(300);
  const checks = [
    [bars !== 2, `${bars} bars`],
    [!skip, 'the skip line cut off'],
    [!said, 'the subtitle cut off'],
    [!hudOut(hud), `the HUD showing (${hud.page})`],
  ];
  const wrong = checks.filter(([bad]) => bad).map(([, what]) => what);
  const verdict = wrong.length === 0 ? 'the skip line and any subtitle in view, the HUD out' : '';
  console.log(
    `intro-${size.name}.png ${name} @ ${size.width}x${size.height}: ${bars} bars; ` +
      (wrong.length === 0 ? verdict : `!! ${wrong.join(', ')}`),
  );
  if (wrong.length > 0) {
    fail(`intro-${size.name}.png: ${wrong.join(', ')}`);
  }
}

/**
 * Shoots `player`'s title as `name` once it has landed: what it said, the bars beside it and
 * how much of the HUD showed under it.
 */
async function titleShot(player, name) {
  const title = player.page.locator('.intro-title');
  const up = await attached(title, 6000);
  if (up) {
    await sleep(250); // past its landing
    await capture(player.page, name);
  }
  const hud = await hudOf(player.page);
  return { up, text: up ? await textOf(title) : null, bars: await barsIn(player.page), hud };
}

/** The log's words for the HUD under a title shot (titleShot). */
const hudUnder = (shot) =>
  hudOut(shot.hud) ? 'the HUD out' : `!! the HUD showing (${shot.hud.page}, ${shot.hud.canvas})`;

/**
 * intro-title.png, intro-title-phone.png: the guest presses the opening away too, and with the
 * whole crew done the lights go out at once — on the guest's phone the shot cuts to its spawn
 * and the mission's title lands on the dark frame between the bars; on the host's window, the
 * host having skipped, it lands at the bang after the lights' flicker. Neither shows anything of
 * the HUD under its title; on the host's window it comes back once the title has gone, over
 * 0.3 s, the clock's digits flashing as it comes and mission control waiting for it. Fails where
 * a title does not come, the HUD shows under one or stays away, the guest's beat stands without
 * its bars, or the lights waited for the intro's end.
 */
async function captureIntroTitle(host, guest) {
  const pressed = Date.now();
  // A press, not a touch: the phone's first touch in a run takes its page fullscreen, as on a
  // phone, and the walkthrough resizes that window later on.
  await guest.page.locator('.intro').click();
  const [phone, desk] = await Promise.all([
    titleShot(guest, 'intro-title-phone.png'),
    titleShot(host, 'intro-title.png'),
  ]);
  const back = await hudReturn(host.page);
  const { lights, startedAt, intro } = host.seen.view;
  const outIn = lights.outAt === null ? null : lights.outAt - startedAt;
  const early = outIn !== null && lights.outAt >= pressed - 50 && outIn < intro.lightsSec * 1000;
  console.log(
    `intro-title.png    ${host.name}: „${desk.text ?? '!! no title'}" at the bang, ` +
      `${hudUnder(desk)}; intro-title-phone.png ${guest.name}: „${phone.text ?? '!! no title'}" ` +
      `between ${phone.bars} bars, ${hudUnder(phone)}; the lights went out ` +
      `${outIn === null ? '!! never' : seconds(outIn)} into the run as ${guest.name} pressed, ` +
      `the intro's own end at ${intro.lightsSec} s`,
  );
  const returned =
    back === null
      ? '!! never came back'
      : `came back over ${back.ms} ms once the title had gone (${back.atGone} of it then), ` +
        `${back.flashed ? 'the clock flashing' : '!! no flash on the clock'}, ` +
        `${back.banner ? '!! a radio line up while it was out' : 'mission control waiting for it'}`;
  console.log(`hud                ${host.name}'s HUD ${returned}`);
  // The fade may have begun in the frame the title went in: all but out then, not yet back.
  const hudFine = back !== null && back.atGone < 0.25 && back.flashed && !back.banner;
  if (!desk.up || !phone.up || phone.bars !== 2 || !early) {
    const said = `${host.name} ${desk.up}, ${guest.name} ${phone.up} with ${phone.bars} bars`;
    fail(`intro titles: ${said}`);
  }
  if (!hudOut(desk.hud) || !hudOut(phone.hud) || !hudFine) {
    fail(`intro titles: the HUD ${hudUnder(desk)} / ${hudUnder(phone)}, then ${returned}`);
  }
}

/** The light probe of a traced page (client world/gl/path.ts), or null where it has none. */
function lightOf(page) {
  return page.evaluate(() => {
    const light = globalThis.__escapelab?.light;
    return light === undefined
      ? null
      : { path: light.path, renderer: light.renderer, reason: light.reason };
  });
}

/** Resolves after `count` more animation frames of `page`: the world has drawn as many. */
function framesOf(page, count) {
  return page.evaluate(
    (n) =>
      new Promise((resolve) => {
        let left = n;
        const next = () => (--left <= 0 ? resolve() : globalThis.requestAnimationFrame(next));
        globalThis.requestAnimationFrame(next);
      }),
    count,
  );
}

/** Takes the light of `page` the way `path` says ('gl', 'canvas'), or back (null); waits it out. */
async function lightThrough(page, path) {
  await page.evaluate((way) => globalThis.__escapelab?.light?.use(way), path);
  await framesOf(page, 3);
}

/** The mean luma of `page`'s world canvas as its light probe reads it, 0–255; null without one. */
function canvasLuma(page) {
  return page.evaluate(() => globalThis.__escapelab?.light?.luma() ?? null);
}

/**
 * Logs which way the world's light takes on `player`'s page and why. Fails
 * the run where SHOTS_WEBGL asked for the light layer and it does not draw,
 * or where SHOTS_SOFTWARE_GL renders in software and it does.
 */
async function checkLight({ name, page }) {
  const light = await lightOf(page);
  const said = light === null ? '!! no light probe' : `${light.path} (${light.reason})`;
  console.log(`light              ${name}: ${said}, renderer ${light?.renderer ?? 'none'}`);
  if (WEBGL && light?.path !== 'gl') {
    const way = light?.path ?? 'no way';
    fail(`SHOTS_WEBGL asked for the light layer, but ${name}'s light takes ${way}`);
  } else if (SOFTWARE_GL && !WEBGL && light?.path !== 'canvas') {
    fail(`a software renderer keeps the Canvas pass, but ${name}'s light takes ${light?.path}`);
  }
}

/**
 * Under SHOTS_WEBGL, the moment about to be shot both ways on `page`: its
 * world's mean luma on the light layer and on the Canvas pass, which may lie
 * at most LUMA_TOLERANCE apart; `shot` taken on the layer, then the light
 * left on the Canvas pass for the shot the caller takes. Returns what takes
 * the light back to the layer. Without SHOTS_WEBGL, nothing.
 */
async function lightPair(page, shot) {
  if (!WEBGL) {
    return async () => undefined;
  }
  const light = await lightOf(page);
  if (light?.path !== 'gl') {
    console.log(`${shot.padEnd(18)} !! the light takes ${light?.path ?? 'no way'}, not the layer`);
    fail(`${shot}: the light probe reports ${light?.path ?? 'nothing'}, not gl`);
    return async () => undefined;
  }
  const onLayer = await canvasLuma(page);
  await lightThrough(page, 'canvas');
  const onCanvas = await canvasLuma(page);
  await lightThrough(page, null);
  await capture(page, shot);
  await lightThrough(page, 'canvas');
  if (onLayer === null || onCanvas === null) {
    console.log(`${shot.padEnd(18)} !! the world's canvas gave no luma to compare`);
    fail(`${shot}: no luma off the world's canvas`);
    return () => lightThrough(page, null);
  }
  const gap = onCanvas > 0 ? Math.abs(onLayer - onCanvas) / onCanvas : Infinity;
  const match = gap <= LUMA_TOLERANCE;
  console.log(
    `${shot.padEnd(18)} on the light layer (${light.renderer}): mean luma ${onLayer.toFixed(1)}, ` +
      `the Canvas pass ${onCanvas.toFixed(1)} — ${(gap * 100).toFixed(1)} % apart` +
      (match ? '' : ` !! more than ${LUMA_TOLERANCE * 100} %`),
  );
  if (!match) {
    fail(`${shot}: mean luma ${onLayer.toFixed(1)} on the layer, ${onCanvas.toFixed(1)} on Canvas`);
  }
  return () => lightThrough(page, null);
}

// --- sound (client world/ambience.ts, music.ts, radioVoice.ts, spatial.ts) ---

/** What a traced page's world sounds like, as its audio probe reads it; null without one. */
function soundOf(page) {
  return page.evaluate(() => {
    const audio = globalThis.__escapelab?.audio;
    if (audio === undefined) {
      return null;
    }
    const { room, kind, beds, power, music, voice, spatial } = audio;
    return { room, kind, beds, power, music, voice, spatial };
  });
}

/** Counts by name as text: "gain 12, filter 4". */
function countsOf(record) {
  return Object.entries(record ?? {}).map(([name, count]) => `${name} ${count}`).join(', ');
}

/** Levels by name as text: "archive 1.00, corridor 0.25". */
function levelsOf(record) {
  const named = Object.entries(record ?? {}).map(([name, level]) => `${name} ${level.toFixed(2)}`);
  return named.join(', ') || 'none';
}

/**
 * The bed of the room `player` stands in has collapsed to its dead variant
 * (`when`: after the blackout, or with the lights out from the start): its
 * powered layer — fans, hums, whines — is down. Fails otherwise.
 */
async function bedDead(player, when) {
  const sound = await soundOf(player.page);
  const kind = sound?.kind ?? null;
  const power = kind === null ? null : (sound.power[kind] ?? null);
  const dead = power !== null && power <= 0.05;
  const state = `${dead ? 'dead' : '!! not dead'} (power ${power?.toFixed(2) ?? 'none'})`;
  console.log(
    `sound              ${player.name} in ${sound?.room ?? '!! no room'} ${when}: the ` +
      `${kind ?? '?'} bed ${state}; beds ${levelsOf(sound?.beds)}`,
  );
  if (!dead) {
    fail(`sound ${when}: the bed of ${player.name}'s room is not dead (${kind}: ${power})`);
  }
}

/**
 * Once a station has lit rooms (`lit`), the bed of the one `player` stands
 * in is alive again, warmed up with the lights: waits up to 3 s for it. Fails
 * otherwise.
 */
async function bedAlive(player, lit, when) {
  let sound = null;
  const alive = () => {
    const kind = sound?.kind ?? null;
    return kind !== null && lit.includes(sound.room) && (sound.power[kind] ?? 0) >= 0.95;
  };
  for (const end = Date.now() + 3000; ; await sleep(100)) {
    sound = await soundOf(player.page);
    if (alive() || Date.now() >= end) {
      break;
    }
  }
  const kind = sound?.kind ?? '?';
  console.log(
    `sound              ${player.name} in ${sound?.room ?? '!! no room'} ${when}: the ${kind} ` +
      `bed ${alive() ? 'alive' : '!! not alive'} (power ${levelsOf(sound?.power)})`,
  );
  if (!alive()) {
    fail(`sound ${when}: the bed of ${player.name}'s lit room is not alive`);
  }
}

/**
 * How long the walkthrough listens for a line on the radio, ms: the longest line speaks some
 * ten seconds, and a line that comes with a solve begins a second after it.
 */
const RADIO_LISTEN_MS = 20_000;

/** The least a spoken word takes, ms: a line of twenty words speaks four seconds at least. */
const MS_PER_WORD = 200;

/** A line's words, as the radio-line test counts them (core test/radioLines.test.ts). */
const wordsOf = (line) => line.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;

/**
 * A line on the air as the recordings name it: its words, and the person of the night's cast who
 * says them (core cast.ts) — each person has a recording of their own; null for no event.
 */
const airLineOf = (event) =>
  event === undefined ? null : { label: event.label, person: event.speaker.person };

/**
 * The id of a line's recording, as the voice script names it: the person's, and the first 12
 * hex of the SHA-1 of its words.
 */
const voiceIdOf = ({ label, person }) =>
  `${person}-${createHash('sha1').update(label, 'utf8').digest('hex').slice(0, 12)}`;

/** The moments of the run's story on the radio. */
const STORY = new Set(['start', 'solved', 'escape']);

/** The newest line of the run's story on `player`'s radio, as its view has it; null before one. */
const newestStory = (player) =>
  airLineOf(
    [...player.seen.view.events]
      .reverse()
      .find((e) => e.kind === 'radio' && STORY.has(e.moment)),
  );

/** Whether the radio `voice` speaks the recording of `line` now; never where there is no line. */
const speaks = (voice, line) =>
  voice?.playing === true && line !== null && voice.lastId === voiceIdOf(line);

/**
 * Listens to `player`'s radio for up to `ms` from now for the line `expected` names as it is
 * polled — the newest line of the run's story unless told another — by its recording's id: from
 * when to when it was heard speaking (polled every 100 ms), and whether the Leitstelle opened
 * the channel for it. A call that speaks meanwhile — the clock, an alarm — is no line of it. Null
 * where it never spoke.
 */
async function hearRadio(player, ms, expected = () => newestStory(player)) {
  const end = Date.now() + ms;
  let heard = null;
  while (Date.now() < end) {
    const voice = (await soundOf(player.page))?.voice;
    if (speaks(voice, expected()) && (heard === null || voice.lastId === heard.id)) {
      heard ??= { id: voice.lastId, from: Date.now(), to: Date.now(), opened: voice.opened };
      heard.to = Date.now();
    } else if (heard !== null) {
      break;
    }
    await sleep(100);
  }
  return heard;
}

/** The recorded lines of the manifest `page` is handed, by id; none where it has none. */
const voiceLinesOf = (page) =>
  page.evaluate(() =>
    globalThis
      .fetch('/voice/manifest.json')
      .then((res) => res.json())
      .then((kept) => kept.lines ?? {})
      .catch(() => ({})),
  );

/**
 * The line that came over the radio (`listening`, from hearRadio): a
 * recording from the manifest the server hands out has to have spoken it —
 * the newest line of the run's story as the view has it, or `expected` where
 * given — for MS_PER_WORD a word at least, a second at the least; the line that
 * opens a run after the Leitstelle's opening squelch, and no other line. A
 * line the manifest has no recording of yet awaits its render: logged, it
 * fails nothing (the voice test holds the list of those). Fails otherwise.
 */
async function checkRadioVoice(player, listening, after, expected = null) {
  const heard = await listening;
  // A page without the recordings answers with something else: no manifest, and the check fails.
  const manifest = await voiceLinesOf(player.page);
  const line = expected ?? newestStory(player);
  const text = bannerOf(line);
  if (awaitsRender(heard, line, manifest)) {
    console.log(`radio voice        ${player.name} after ${after}: „${text}" awaits its render`);
    return;
  }
  const entry = heard === null ? undefined : manifest[heard.id];
  const spoke = heard === null ? 0 : heard.to - heard.from;
  const words = text === null ? 0 : wordsOf(text);
  const opens = entry?.opens === true;
  const keyedRight = heard !== null && heard.opened === opens;
  const heardAs = { heard, entry, opens, spoke, words, keyedRight };
  const said = heard === null ? '!! no line spoke' : heardText(heardAs);
  console.log(`radio voice        ${player.name} after ${after}: ${said}; the banner: „${text}"`);
  const plausible = spoke >= Math.max(1000, words * MS_PER_WORD);
  if (!saidByTheirs(entry, line) || !plausible || !keyedRight) {
    fail(`radio voice after ${after}: ${heard?.id ?? 'nothing'} spoke ${spoke} ms for „${text}"`);
  }
}

/** The words a radio line `line` shows on the banner; null where there is none. */
const bannerOf = (line) => line?.label ?? null;

/**
 * Whether `entry`, the recording the page played, is `line` as the person of the night's cast
 * says it, whoever that is: their recording, their words.
 */
const saidByTheirs = (entry, line) =>
  entry !== undefined && entry.text === bannerOf(line) && entry.person === line?.person;

/**
 * Whether the line `line` that nobody `heard` awaits its render: the manifest the page is
 * handed has recordings, none of them its.
 */
const awaitsRender = (heard, line, manifest) =>
  heard === null &&
  line !== null &&
  Object.keys(manifest).length > 0 &&
  manifest[voiceIdOf(line)] === undefined;

/**
 * What the log says of a line `heard` (checkRadioVoice): its recording `entry`, how long it
 * spoke of its length and in how many words, the Leitstelle's opening where it `opens` a run,
 * and „!!" where it was keyed otherwise.
 */
function heardText({ heard, entry, opens, spoke, words, keyedRight }) {
  const keyed = opens ? ', opened by the Leitstelle' : '';
  const off = keyedRight ? '' : ` !! ${heard.opened ? 'opened' : 'not opened'}`;
  return (
    `${heard.id} „${entry?.text ?? '!! not in the manifest'}" speaking ${seconds(spoke)} ` +
    `of its ${seconds(entry?.ms ?? 0)}, ${words} words${keyed}${off}`
  );
}

/** The run's first line on the radio, as `player`'s view has it; null before it came. */
const startLineOf = (player) =>
  airLineOf(player.seen.view.events.find((event) => event.kind === 'radio'));

/** How many times the partner's side was told apart, of the checks that could. */
const sides = { checked: 0 };

/**
 * Where `player` hears `partner`: the probe's pan has to point to the side
 * the partner stands on, wherever they stand half a tile or more apart
 * sideways (`where`: the moment). Fails on the wrong side.
 */
async function partnerSide(player, partner, where) {
  await sleep(300); // a placing round or two after the last step
  const at = whereIs(player.seen);
  const them = whereIs(partner.seen);
  const pan = (await soundOf(player.page))?.spatial?.partnerPan ?? null;
  const dx = them.x - at.x;
  if (Math.abs(dx) < 0.5) {
    console.log(`partner            ${where}: ${partner.name} stands in line with ${player.name}`);
    return;
  }
  sides.checked += 1;
  const right = pan !== null && Math.sign(pan) === Math.sign(dx);
  const side = dx > 0 ? 'right' : 'left';
  const heard = `${pan?.toFixed(2) ?? '!! none'}${right ? '' : ' !! wrong side'}`;
  console.log(
    `partner            ${where}: ${partner.name} ${Math.abs(dx).toFixed(1)} tiles to the ` +
      `${side} of ${player.name}, heard at pan ${heard}`,
  );
  if (!right) {
    fail(`partner ${where}: ${partner.name} stands ${side}, but pans ${pan}`);
  }
}

/**
 * The partner across the room from `player`: `partner` walks to bare floor
 * — no plate, station or furniture — three to five tiles to its side in its
 * row, is heard there on that side (partnerSide), and walks back. Throws
 * where the walk breaks off.
 */
async function partnerAcross(player, partner, where) {
  const map = player.seen.view.map;
  const at = tileOf(player.seen);
  const back = tileOf(partner.seen);
  const taken = new Set([
    ...map.plates.map((p) => `${p.x},${p.y}`),
    ...map.stations.map((s) => `${s.x},${s.y}`),
    ...furniture(map),
  ]);
  const away = (tile) => Math.abs(tile.x - at.x);
  const spot = roomFloorOf(map, at)
    .filter((tile) => tile.y === at.y && away(tile) >= 3 && away(tile) <= 5)
    .filter((tile) => !taken.has(`${tile.x},${tile.y}`))
    .sort((a, b) => away(a) - away(b))
    .find((tile) => stepsTo(partner.seen, tile) !== Infinity);
  if (spot === undefined) {
    skip('partner', `no bare floor three to five tiles beside ${player.name} in its row`);
    return;
  }
  if (!(await standOn(partner, spot))) {
    throw new Error(`${partner.name} found no way to ${spot.x},${spot.y} ${where}`);
  }
  await partnerSide(player, partner, where);
  if (back !== null && !(await standOn(partner, back))) {
    throw new Error(`${partner.name} found no way back to ${back.x},${back.y}`);
  }
}

/**
 * The radio's chain rendered once offline in the page, white noise in: its
 * band-pass has to show in the spectrum — the power above 4 kHz at least 10 dB
 * under the power from 300 Hz to 3.4 kHz, and 15 dB further down against it
 * than in the noise that went in. Fails otherwise.
 */
async function checkRadioBand(page) {
  const render = await page.evaluate(() => globalThis.__escapelab?.audio?.renderRadio() ?? null);
  if (render === null) {
    fail('radio band: the page has no audio probe to render the chain with');
    return;
  }
  const bands = [
    [300, 3400],
    [4000, render.rate / 2],
  ];
  const [inBand, inAbove] = bandPowers(render.input, render.rate, bands);
  const [outBand, outAbove] = bandPowers(render.output, render.rate, bands);
  const before = decibels(inAbove, inBand);
  const after = decibels(outAbove, outBand);
  const passes = after <= -10 && before - after >= 15;
  console.log(
    `radio band         above 4 kHz against 300–3400 Hz: ${before.toFixed(1)} dB in the noise, ` +
      `${after.toFixed(1)} dB out of the chain${passes ? '' : ' !! no band-pass'}`,
  );
  if (!passes) {
    fail(`radio band: ${after.toFixed(1)} dB above 4 kHz out, ${before.toFixed(1)} dB in`);
  }
}

/** How much of a recorded line the page hands back from its offline render, s. */
const LINE_RENDER_S = 3;

/**
 * One recorded line rendered through the radio's chain offline in the page — the opening line
 * of `missionId`, as the manifest marks it, its first LINE_RENDER_S: its spectrum has to show
 * the band-pass too — above 4 kHz and below 300 Hz each at least 10 dB further down against
 * the band from 300 Hz to 3.4 kHz than in the recording. Fails otherwise.
 */
async function checkRadioLine(page, missionId) {
  const render = await page.evaluate(
    async ([mission, seconds]) => {
      const kept = await globalThis.fetch('/voice/manifest.json').then((res) => res.json());
      const manifest = kept.lines ?? {};
      const id = Object.keys(manifest).find(
        (key) => manifest[key].opens === true && manifest[key].missions.includes(mission),
      );
      const audio = globalThis.__escapelab?.audio;
      if (id === undefined || audio === undefined) {
        return null;
      }
      const { rate, input, output } = await audio.renderRadio(id);
      const length = Math.min(input.length, rate * seconds);
      return { id, rate, input: input.slice(0, length), output: output.slice(0, length) };
    },
    [missionId, LINE_RENDER_S],
  );
  if (render === null) {
    fail(`radio line: no opening line of ${missionId} in the manifest, or no audio probe`);
    return;
  }
  const bands = [
    [20, 300],
    [300, 3400],
    [4000, render.rate / 2],
  ];
  const [inLow, inBand, inHigh] = bandPowers(render.input, render.rate, bands);
  const [outLow, outBand, outHigh] = bandPowers(render.output, render.rate, bands);
  const high = [decibels(inHigh, inBand), decibels(outHigh, outBand)];
  const low = [decibels(inLow, inBand), decibels(outLow, outBand)];
  const passes = high[0] - high[1] >= 10 && low[0] - low[1] >= 10;
  console.log(
    `radio line         ${render.id} through the chain, against 300–3400 Hz: above 4 kHz ` +
      `${high[0].toFixed(1)} dB in the recording, ${high[1].toFixed(1)} dB out; below 300 Hz ` +
      `${low[0].toFixed(1)} dB in, ${low[1].toFixed(1)} dB out${passes ? '' : ' !! no band-pass'}`,
  );
  if (!passes) {
    fail(`radio line: ${high[1].toFixed(1)} dB above 4 kHz, ${low[1].toFixed(1)} dB below 300 Hz`);
  }
}

/** What a page may keep decoded at most, bytes (client world/audioMemory.ts DECODED_BUDGET). */
const DECODED_BUDGET = 30 * 1024 * 1024;
/** Where the PCM kept has been logged already: the first station is logged once a run. */
const keptLogged = new Set();

/** What a page's sound keeps and holds now, as its audio probe reads it; null without one. */
function keptOf(page) {
  return page.evaluate(() => {
    const audio = globalThis.__escapelab?.audio;
    if (audio === undefined || typeof audio.decodedBytes !== 'number') {
      return null;
    }
    const { decodedBytes, decoded, budget, nodes, music, reverb, limiterDb } = audio;
    const playing = nodes?.playing?.buffer ?? null;
    return { decodedBytes, decoded, budget, playing, music, room: reverb?.room ?? null, limiterDb };
  });
}

/** Bytes as megabytes, one place. */
const megabytes = (bytes) => (bytes / 1024 / 1024).toFixed(1);

/**
 * The PCM each of `players`' pages keeps decoded and the sources it holds (keptOf), logged at
 * `when` — the first station once a run: a page over 30 MB, a budget over its caps or a page
 * without the probe fails the run.
 */
async function audioKept(players, when) {
  if (keptLogged.has(when) && when === 'at the first station') {
    return;
  }
  keptLogged.add(when);
  for (const player of players) {
    const kept = await keptOf(player.page);
    if (kept === null) {
      console.log(`audio              ${player.name} ${when}: !! no audio probe`);
      fail(`audio ${when}: ${player.name}'s page has no audio probe`);
      continue;
    }
    const over = kept.decodedBytes > DECODED_BUDGET;
    const by = Object.entries(kept.decoded).map(([who, bytes]) => `${who} ${megabytes(bytes)}`);
    const { voice, loop, caps } = kept.budget;
    const within = voice <= caps.voice && loop <= caps.loop;
    const music = kept.music;
    console.log(
      `audio              ${player.name} ${when}: decoded ${megabytes(kept.decodedBytes)} MB ` +
        `(${by.join(', ')})${over ? ' !! over 30 MB' : ''}; sources ${voice} of ${caps.voice} ` +
        `voices, ${loop} of ${caps.loop} loops${within ? '' : ' !! over the budget'}, ` +
        `${kept.playing ?? '?'} buffers playing, ${music.streams} streams (latest in ` +
        `${music.lateMs} ms late, ${music.lagMs} ms off now); reverb ${kept.room ?? 'none'}; ` +
        `limiter ${kept.limiterDb.toFixed(1)} dB`,
    );
    if (over) {
      fail(`audio ${when}: ${player.name} keeps ${megabytes(kept.decodedBytes)} MB decoded`);
    }
    if (!within) {
      fail(`audio ${when}: ${player.name} holds ${voice} voices, ${loop} loops`);
    }
  }
}

/**
 * In the escape the music's pressure is 0.8 or more, a pressure stem up (the
 * tense or the critical) and the calm stem gone under the siren: waits up to
 * 6 s for the crossfade — a change waits for the stems' next bar (client
 * music.ts, under 3 s at 90 bpm), then crosses over 2 s. Fails otherwise.
 */
async function escapeMusic(player) {
  let music = null;
  const pressed = () =>
    music !== null && music.level >= 0.8 && music.pressure >= 0.8 && music.calm <= 0.05;
  for (const end = Date.now() + 6000; ; await sleep(100)) {
    music = (await soundOf(player.page))?.music ?? null;
    if (pressed() || Date.now() >= end) {
      break;
    }
  }
  const level = music?.level.toFixed(2) ?? '!! none';
  console.log(
    `music              ${player.name} in the escape: pressure ${level}, layers calm ` +
      `${music?.calm.toFixed(2)}, pressure ${music?.pressure.toFixed(2)}, last ` +
      `${music?.last.toFixed(2)}${pressed() ? '' : ' !! not under pressure'}`,
  );
  if (!pressed()) {
    fail(`music in the escape: pressure ${music?.level}, layers ${JSON.stringify(music)}`);
  }
}

/**
 * The lights out on the host's page once the whole crew has skipped the opening: its clock
 * counting, and its HUD coming back whole over the dark, waited for up to 8 s each. The clock's
 * locator, and whether the HUD came back; throws where no clock ever counts.
 */
async function lightsOut(host) {
  const clock = host.page.locator('.stage-clock .countdown');
  if (!(await attached(clock, 8000))) {
    throw new Error('the lights went out, but no clock ever counted');
  }
  const shown = await host.page
    .waitForFunction(
      () => {
        const bar = document.querySelector('.stage-top');
        return bar !== null && Number(globalThis.getComputedStyle(bar).opacity) >= 0.99;
      },
      null,
      { timeout: 8000 },
    )
    .then(
      () => true,
      () => false,
    );
  return { clock, shown };
}

/**
 * blackout.png: two seconds after the clock has come into sight on the
 * host's page — it counts from the click, under the HUD the opening keeps
 * out until its title has gone — the flashlight on, the emergency lamps red
 * in the dark. Fails where the HUD never comes back.
 */
async function captureBlackout(host) {
  const { clock, shown } = await lightsOut(host);
  if (!shown) {
    fail('blackout.png: the HUD never came back over the dark lab');
  }
  await sleep(2000);
  const back = await lightPair(host.page, 'light-gl.png');
  await capture(host.page, 'blackout.png');
  await back();
  const { lights, startedAt, map } = host.seen.view;
  console.log(
    `blackout.png       ${host.name}: the lights went out ` +
      `${seconds(lights.outAt - startedAt)} into the run, clock "${await textOf(clock)}", ` +
      `${map.lamps.length} emergency lamp(s) on the map`,
  );
}

/**
 * Lets `walker` through a plate door to `target`: `holder` stands on the
 * nearest plate it reaches that opens the way. False when none does.
 */
async function letThrough(walker, holder, target) {
  const plates = holder.seen.view.map.plates
    .filter((plate) => !plate.freezesDrone && stepsTo(holder.seen, plate) !== Infinity)
    .sort((one, other) => stepsTo(holder.seen, one) - stepsTo(holder.seen, other));
  for (const plate of plates) {
    await holdPlate(holder, plate);
    if ((await wayThere(walker.seen, target)) !== null) {
      console.log(
        `plate              ${holder.name} holds "${plate.label}" at ${plate.x},${plate.y}, ` +
          `${walker.name} walks out`,
      );
      return walkNear(walker.page, walker.seen, target);
    }
  }
  return false;
}

/**
 * The tiles where a note of the last shift lies or is read, by key — E there reads the note
 * rather than working what stands beside it: round every note `players`' views show, and every
 * note of Blackout's file where the run plays it, found or not.
 */
function noteTiles(players) {
  const filed = MISSION.toLowerCase() === 'blackout' ? BLACKOUT.map.notes : [];
  const shown = players.flatMap((player) => player.seen.view?.map?.notes ?? []);
  return new Set(
    [...filed, ...shown].flatMap(({ x, y }) =>
      [[0, 0], ...NEIGHBOURS].map(([dx, dy]) => `${x + dx},${y + dy}`),
    ),
  );
}

/**
 * Tiles beside `station` for `count` players to stand on, one each: floor
 * within reach of it, neither a plate, another station, furniture nor one of
 * `notes` (`noteTiles`), nearest first.
 */
function spotsBy(station, map, count, notes) {
  const taken = new Set([
    ...map.plates.map((p) => `${p.x},${p.y}`),
    ...map.stations.map((s) => `${s.x},${s.y}`),
    ...furniture(map),
    ...notes,
  ]);
  const spots = [];
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      const spot = { x: station.x + dx, y: station.y + dy };
      if (map.tiles[spot.y]?.[spot.x] === '.' && !taken.has(`${spot.x},${spot.y}`)) {
        spots.push(spot);
      }
    }
  }
  const away = (spot) => Math.hypot(spot.x - station.x, spot.y - station.y);
  return spots.sort((a, b) => away(a) - away(b) || a.x - b.x).slice(0, count);
}

/**
 * Where on `spot` beside `station` a player stands to work it: the tile's middle, and on a tile
 * diagonal to it a fifth of a tile nearer on each axis. That middle lies 1.41 tiles off, and a
 * step may land STEP_TOLERANCE from it on each axis — up to 1.63 off, beyond the client's reach
 * of 1.5 (client world/interact.ts INTERACT_RADIUS), where E opens nothing; from the nearer
 * point a step lands 1.34 off at most.
 */
function standingPoint(spot, station) {
  const nearer = spot.x !== station.x && spot.y !== station.y ? 0.2 : 0;
  return {
    x: spot.x + 0.5 + nearer * Math.sign(station.x - spot.x),
    y: spot.y + 0.5 + nearer * Math.sign(station.y - spot.y),
  };
}

/**
 * Brings the whole crew to `station`: whoever cannot reach it is let through
 * a plate door by somebody who can, then each stands on a spot of its own
 * beside it (`standingPoint`) — none where E would read a note instead
 * (`noteTiles`) — so that whoever held a plate steps off it and its door
 * shuts, as the steps after expect. Throws where somebody cannot get there.
 */
async function gatherAt(station, players) {
  const free = players.filter((player) => stepsTo(player.seen, station) !== Infinity);
  if (free.length === 0) {
    throw new Error(`nobody reaches the station at ${station.x},${station.y}`);
  }
  for (const walker of players.filter((player) => !free.includes(player))) {
    if (!(await letThrough(walker, free[0], station))) {
      throw new Error(`${walker.name} found no way to the station at ${station.x},${station.y}`);
    }
  }
  const spots = spotsBy(station, players[0].seen.view.map, players.length, noteTiles(players));
  for (const [i, player] of players.entries()) {
    const spot = spots[i] ?? station;
    const { x, y } = standingPoint(spot, station);
    const there =
      (await walkNear(player.page, player.seen, spot)) &&
      (await stepTo(player.page, player.seen, x, y));
    if (!there) {
      throw new Error(`${player.name} got stuck on the way to ${spot.x},${spot.y} by the station`);
    }
  }
}

/**
 * lever.png, lit-flur.png: the whole crew at the main switch the first
 * station is (gatherAt). On the way each page finds the switch — within two
 * tiles or in its lamp's cone, or the run fails (`reportLeverFound`). E
 * opens its panel on both pages, a lever lit for each of them; both throw
 * theirs together, the panel closes itself and the room the station lights
 * comes up warm. Logs how long the lever took from the lights going out.
 */
async function throwLever(players) {
  const [first] = players;
  const lever = first.seen.view.map.stations.find((s) => s.status === 'armed');
  if (lever === undefined || lever.look !== 'lever') {
    await inGroup('devices', () => skip('lever.png', 'the first station is no main switch'));
    return;
  }
  const watches = players.map((player) => watchFinding(player, lever));
  try {
    await gatherAt(lever, players);
  } finally {
    watches.forEach((watch) => watch.stop());
  }
  await reportLeverFound(players, lever, watches);
  await inGroup('graphics', () => atTheLever(first));
  for (const player of players) {
    const modal = player.page.locator('.station-modal');
    if (!(await interactUntil(player, modal, consoleTarget(lever)))) {
      throw new Error(`${player.name} stands at the lever, but no .station-modal after ${TRIES}`);
    }
  }
  await sleep(500); // past the panel's fade-in
  await inGroup('devices', () => leverPanels(players));
  const solved = await pressTogether(players, lever);
  await captureLitFlur(first, lever);
  if (first.seen.view.missionId === 'blackout' && players.length === 2) {
    await captureRendezvous(first, players[1]);
  }
  await inGroup('audio', () => soundAfterTheLever(players, solved));
}

/**
 * The host at the main switch in the dark, its panel not yet open: the beacon over it turning
 * (beacon-sweep-a.png, beacon-sweep-b.png), the blackout's grade, the beam's core and the host
 * posed at the console (pose-console.png).
 */
async function atTheLever(first) {
  await captureBeaconSweep(first);
  await captureGradeBlackout(first);
  await captureBeamCore(first);
  await capturePose(first, first, 'console', 'pose-console.png');
}

/**
 * The main switch's panel open on both pages: each phone's held sideways (device-phone-*.png),
 * the host's levers (lever.png), and its lone pull with the count on both pages (lever-ring.png).
 */
async function leverPanels(players) {
  const [first] = players;
  for (const player of players) {
    await captureDevicePhone(player, stationSlug(player));
  }
  await captureLeverPanel(first, players.length);
  await captureLeverRing(first, players);
}

/**
 * After the lever (`solved`, from pressTogether): the lit corridor's bed alive, the lever's line
 * spoken, what each page keeps decoded, and the partner heard from across the corridor.
 */
async function soundAfterTheLever(players, solved) {
  const [first, partner] = players;
  await bedAlive(first, solved.lit, 'after the lever');
  await checkRadioVoice(first, solved.listening, 'the lever');
  await audioKept(players, 'at the first station');
  await partnerAcross(first, partner, 'across the corridor');
}

/** The beacon burning nearest the page's avatar, as its graphics probe has it; null for none. */
async function nearestBeacon(page) {
  const probe = await graphicsOf(page);
  const self = await page.evaluate(() => globalThis.__escapelab?.self ?? null);
  if (probe === null || self === null || probe.beacons.length === 0) {
    return null;
  }
  const away = (b) => Math.hypot(b.x - self.x, b.y - self.y);
  return [...probe.beacons].sort((a, b) => away(a) - away(b))[0];
}

/**
 * beacon-sweep-a.png, beacon-sweep-b.png: the emergency lamps turned beacons once the lights
 * failed (client world/beacon.ts) — the crew at the main switch, the lamp over it turning its two
 * lobes of red: two shots of the host's window a second apart. Between them the first lobe of
 * the beacon nearest the host has to have turned as far as the page's probe says its clock turned
 * it, a tenth of a turn at least, and the picture round that lamp, as far as its lobes reach, has
 * to have changed — or the run fails (tools/sweep.mjs). Skipped where no lamp burns in view.
 */
async function captureBeaconSweep(player) {
  const { page } = player;
  const before = await nearestBeacon(page);
  const spot = before === null ? null : await onPage(page, before.x, before.y);
  if (before === null || spot === null) {
    skip('beacon-sweep-a.png', 'no emergency lamp burns as a beacon in this window');
    return;
  }
  const first = await page.screenshot();
  await sleep(1000);
  const second = await page.screenshot();
  const after = await nearestBeacon(page);
  writeFileSync(join(OUT, 'beacon-sweep-a.png'), first);
  writeFileSync(join(OUT, 'beacon-sweep-b.png'), second);
  taken('beacon-sweep-a.png');
  taken('beacon-sweep-b.png');
  const half = before.reach * spot.tile;
  const box = { x: spot.x - half, y: spot.y - half, width: 2 * half, height: 2 * half };
  const dpr = await page.evaluate(() => globalThis.devicePixelRatio);
  const share = changedShare(decodePng(first), decodePng(second), box, dpr);
  const sweep = after === null ? null : sweepOf(before, after, before.turnMs);
  const fine = sweep !== null && sweepVerdict(sweep, share);
  const clock = sweep === null ? '' : ` (its clock ${degrees(sweep.expected)}°)`;
  const turned = sweep === null ? '!! gone' : `${degrees(sweep.turned)}°${clock}`;
  const where = `${before.x.toFixed(2)},${before.y.toFixed(2)}`;
  console.log(
    `beacon-sweep       ${player.name}: the lamp at ${where} turned ${turned} between the ` +
      `shots, ${(share * 100).toFixed(1)} % of the picture round it changed${fine ? '' : ' !!'}`,
  );
  if (!fine) {
    fail(`beacon-sweep: turned ${turned}, ${(share * 100).toFixed(1)} % changed`);
  }
}

/**
 * grade-blackout.png: the lab's colours in the blackout (client world/grade.ts) — the crew at the
 * main switch in the dark, the host's window whole: the darkness and what the lamps show turned
 * a cool blue-grey, the emergency lamps' red added over it as it was. The page's probe has to
 * name the blackout's grade, laid on (a twentieth at least) in a colour bluer than red or green,
 * or the run fails.
 */
async function captureGradeBlackout(player) {
  const { page } = player;
  const probe = await graphicsWhen(page, (p) => p.grade?.phase === 'blackout', 3000);
  await capture(page, 'grade-blackout.png');
  const grade = probe?.grade ?? null;
  const [r, g, b] = grade?.rgb ?? [];
  const fine = grade !== null && grade.alpha >= 0.05 && b > r && b > g;
  const wash =
    grade === null ? '!! no blackout grade' : `rgb(${grade.rgb.join(', ')}) at ${grade.alpha}`;
  console.log(
    `grade-blackout.png ${player.name}: the blackout's grade, ${wash} over the world` +
      (fine ? '' : ' !!'),
  );
  if (!fine) {
    fail(`grade-blackout.png: ${wash}`);
  }
}

/** The four ways a player can face, by the key that turns it there, and the step they take. */
const FACINGS = [
  { key: 'd', dx: 1, dy: 0 },
  { key: 'a', dx: -1, dy: 0 },
  { key: 's', dx: 0, dy: 1 },
  { key: 'w', dx: 0, dy: -1 },
];

/** How many tiles of bare floor run from `at` along (dx, dy) on `map`, up to `most`. */
function freeRun(map, at, { dx, dy }, most) {
  const solid = furniture(map);
  for (let n = 1; n <= most; n++) {
    const x = at.x + dx * n;
    const y = at.y + dy * n;
    if (map.tiles[y]?.charAt(x) !== '.' || solid.has(`${x},${y}`)) {
      return n - 1;
    }
  }
  return most;
}

/** How the world lies on `page`: tiles to CSS px, a tile's CSS px and the page's density. */
async function worldOnPage(page) {
  const view = await page.evaluate(() => {
    const camera = globalThis.__escapelab?.camera;
    const canvas = document.querySelector('.world-canvas');
    if (camera === undefined || canvas === null) {
      return null;
    }
    const r = canvas.getBoundingClientRect();
    const dpr = canvas.width / r.width;
    return { camera, left: r.left, top: r.top, width: r.width, height: r.height, dpr };
  });
  if (view === null) {
    return null;
  }
  const { camera, left, top, width, height, dpr } = view;
  const toPage = (x, y) => ({
    x: left + width / 2 + ((x - camera.x) * camera.scale) / dpr,
    y: top + height / 2 + ((y - camera.y) * camera.scale) / dpr,
  });
  return { toPage, tile: camera.scale / dpr, dpr };
}

/**
 * beam-core.png: the host's flashlight in the dark (client world/beam.ts) — a beam with a soft
 * edge and a brighter core, the glint at its lens. The host turns to the longest run of bare
 * floor from where it stands with a tap of the key; the window is shot, and its light read on the
 * beam's axis and on both flanks at the same distances past the glow (beamcheck.mjs): the core
 * has to read brighter than either flank, or the run fails. The host steps back onto its tile.
 */
async function captureBeamCore(player) {
  const { page, seen } = player;
  const map = seen.view.map;
  const at = tileOf(seen);
  const way = [...FACINGS].sort((a, b) => freeRun(map, at, b, 6) - freeRun(map, at, a, 6))[0];
  if (freeRun(map, at, way, 6) < 5) {
    skip('beam-core.png', `no five tiles of bare floor in a line from ${at.x},${at.y}`);
    return;
  }
  await page.keyboard.down(way.key);
  await sleep(50);
  await page.keyboard.up(way.key);
  await sleep(600); // the lamp at rest in the hands, the frame drawn
  const probe = await graphicsOf(page);
  const view = await worldOnPage(page);
  const shot = await page.screenshot();
  writeFileSync(join(OUT, 'beam-core.png'), shot);
  taken('beam-core.png');
  const beam = probe?.beam ?? null;
  if (beam === null || view === null) {
    console.log(`beam-core.png      ${player.name}: !! no beam on the probe`);
    fail('beam-core.png: no beam on the probe');
  } else {
    const light = beamLight(decodePng(shot), beamPatches(beam, view.toPage, view.tile), view.dpr);
    const fine = beamVerdict(light);
    const read = [light.left, light.core, light.right].map((l) => l.toFixed(1)).join(' | ');
    const streak = beam.streak === null ? 'no streak' : `a streak ${beam.streak.toFixed(2)} tiles`;
    console.log(
      `beam-core.png      ${player.name}: facing ${degrees(beam.facing)}°, light across the ` +
        `beam (left | core | right) ${read}, ${streak}${fine ? '' : ' !!'}`,
    );
    if (!fine) {
      fail(`beam-core.png: the core no brighter than its flanks (${read})`);
    }
  }
  await standOn(player, at);
}

/**
 * pose-console.png, pose-reading.png: a figure busy where it stands (client world/figure.ts) —
 * `who` as the window of `watcher` shows them, two tiles round: both hands up on the panel at a
 * console, or holding the sheet, the head bowed over it, at an open source. The watcher's probe
 * has to pose them so within two seconds — busy with `task`, a reader's hands holding the sheet
 * — or the run fails.
 */
async function capturePose(watcher, who, task, name) {
  const id = who.seen.view.you.id;
  const busy = (p) => p.crew.some((c) => c.id === id && c.task === task);
  const probe = await graphicsWhen(watcher.page, busy, 2000);
  const at = whereIs(who.seen);
  if (at === null || !(await shootAround(watcher.page, name, at, 2))) {
    fail(`${name}: ${who.name} stands nowhere ${watcher.name}'s window shows`);
    return;
  }
  const figure = probe?.crew.find((c) => c.id === id);
  const fine = figure?.task === task && (task !== 'reading' || figure.holding);
  const hands = figure?.holding ? 'holding' : 'free';
  console.log(
    `${name.padEnd(18)} ${watcher.name} sees ${who.name} busy: ` +
      `${figure?.task ?? '!! nothing'}, hands ${hands}${fine ? '' : ' !!'}`,
  );
  if (!fine) {
    fail(`${name}: ${who.name} posed ${figure?.task ?? 'idle'}, hands ${hands}`);
  }
}

/** `radians` in whole degrees. */
function degrees(radians) {
  return Math.round((radians * 180) / Math.PI);
}

/**
 * lever.png: the main switch's panel, the lamp over every lever burning with
 * the whole crew at the station, the names under the levers — this player's
 * own under the lever in front of them.
 */
async function captureLeverPanel(player, crew) {
  const here = await player.page.locator('.station-modal .lever-unit--here').count();
  const plate = await textOf(player.page.locator('.station-modal .lever-plate'));
  const names = await player.page.locator('.station-modal .lever-name').allInnerTexts();
  await capture(player.page, 'lever.png');
  console.log(
    `lever.png          ${player.name}: "${plate}", ${here} of ${crew} lamps lit, ` +
      `names ${names.join(', ') || '!! none'}`,
  );
  if (here !== crew || names[0] !== player.name) {
    fail(`lever.png: ${here} of ${crew} lamps lit, names ${names.join(', ')}`);
  }
}

/**
 * lever-ring.png: the host throws its lever alone, and the shot catches the
 * ring round its grip draining while the press counts — and then both pages'
 * count beside the levers (captureLeverCountdown); then its window shuts: the
 * lever has to spring back up, the device say so and the count be gone from
 * every page at the switch. A main switch without a window has nothing to
 * drain — every press counts whenever it comes — and is skipped.
 */
async function captureLeverRing(player, players) {
  if (player.seen.view.puzzle?.windowMs == null) {
    skip('lever-ring.png', 'this main switch has no window: a press never runs out');
    return;
  }
  const modal = player.page.locator('.station-modal');
  await modal.locator('button.lever-grip').click();
  if (!(await until(() => player.seen.view.puzzle?.press?.expiresAt != null, 3000))) {
    fail(`lever-ring.png: ${player.name} threw the lever, but the view gives no press running out`);
    return;
  }
  const { at, expiresAt } = player.seen.view.puzzle.press;
  await sleep(Math.max(0, at + 600 - Date.now())); // the ring under a fifth drained
  const ring = await modal.locator('.lever-ring').count();
  await capture(player.page, 'lever-ring.png');
  await captureLeverCountdown(player, players, at);
  await checkPullTag(player, players);
  await sleep(Math.max(0, expiresAt + 400 - Date.now()));
  const down = await modal.locator('.lever-unit').first().getAttribute('class');
  const says = await textOf(modal.locator('.warn'));
  const sprang = !(down ?? '').includes('lever-unit--down');
  const counting = await Promise.all(players.map(({ page }) => countOn(page)));
  const still = players.filter((_, i) => counting[i] !== null).map(({ name }) => name);
  console.log(
    `lever-ring.png     ${player.name} alone: ring ${ring > 0 ? 'draining' : '!! missing'} over ` +
      `${seconds(expiresAt - at)}; then ${sprang ? 'sprang back' : '!! stayed down'}, ` +
      `"${says ?? '!! no word of it'}", ` +
      `count ${still.length === 0 ? 'gone' : `!! still on ${still.join(' and ')}'s page`}`,
  );
  if (ring === 0 || !sprang || says?.includes('Zug verfallen') !== true || still.length > 0) {
    fail(`lever-ring.png: ring ${ring}, sprang back ${sprang}, says "${says}", count on ${still}`);
  }
}

/** How far into a lone pull the count is shot, ms: past its first second, short of the next. */
const COUNT_SHOT_MS = 1300;

/**
 * What the count beside the open station's control reads on `page`: whose press opened the
 * window, and the digit (client puzzles/SyncCount.tsx); null where it shows none.
 */
function countOn(page) {
  return page.evaluate(() => {
    const count = document.querySelector('.station-modal .sync-count');
    return count === null
      ? null
      : {
          line: count.querySelector('.sync-count-by')?.textContent ?? '',
          digit: Number(count.querySelector('.sync-count-digit')?.textContent ?? Number.NaN),
        };
  });
}

/**
 * lever-countdown.png, lever-countdown-partner.png: COUNT_SHOT_MS into the host's lone pull at
 * `at`, the main switch on both pages, the count beside the levers from the server's clock. The
 * run fails where either page shows no digit, where the two are more than one apart, or where
 * the partner's page does not name who pulled.
 */
async function captureLeverCountdown(host, players, at) {
  const partner = players.find((player) => player !== host);
  if (partner === undefined) {
    skip('lever-countdown.png', 'nobody else at the main switch to count along');
    return;
  }
  await sleep(Math.max(0, at + COUNT_SHOT_MS - Date.now()));
  const [mine, theirs] = await Promise.all([countOn(host.page), countOn(partner.page)]);
  await Promise.all([
    capture(host.page, 'lever-countdown.png'),
    capture(partner.page, 'lever-countdown-partner.png'),
  ]);
  const said = (count) => (count === null ? '!! no count' : `"${count.line} ${count.digit}"`);
  console.log(
    `lever-countdown    ${seconds(COUNT_SHOT_MS)} into ${host.name}'s pull: ` +
      `${host.name} ${said(mine)}, ${partner.name} ${said(theirs)}`,
  );
  const apart = mine === null || theirs === null ? Number.NaN : Math.abs(mine.digit - theirs.digit);
  if (!(apart <= 1) || theirs?.line.startsWith(host.name) !== true) {
    fail(`lever-countdown: ${host.name} ${said(mine)}, ${partner.name} ${said(theirs)}`);
  }
}

/** The tags under `name` in the crew strip on `page`, in words; null where it has no `name`. */
function crewTagsOn(page, name) {
  return page.evaluate((who) => {
    const entries = [...document.querySelectorAll('.hud-crew li')];
    const entry = entries.find((li) => li.querySelector('.hud-name')?.textContent === who);
    return entry === undefined
      ? null
      : [...entry.querySelectorAll('.presence-tag')].map((tag) => tag.textContent ?? '');
  }, name);
}

/**
 * While the host's lone pull waits, the partner's crew strip tags the host „zieht" in place of
 * „am Pult" (client screens/Crew.tsx) — the strip that calls a partner not yet at the main
 * switch to it — or the run fails.
 */
async function checkPullTag(host, players) {
  const partner = players.find((player) => player !== host);
  if (partner === undefined) {
    return;
  }
  const tags = await crewTagsOn(partner.page, host.name);
  const said = tags === null ? '!! no entry' : `[${tags.join(', ') || 'none'}]`;
  console.log(`pull tag           ${partner.name}'s strip has ${host.name} ${said}`);
  if (tags?.includes('zieht') !== true || tags.includes('am Pult')) {
    fail(`pull tag: ${partner.name}'s crew strip has ${host.name} ${said}, not „zieht"`);
  }
}

// ── discovery: finding things is an act (client world/labelFade.ts, world/finds.ts) ──
//
// A thing shows its name only once the player has found it — within 2 tiles in sight, or 600 ms
// in their lamp's cone within 3 tiles (core discovery.ts) — and a find that matters gets its
// caption once, its chime at most once in 1.5 s. The lever's line: how far off each page found
// the main switch, and that its caption came, with the chime or without. Then Ben walks into the
// Archiv the lever lit, and at each stop the rule says which names must show and which may:
// discover-enter.png  two steps in from the Archiv's opening, standing: the names under its
//   things in Ben's window — none for certain (nothing within 2 tiles), at most what came within
//   3 of his lamp on the way, should it rest there — or the run fails
// discover-later.png  by the shelves at the sign: the sign, 1 tile off, and nothing else — the
//   book and the fuse lie 5.4 and 7.2 tiles off — or the run fails
// The audio line: the discovery chimes each page sounded since the start, besides the captions
// that came without one, and Ben's chimes in the Archiv — at most three there, or the run fails.

/** How far a lamp's cone finds things, tiles (core discovery.ts LAMP_REACH). */
const LAMP_REACH = 3;
/** Within this many tiles a thing in sight is found outright (core discovery.ts FIND_REACH). */
const FIND_REACH = 2;
/**
 * Blackout's Archiv for Ben's walk, read from its mission (`archivOf`): its floor's bounds, its
 * opening, two steps in from it, and the shelves by the sign.
 */
const ARCHIV = archivOf(BLACKOUT.map);

/**
 * The Archiv of `map`, by the floor its label claims (`roomsOf`): the bounds of that floor; its
 * opening to the Flur, the first floor tile beside it in reading order that is not its own; the
 * two tiles straight in from there; and the tile beside the Laborkennung, east of it where that
 * is free, among the shelves. Null on a map without one.
 */
function archivOf(map) {
  const floor = [...roomsOf(map)]
    .filter(([, room]) => room === 'ARCHIV')
    .map(([key]) => key.split(',').map(Number));
  const sign = map.edgeworkSign;
  if (floor.length === 0 || sign === undefined) {
    return null;
  }
  const xs = floor.map(([x]) => x);
  const ys = floor.map(([, y]) => y);
  const inside = new Set(floor.map(([x, y]) => `${x},${y}`));
  const open = (x, y) => map.tiles[y]?.[x] === '.' && !inside.has(`${x},${y}`);
  const [door, [dx, dy]] = floor
    .flatMap(([x, y]) => NEIGHBOURS.map(([sx, sy]) => [{ x: x + sx, y: y + sy }, [-sx, -sy]]))
    .filter(([tile]) => open(tile.x, tile.y))
    .sort(([a], [b]) => a.y - b.y || a.x - b.x)[0];
  const solid = furniture(map);
  const free = ({ x, y }) => inside.has(`${x},${y}`) && !solid.has(`${x},${y}`);
  const shelves = NEIGHBOURS.map(([sx, sy]) => ({ x: sign.x + sx, y: sign.y + sy }))
    .sort((a, b) => b.x - a.x)
    .find(free);
  return {
    floor: {
      left: Math.min(...xs),
      top: Math.min(...ys),
      right: Math.max(...xs),
      bottom: Math.max(...ys),
    },
    door,
    inside: [1, 2].map((n) => ({ x: door.x + n * dx, y: door.y + n * dy })),
    shelves,
  };
}
/** A name comes up over 300 ms (client labels.ts): a shot waits this long after a step, ms. */
const NAMES_UP_MS = 600;

/**
 * Watches `player`'s view while it walks for the moment it has found `spot` — a station's
 * console — and where it stood then; `stop` ends the watch and says what it saw.
 */
function watchFinding(player, spot) {
  const seen = { at: null, from: null };
  const timer = setInterval(() => {
    const stations = player.seen.view?.map?.stations ?? [];
    const station = stations.find((s) => s.x === spot.x && s.y === spot.y);
    if (seen.at === null && station?.found === true) {
      seen.at = Date.now();
      seen.from = whereIs(player.seen);
    }
  }, 40);
  return {
    stop: () => {
      clearInterval(timer);
      return seen;
    },
    seen,
  };
}

/**
 * The finds that matter `page` took this run, each with whether its chime sounded, as its audio
 * probe lists them; null without the probe.
 */
function findsOn(page) {
  return page.evaluate(() => globalThis.__escapelab?.audio?.finds ?? null);
}

/** What a discovery found, in a word: „console notlicht", „source spind". */
const findSaid = ({ find }) =>
  find.of === 'sign' ? 'sign' : `${find.of} ${find.id ?? find.puzzleId ?? find.index}`;

/** How far `from` lies from the middle of the station spot `lever`, tiles; null for never. */
const offLever = (from, lever) =>
  from === null ? null : Math.hypot(from.x - lever.x - 0.5, from.y - lever.y - 0.5);

/** How a page found the lever from `away` tiles off, in words. */
function foundHow(away) {
  if (away === null) {
    return '!! never';
  }
  return away <= FIND_REACH ? 'within reach' : 'by the lamp';
}

/** What `page` made of the lever's discovery, in words: its caption, with the chime or without. */
async function leverNews(page, lever) {
  const finds = (await findsOn(page)) ?? [];
  const isLever = ({ find }) => find.of === 'console' && find.puzzleId === lever.puzzleId;
  const news = finds.find(isLever);
  if (news === undefined) {
    return '!! no caption';
  }
  return news.sounded ? 'caption and chime' : 'caption, chime let go';
}

/**
 * The lever's line: each page found the main switch within FIND_REACH or by its lamp's cone
 * within LAMP_REACH — from where it stood when its view first said so — and „Hauptschalter
 * entdeckt" came, or the run fails; and whether the chime came with it.
 */
async function reportLeverFound(players, lever, watches) {
  const said = [];
  for (const [i, player] of players.entries()) {
    const away = offLever(watches[i].seen.from, lever);
    const news = await leverNews(player.page, lever);
    said.push(`${player.name} ${away?.toFixed(1) ?? '?'} tiles off ${foundHow(away)}, ${news}`);
    if (away === null || away > LAMP_REACH + 0.5 || news.startsWith('!!')) {
      fail(`the lever: ${player.name} found the main switch ${away ?? 'never'} tiles off, ${news}`);
    }
  }
  console.log(`lever found        ${said.join('; ')}`);
}

/** Whether the point (x, y), in tiles, lies on the Archiv's floor. */
function inArchiv(x, y) {
  const { left, top, right, bottom } = ARCHIV.floor;
  return x >= left && x < right + 1 && y >= top && y < bottom + 1;
}

/** The names on `page`'s canvas under the Archiv's things, and how far each lies from `at`. */
async function archivNames(page, at) {
  const names = await page.evaluate(() => globalThis.__escapelab?.labels ?? null);
  if (names === null) {
    throw new Error('discover-*.png: the traced page lists no names (`__escapelab.labels`)');
  }
  return names
    .filter((name) => name.onScreen && inArchiv(name.x, name.y))
    .map((name) => ({ ...name, away: Math.hypot(name.x - at.x, name.y - at.y) }));
}

/** „SICHERUNG 3.6" — a name and how far it lies from the player, for the log. */
const namesSaid = (names) =>
  names.map((name) => `${name.text} ${name.away.toFixed(1)}`).join(', ') || 'none';

/**
 * discover-enter.png, discover-later.png and the audio line: Ben walks from where the lever
 * was thrown into the Archiv the lever lit, two steps in, and stands — Ben's window at laptop
 * size — then on to the shelves by the sign, and back after. Skipped on a map without
 * Blackout's Archiv.
 */
async function captureDiscovery(walker, other) {
  const map = walker.seen.view.map;
  const archiv = map.labels.some((label) => label.text === 'ARCHIV');
  if (!archiv || ARCHIV === null || map.tiles[ARCHIV.door.y]?.[ARCHIV.door.x] !== '.') {
    skip('discover-*.png', 'this map has no Archiv to walk into');
    return;
  }
  const home = tileOf(walker.seen);
  await standOrFail(walker, ARCHIV.door, "to the Archiv's door");
  const atDoor = ((await findsOn(walker.page)) ?? []).length;
  const inside = ARCHIV.inside.at(-1);
  const by = { x: ARCHIV.shelves.x + 0.5, y: ARCHIV.shelves.y + 0.5 };
  const walk = walkedFrom(walker);
  let enter;
  let later;
  try {
    await stepIntoArchiv(walker);
    await walker.page.setViewportSize(SIZES[0]);
    await sleep(NAMES_UP_MS);
    enter = await namesAtStop(walker, { x: inside.x + 0.5, y: inside.y + 0.5 }, walk);
    await capture(walker.page, 'discover-enter.png');
    await standOrFail(walker, ARCHIV.shelves, "to the Archiv's shelves by the sign");
    await sleep(NAMES_UP_MS);
    later = await namesAtStop(walker, by, walk);
    await capture(walker.page, 'discover-later.png');
  } finally {
    walk.stop();
  }
  const finds = ((await findsOn(walker.page)) ?? []).slice(atDoor);
  await walker.page.setViewportSize(SIZES[2]);
  reportNames(walker, 'discover-enter.png', 'two steps into the Archiv', enter);
  reportNames(walker, 'discover-later.png', 'by the shelves', later);
  await inGroup('audio', () => reportChimes([walker, other], walker, finds));
  if (home !== null) {
    await standOrFail(walker, home, `back to ${home.x},${home.y} from the Archiv`);
  }
}

/** `walker` stands on `tile`, or the walkthrough fails: it found no way `where`. */
async function standOrFail(walker, tile, where) {
  if (!(await standOn(walker, tile))) {
    throw new Error(`${walker.name} found no way ${where}`);
  }
}

/**
 * `walker` walks from the Archiv's door two steps in. Names counted from anywhere but where the
 * shots say would prove nothing: a stall fails.
 */
async function stepIntoArchiv(walker) {
  for (const step of ARCHIV.inside) {
    if (!(await stepTo(walker.page, walker.seen, step.x + 0.5, step.y + 0.5))) {
      throw new Error(`${walker.name} stalled going into the Archiv, short of ${step.x},${step.y}`);
    }
  }
}

/**
 * What the rule lets `walker` have found from here on, kept as it walks: where the Archiv's named
 * things it has found already hang (`foundKeys`), and each point it stands on, taken every 40 ms
 * until `stop` — a thing its lamp came within LAMP_REACH of on the way may be found.
 */
function walkedFrom(walker) {
  const before = foundKeys(walker.seen.view.map);
  const points = [];
  const timer = setInterval(() => {
    const at = whereIs(walker.seen);
    if (at !== null) {
      points.push(at);
    }
  }, 40);
  return { before, points, stop: () => clearInterval(timer) };
}

/**
 * The Archiv's things that carry a name on `map` — its sources, the parts lying loose, the sign —
 * each at the point its name hangs from, as render/labels.ts places it, found or not: one not
 * found yet lies on the map, in sight, without its name (`what` is then its id).
 */
function archivNameables(map) {
  const loose = (item) => item.carriedBy == null && item.delivered !== true;
  const thing = (what, x, y, found) => ({ what, x, y, found: found === true });
  const sign = map.edgeworkSign;
  return [
    ...map.manuals.map((m) => thing(m.label ?? m.id, m.x + 0.5, m.y + 0.5, m.found)),
    ...map.items.filter(loose).map((i) => thing(i.label ?? i.id, i.x, i.y, i.found)),
    ...(sign == null ? [] : [thing('LABORKENNUNG', sign.x + 0.5, sign.y + 0.5, sign.found)]),
  ].filter((it) => inArchiv(it.x, it.y));
}

/** Where a name hangs, as a key: the point of its thing, in tiles. */
const hangKey = ({ x, y }) => `${x.toFixed(2)},${y.toFixed(2)}`;

/** Where the Archiv's named things `map`'s player has found hang, by `hangKey`. */
function foundKeys(map) {
  return new Set(archivNameables(map).filter((thing) => thing.found).map(hangKey));
}

/**
 * The names `walker`'s window shows under the Archiv's things at a stop (`at`, its tile's middle),
 * and what the rule says of them (core discovery.ts) after the walk `walk` (`walkedFrom`): for
 * certain, what it had found before and what lies within FIND_REACH of where it stands — nothing
 * on the Archiv's floor stands between two of its points; at most, besides, what came within
 * LAMP_REACH of it on the way, which its lamp finds once it has rested there for 600 ms.
 */
async function namesAtStop(walker, at, walk) {
  const shown = await archivNames(walker.page, at);
  const here = whereIs(walker.seen) ?? at;
  const off = (thing, from) => Math.hypot(thing.x - from.x, thing.y - from.y);
  const things = archivNameables(walker.seen.view.map).map((thing) => ({
    ...thing,
    had: walk.before.has(hangKey(thing)),
    away: off(thing, here),
    nearest: Math.min(...[here, ...walk.points].map((from) => off(thing, from))),
  }));
  const certain = things.filter((thing) => thing.had || thing.away <= FIND_REACH);
  const may = things.filter((thing) => thing.had || thing.nearest <= LAMP_REACH);
  return { shown, certain, may };
}

/** „LABORKENNUNG 2.2" — what the rule names, and how near the walker came to it, for the log. */
const ruleSaid = (things) =>
  things.map((thing) => `${thing.what} ${thing.nearest.toFixed(1)}`).join(', ') || 'none';

/**
 * A stop's names line: the names under the Archiv's things in the walker's window, and the
 * rule's count — every certain one shown, none shown that the rule does not allow — or the run
 * fails.
 */
function reportNames(walker, shot, where, { shown, certain, may }) {
  const hangs = (name, thing) => Math.hypot(name.x - thing.x, name.y - thing.y) < 0.01;
  const missing = certain.filter((thing) => !shown.some((name) => hangs(name, thing)));
  const extra = shown.filter((name) => !may.some((thing) => hangs(name, thing)));
  const wrong = [
    ...missing.map((thing) => `${thing.what} not named`),
    ...extra.map((name) => `${name.text} named`),
  ];
  const said = wrong.length > 0 ? ` !! ${wrong.join(', ')}` : '';
  console.log(
    `${shot.padEnd(18)} ${walker.name} ${where}: ${shown.length} name(s) under its things ` +
      `(${namesSaid(shown)}); the rule: ${certain.length} for certain (${ruleSaid(certain)}), ` +
      `at most ${may.length} (${ruleSaid(may)})${said}`,
  );
  if (wrong.length > 0) {
    fail(`${shot}: ${wrong.join(', ')} ${where}`);
  }
}

/**
 * The audio line: the discovery chimes each page sounded since the run began — besides the
 * captions that came without one — and `walker`'s in the Archiv (`inArchiv`, the finds it took
 * there), at most three or the run fails.
 */
async function reportChimes(players, walker, inArchiv) {
  const pages = [];
  for (const player of players) {
    pages.push(`${player.name} ${chimesSaid((await findsOn(player.page)) ?? [])}`);
  }
  const archivChimes = inArchiv.filter((one) => one.sounded);
  const since = Date.now() - (walker.seen.view.lights.outAt ?? Date.now());
  console.log(
    `audio              discovery chimes ${seconds(since)} after the blackout: ` +
      `${pages.join(', ')}; ${walker.name} in the Archiv ${archivChimes.length} ` +
      `(${archivChimes.map(findSaid).join(', ') || 'none'})` +
      `${archivChimes.length > 3 ? ' !! more than three' : ''}`,
  );
  if (archivChimes.length > 3) {
    fail(`audio: ${archivChimes.length} discovery chimes in the Archiv`);
  }
}

/** „2 (Spind, Sicherung; 1 caption(s) without)": a page's finds that chimed, and the rest. */
function chimesSaid(finds) {
  const sounded = finds.filter((one) => one.sounded);
  const silent = finds.length - sounded.length;
  return (
    `${sounded.length} (${sounded.map(findSaid).join(', ') || 'none'}` +
    `${silent > 0 ? `; ${silent} caption(s) without` : ''})`
  );
}

// The operator pings the pressure plate from the minimap. Inspect the other
// screen, where a click through the map would have pointed into a different room.
async function captureRendezvous(sender, receiver) {
  const plate = sender.seen.view.map.plates.find(p => p.id === 'flurplatte');
  const layout = await sender.page.evaluate(() => globalThis.__escapelab?.minimap);
  if (!layout || !plate) return skip('rendezvous.png', 'no minimap or plate');
  const { ox, oy, cell, dpr } = layout;
  const canvas = sender.page.locator('.world-canvas').first();
  const box = await canvas.evaluate((el) => {
    const rect = el.getBoundingClientRect();
    return { x: rect.left + el.clientLeft, y: rect.top + el.clientTop };
  });
  const x = plate.x + 0.5;
  const y = plate.y + 0.5;
  await sender.page.mouse.click(box.x + (ox + x * cell) / dpr, box.y + (oy + y * cell) / dpr);
  const heard = await until(() => receiver.seen.lastPing?.x === x && receiver.seen.lastPing.y === y, 3000);
  if (!heard) fail('the shared minimap ping did not reach the plate');
  await sleep(600);
  await capture(receiver.page, 'rendezvous.png');
  console.log(`rendezvous.png     ${sender.name} → ${receiver.name}: ${JSON.stringify(receiver.seen.lastPing)}`);
}

/** lit-flur.png: the panel closed itself, the room the lever lit is up. */
async function captureLitFlur(player, lever) {
  const closed = await player.page
    .locator('.station-modal')
    .waitFor({ state: 'hidden', timeout: 3000 })
    .then(
      () => true,
      () => false,
    );
  await sleep(1200); // past the lights coming up
  const back = await lightPair(player.page, 'light-gl-flur.png');
  await capture(player.page, 'lit-flur.png');
  await back();
  const { events, lights, map } = player.seen.view;
  const solved = events.find((e) => e.kind === 'puzzle' && e.label.startsWith(lever.title));
  const took = solved === undefined ? '!! no solve logged' : seconds(solved.at - lights.outAt);
  console.log(
    `lit-flur.png       ${player.name}: ${map.litRooms.join(', ')} lit, the panel ` +
      `${closed ? 'closed itself' : '!! stayed open'}; the lever took ${took} from the blackout`,
  );
  if (!closed) {
    fail('the lever\'s panel did not close itself after the levers dropped');
  }
}

/**
 * The fuse lying loose for figure-carry.png, or any part lying loose where there is none: one
 * glimpsed in sight, found by nobody yet, lies loose as well.
 */
function looseItem(map) {
  const loose = map.items.filter(
    (item) => !item.known || (item.carriedBy === null && !item.delivered),
  );
  return loose.find((item) => item.kind === 'fuse') ?? loose[0];
}

/** A part as the log names it: by its label, or by its id where nobody has found it yet. */
const partName = (item) => item.label ?? item.id;

/** The missions as the server hands them out (`/missions/<id>`), by id, each fetched once. */
const definitions = new Map();

/**
 * The mission `view` plays as the server defines it: where its parts lie and where its sources
 * may lie — what a player has to go and look at, since nothing is found from across the room
 * (core discovery.ts).
 */
async function definitionOf(view) {
  const id = view.missionId;
  if (!definitions.has(id)) {
    const res = await globalThis.fetch(`${BASE}/missions/${encodeURIComponent(id)}`);
    if (!res.ok) {
      throw new Error(`GET /missions/${id} answered ${res.status}: no definition to look in`);
    }
    definitions.set(id, await res.json());
  }
  return definitions.get(id);
}

/**
 * The part `player` goes to carry for figure-carry.png: the one its view shows lying loose
 * (`looseItem`) — in sight, or found by the crew — or else one the mission lays out that the crew
 * has not come across, at its tile's middle, a fuse first: walking up to it is what finds it.
 * Undefined where the mission lays out none.
 */
async function partToCarry(player) {
  const { map } = player.seen.view;
  const shown = looseItem(map);
  if (shown !== undefined) {
    return shown;
  }
  const known = new Set(map.items.filter((item) => item.known).map((item) => item.id));
  const laid = ((await definitionOf(player.seen.view)).map.items ?? [])
    .filter((item) => !known.has(item.id))
    .map((item) => ({ id: item.id, label: item.label, x: item.x + 0.5, y: item.y + 0.5 }));
  return laid.find((item) => /sicherung/i.test(item.label)) ?? laid[0];
}

/**
 * How far off the middle of a part lying loose a player stands to see it bob, tiles: 0.3 inside
 * the client's 0.9 of reach, and far enough that the figure's boots stay off the part's own
 * pixels. Measured on N-phone, the bob's cost against unmoved: 0.25 at 0.7 tiles, 0.6 at 0.45,
 * where the boots stand over the fuse's end, and about 0.9 at 0.3.
 */
const BESIDE = 0.6;

/**
 * Where a player can stand beside `item` and reach it, rather than on it, where the figure
 * would hide it: BESIDE off its middle over the first floor tile next to it to the north, west,
 * east or south that no wall, shut door, furniture or plate takes; null where there is none.
 */
function besideItem(map, item) {
  const x = Math.floor(item.x);
  const y = Math.floor(item.y);
  const taken = new Set([
    ...furniture(map),
    ...shutOn(map),
    ...map.plates.map((plate) => `${plate.x},${plate.y}`),
  ]);
  const ways = [
    [0, -1],
    [-1, 0],
    [1, 0],
    [0, 1],
  ];
  const free = ([dx, dy]) =>
    map.tiles[y + dy]?.[x + dx] === '.' && !taken.has(`${x + dx},${y + dy}`);
  const way = ways.find(free);
  if (way === undefined) {
    return null;
  }
  const [dx, dy] = way;
  return { tile: { x: x + dx, y: y + dy }, x: item.x + BESIDE * dx, y: item.y + BESIDE * dy };
}

/**
 * How far the part the E prompt names on `page` rises now, in tiles, the grey of the canvas round
 * `item` — 0.4 tiles each way of its middle, from 0.32 above it to 0.3 below, short of its label —
 * and which of those pixels are the part's own: its silhouette from the glow's probe, where the
 * frame drew it risen. All off the same frame, on the camera's whole-pixel grid as the frame drew
 * it (client render/grid.ts `snapCamera`), so that a camera still easing moves the crop with it.
 */
function bobRead(page, item) {
  return page.evaluate(({ x, y }) => {
    const glow = globalThis.__escapelab?.highlight;
    const camera = globalThis.__escapelab?.camera;
    const canvas = document.querySelector('.world-canvas');
    if (glow == null || camera === undefined || canvas === null) {
      return null;
    }
    const s = camera.scale;
    // The lab's origin on the canvas, on whole pixels as the frame drew it.
    const ox = Math.round(canvas.width / 2 - camera.x * s);
    const oy = Math.round(canvas.height / 2 - camera.y * s);
    const left = Math.round(ox + (x - 0.4) * s);
    const top = Math.round(oy + (y - 0.32) * s);
    const width = Math.round(0.8 * s);
    const height = Math.round(0.62 * s);
    const { data } = canvas.getContext('2d').getImageData(left, top, width, height);
    const shape = glow.pixels();
    /** Whether the crop's pixel `i` lies on the part's silhouette, the part risen by its lift. */
    const own = (i) => {
      const tx = (left + (i % width) + 0.5 - ox) / s - glow.x;
      const ty = (top + Math.floor(i / width) + 0.5 - oy) / s - glow.y + glow.lift;
      const col = Math.floor(tx * shape.level) - shape.left;
      const row = Math.floor(ty * shape.level) - shape.top;
      const inside = col >= 0 && row >= 0 && col < shape.width && row < shape.height;
      return inside && shape.silhouette[row * shape.width + col] >= 128 ? 1 : 0;
    };
    const grey = [];
    const mask = [];
    for (let i = 0; i < width * height; i++) {
      grey.push(0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2]);
      mask.push(own(i));
    }
    return { lift: glow.lift, scale: s, width, height, grey, mask };
  }, item);
}

/**
 * The first read of the part bobbing on `page` as it stands highest or lowest — on the side of
 * its middle `side` names (1 up, -1 down, 0 either) — within `ms`, more than a bob by default.
 */
async function atBobPeak(page, item, side = 0, ms = 2500) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    const read = await bobRead(page, item);
    if (read !== null && Math.abs(read.lift) >= 0.9 * ART_PX && read.lift * side >= 0) {
      return read;
    }
    await sleep(20);
  }
  return null;
}

/**
 * Two reads of the part bobbing on `page` at opposite peaks, within `ms` each, fuse-bob-1.png
 * and fuse-bob-2.png shot right after them — counted once a run (`counted`), shot anew on a
 * second pair — and whether they show it bob (glowcheck.mjs `bobVerdict`).
 */
async function bobPair(page, item, ms, counted) {
  const shoot = (name) =>
    counted ? capture(page, name) : page.screenshot({ path: join(OUT, name) });
  const first = await atBobPeak(page, item, 0, ms);
  await shoot('fuse-bob-1.png');
  const second = first === null ? null : await atBobPeak(page, item, -Math.sign(first.lift), ms);
  await shoot('fuse-bob-2.png');
  return { first, second, verdict: bobVerdict(first, second) };
}

/**
 * fuse-bob-1.png and fuse-bob-2.png: before figure-carry.png the host steps up beside the
 * part lying loose (`besideItem`), BESIDE off its middle, until the E prompt names it — its glow
 * on (`glowNaming`): it bobs a pixel of the art up and down over two seconds, its glow with it
 * (client world/render/highlight.ts). The first shot is taken as it stands highest or lowest,
 * the second as it next stands the other way, read for it rather than timed, so that a slow page
 * cannot land it on the middle; the part's own pixels have to move as its lifts say (`bobPair`).
 * Where the first pair shows no bob the host steps back onto its spot, the glow on again, and a
 * second pair is taken within the next 4 s; only where that shows none either does the run fail
 * (`reportBob`). Skipped where there is no floor beside it to stand on.
 */
async function captureBob(player, item) {
  const { page, seen, name } = player;
  const beside = besideItem(seen.view.map, item);
  const there =
    beside !== null &&
    (await standOn(player, beside.tile)) &&
    (await stepTo(page, seen, beside.x, beside.y));
  if (!there) {
    skip('fuse-bob-*.png', `no floor to stand on beside "${partName(item)}"`);
    return;
  }
  const subject = { of: 'item', id: item.id };
  if ((await glowNaming(page, subject, 3000)) === null) {
    const where = `${name} stands beside "${partName(item)}"`;
    console.log(`fuse-bob-*.png     !! ${where}, but nothing glows`);
    fail(`fuse-bob: the E prompt beside "${partName(item)}" names nothing that glows`);
    return;
  }
  await sleep(400); // the camera settles once the walk is over
  const at = whereIs(seen);
  const who = `${name} ${Math.hypot(at.x - item.x, at.y - item.y).toFixed(2)} tiles off`;
  const pair = await bobPair(page, item, 2500, true);
  if (pair.verdict.fine) {
    reportBob(who, item, pair, null);
    return;
  }
  // Once more, back on its spot: the second pair within the next 4 s.
  await stepTo(page, seen, beside.x, beside.y);
  const glowing = (await glowNaming(page, subject, 1000)) !== null;
  const none = { first: null, second: null, verdict: bobVerdict(null, null) };
  reportBob(who, item, pair, glowing ? await bobPair(page, item, 2000, false) : none);
}

/** A read of the part at a peak as the log gives it: which way it stood, by how much of the art. */
const peakSaid = (read) =>
  read === null
    ? '!! not rising or sinking'
    : `${read.lift >= 0 ? 'up' : 'down'} ${(Math.abs(read.lift) / ART_PX).toFixed(2)} px`;

/** A number for the log to a tenth; „?" where there is none. */
const tenth = (value) => (value === null ? '?' : value.toFixed(1));

/** A pair of reads (`bobPair`) as the log gives it: the peaks, and how the part's pixels moved. */
function pairSaid({ first, second, verdict }) {
  const { shift } = verdict;
  const moved = shift === null ? '?' : `${Math.abs(shift)} px ${shift >= 0 ? 'down' : 'up'}`;
  return (
    `${peakSaid(first)}, then ${peakSaid(second)} of the art; its ${verdict.pixels} own ` +
    `pixels (spread ${tenth(verdict.spread)}) moved ${moved} (${tenth(verdict.expected)} ` +
    `expected), off by ${tenth(verdict.cost)} against ${tenth(verdict.still)} unmoved` +
    (verdict.fine ? '' : ' !! no bob')
  );
}

/**
 * The bob check's line in the log: the part has to show its bob on the first pair of reads, or
 * on the second, taken once more, or the run fails (glowcheck.mjs `bobVerdict`).
 */
function reportBob(who, item, pair, again) {
  const second = again === null ? '' : `; once more: ${pairSaid(again)}`;
  console.log(`fuse-bob-*.png     ${who} "${partName(item)}": ${pairSaid(pair)}${second}`);
  if (!pair.verdict.fine && !again?.verdict.fine) {
    fail(`fuse-bob: "${partName(item)}" did not bob a pixel between the two shots`);
  }
}

/**
 * figure-carry.png: after the lever the host walks to the fuse lying in the
 * Archiv — any part lying loose, where a map has no fuse — stands beside it
 * as it bobs (captureBob), picks it up with E and is shot at 1440×1000
 * holding it before the chest. Then it puts it down with Q and walks back to
 * where it stood, so that the walkthrough goes on with free hands. Skipped
 * where nothing lies loose or no way leads to it; fails where E picks nothing
 * up or Q puts nothing down.
 */
async function captureCarry(player) {
  const item = await partToCarry(player);
  if (item === undefined) {
    skip('figure-carry.png', 'nothing lies loose to carry on this map');
    skip('fuse-bob-*.png', 'nothing lies loose to bob on this map');
    return;
  }
  const home = tileOf(player.seen);
  const spot = { x: Math.floor(item.x), y: Math.floor(item.y) };
  await captureBob(player, item);
  if (home === null || !(await standOn(player, spot))) {
    skip('figure-carry.png', `no open way to "${partName(item)}" at ${spot.x},${spot.y}`);
    return;
  }
  const you = player.seen.view.you.id;
  const held = () =>
    player.seen.view.map.items.some((one) => one.id === item.id && one.carriedBy === you);
  for (let i = 0; i < 3 && !held(); i++) {
    await player.page.keyboard.press('e');
    await until(held, 1500);
  }
  if (!held()) {
    fail(`figure-carry.png: ${player.name} stood on "${partName(item)}", but E picked nothing up`);
    return;
  }
  await player.page.setViewportSize(COLD_OPEN);
  await sleep(600);
  await capture(player.page, 'figure-carry.png');
  await player.page.keyboard.press('q');
  const down = await until(() => !held(), 3000);
  console.log(
    `figure-carry.png   ${player.name} @ ${COLD_OPEN.width}x${COLD_OPEN.height} holds ` +
      `"${partName(item)}", picked up at ${spot.x},${spot.y}; ` +
      (down ? 'put down again with Q' : '!! Q put nothing down'),
  );
  if (!down) {
    fail(`figure-carry.png: ${player.name} pressed Q, but still carries "${partName(item)}"`);
  }
  await player.page.setViewportSize(SIZES[0]);
  await sleep(300);
  if (!(await standOn(player, home))) {
    const from = `from "${partName(item)}"`;
    throw new Error(`${player.name} found no way back to ${home.x},${home.y} ${from}`);
  }
}

/**
 * The floor tile a note of the last shift is read from: its own on the floor;
 * on a wall, the floor its face looks into — south first, then north, east
 * and west (core's noteSpot); null where there is none.
 */
function readFrom(map, note) {
  const floor = (x, y) => map.tiles[y]?.[x] === '.';
  if (floor(note.x, note.y)) {
    return { x: note.x, y: note.y };
  }
  const face = [
    [0, 1],
    [0, -1],
    [1, 0],
    [-1, 0],
  ].find(([dx, dy]) => floor(note.x + dx, note.y + dy));
  return face === undefined ? null : { x: note.x + face[0], y: note.y + face[1] };
}

/**
 * note.png: `player` walks up to the nearest note of the last shift its view
 * places — one the crew has found, or one in the player's sight — and finds
 * it as it comes up, then presses E: its slip has to come up with the words
 * the view gives whoever stands there, and the run report has to log it
 * read, for nothing: no time, no alarm. Then the slip goes and the player
 * walks back. Skipped where the view places no note the player can walk to.
 */
async function captureNote(player) {
  const map = player.seen.view.map;
  const home = tileOf(player.seen);
  const [found] = map.notes
    .map((note) => ({ note, spot: readFrom(map, note) }))
    .filter(({ spot }) => spot !== null && stepsTo(player.seen, spot) !== Infinity)
    .sort((a, b) => stepsTo(player.seen, a.spot) - stepsTo(player.seen, b.spot));
  if (found === undefined) {
    skip('note.png', `no note of the last shift on ${player.name}'s map within walking reach`);
    return;
  }
  const { note, spot } = found;
  const at = await standOn(player, spot);
  const { deadlineAt, alarms } = player.seen.view;
  const slip = player.page.locator('.note-modal');
  if (!at || !(await interactUntil(player, slip, noteTarget(note.index, spot)))) {
    throw new Error(`${player.name} stands at the note at ${note.x},${note.y}, but no .note-modal`);
  }
  await sleep(400); // past its fade-in
  await capture(player.page, 'note.png');
  const shown = await textOf(slip.locator('.pinned-note-text'));
  const logged = await until(() => player.seen.view.events.some((e) => e.kind === 'note'), 3000);
  const free =
    player.seen.view.deadlineAt === deadlineAt && player.seen.view.alarms.count === alarms.count;
  const right = shown !== null && shown === player.seen.view.noteHere?.text;
  console.log(
    `note.png           ${player.name} at the note on ${note.x},${note.y}: ` +
      `${right ? `„${shown}"` : `!! the slip says „${shown}"`}; ` +
      `${logged ? 'the run report says „Notiz gelesen"' : '!! not in the run report'}, ` +
      `${free ? 'for nothing' : '!! it cost time or an alarm'}`,
  );
  if (!right || !logged || !free) {
    fail(`note.png: slip „${shown}", logged ${logged}, free ${free}`);
  }
  await player.page.keyboard.press('Escape');
  await slip.waitFor({ state: 'hidden', timeout: 3000 });
  if (home !== null && !(await standOn(player, home))) {
    throw new Error(`${player.name} found no way back to ${home.x},${home.y} from the note`);
  }
}

/**
 * sign.png for a player spawned within sight of the Laborkennung: its note
 * is up at once. Returns that player, if any.
 */
async function signAtSpawn(players) {
  const atSign = players.find((p) => p.seen.view.presence.signSeen);
  if (atSign !== undefined) {
    await inGroup('reading', () => captureSign(atSign.page, atSign.name));
  }
  return atSign;
}

/**
 * A mission's intro, the power on, then the lights failing, as the intro group takes it: the
 * opening's shot (intro-pan.png), the host's skip counted on the guest's phone (intro-skip.png),
 * the opening on a large phone (intro-phone-932.png), sign.png for a player spawned at the
 * Laborkennung (signAtSpawn), the host in the lit lab (cold-open.png), the guest's skip and with
 * it the blackout's beat on both (intro-title.png, intro-title-phone.png) — both pages skip, so
 * that the pinned plan keeps its timing — and blackout.png. Returns the player at the sign, if
 * any.
 */
async function introShots(host, guest) {
  await captureIntroShot(host);
  await captureIntroSkip(host, guest);
  await captureOpeningLarge(guest);
  const atSign = await signAtSpawn([host, guest]);
  await captureColdOpen(host);
  await captureIntroTitle(host, guest);
  await captureBlackout(host);
  return atSign;
}

/**
 * The opening where the run leaves intro out: the host skips it once its first line and the skip
 * are up, sign.png comes for a player spawned at the Laborkennung (signAtSpawn), the guest skips
 * it too, and the lights go out over both (`lightsOut`), as after intro-title.png. Returns the
 * player at the sign, if any.
 */
async function skipTheOpening(host, guest) {
  await attached(host.page.locator('.intro-subtitle'), 8000);
  await attached(host.page.locator('.intro-skip'), 3000);
  await host.page.keyboard.press('Space');
  const atSign = await signAtSpawn([host, guest]);
  // A press, not a touch, as in captureIntroTitle: a touch would take the phone fullscreen.
  await guest.page.locator('.intro').click();
  await lightsOut(host);
  return atSign;
}

/**
 * Blackout past its opening: the motes in the host's lamp (dust.png); the host's room dead, the
 * partner heard on its side and the Leitstelle's first line on the guest's radio — listened for
 * since the opening began (`listening`), on the guest's page so that the host's frame samples
 * are left alone; the lever the first station is (lever.png, lit-flur.png); and the guest's walk
 * into the Archiv (discover-*.png).
 */
async function afterTheLights(host, guest, listening) {
  await inGroup('graphics', () => captureDust(host));
  await inGroup('audio', () => soundOfTheBlackout(host, guest, listening));
  await throwLever([host, guest]);
  await captureDiscovery(guest, host);
}

/** After the blackout: the host's room dead, the partner heard on its side, the first line. */
async function soundOfTheBlackout(host, guest, listening) {
  await bedDead(host, 'after the blackout');
  await partnerSide(host, guest, 'after the blackout');
  await checkRadioVoice(guest, listening, 'the blackout', startLineOf(guest));
}

/** The furniture standing tall, which a figure behind shows only above (client world/depth.ts). */
const TALL_DECOR = new Set(['shelf', 'rack']);

/**
 * The tall piece of furniture with free floor behind it that `player` reaches in the fewest
 * steps, and that floor; null where there is none.
 */
function shelfToHideBehind(player) {
  const { map } = player.seen.view;
  const solid = furniture(map);
  const taken = new Set([...map.stations, ...map.plates].map((t) => `${t.x},${t.y}`));
  const free = (x, y) =>
    map.tiles[y]?.[x] === '.' && !solid.has(`${x},${y}`) && !taken.has(`${x},${y}`);
  const options = map.decor
    .filter((piece) => TALL_DECOR.has(piece.kind) && free(piece.x, piece.y - 1))
    .map((piece) => ({ piece, behind: { x: piece.x, y: piece.y - 1 } }))
    .map((option) => ({ ...option, steps: stepsTo(player.seen, option.behind) }))
    .filter((option) => option.steps !== Infinity)
    .sort((a, b) => a.steps - b.steps);
  return options[0] ?? null;
}

/**
 * depth-behind-shelf.png: `player` walks into the aisle behind the nearest shelf (or rack) with
 * free floor behind it and stands pressed up to it, and is shot round its figure: the shelf in
 * front is drawn again over its lower part (client world/depth.ts, render/occluders.ts), its
 * name over all of it — the page's graphics probe has to say the shelf hides it, or the run
 * fails. Then it walks back. Skipped where no such shelf is in reach.
 */
async function captureDepth(player) {
  const option = shelfToHideBehind(player);
  const home = tileOf(player.seen);
  if (option === null || home === null || !(await standOn(player, option.behind))) {
    skip('depth-behind-shelf.png', 'no shelf with free floor behind it in reach');
    return;
  }
  const { piece } = option;
  await stepTo(player.page, player.seen, piece.x + 0.5, piece.y - 0.36);
  const you = player.seen.view.you.id;
  const hidden = (probe) =>
    probe.hidden.some(
      (one) => one.id === you && one.by.some((by) => by.x === piece.x && by.y === piece.y),
    );
  const probe = await graphicsWhen(player.page, hidden, 3000);
  const at = whereIs(player.seen);
  await shootAround(player.page, 'depth-behind-shelf.png', at, 2.4);
  console.log(
    `depth-behind-shelf ${player.name} at ${at.x.toFixed(2)},${at.y.toFixed(2)} behind the ` +
      `${piece.kind} at ${piece.x},${piece.y}: ` +
      (probe === null ? '!! drawn over it, not behind it' : 'only the upper part shows'),
  );
  if (probe === null) {
    fail(`depth-behind-shelf.png: the ${piece.kind} at ${piece.x},${piece.y} hid nothing`);
  }
  if (!(await standOn(player, home))) {
    throw new Error(`${player.name} found no way back to ${home.x},${home.y} from the shelf`);
  }
}

/**
 * The run's first moments, once a mission with an intro (`intro`) is past its opening and its
 * lever (afterTheLights): Anna carries what lies loose for a moment (figure-carry.png), hides
 * behind a shelf (depth-behind-shelf.png) and reads the nearest note of the last shift found
 * (note.png); the draw — who works the first station, who reads — and, without an intro,
 * sign.png for a player spawned at the Laborkennung, whose note is up as soon as the briefing is
 * gone, and the Leitstelle's first line, heard on Ben's radio as the briefing ends. Returns both
 * and the player at the sign (`signedEarly` where the opening found one), if any.
 */
async function firstMoments(anna, ben, { intro, signedEarly }) {
  const firstLine = () => startLineOf(ben);
  const opening = intro ? null : whenOn('audio', () => hearRadio(ben, 40_000, firstLine));
  await inGroup('graphics', () => captureCarry(anna));
  await inGroup('graphics', () => captureDepth(anna));
  await inGroup('reading', () => captureNote(anna));
  const [operator, reader] = operatorFirst([anna, ben]);
  console.log(`the draw:          ${operator.name} works the first station, ${reader.name} reads`);
  const atSign = intro ? signedEarly : await signAtSpawn([reader, operator]);
  if (opening !== null) {
    await inGroup('audio', () => checkRadioVoice(ben, opening, 'the briefing', startLineOf(ben)));
  }
  return { operator, reader, atSign };
}

/** Resolves true once `locator` is in the page, false after `ms`. */
function attached(locator, ms) {
  return locator.waitFor({ state: 'attached', timeout: ms }).then(
    () => true,
    () => false,
  );
}

/** The console a player works, as its view names it: „Pult A". */
function seatOf(player) {
  return `Pult ${String(player.seen.view.puzzle?.console ?? '?').toUpperCase()}`;
}

/**
 * One stage of the Signalkette: `presser` clicks the keys of the sequence the
 * sender's view shows, in its order and ~150 ms apart, each press counted
 * before the next and its done-lamp lit on both panels — by the sign on it,
 * or, at consoles with the legend, by the row and shape `pinned` gives each
 * sign. The last press moves the stage on, or solves the station. Throws at
 * the press that fails; returns how many signs went in.
 */
async function pressStage(sender, presser, pinned = null) {
  const { puzzle, currentPuzzleIndex } = sender.seen.view;
  const { stage, sequence } = puzzle;
  const keys = '.station-modal .signal-key';
  const keyFor = (i, token) =>
    pinned === null
      ? `${keys}[data-token="${token}"]`
      : `${keys}[data-row="${pinned[i]?.row}"][data-shape="${pinned[i]?.shape}"]`;
  // `waitFor` wants one element: the first key stands for the twelve.
  if (!(await attached(presser.page.locator(keys).first(), 3000))) {
    throw new Error(`${presser.name} is to press stage ${stage}, but the panel has no ${keys}`);
  }
  const through = () => {
    const view = presser.seen.view;
    return view.currentPuzzleIndex > currentPuzzleIndex || (view.puzzle?.stage ?? 0) > stage;
  };
  const lamp = (page, i) => page.locator('.station-modal .signal-lamp--lit').nth(i);
  for (const [i, sign] of sequence.entries()) {
    await presser.page.locator(keyFor(i, sign)).click({ timeout: 3000 });
    const last = i === sequence.length - 1;
    const counted = await until(
      () => (last ? through() : presser.seen.view.puzzle?.done === i + 1),
      3000,
    );
    if (!counted) {
      const now = presser.seen.view.puzzle;
      throw new Error(
        `${presser.name} pressed "${signSaid(sign)}", sign ${i + 1} of ${sequence.length} in ` +
          `stage ${stage}, but it did not count (done ${now?.done}, last result ` +
          `${now?.lastResult})`,
      );
    }
    // The last press clears the lamps: the next stage starts dark.
    if (!last) {
      const panels = [sender, presser];
      const lit = await Promise.all(panels.map(({ page }) => attached(lamp(page, i), 2000)));
      const dark = panels.filter((_, k) => !lit[k]).map(({ name }) => name);
      if (dark.length > 0) {
        throw new Error(`sign ${i + 1} counted, but its lamp is dark for ${dark.join(' and ')}`);
      }
    }
    await sleep(150);
  }
  return sequence.length;
}

/**
 * console-plate.png: the heads of a station's two devices as their players see them, one over
 * the other — the label plate, the LED and, engraved under them, what each machine does. Each
 * head has to engrave what the view says its console's machine does (`puzzle.plate`), and the
 * two have to differ, or the run fails.
 */
async function capturePlates(seats, title) {
  const heads = [];
  for (const [player, spot] of seats) {
    const head = player.page.locator('.station-modal .device-head');
    const line = head.locator('.device-purpose');
    const shown = (await line.count()) === 0 ? null : (await line.textContent())?.trim();
    const said = player.seen.view.puzzle?.plate ?? null;
    heads.push({ console: spot.console, shown, said, png: await head.screenshot() });
  }
  // One sheet, the two heads one over the other on the bezel's dark.
  const sheet = await browser.newPage({ viewport: { width: 800, height: 400 } });
  const style =
    'body { margin: 0; background: #0b0f13; } ' +
    '.plates { display: inline-flex; flex-direction: column; gap: 12px; padding: 12px; }';
  const img = ({ png }) => `<img src="data:image/png;base64,${png.toString('base64')}">`;
  const plates = `<div class="plates">${heads.map(img).join('')}</div>`;
  await sheet.setContent(`<style>${style}</style>${plates}`);
  await captureElement(sheet.locator('.plates'), 'console-plate.png');
  await sheet.close();
  const said = heads.map((h) => `Pult ${h.console.toUpperCase()} „${h.shown ?? '!! nothing'}"`);
  console.log(`console-plate.png  "${title}": ${said.join(' · ')}`);
  const wrong = heads.filter(({ shown, said: plate }) => shown === null || shown !== plate);
  if (wrong.length > 0 || heads[0]?.shown === heads[1]?.shown) {
    const what = heads.map((h) => `${h.console} shows "${h.shown}", the view says "${h.said}"`);
    fail(`console-plate.png: ${what.join('; ')}`);
  }
}

/**
 * What `player`'s device and voice say of the station's intercom with `partner`: the PARTNER
 * LED's line, and whether the page plays the partner over it in full — its voice naming them
 * on the intercom, their volume at 1 (`window.__escapelab.voice`).
 */
async function partnerOnAir(player, partner) {
  const detail = player.page.locator('.station-modal .device-led--green .device-led-detail');
  const id = partner.seen.view.you.id;
  const voice = await voiceOf(player.page);
  const line = await textOf(detail);
  const gain = voice?.gains?.[id] ?? null;
  const inFull = voice?.intercom?.includes(id) === true && gain === 1;
  return { line, inFull, gain, ok: inFull && /· Funk$/.test(line ?? '') };
}

/**
 * partner-funk.png: the PARTNER LED line of the first seat's device at a station with two
 * consoles, both players at them, while the station's intercom carries the voice between them
 * (client voice/intercom.ts). On each device the line has to name the partner with „· Funk"
 * after where they stand, and each page has to play the partner over the intercom in full, or
 * the run fails; each gets LINK_MS to say so.
 */
async function capturePartnerFunk(seats, title) {
  const said = [];
  for (const [player] of seats) {
    const partner = seats.map(([other]) => other).find((other) => other !== player);
    let seen = await partnerOnAir(player, partner);
    for (const end = Date.now() + LINK_MS; !seen.ok && Date.now() < end; ) {
      await sleep(250);
      seen = await partnerOnAir(player, partner);
    }
    said.push({ player, partner, ...seen });
  }
  const [[first]] = seats;
  await captureElement(first.page.locator('.station-modal .device-leds'), 'partner-funk.png');
  const lines = said.map(
    ({ player, partner, line, inFull, gain }) =>
      `${player.name} „PARTNER ${line ?? '!! no green LED'}", ` +
      (inFull ? `${partner.name} in full over the intercom` : `!! ${partner.name} at ${gain}`),
  );
  console.log(`partner-funk.png   "${title}": ${lines.join('; ')}`);
  const off = said.filter(({ ok }) => !ok).map(({ player }) => player.name);
  if (off.length > 0) {
    fail(`partner-funk.png: ${off.join(' and ')} not on the intercom with the partner`);
  }
}

/**
 * console-a.png, console-b.png: a station with two consoles, whatever its
 * kind — the one after a solved sync station, or a first one the crew got
 * into (`manBothConsoles`). The operator walks to console A, the reader to
 * console B, and E opens each; both panels are captured at laptop size,
 * their heads together (console-plate.png, `capturePlates`), the
 * guest's window going back to its phone size after, and the log names the
 * panel's kind. A Signalkette the crew then works until it solves
 * (`solveSignal`); at a fuse box the meter measures every wire once
 * (`measureEveryWire`); any other kind is left open. Throws with the step
 * that failed.
 */
async function captureConsoles(operator, reader) {
  const armed = operator.seen.view.map.stations.filter((s) => s.status === 'armed');
  const consoleA = armed.find((s) => s.console === 'a');
  const consoleB = armed.find((s) => s.console === 'b');
  if (consoleA === undefined || consoleB === undefined) {
    const why = armed.length === 0 ? 'no station is armed' : `"${armed[0].title}" has one console`;
    await inGroup('devices', () => skip('console-*.png', why));
    return;
  }
  const title = consoleA.title;
  const crew = [operator, reader];
  const seats = [
    [operator, consoleA],
    [reader, consoleB],
  ];
  await walkToConsoles(seats, title);
  // Console A glows for its player before E — in Blackout in the Maschinenraum still dark.
  const glowing = { subject: { of: 'station', x: consoleA.x, y: consoleA.y } };
  const said = `console A of "${title}"`;
  const shot = 'highlight-console.png';
  await inGroup('graphics', () => captureHighlight(operator, { ...glowing, said }, shot));
  const kind = await openConsoles(seats, title);
  await atOpenConsoles(crew, seats, title, kind);
  if (kind === 'signal') {
    await solveSignal(crew, title);
  } else if (kind === 'circuit') {
    await inGroup('devices', () => measureEveryWire(reader, title));
  } else {
    console.log(`consoles           "${title}" is a ${kind} panel: captured, left open`);
  }
}

/** Each player of `seats` walks up to its console of `title`; throws where one finds no way. */
async function walkToConsoles(seats, title) {
  for (const [player, spot] of seats) {
    if (!(await walkNear(player.page, player.seen, spot))) {
      throw new Error(
        `${player.name} found no way to console ${spot.console} of "${title}" ` +
          `at ${spot.x},${spot.y}`,
      );
    }
  }
}

/**
 * E opens each console of `seats` on its player's page; the panels' kind, which both have to
 * show alike. Throws where a panel does not open, or the two are not one station's.
 */
async function openConsoles(seats, title) {
  for (const [player, spot] of seats) {
    const modal = player.page.locator('.station-modal');
    if (!(await interactUntil(player, modal, consoleTarget(spot)))) {
      throw new Error(
        `${player.name} stands at console ${spot.console} of "${title}", ` +
          `but no .station-modal after ${TRIES}`,
      );
    }
  }
  const crew = seats.map(([player]) => player);
  const kindOf = (player) => player.seen.view.puzzle?.kind ?? null;
  await until(() => crew.every((p) => kindOf(p) !== null), 3000);
  const kind = kindOf(crew[0]);
  if (kind === null || kindOf(crew[1]) !== kind) {
    const panels = crew.map((p) => `${p.name} ${kindOf(p)}`).join(', ');
    throw new Error(`both stand at "${title}", but not at one open panel: ${panels}`);
  }
  return kind;
}

/**
 * Both consoles of `title` open: their panels at laptop size and their heads together
 * (shootConsoles), the station's intercom (partner-funk.png), each window back at its own size,
 * the notepad beside each device (device-notepad*.png), and the host's frames idle at its panel
 * (idleAtPanel).
 */
async function atOpenConsoles(crew, seats, title, kind) {
  const sizes = crew.map(({ page }) => page.viewportSize());
  await inGroup('devices', () => shootConsoles(crew, seats, title, kind));
  await inGroup('voice', () => capturePartnerFunk(seats, title));
  for (const [i, { page }] of crew.entries()) {
    if (sizes[i] !== null) {
      await page.setViewportSize(sizes[i]);
    }
  }
  await sleep(300); // past the resize
  await inGroup('reading', () => notingAtDevices(crew));
  await idleAtPanel(crew, title);
}

/**
 * console-a.png, console-b.png: both panels of `title` at laptop size, each logged with whether
 * it fits sideways, then their heads together (console-plate.png, `capturePlates`).
 */
async function shootConsoles(crew, seats, title, kind) {
  await Promise.all(crew.map(({ page }) => page.setViewportSize(SIZES[0])));
  await sleep(500); // the layout settles, the panel past its fade-in
  for (const [player, spot] of seats) {
    await capture(player.page, `console-${spot.console}.png`);
    const over = await sideways(player.page, '.station-modal .panel');
    console.log(
      `console-${spot.console}.png      ${player.name} at ${seatOf(player)}: "${title}", ` +
        `${kind} panel, ${over > 0 ? `!! +${over}px sideways` : 'fits sideways'}`,
    );
  }
  await capturePlates(seats, title);
}

/**
 * The players whose device-notepad.png is still owed: their first open device was a terminal,
 * whose prompt takes every key — N types there, and only a finger has the notepad's tab. The
 * next device of theirs without a prompt pays it (`payDeviceNoting`).
 */
const devicePadOwed = new Set();

/** Whether `page`'s open device has a prompt that holds the keyboard, and no finger's tab. */
async function promptHoldsKeys(page) {
  const touch = await page.evaluate(() => globalThis.matchMedia('(pointer: coarse)').matches);
  return !touch && (await page.locator('.station-modal .servers-input').count()) > 0;
}

/**
 * device-notepad.png, device-notepad-phone.png: the notepad beside each open device of `crew` —
 * at a terminal worked by keys it is owed until that player's next device (`devicePadOwed`).
 */
async function notingAtDevices(crew) {
  for (const player of crew) {
    const phone = (player.page.viewportSize()?.width ?? 0) <= 560;
    if (await promptHoldsKeys(player.page)) {
      devicePadOwed.add(player);
      console.log(
        `device-notepad.png ${player.name}: a terminal, its prompt takes N — taken at the next ` +
          'device without one',
      );
    } else {
      await captureDeviceNoting(player, phone ? 'device-notepad-phone.png' : 'device-notepad.png');
    }
  }
}

/** device-notepad.png where `player` still owes it, at the device open now (`notingAtDevices`). */
async function payDeviceNoting(player) {
  if (devicePadOwed.delete(player)) {
    await inGroup('reading', () => captureDeviceNoting(player, 'device-notepad.png'));
  }
}

/**
 * The world under an open panel is the game's own cost: it keeps the budget too. The traced page
 * of `crew` is sampled idle at the open `title` panel, then looked at density 2 as well
 * (panel-dpr2.png).
 */
async function idleAtPanel(crew, title) {
  const watched = crew.find((player) => player.traced);
  if (watched === undefined) {
    return;
  }
  await sleep(300); // past the resize
  const idle = `idle at the open "${title}" panel`;
  await frameWindow(watched.page, idle, () => sleep(SAMPLE_MS));
  panelSampled = true;
  const quiet = () => sleep(SAMPLE_MS);
  await inGroup('graphics', () => keySceneAtTwo(watched, idle, quiet, 'panel-dpr2.png'));
}

/** The angle the meter's needle stands at on the page right now, transition and all, in °. */
function needleOnPage(page) {
  return page.evaluate(() => {
    const needle = document.querySelector('.station-modal .gauge-needle');
    const turn = needle === null ? 'none' : document.defaultView.getComputedStyle(needle).transform;
    // matrix(cos, sin, −sin, cos, x, y): the angle is atan2(sin, cos).
    const [a = 1, b = 0] = (turn.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi) ?? []).map(Number);
    return Math.round((Math.atan2(b, a) * 180 * 10) / Math.PI) / 10;
  });
}

/** The needle's angle for a reading, as CircuitPanel's needleAngle: −90° at 0 V, +90° at 250 V. */
const needleFor = (volts) => -90 + (Math.min(250, Math.max(0, volts)) / 250) * 180;

/** Wire `i`'s reading on the meter's socket as soon as it comes in, every 5 ms; null by `end`. */
async function readingIn(meter, i, end) {
  const reading = () => meter.seen.view.puzzle?.readings?.[i] ?? null;
  while (reading() === null && Date.now() < end) {
    await sleep(5);
  }
  return reading();
}

/** How far into its swing meter-swing.png holds the needle, ms: some 40 % of its way there. */
const SWING_HOLD_MS = 60;
/** How far a reading has to move the needle for meter-swing.png to show it, in °. */
const SWING_DEG = 35;

/**
 * In the page, before a probe key is pressed, until releaseNeedle: the needle's first swing after
 * the press — the transition of its turn (client styles/devices.css), taken as the turn's style
 * changes — is paused `ms` into it, so that a shot however late finds the needle on its way;
 * `window.__needleHold` (pageclock.mjs `NeedleHold`) notes on the page's clock when the probe
 * went down, when the swing began and how long it runs. Its `transitionrun` would come only with
 * the page's next frame: where that lands after the swing's 600 ms, there is nothing to hold. A
 * swing begun before the press is never taken: the hold waits for the press.
 */
function holdNeedle(ms) {
  const needle = document.querySelector('.station-modal .gauge-needle');
  const t0 = globalThis.performance.now();
  const hold = { pressed: null, swung: null, length: null };
  const held = { turn: null, stop: () => undefined };
  const press = (event) => {
    hold.pressed ??= event.timeStamp - t0;
  };
  // The turn's style changing after the press is this probe's reading coming in: the swing it
  // starts is there to be taken at once (getAnimations brings the page's style up to date).
  const swing = () => {
    const turn = needle.getAnimations().find((a) => a.transitionProperty === 'transform');
    if (hold.pressed !== null && hold.swung === null && turn !== undefined) {
      hold.swung = globalThis.performance.now() - t0;
      hold.length = turn.effect.getComputedTiming().duration;
      turn.pause();
      turn.currentTime = ms;
      held.turn = turn;
    }
  };
  const watch = new globalThis.MutationObserver(swing);
  held.stop = () => {
    watch.disconnect();
    document.removeEventListener('pointerdown', press, true);
  };
  globalThis.__needleHold = hold;
  globalThis.__needleHeld = held;
  document.addEventListener('pointerdown', press, true);
  if (needle !== null) {
    watch.observe(needle, { attributeFilter: ['style'] });
  }
}

/**
 * In the page: the needle held by holdNeedle swings on — where its swing is still paused: one a
 * newer reading cancelled stays gone, played it would turn the needle back over the new one —
 * and nothing watches it any more.
 */
function releaseNeedle() {
  const held = globalThis.__needleHeld;
  held?.stop();
  if (held?.turn?.playState === 'paused') {
    held.turn.play();
  }
  delete globalThis.__needleHeld;
}

/**
 * Whether `check` holds in `page` within `ms`, looked at every 50 ms with `arg` — once where no
 * time is left, as Playwright's timeout of 0 would wait forever; throws what is no wait.
 */
function pageHolds(page, check, ms, arg = null) {
  if (ms <= 0) {
    return page.evaluate(check, arg).then(Boolean);
  }
  return page.waitForFunction(check, arg, { timeout: ms, polling: 50 }).then(
    () => true,
    (error) => {
      if (error?.name !== 'TimeoutError') {
        throw error;
      }
      return false;
    },
  );
}

/**
 * meter-swing.png: the wire just probed (`i`, its key pressed at `pressed`, the needle standing
 * at `from`, its next swing held by holdNeedle) comes in, and where its reading swings the needle
 * SWING_DEG or more, the meter is shot with the needle held SWING_HOLD_MS into its swing, and
 * judged by what the page says it showed (pageclock.mjs `swingVerdict`): the needle swung, held
 * still through the shot, on its way to the reading or swinging past it. True once shot; false
 * where the reading moves the needle less, for the next probe to try.
 */
async function captureSwing(meter, i, pressed, from) {
  const volts = await readingIn(meter, i, pressed + 3000);
  const target = volts === null ? from : needleFor(volts);
  if (Math.abs(target - from) < SWING_DEG) {
    return false;
  }
  await pageHolds(meter.page, () => globalThis.__needleHold?.swung != null, 3000);
  const hold = await meter.page.evaluate(() => globalThis.__needleHold ?? null);
  const at = await needleOnPage(meter.page);
  await capture(meter.page, 'meter-swing.png');
  const after = await needleOnPage(meter.page);
  const swing = { from, target, at, after, hold, holdMs: SWING_HOLD_MS };
  const { faults, text } = swingVerdict(swing);
  console.log(`meter-swing.png    ${meter.name} probed wire ${i + 1}: ${volts} V; ${text}`);
  if (faults.length > 0) {
    fail(`meter-swing.png: ${faults.join('; ')}`);
  }
  return true;
}

/**
 * The needle's turn as the client gives it (CircuitPanel's angle, to a tenth of a degree) for a
 * meter's view of the circuit (`puzzle`): at the reading of the wire probed last, at 0 V before.
 */
function needleShown(puzzle) {
  const reading = puzzle?.probed == null ? null : puzzle.readings?.[puzzle.probed];
  return Math.round(needleFor(reading ?? 0) * 10) / 10;
}

/**
 * Waits up to 3 s for the meter's needle to be turned, in the page, to the reading of the wire
 * probed last as the view has it (needleShown): a page slowed by load can draw the last probe's
 * reading only after the next probe is pressed, and the next hold would take that swing for its
 * own. Whether it was; where not, the log says so for probe `i`, which is then not held.
 */
async function needleCaughtUp(meter, i) {
  const deg = needleShown(meter.seen.view.puzzle);
  const turned = (want) => {
    const turn = document.querySelector('.station-modal .gauge-needle')?.style.transform ?? '';
    return Math.abs(Number(/-?\d+(?:\.\d+)?/.exec(turn)?.[0]) - want) < 0.05;
  };
  if (await pageHolds(meter.page, turned, 3000, deg)) {
    return true;
  }
  console.log(
    `meter-swing.png    not tried on wire ${i + 1}: 3 s on, the page had not turned its needle ` +
      `to the last reading's ${deg}°`,
  );
  return false;
}

/**
 * Probe `i` pressed with `press`, the needle's next swing held for it (holdNeedle) and let go
 * however that went — once the page has drawn the last probe's reading (needleCaughtUp; pressed
 * plain where it has not, for the next probe to try): meter-swing.png where its reading swings
 * the needle far enough (captureSwing). Whether it was shot.
 */
async function probeHeld(meter, i, press) {
  if (!(await needleCaughtUp(meter, i))) {
    await press();
    return false;
  }
  const from = await needleOnPage(meter.page);
  await meter.page.evaluate(holdNeedle, SWING_HOLD_MS);
  try {
    const pressed = Date.now();
    await press();
    return await captureSwing(meter, i, pressed, from);
  } finally {
    await meter.page.evaluate(releaseNeedle);
  }
}

/**
 * At a fuse box's meter: every probe key pressed once, its wire's reading
 * in the meter's view before the next key — the first reading that moves
 * the needle shot mid-swing (captureSwing). Nothing is cut. Throws at the
 * key whose reading stays empty.
 */
async function measureEveryWire(meter, title) {
  const count = meter.seen.view.puzzle?.count ?? 0;
  const keys = await meter.page.locator('.station-modal .circuit-probe[data-index]').count();
  if (count === 0 || keys !== count) {
    throw new Error(`"${title}": the meter shows ${keys} probe keys for ${count} wires`);
  }
  let swung = false;
  for (let i = 0; i < count; i++) {
    swung = (await probeWire(meter, title, i, swung)) || swung;
  }
  reportMeasured(meter, count, swung);
}

/** The meter's round in the log: every reading taken, and whether one was shot mid-swing. */
function reportMeasured(meter, count, swung) {
  const readings = meter.seen.view.puzzle?.readings ?? [];
  const volts = readings.map((reading) => `${reading} V`).join(', ');
  console.log(
    `circuit            ${meter.name} at ${seatOf(meter)} measured all ${count} wires: ` +
      `${volts}; nothing cut`,
  );
  if (!swung) {
    skip('meter-swing.png', 'no reading moved the needle far enough to see it swing');
  }
}

/**
 * Presses wire `i`'s probe key at the meter and waits for its reading; until
 * one has been shot mid-swing (`swung`), tries meter-swing.png on this one
 * (probeHeld). Returns whether this one was shot. Throws where the reading
 * stays empty.
 */
async function probeWire(meter, title, i, swung) {
  const key = meter.page.locator(`.station-modal .circuit-probe[data-index="${i}"]`);
  const press = () => key.click({ timeout: 3000 });
  const shot = swung ? await press().then(() => false) : await probeHeld(meter, i, press);
  if (!(await until(() => meter.seen.view.puzzle?.readings?.[i] != null, 3000))) {
    throw new Error(
      `${meter.name} measured wire ${i + 1} of "${title}", but its reading stayed empty`,
    );
  }
  await sleep(150);
  return shot;
}

/** Steps onto a plate's tile and stays there; throws unless the view counts the plate held. */
async function holdPlate(player, plate) {
  const held = () => player.seen.view.map.plates.some((p) => p.id === plate.id && p.pressed);
  const onIt =
    (await walkNear(player.page, player.seen, plate)) &&
    (await stepTo(player.page, player.seen, plate.x + 0.5, plate.y + 0.5));
  if (!onIt || !(await until(held, 3000))) {
    throw new Error(`${player.name} could not get onto the plate at ${plate.x},${plate.y}`);
  }
}

/**
 * How `box` gets to console A: on their own, or through the plate door that
 * `meter` holds — the nearest plate `meter` reaches. Null when neither works.
 */
function entryPlan([box, meter], consoleA, plates) {
  if (stepsTo(box.seen, consoleA) !== Infinity) {
    return { box, meter, plate: null };
  }
  const steps = (plate) => stepsTo(meter.seen, plate);
  const [nearest] = plates
    .filter((plate) => steps(plate) !== Infinity)
    .sort((one, other) => steps(one) - steps(other));
  return nearest === undefined ? null : { box, meter, plate: nearest };
}

/**
 * A first station worked at two consoles, as Blackout's Notstrom-Kasten,
 * whose console A may lie behind a plate door. Whoever reaches console A on
 * their own works it, the host before the guest; otherwise the host does,
 * and the guest holds the nearest plate in reach until the host is through.
 * The plate holder then walks on to console B, and both consoles are
 * captured (`captureConsoles`). Returns who stands at A and who at B; null,
 * with a log line, when the draw lets nobody through.
 */
async function manBothConsoles(players) {
  const map = players[0].seen.view.map;
  const consoleA = map.stations.find((s) => s.status === 'armed' && s.console === 'a');
  if (consoleA === undefined) {
    throw new Error('the armed station has no console A');
  }
  // Camera plates hold drones still, not doors.
  const plates = map.plates.filter((plate) => !plate.freezesDrone);
  const plan = [players, [...players].reverse()]
    .map((pair) => entryPlan(pair, consoleA, plates))
    .find((option) => option !== null);
  if (plan === undefined) {
    const why =
      `nobody reaches console A of "${consoleA.title}", ` +
      'and nobody else a plate to hold the way open';
    await inGroup('devices', () => skip('console-*.png', why));
    return null;
  }
  const { box, meter, plate } = plan;
  if (plate !== null) {
    await holdPlate(meter, plate);
    if (!(await walkNear(box.page, box.seen, consoleA))) {
      throw new Error(
        `${meter.name} holds the plate at ${plate.x},${plate.y}, but ${box.name} found no ` +
          `way through to console A of "${consoleA.title}"`,
      );
    }
    console.log(
      `plate              ${meter.name} holds "${plate.label}" at ${plate.x},${plate.y}, ` +
        `${box.name} walked through to console A`,
    );
  }
  await captureConsoles(box, meter);
  return { box, meter };
}

/**
 * A Signalkette with both consoles open: the receiving side clicks what the
 * sending side's view shows, and the direction swaps after each stage, until
 * it solves. With `pinned` — the stages a pinned seed deals — every stage's
 * sending console and sequence have to be the pinned ones, and the keys
 * pressed are the pinned ones: at consoles with the legend a key is a row and
 * a shape, which only the printed legend ties to a sign. Where `walkthrough`,
 * the walkthrough's own shots come at its stages (`stageShots`); a drill
 * takes none of them. Throws with the step that failed, naming the seed where a stage differs
 * from its pin.
 */
async function solveSignal(crew, title, pinned = null, walkthrough = true) {
  const roleOf = (player) => player.seen.view.puzzle?.role ?? null;
  const roles = () => crew.map((p) => `${p.name} ${roleOf(p)}`).join(', ');
  await until(() => crew.every((p) => roleOf(p) !== null), 3000);
  const sender = crew.find((p) => roleOf(p) === 'sender');
  const receiver = crew.find((p) => roleOf(p) === 'receiver');
  if (sender === undefined || receiver === undefined) {
    throw new Error(`both stand at "${title}", but the Signalkette has no roles: ${roles()}`);
  }
  const signs = await sender.page.locator('.station-modal .signal-strip .signal-sign').count();
  const keys = await receiver.page.locator('.station-modal .signal-key').count();
  console.log(
    `signal             ${sender.name} at ${seatOf(sender)} sends ${signs} signs, ` +
      `${receiver.name} at ${seatOf(receiver)} has ${keys} keys`,
  );
  const { length, stages } = sender.seen.view.puzzle;
  if (signs !== length || keys !== 12) {
    throw new Error(
      `"${title}": the sending panel shows ${signs} of ${length} signs, ` +
        `the receiving one ${keys} of 12 keys`,
    );
  }

  const index = sender.seen.view.currentPuzzleIndex;
  const solved = () => crew.every((p) => p.seen.view.currentPuzzleIndex > index);
  let [sending, pressing] = [sender, receiver];
  for (let stage = 1; stage <= stages; stage++) {
    const pin = pinned?.[stage - 1] ?? null;
    if (pin !== null) {
      checkStage(sending, pin, stage);
    }
    if (walkthrough) {
      await stageShots(sending, pressing, pin, stage === stages);
    }
    const count = await pressStage(sending, pressing, pin?.keys ?? null);
    const line =
      `signal             ${sending.name} sends, ${pressing.name} presses: ` +
      `${count}/${count}, stage ${stage} of ${stages}`;
    if (stage === stages) {
      if (!(await until(solved, 5000))) {
        throw new Error(`the last stage of "${title}" is in, but the station did not solve`);
      }
      console.log(`${line}: "${title}" solved`);
      return;
    }
    // The former receiver sends now: its view has the sequence.
    const swapped = await until(
      () =>
        roleOf(pressing) === 'sender' &&
        pressing.seen.view.puzzle?.sequence != null &&
        roleOf(sending) === 'receiver',
      3000,
    );
    if (!swapped) {
      throw new Error(`stage ${stage} of "${title}" is in, but the roles did not swap: ${roles()}`);
    }
    console.log(`${line} through, roles swapped`);
    [sending, pressing] = [pressing, sending];
  }
}

/**
 * What the walkthrough shoots at a stage of the Signalkette before it is pressed: the run's one
 * deliberate alarm (figure-flinch.png), once — where the traced host sends, or at the `last`
 * stage — and the first display without colour (`captureGreyDisplay`).
 */
async function stageShots(sending, pressing, pin, last) {
  if (!flinchShot && (sending.traced === true || last)) {
    await inGroup('graphics', () => captureFlinch(sending, pressing, pin?.keys[0] ?? null));
  }
  await inGroup('devices', () => captureGreyDisplay(sending));
}

/**
 * A sign as a view and the plan carry it, said for the log: its id in colour („rot-kreis"), or
 * a grey one's form and pattern („kreis/ring").
 */
const signSaid = (sign) => (typeof sign === 'string' ? sign : `${sign.shape}/${sign.pattern}`);

/** Whether signal-grey.png was taken: a run shoots the first display without colour it meets. */
let greyShot = false;

/** Skips signal-grey.png and signal-grey-phone-932.png where no Signalkette of the run is grey. */
function greyLeftOut() {
  if (!greyShot) {
    skip('signal-grey*.png', 'no Signalkette the walkthrough works here loses its colour');
  }
}

/**
 * How wide a grey sign has to be drawn, px: at this size every cell of its bold pattern — dot to
 * dot, stripe to stripe, the ring across — measures 18 px or more (client SignalPanel.tsx BOLD,
 * measured in test/signalGrey.test.tsx).
 */
const GREY_SIGN_PX = 64;

/** Each page's CDP session that lends it a finger for a while (`asLargePhone`), kept open. */
const touchSessions = new WeakMap();

/**
 * Runs `look` with `page` held as a large phone sideways: 932×430 under a finger, through CDP's
 * touch on a session of the page's own — as a context made with `hasTouch` has it, which a
 * window's context cannot be given once it is made — and a resize after the touch, which the
 * HUD's fold into its row reads (client screens/hudFold.ts). Gives the window its size and its
 * mouse back after, whatever `look` did.
 */
async function asLargePhone(page, look) {
  const held = page.viewportSize();
  let cdp = touchSessions.get(page);
  if (cdp === undefined) {
    cdp = await page.context().newCDPSession(page);
    touchSessions.set(page, cdp);
  }
  await page.setViewportSize({ width: SIZES[4].width, height: SIZES[4].height });
  await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  try {
    await page.evaluate(() => globalThis.dispatchEvent(new globalThis.Event('resize')));
    await sleep(500);
    await look();
  } finally {
    await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: false });
    if (held !== null) {
      await page.setViewportSize(held);
    }
    await sleep(300);
  }
}

/**
 * What the open Signalkette's device shows of a display without colour, read in the page: the
 * strip's class, the signs it lights (none fading out), how wide each grey one is drawn, the
 * legends that burn, every paint of a grey sign that is not a grey, the first colour's word in
 * the device's markup and how many of its elements carry a sign's id.
 */
function greyDisplay() {
  const device = document.querySelector('.station-modal .signal');
  if (device === null) {
    return null;
  }
  const lit = [...device.querySelectorAll('.signal-strip .signal-glyph')].filter(
    ({ classList }) =>
      !classList.contains('signal-glyph--dark') && !classList.contains('signal-glyph--fading'),
  );
  const grey = lit.filter(({ classList }) => classList.contains('signal-glyph--grey'));
  const paints = grey.flatMap((glyph) => [
    globalThis.getComputedStyle(glyph).color,
    ...[...glyph.querySelectorAll('*')].flatMap((el) => [
      el.getAttribute('fill'),
      el.getAttribute('stroke'),
    ]),
  ]);
  const channels = (paint) =>
    paint.startsWith('#')
      ? [1, 3, 5].map((at) => parseInt(paint.slice(at, at + 2), 16))
      : (paint.match(/\d+/g) ?? []).slice(0, 3).map(Number);
  const hued = paints.filter((paint) => {
    if (paint === null || paint === 'none') {
      return false;
    }
    const [r, g, b] = channels(paint);
    return r !== g || g !== b;
  });
  const legend = (mode) =>
    `${mode.querySelector('.device-engraving')?.textContent} · ` +
    `${mode.querySelector('.signal-legend--lit')?.textContent ?? '–'}`;
  return {
    grey: device.querySelector('.signal-strip')?.classList.contains('signal-strip--grey') ?? false,
    lit: lit.length,
    sizes: grey.map((glyph) => Math.round(glyph.getBoundingClientRect().width)),
    legends: [...device.querySelectorAll('.signal-mode')].map(legend),
    hued: [...new Set(hued)],
    word: /\b(rot|rote[mnrs]?|blau\w*|grün\w*|gruen|gelb\w*)\b/i.exec(device.outerHTML)?.[0] ??
      null,
    tokens: device.querySelectorAll('[data-token]').length,
  };
}

/**
 * What a display without colour must not show (`greyDisplay`) and a phone must not do with it
 * (`deviceReach`, null in a window): each a test of the two, and what the log says of it.
 */
const GREY_WRONGS = [
  [(seen) => !seen.grey, () => 'the strip is not grey'],
  [(seen) => seen.sizes.length === 0, () => 'no grey sign lit'],
  [
    (seen) => seen.lit > seen.sizes.length,
    (seen) => `${seen.lit - seen.sizes.length} sign(s) lit in colour`,
  ],
  [
    (seen) => seen.sizes.some((px) => px < GREY_SIGN_PX),
    () => `a grey sign under ${GREY_SIGN_PX} px`,
  ],
  [(seen) => !seen.legends.includes('ANZEIGE · FARBLOS'), () => 'no ANZEIGE · FARBLOS lit'],
  [(seen) => seen.hued.length > 0, (seen) => `drawn in colour: ${seen.hued.join(', ')}`],
  [(seen) => seen.word !== null, (seen) => `a colour named: „${seen.word}"`],
  [(seen) => seen.tokens > 0, (seen) => `${seen.tokens} key(s) carrying a sign's id`],
  [(_, reach) => (reach?.scroll ?? 0) > 1, (_, reach) => `it scrolls ${reach.scroll}px`],
  [(_, reach) => (reach?.cut.length ?? 0) > 0, (_, reach) => `${reach.cut.join(', ')} cut off`],
];

/** What a look at a display without colour finds wrong, as the log says it. */
function greyWrongs(seen, reach) {
  if (seen === null) {
    return ['no Signalkette open'];
  }
  return GREY_WRONGS.filter(([wrong]) => wrong(seen, reach)).map(([, said]) => said(seen, reach));
}

/**
 * The open display without colour as `greyDisplay` reads it once a grey sign shows: waited for a
 * fleeting strip's cycle at most, and past its flare as it comes on. Read before the shot, so
 * that a shot slow under load cannot land the reading in the strip's dark pause; where no sign
 * was lit by then, waited for and read once more.
 */
async function greyLit(page) {
  const shown = page.locator('.station-modal .signal-glyph--grey:not(.signal-glyph--fading)');
  let seen = null;
  for (let tries = 0; tries < 2 && (seen?.sizes.length ?? 0) === 0; tries++) {
    await shown
      .first()
      .waitFor({ state: 'visible', timeout: 8000 })
      .catch(() => undefined);
    await sleep(400);
    seen = await page.evaluate(greyDisplay);
  }
  return seen;
}

/**
 * One look at the sending console's display without colour, as `shot`: reads the device as a
 * sign shows (`greyLit`; on a phone `deviceReach` as well), shoots, logs it, and fails the run
 * where the display shows anything but grey signs at their size, or where its legend does not
 * burn, or where a phone does not hold the device whole.
 */
async function greyLook({ page, name }, shot, where, phone) {
  const seen = await greyLit(page);
  const reach = phone ? await page.evaluate(deviceReach) : null;
  await capture(page, shot);
  const wrong = greyWrongs(seen, reach);
  const said =
    seen === null
      ? 'no Signalkette open'
      : `${seen.lit} sign(s) lit, grey at ${[...new Set(seen.sizes)].join('/') || '–'} px; ` +
        seen.legends.join(', ');
  const fits = reach === null ? '' : `; ${reach.controls} controls, scrolls ${reach.scroll}px`;
  console.log(
    `${shot.padEnd(18)} ${name} @ ${where}: ${said}${fits}` +
      wrong.map((what) => `\n                   !! ${what}`).join(''),
  );
  if (wrong.length > 0) {
    fail(`${shot}: ${wrong.join('; ')}`);
  }
}

/**
 * signal-grey.png and signal-grey-phone-932.png: the sending console's device as the first stage
 * whose display has lost its colour starts (core puzzles/signal.ts `greyFrom`) — in the window
 * as it stands, the host's 1440×820, and as a large phone held sideways (`asLargePhone`). Each
 * has to show the strip grey, its signs grey at GREY_SIGN_PX, ANZEIGE · FARBLOS lit and nothing
 * of the colour, and the phone the device whole (`greyLook`). Nothing in a stage in colour, or
 * once taken.
 */
async function captureGreyDisplay(sender) {
  if (greyShot || sender.seen.view.puzzle?.grey !== true) {
    return;
  }
  greyShot = true;
  const held = sender.page.viewportSize();
  await greyLook(sender, 'signal-grey.png', `${held?.width}×${held?.height}`, false);
  await asLargePhone(sender.page, () =>
    greyLook(sender, 'signal-grey-phone-932.png', 'a large phone sideways', true),
  );
}

/** A stage of the pinned Signalkette: sent from the pinned console, the pinned sequence. */
function checkStage(sending, pin, stage) {
  const { sends, sequence } = sending.seen.view.puzzle;
  const shown = (sequence ?? []).map(signSaid).join(' ');
  const pinned = pin.sequence.map(signSaid).join(' ');
  if (sends !== pin.sends || shown !== pinned) {
    differs(
      `Signalkette, stage ${stage}`,
      `${shown} from console ${sends}`,
      `${pinned} from console ${pin.sends}`,
    );
  }
}

/**
 * How soon after the alarm comes in figure-flinch.png has to be asked for, ms: within the hop
 * of the crew's flinch (client world/figure.ts HOP_MS), so that the frame the shot takes — the
 * next one, a slow page's a few later — still shows the 400 ms flinch the page starts as the
 * alarm reaches it. Timed from the alarm, not the press: the alarm's way to the server and back
 * is not the shot's, nor is the picture's encoding after its frame.
 */
const FLINCH_SHOT_MS = 200;
/** Whether figure-flinch.png was taken: a run meets one Signalkette at most for it. */
let flinchShot = false;
/** Whether panel-close.png was tried: the first open station a player steps back from takes it. */
let panelCloseShot = false;

/**
 * From now on, `page` records the station's panel on its own clock (`window.__panelFade`, read
 * by panelfade.mjs `fadeOf`): as its DOM changes, when the panel begins to leave
 * (`puzzle-modal--leaving`), inert or not, and when it is gone; and at each animation frame until
 * the one that finds it gone, the panel — there or not, leaving, inert, its opacity, and how far
 * its fade-out (`panel-down`) has run on the fade's own clock. A frame the page draws late is so
 * judged by what it showed, not by when the walkthrough looked. A panel still there 5 s on is
 * no longer recorded: the walkthrough reports one that never goes (it waits 3 s for it).
 */
function recordPanelFade(page) {
  return page.evaluate(() => {
    const t0 = globalThis.performance.now();
    const now = () => globalThis.performance.now() - t0;
    const lastMs = 5000;
    const record = { left: null, gone: null, inertAtLeft: null, frames: [] };
    globalThis.__panelFade = record;
    const modalNow = () => document.querySelector('.station-modal');
    const leavingNow = (modal) => modal?.classList.contains('puzzle-modal--leaving') === true;
    const watch = new globalThis.MutationObserver(() => {
      const modal = modalNow();
      if (record.left === null && leavingNow(modal)) {
        record.left = now();
        record.inertAtLeft = modal.inert;
      }
      if (modal === null) {
        record.gone = now();
        watch.disconnect();
      }
    });
    watch.observe(document.body, { subtree: true, childList: true, attributeFilter: ['class'] });
    globalThis.setTimeout(() => watch.disconnect(), lastMs);
    const frameOf = (modal) => {
      const panel = modal.querySelector('.panel');
      const fade = panel?.getAnimations().find((a) => a.animationName === 'panel-down');
      return {
        t: now(),
        present: true,
        leaving: leavingNow(modal),
        inert: modal.inert,
        opacity: panel === null ? 0 : Number(globalThis.getComputedStyle(panel).opacity),
        fade: fade === undefined ? null : Number(fade.currentTime),
      };
    };
    const gone = () => ({ t: now(), present: false, leaving: false, inert: false, opacity: 0 });
    const step = () => {
      const modal = modalNow();
      record.frames.push(modal === null ? { ...gone(), fade: null } : frameOf(modal));
      if (modal !== null && now() < lastMs) {
        globalThis.requestAnimationFrame(step);
      }
    };
    globalThis.requestAnimationFrame(step);
  });
}

/** How long the game keeps a device up as it fades out, ms (client WorldModal.tsx). */
const PANEL_FADE_MS = 150;
/**
 * How far into its fade-out panel-close.png holds the panel, ms: past the ease-in's slow start,
 * the panel about half gone and the dim behind it two-thirds lifted.
 */
const PANEL_SHOT_MS = 120;

/**
 * In the page, until releasePanelFade: a device that starts to fade out stands still `ms` into
 * its fade, and the game's timer that lets it go — the one timer of the fade's length, `fade`
 * (client PutDown.tsx `useLeaving`) — is kept back, so that a shot coming late under load still
 * finds the panel there. The world goes on as it does.
 */
function holdPanelFade({ ms, fade }) {
  const style = document.createElement('style');
  style.id = 'shots-panel-hold';
  style.textContent =
    '.station-modal.puzzle-modal--leaving, .station-modal.puzzle-modal--leaving .panel ' +
    `{ animation-delay: -${ms}ms !important; animation-play-state: paused !important; }`;
  document.head.append(style);
  // The browser's own setTimeout throws unless it is called on the window.
  const plain = globalThis.setTimeout;
  const kept = [];
  globalThis.__panelHold = { plain, kept };
  globalThis.setTimeout = (run, delay, ...args) => {
    if (delay !== fade) {
      return plain.call(globalThis, run, delay, ...args);
    }
    kept.push(() => run(...args));
    return plain.call(globalThis, () => undefined, 0);
  };
}

/** In the page: lets the device held by holdPanelFade go — its timer runs now, its fade goes on. */
function releasePanelFade() {
  const hold = globalThis.__panelHold;
  document.getElementById('shots-panel-hold')?.remove();
  if (hold !== undefined) {
    globalThis.setTimeout = hold.plain;
    delete globalThis.__panelHold;
    for (const run of hold.kept) {
      hold.plain.call(globalThis, run, 0);
    }
  }
}

/** A page's record of a panel that never began to leave (recordPanelFade). */
const NO_FADE = { left: null, gone: null, inertAtLeft: null, frames: [] };

/**
 * The device's fade-out as the game plays it: Esc, the page recording the panel on its own clock
 * (recordPanelFade) until it has gone, and the world shot once it has.
 */
async function fadeOutAsPlayed(page, modal) {
  await recordPanelFade(page);
  await page.keyboard.press('Escape');
  await modal.waitFor({ state: 'hidden', timeout: 3000 });
  await sleep(100);
  const closed = await page.screenshot();
  const record = await page.evaluate(() => globalThis.__panelFade ?? null);
  return { closed, fade: fadeOf(record ?? NO_FADE, PANEL_FADE_MS) };
}

/**
 * The shot of panel-close.png: the station opened anew with E, stepped back from with its
 * fade-out held PANEL_SHOT_MS in (holdPanelFade) — a screenshot asked for at once draws the
 * fade's first frame, the panel still whole — and the hold let go, however the shot went. Null
 * where the station did not open again.
 */
async function heldFadeShot(player, modal) {
  const { page } = player;
  if (!(await interactUntil(player, modal, armedTarget(player.seen.view)))) {
    return null;
  }
  await sleep(400); // past its fade-in
  let shot = null;
  await page.evaluate(holdPanelFade, { ms: PANEL_SHOT_MS, fade: PANEL_FADE_MS });
  try {
    await page.keyboard.press('Escape');
    // A shot without the panel leaving is judged by its luma (capturePanelClose), not thrown.
    const leaving = page.locator('.station-modal.puzzle-modal--leaving');
    await leaving.waitFor({ state: 'attached', timeout: 1000 }).catch(() => undefined);
    shot = await page.screenshot();
  } finally {
    await page.evaluate(releasePanelFade);
  }
  await modal.waitFor({ state: 'hidden', timeout: 3000 });
  return shot;
}

/**
 * panel-close.png: `player` steps back from the open station with Esc, and the device fades out
 * as it came, over 150 ms (client styles/interaction.css, screens/Game.tsx): the page records
 * the panel on its own clock meanwhile (recordPanelFade) — it has to leave inert, its opacity
 * only falling, be gone within 100 to 600 ms of its beginning to leave, and show midway on one
 * frame at least, a frame drawn in the fade's middle failing it where none does (panelfade.mjs
 * `fadeVerdict`). Then the shot (heldFadeShot),
 * which has to lie between the panel open and gone over the panel's box; one that came after
 * the game had let the panel go is taken again, up to three times. Any of these that fails,
 * fails the run; where the page drew no frame in the fade's middle, its midway frames are
 * skipped with when it drew them.
 */
async function capturePanelClose(player, modal) {
  const { page } = player;
  panelCloseShot = true;
  const dpr = await page.evaluate(() => globalThis.devicePixelRatio);
  const box = await modal.locator('.panel').boundingBox();
  const luma = (png) => meanLuma(decodePng(png), box, dpr);
  const open = luma(await page.screenshot());
  const { closed, fade } = await fadeOutAsPlayed(page, modal);
  const gone = luma(closed);
  let held = null;
  for (let attempt = 1; attempt <= 3 && !(held?.between ?? false); attempt++) {
    const shot = await heldFadeShot(player, modal);
    if (shot === null) {
      fail('panel-close.png: the station did not open again for its shot');
      return;
    }
    const mid = luma(shot);
    held = { shot, attempt, lumas: [open, mid, gone], between: midway(open, mid, gone) };
  }
  writeFileSync(join(OUT, 'panel-close.png'), held.shot);
  taken('panel-close.png');
  reportPanelClose(player, fade, held);
}

/**
 * panel-close.png's line in the log, the fade's numbers on the page's clock. The run fails where
 * the fade (panelfade.mjs `fadeVerdict`) or its shot was wrong; where the page drew no frame in
 * the fade's middle, its frames midway are skipped (`panel-close (fade)`), the reason naming
 * when the page drew them.
 */
function reportPanelClose(player, fade, held) {
  const { faults, unjudged } = fadeVerdict(fade, PANEL_FADE_MS);
  const gone =
    fade.ms === null ? '!! never leaving, or never gone' : `gone in ${Math.round(fade.ms)} ms`;
  const lumas = `luma ${held.lumas.map((l) => l.toFixed(0)).join(' → ')}`;
  const frames =
    fade.drawn.length === 0
      ? 'no frame drawn as it left'
      : `${fade.midway} of ${fade.drawn.length} frames midway (the fade at ` +
        `${drawnText(fade.drawn)} ms)`;
  console.log(
    `panel-close.png    ${player.name}, Esc: ${gone}, ${frames}, ` +
      `${fade.falling ? 'falling' : '!! not only falling'}, ` +
      `${fade.inert ? 'inert' : '!! taking input'}, on the page's clock; the shot held ` +
      `${PANEL_SHOT_MS} ms in ${held.between ? 'midway' : '!! not midway'} (${lumas}), ` +
      `try ${held.attempt}`,
  );
  const shot = held.between ? [] : [`the shot held ${PANEL_SHOT_MS} ms in not midway (${lumas})`];
  if (faults.length + shot.length > 0) {
    fail(`panel-close.png: ${[...faults, ...shot].join('; ')}`);
  }
  if (unjudged !== null) {
    skip('panel-close (fade)', unjudged);
  }
}

/**
 * Esc over the world, as a player puts away whatever lies over it: where nothing did any more,
 * Esc opened the run's menu instead (client Game.tsx `escapeStep`), and a second Esc puts that
 * away too. The menu stands in the page as the key goes down: a frame after it tells, nothing
 * waited for where no menu came.
 */
async function escapeWorld(page) {
  await page.keyboard.press('Escape');
  await page.evaluate(() => new Promise((done) => globalThis.requestAnimationFrame(done)));
  const menu = page.locator('.pause-menu');
  if (await menu.isVisible()) {
    await page.keyboard.press('Escape');
    await menu.waitFor({ state: 'hidden', timeout: 2000 });
  }
}

/**
 * Steps `player` back from the open station `modal` with Esc: the first time, panel-close.png,
 * graphics' — where the run leaves graphics out, as any other time. A sync station's panel
 * closes on its own once solved; Esc over the world alone would open the pause menu, so it goes
 * only to a panel still up, and closes the menu again where the panel went meanwhile
 * (`escapeWorld`).
 */
async function stepBack(player, modal) {
  const plainly = async () => {
    if (await modal.isVisible()) {
      await escapeWorld(player.page);
    }
    await modal.waitFor({ state: 'hidden', timeout: 3000 });
  };
  if (!panelCloseShot && (await modal.isVisible())) {
    await inGroup('graphics', () => capturePanelClose(player, modal), plainly);
    return;
  }
  await plainly();
}

/**
 * A key on `presser`'s panel that is not the first one the stage asks for:
 * by its sign where the keys show signs, else by its row and shape — not
 * `firstKey`, the one the pinned stage presses first. Its selector, and how
 * the log names it.
 */
async function wrongKey(sender, presser, firstKey) {
  if (firstKey !== null) {
    const keys = await presser.page
      .locator('.station-modal .signal-key[data-row]')
      .evaluateAll((all) => all.map((key) => [key.dataset.row, key.dataset.shape]));
    const other = keys.find(
      ([row, shape]) => row !== String(firstKey.row) || shape !== firstKey.shape,
    );
    if (other === undefined) {
      throw new Error(`${presser.name}'s Signalkette panel has no key to get wrong`);
    }
    const [row, shape] = other;
    const selector = `.station-modal .signal-key[data-row="${row}"][data-shape="${shape}"]`;
    return { selector, said: `${shape} in row ${row}` };
  }
  const first = sender.seen.view.puzzle?.sequence?.[0];
  const tokens = await presser.page
    .locator('.station-modal .signal-key[data-token]')
    .evaluateAll((keys) => keys.map((key) => key.getAttribute('data-token')));
  const wrong = tokens.find((token) => token !== first);
  if (wrong === undefined) {
    throw new Error(`${presser.name}'s Signalkette panel has no key but "${first}" to get wrong`);
  }
  return { selector: `.station-modal .signal-key[data-token="${wrong}"]`, said: wrong };
}

/**
 * figure-flinch.png: a deliberate wrong sign at the Signalkette, the one
 * alarm the run spends on it. The sender closes its panel and its window
 * grows to 1440×1000, so that its world shows both figures; the presser
 * clicks a key the sequence does not start with, and the sender's page is
 * shot the moment the alarm comes in, asked for within FLINCH_SHOT_MS of it —
 * the crew mid-flinch, however long the alarm took on its way. Then the
 * window shrinks back and the sender opens its panel again for the stage.
 * Fails where no alarm comes in or the shot is asked for too late; throws
 * where the panel does not open again.
 */
async function captureFlinch(sender, presser, firstKey = null) {
  flinchShot = true;
  const modal = sender.page.locator('.station-modal');
  await stepBack(sender, modal);
  const size = sender.page.viewportSize();
  await sender.page.setViewportSize(COLD_OPEN);
  await sleep(700); // the layout settles, the panel past its fade-out
  const wrong = await wrongKey(sender, presser, firstKey);
  const count = sender.seen.view.alarms.count;
  const pressed = Date.now();
  await presser.page.locator(wrong.selector).click();
  const clicked = Date.now() - pressed;
  while (sender.seen.view.alarms.count === count && Date.now() - pressed < 2000) {
    await sleep(5);
  }
  const came = sender.seen.view.alarms.count > count ? Date.now() - pressed : null;
  const asked = Date.now() - pressed;
  await capture(sender.page, 'figure-flinch.png');
  const done = Date.now() - pressed;
  const after = came === null ? null : asked - came;
  console.log(
    `figure-flinch.png  ${presser.name} pressed "${wrong.said}" (${clicked} ms), the alarm ` +
      (came === null ? '!! never came in' : `in ${came} ms`) +
      `; ${sender.name}'s world @ ${COLD_OPEN.width}x${COLD_OPEN.height} shot ` +
      (after === null ? `${asked} ms after the press` : `${after} ms after the alarm`) +
      `, the picture in by ${done} ms` +
      (after !== null && after > FLINCH_SHOT_MS ? ` — !! later than ${FLINCH_SHOT_MS} ms` : ''),
  );
  if (after === null || after > FLINCH_SHOT_MS) {
    const alarm = came === null ? 'missing' : `in ${came} ms`;
    fail(`figure-flinch.png: the alarm ${alarm}, the shot asked for ${asked} ms after the press`);
  }
  if (size !== null) {
    await sender.page.setViewportSize(size);
  }
  await sleep(300);
  if (!(await interactUntil(sender, modal, armedTarget(sender.seen.view)))) {
    throw new Error(
      `${sender.name} closed the Signalkette for figure-flinch.png, but it did not open again`,
    );
  }
  await sleep(300); // past the panel's fade-in
}

/**
 * The world canvas's size in CSS pixels — the zoom follows its height — with
 * what shares the column with it: the HUD's height and the banners up.
 */
async function layoutOf(page) {
  return page.evaluate(() => {
    const canvas = document.querySelector('.world-canvas');
    const hud = document.querySelector('.hud');
    return {
      size: canvas === null ? 'no canvas' : `${canvas.clientWidth}x${canvas.clientHeight}`,
      hud: hud === null ? 0 : hud.offsetHeight,
      banners: ['.alarm', '.sabotage', '.banner.error'].filter(
        (selector) => document.querySelector(selector) !== null,
      ),
    };
  });
}

/** Whether two boxes overlap; a missing box overlaps nothing. */
function overlapping(a, b) {
  return (
    a !== null &&
    b !== null &&
    a.x < b.x + b.width &&
    b.x < a.x + a.width &&
    a.y < b.y + b.height &&
    b.y < a.y + a.height
  );
}

/** The head the Laborkennung comes into the notepad under (client noting.ts SIGN). */
const SIGN_CAPTURE = 'Schild · Laborkennung';

/** All the notepad on `page` holds: its writing, then each capture's head and lines. */
function padText(page) {
  return page.evaluate(() => {
    const writing = document.querySelector('.notepad .notepad-text')?.value ?? '';
    const captures = [...document.querySelectorAll('.notepad .notepad-capture')].map(
      (capture) =>
        `${capture.querySelector('.notepad-capture-head')?.textContent ?? ''}\n` +
        `${capture.querySelector('textarea')?.value ?? ''}`,
    );
    return [writing, ...captures].join('\n\n');
  });
}

/** The head of the newest capture on the notepad on `page`; null for none. */
async function newestCapture(page) {
  const heads = page.locator('.notepad .notepad-capture-head');
  return (await heads.count()) === 0 ? null : heads.last().textContent();
}

/**
 * notepad.png: the guest opens the notepad from the HUD, writes a line and
 * takes the Laborkennung over — a capture of its own at the foot of the pad,
 * „Schild · Laborkennung". The pad is kept per room, so a reload has to bring
 * the writing and the captures back.
 */
async function captureNotepad(page, seen) {
  const pad = page.locator('.notepad');
  await page.locator('.hud-notes').click();
  await pad.waitFor({ state: 'visible', timeout: 3000 });
  await pad.locator('.notepad-text').fill('Spalte 4: Ω ☆ ¶ Ѭ');
  const take = pad.locator('.notepad-take');
  const offered = !(await take.isDisabled());
  if (offered) {
    await take.click();
  }
  await sleep(300);
  await capture(page, 'notepad.png');
  const written = await padText(page);
  const taken = offered ? await newestCapture(page) : null;
  const steering = await page.locator('.world-pad').boundingBox();
  const blocks = overlapping(await pad.boundingBox(), steering);
  // The pad offers the Laborkennung only to a player who has read the sign.
  const kennung = offered
    ? `Laborkennung taken over as ${taken === SIGN_CAPTURE ? '' : '!! '}„${taken}"`
    : seen.view.edgework === null
      ? 'no Laborkennung read yet, none to take over'
      : '!! Laborkennung read but not offered';
  console.log(
    `notepad.png        guest: ${kennung}, ` +
      `${blocks ? '!! covers the steering pad' : 'clear of the steering pad'}`,
  );
  if (offered && taken !== SIGN_CAPTURE) {
    fail(`notepad.png: the Laborkennung came in as „${taken}", not „${SIGN_CAPTURE}"`);
  }

  await page.reload();
  await page.locator('.stage').waitFor({ timeout: 10_000 });
  await page.locator('.overlay.pause').waitFor({ state: 'hidden', timeout: 10_000 });
  await page.locator('.hud-notes').click();
  await pad.waitFor({ state: 'visible', timeout: 3000 });
  const kept = (await padText(page)) === written;
  console.log(
    `notepad            guest: ${kept ? 'all of it kept over a reload' : '!! lost on reload'}`,
  );
  await pad.locator('.notepad-close').click();
  await pad.waitFor({ state: 'hidden', timeout: 3000 });
}

/**
 * Brings the notepad up beside what lies over the world (`over`, its frame's selector): by N
 * where there are keys, by the notepad's tab where a finger is. True for the tab.
 */
async function padUp(page, over) {
  const touch = await page.evaluate(() => globalThis.matchMedia('(pointer: coarse)').matches);
  if (touch) {
    await page.locator(`${over} .put-down-tab--notes, ${over} .device-tab--notes`).first().click();
  } else {
    await page.keyboard.press('n');
  }
  await page.locator('.game--noting .notepad').waitFor({ state: 'visible', timeout: 3000 });
  return touch;
}

/** Puts the notepad away again, by its word. */
async function padAway(page) {
  const pad = page.locator('.notepad');
  await pad.locator('.notepad-close').click();
  await pad.waitFor({ state: 'hidden', timeout: 3000 });
}

/**
 * Where the notepad stands beside what lies over the world: a strip down the right edge, the
 * window's height, with the page left of it, or on a phone a drawer along the foot, the
 * window's width, with the page above it. `ok` where it is either, and the log's words for it.
 */
async function notingSide(page) {
  const { pad, over, width, height } = await page.evaluate(() => {
    const box = (selector) => {
      const element = document.querySelector(selector);
      if (element === null) {
        return null;
      }
      const r = element.getBoundingClientRect();
      return { x: r.x, y: r.y, w: r.width, h: r.height };
    };
    return {
      pad: box('.notepad'),
      over: box('.puzzle-modal'),
      width: globalThis.innerWidth,
      height: globalThis.innerHeight,
    };
  });
  if (pad === null || over === null) {
    return { ok: false, said: '!! no pad, or nothing over the world' };
  }
  const place = padPlace(pad, over, width, height);
  const size = `${Math.round(pad.w)}×${Math.round(pad.h)}`;
  if (place === 'strip') {
    return { ok: true, said: `a strip ${size} down the right edge, the page beside it` };
  }
  if (place === 'drawer') {
    return { ok: true, said: `a drawer ${size} along the foot, the page above it` };
  }
  return { ok: false, said: `!! ${size} at ${Math.round(pad.x)},${Math.round(pad.y)}, over the page` };
}

/**
 * How the pad `pad` stands in a window `width` × `height` beside `over`: a strip down the right
 * edge from top to foot, right of it, or a drawer along the foot from side to side, under it;
 * null for neither.
 */
function padPlace(pad, over, width, height) {
  const near = (a, b) => Math.abs(a - b) <= 1;
  const whole = near(pad.x + pad.w, width) && near(pad.y + pad.h, height);
  if (whole && near(pad.y, 0) && pad.x >= over.x + over.w - 1) {
    return 'strip';
  }
  return whole && near(pad.x, 0) && pad.y >= over.y + over.h - 1 ? 'drawer' : null;
}

/**
 * The open source a player takes notes at: a clipboard first, else the nearest with pages,
 * else a wall chart — where it
 * lies from the audience's view (`audience`), which places a source before the crew has come
 * across it; never one out of service this run (Blackout's Klemmbrett, where the Signalkette
 * rests); null where none is open within the player's reach.
 */
function sourceToNote(seen, audience) {
  const map = seen.view.map;
  const everything = audience.view?.map ?? map;
  const from = tileOf(seen);
  const options = everything.manuals
    .filter((manual) => manual.opened && inService(manual))
    .map((manual) => ({ manual, path: from === null ? null : route(map, from, manual) }))
    .filter((option) => option.path !== null)
    .sort(
      (a, b) =>
        Number(b.manual.kind === 'clipboard') - Number(a.manual.kind === 'clipboard') ||
        // Pages before a wall chart's one sheet: the phone held sideways turns them.
        Number(a.manual.kind === 'chart') - Number(b.manual.kind === 'chart') ||
        a.path.length - b.path.length,
    );
  return options[0]?.manual ?? null;
}

/** A „Notieren" by a printed block — not the one on the last shift's slip, which lies over them. */
const ON_PAGE = '.note-down:not(.note-slip .note-down)';

/**
 * Turns the pages of an open source forwards until a „Notieren" stands on one in view: a
 * source of several stations opens on its cover while none of them is up. Whether one does.
 */
async function turnToNotable(overlay) {
  const notable = overlay.locator(ON_PAGE).first();
  for (let turns = 0; turns < 8 && !(await notable.isVisible()); turns++) {
    const next = overlay.locator('.turn-next');
    if ((await next.count()) === 0 || (await next.isDisabled())) {
      break;
    }
    await next.click();
    await sleep(500); // past the leaf turning over
  }
  return notable.isVisible();
}

/**
 * Puts a source down again as the player has it: by E where there are keys, by its tab under
 * a finger. It has to go, or the run fails; then the pad goes away by its word.
 */
async function putSourceDown(page, overlay, touch, shot, label) {
  if (touch) {
    await overlay.locator('.put-down-tab:not(.put-down-tab--notes)').click();
  } else {
    await page.keyboard.press('e');
  }
  const down = await overlay.waitFor({ state: 'hidden', timeout: 3000 }).then(
    () => true,
    () => false,
  );
  if (!down) {
    console.log(`${`${shot} `.padEnd(19)}!! ${touch ? 'its tab' : 'E'} did not put "${label}" down`);
    fail(`${shot}: ${touch ? 'the tab' : 'E'} did not put the source down`);
    // The first Escape hands the keys back from the pad, the second steps back from the source.
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
    await overlay.waitFor({ state: 'hidden', timeout: 3000 }).catch(() => undefined);
  }
  await padAway(page);
}

/**
 * What the E prompt names on `page` and its glow, as the traced page's last frame drew them
 * (client world/render/highlight.ts): the thing, where it stands, its halo, how far it rose.
 * Null while it names nothing.
 */
function glowOn(page) {
  return page.evaluate(() => {
    const glow = globalThis.__escapelab?.highlight;
    return glow == null
      ? null
      : { subject: glow.subject, x: glow.x, y: glow.y, halo: glow.halo, lift: glow.lift };
  });
}

/** The glow on `page` once its E prompt names `subject`, within `ms`; null where it never does. */
async function glowNaming(page, subject, ms) {
  const end = Date.now() + ms;
  for (;;) {
    const glow = await glowOn(page);
    if (glow !== null && JSON.stringify(glow.subject) === JSON.stringify(subject)) {
      return glow;
    }
    if (Date.now() >= end) {
      return null;
    }
    await sleep(100);
  }
}

/**
 * The glow naming `subject` on `player`'s page within 3 s — or, where none comes, within 4 s
 * more after a step onto the middle of the tile the player stands on: the step sends its place
 * anew, and a count of it the server keeps a moment behind the walk catches up. Null where
 * neither brings it.
 */
async function glowAfterStep(player, subject) {
  const glow = await glowNaming(player.page, subject, 3000);
  const tile = glow === null ? tileOf(player.seen) : null;
  if (tile === null) {
    return glow;
  }
  await stepTo(player.page, player.seen, tile.x + 0.5, tile.y + 0.5);
  return glowNaming(player.page, subject, 4000);
}

/**
 * `shot`: `player` stands in reach of a thing — `subject`, as client world/interact.ts names
 * it, `said` in the log — the E prompt names it (within 3 s, or 4 s more after a step,
 * `glowAfterStep`), and it glows in its own shape. The traced
 * page hands back the halo's bake and the silhouette it was baked from
 * (`window.__escapelab.highlight`): the halo has to come out strong, every pixel of it that
 * glows has to lie within the spread and the blur's reach of the silhouette, and the corners
 * of the box once drawn round the thing's tile have to stay dark — or the run fails.
 */
async function captureHighlight(player, { subject, said }, shot) {
  const { page, name } = player;
  const label = `${shot} `.padEnd(19);
  const glow = await glowAfterStep(player, subject);
  const pixels =
    glow === null
      ? null
      : await page.evaluate(() => globalThis.__escapelab?.highlight?.pixels() ?? null);
  if (glow === null || pixels === null) {
    console.log(`${label}!! ${name} stands at ${said}, but nothing glows`);
    fail(`${shot}: the E prompt at ${said} names nothing that glows`);
    return;
  }
  await capture(page, shot);
  // The halo's spread and three sigma of its blur at its level, and two pixels more.
  const reach = Math.ceil(((HALO_SPREAD + HALO_BLUR * 1.5) * pixels.level) / 64) + 2;
  const seen = haloAgainst(pixels, reach);
  const corners = glowAtCorners(pixels, OLD_BOX);
  const dark = corners.every((alpha) => alpha === null || alpha < GLOWING);
  const shaped = seen.strongest >= 128 && seen.glowing > 0 && seen.stray === 0;
  console.log(
    `${label}${name} at ${said}, halo ${glow.halo.toFixed(2)}: ` +
      `${seen.glowing} px glow at ${pixels.level} px a tile, ` +
      `${seen.stray === 0 ? 'all' : `!! ${seen.stray} not`} within ${reach} px of its ` +
      `${seen.solid} px silhouette, strongest ${seen.strongest}; the old box's corners ` +
      `${dark ? 'dark' : '!! lit'} (${corners.map((alpha) => alpha ?? 'off').join(', ')})`,
  );
  if (!shaped || !dark) {
    fail(`${shot}: the glow round ${said} does not keep to its shape`);
  }
}

/** A label on the map as the notepad names the place: „KLEMMBRETT" is the Klemmbrett. */
function placeNamed(label) {
  return label
    .toLowerCase()
    .replace(/(^|[\s-])(\p{L})/gu, (_, before, first) => before + first.toUpperCase());
}

/** How many lines a capture holds under its head, at most (client noting.ts CAPTURE_LINES). */
const CAPTURE_LINES = 11;

/**
 * The newest capture on the notepad on `page` as it should stand after „Notieren" at `source`:
 * under a head naming the source and the part („Klemmbrett · Legende"), at most CAPTURE_LINES
 * lines under it. Whether it does, and the log's words for it.
 */
async function noteTakenAt(page, source) {
  const head = await newestCapture(page);
  const body = page.locator('.notepad .notepad-capture textarea').last();
  const lines = head === null ? 0 : (await body.inputValue()).split('\n').length;
  const named = head !== null && head.startsWith(`${placeNamed(source.label)} · `);
  const ok = named && lines <= CAPTURE_LINES;
  return { ok, head, said: `${ok ? '' : '!! '}noted „${head}", ${lines} line(s) under it` };
}

/** The capture reading-notepad.png took, and whose pad holds it; null before. */
let noted = null;

/**
 * The notepad on `page` as it shows now, read off the page: the faces it writes in, the sizes
 * and the contrast of its texts against its paper, whether every table of pencil fits its line,
 * the heads of its captures, and whether the pad lies within the window.
 */
function padLook(page) {
  return page.evaluate(() => {
    const luminance = (color) => {
      const [r, g, b] = (color.match(/[\d.]+/g) ?? []).slice(0, 3).map((c) => {
        const s = Number(c) / 255;
        return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const style = (el) => globalThis.getComputedStyle(el);
    const pad = document.querySelector('.notepad');
    const paper = luminance(style(pad).backgroundColor);
    const texts = [
      ...pad.querySelectorAll('.notepad-text, .notepad-capture-head, .notepad-capture-text'),
    ];
    const contrast = Math.min(
      ...texts.map((el) => {
        const [light, dark] = [luminance(style(el).color), paper].sort((a, b) => b - a);
        return (light + 0.05) / (dark + 0.05);
      }),
    );
    const tables = [...pad.querySelectorAll('.notepad-capture--table .notepad-capture-text')];
    const box = pad.getBoundingClientRect();
    return {
      hand: style(pad.querySelector('.notepad-text')).fontFamily.split(',')[0].replaceAll('"', ''),
      handLoaded: document.fonts.check('18px Kalam'),
      pencil: tables.map((el) => style(el).fontFamily.split(',')[0])[0] ?? null,
      smallest: Math.min(...texts.map((el) => Number.parseFloat(style(el).fontSize))),
      contrast,
      tablesFit: tables.every((el) => el.scrollWidth <= el.clientWidth),
      heads: [...pad.querySelectorAll('.notepad-capture-head')].map(
        (el) => el.firstChild?.textContent,
      ),
      inWindow:
        box.left >= 0 &&
        box.top >= 0 &&
        box.right <= globalThis.innerWidth &&
        box.bottom <= globalThis.innerHeight,
    };
  });
}

/**
 * notepad-captured.png, then notepad-captured-phone.png at the phone's size: the pad of the
 * player who noted the Signalkette's legend at the Klemmbrett (reading-notepad.png) takes the
 * Laborkennung over too, and shows both in the notepad's own look — the writing in the hand
 * shipped with the game (Kalam), the legend in pencil block letters on ruled lines, the
 * Laborkennung on its line —, scrolled down to them. Its texts have to stand at 15 px or more
 * and 4.5:1 against the paper, the legend's columns on their lines without scrolling, the pad
 * within the window, or the run fails. A pad without the legend, or a player who has not read
 * the sign, skips the shots.
 */
async function captureNotepadCaptured() {
  const shots = ['notepad-captured.png', 'notepad-captured-phone.png'];
  if (noted === null || !/ · Legende$/.test(noted.head ?? '')) {
    const why = `no Signalkette legend noted (${noted?.head ?? 'nothing'})`;
    shots.forEach((shot) => skip(shot, why));
    return;
  }
  const { page, name, seen } = noted.player;
  if (seen.view.edgework === null) {
    shots.forEach((shot) => skip(shot, `${name} has not read the Laborkennung`));
    return;
  }
  const pad = page.locator('.notepad');
  await page.locator('.hud-notes').click();
  await pad.waitFor({ state: 'visible', timeout: 3000 });
  await pad.locator('.notepad-take').click();
  const size = page.viewportSize();
  for (const [shot, at] of [[shots[0], size], [shots[1], SIZES[2]]]) {
    await page.setViewportSize({ width: at.width, height: at.height });
    await sleep(300);
    await page.evaluate(async () => {
      await document.fonts.ready;
      const sheet = document.querySelector('.notepad-sheet');
      sheet.scrollTop = sheet.scrollHeight;
    });
    await capture(page, shot);
    const look = await padLook(page);
    const both = look.heads.includes(noted.head) && look.heads.at(-1) === SIGN_CAPTURE;
    const ok =
      both && look.hand === 'Kalam' && look.handLoaded && look.pencil !== null &&
      look.smallest >= 15 && look.contrast >= 4.5 && look.tablesFit && look.inWindow;
    console.log(
      `${`${shot} `.padEnd(19)}${name} @ ${at.width}x${at.height}: ` +
        `${look.heads.map((h) => `„${h}"`).join(', ')}; ` +
        `writing in ${look.hand}${look.handLoaded ? '' : ' (!! not loaded)'}, ` +
        `tables in ${look.pencil}` +
        `${look.tablesFit ? '' : ' (!! cut)'}; smallest ${look.smallest} px, contrast ` +
        `${look.contrast.toFixed(1)}:1` +
        `${look.inWindow ? '' : '; !! the pad runs out of the window'}`,
    );
    if (!ok) {
      fail(`${shot}: the notepad does not show the captures in its own look`);
    }
  }
  await page.setViewportSize(size);
  await padAway(page);
}

/**
 * reading-notepad.png (reading-notepad-phone.png on the guest's phone): a player reads an open
 * source — a clipboard where one is open — brings the notepad up beside it and takes the
 * first rules list or table in view down with „Notieren". The pad has to stand beside the
 * page and hold the capture at its foot under a head naming the source („Klemmbrett ·
 * Legende"), or the run fails. Then the source is put down again (`putSourceDown`). Before E,
 * as the player stands in reach, `glowShot` catches the source glowing in its shape
 * (captureHighlight).
 */
async function captureNoting(player, shot, glowShot, audience) {
  const { page, seen, name } = player;
  const source = sourceToNote(seen, audience);
  if (source === null || !(await walkNear(page, seen, source))) {
    skip(shot, `no open source within ${name}'s reach`);
    skip(glowShot, `no open source within ${name}'s reach`);
    return;
  }
  const subject = { of: 'manual', id: source.id };
  await captureHighlight(player, { subject, said: `"${source.label}" (${source.kind})` }, glowShot);
  const overlay = page.locator('.reading-modal');
  if (!(await interactUntil(player, overlay, sourceTarget(source)))) {
    throw new Error(`${name} stands at "${source.id}", but no .reading-modal after ${TRIES}`);
  }
  await sleep(400); // past the page's fade-in
  const touch = await padUp(page, '.reading-modal');
  const offered = await turnToNotable(overlay);
  if (offered) {
    await overlay.locator(ON_PAGE).first().click();
  }
  await sleep(500); // the pad scrolled down to it, the control says it took it
  await capture(page, shot);
  const taken = await noteTakenAt(page, source);
  const side = await notingSide(page);
  console.log(
    `${`${shot} `.padEnd(19)}${name}: "${source.label}" (${source.kind}), ` +
      (offered ? taken.said : '!! no „Notieren"') +
      `; the pad ${side.said}${touch ? ', up by its tab' : ', up by N'}`,
  );
  if (!offered || !taken.ok || !side.ok) {
    fail(`${shot}: ${offered ? 'the capture or the pad is not as it should be' : 'no „Notieren"'}`);
  }
  noted = { player, head: taken.head };
  await captureSheetSideways(player, touch);
  await putSourceDown(page, overlay, touch, shot, source.label);
}

/**
 * The least body a page sets on a phone, held sideways or upright, at the normal text size: the
 * body's own 14 px (styles/book.css, `--type-body`).
 */
const PHONE_BODY = 14;

/**
 * The open source's sheet as a phone shows it: its pages, whether as a spread, the frame's
 * scroll, the body's size; how far a page's text scrolls inside its sheet, whether a scroll
 * reaches its last line, and how far a line runs past the sheet's edge.
 */
function sheetOnPhone() {
  const modal = document.querySelector('.reading-modal');
  const pages = [...document.querySelectorAll('.reading-modal .book-leaves > .page')];
  const read = pages.flatMap((page) => {
    const text = page.querySelector('.page-text');
    if (text === null) {
      return [];
    }
    const edge = page.getBoundingClientRect().right;
    const lines = [...text.querySelectorAll('*')].map((el) => el.getBoundingClientRect().right);
    const held = text.scrollTop;
    text.scrollTop = text.scrollHeight;
    const last = text.lastElementChild?.getBoundingClientRect().bottom ?? 0;
    const reached = last <= text.getBoundingClientRect().bottom + 1;
    text.scrollTop = held;
    const past = Math.max(0, ...lines.map((right) => right - edge));
    const wide = text.scrollWidth - text.clientWidth;
    return [{ rises: text.scrollHeight - text.clientHeight, past: Math.max(past, wide), reached }];
  });
  const body = document.querySelector('.reading-modal .page-in');
  return {
    pages: pages.length,
    spread: document.querySelector('.reading-modal .book-spread') !== null,
    scroll: modal === null ? 0 : modal.scrollHeight - modal.clientHeight,
    body: body === null ? null : parseFloat(globalThis.getComputedStyle(body).fontSize),
    rises: Math.max(0, ...read.map((r) => r.rises)),
    past: Math.round(Math.max(0, ...read.map((r) => r.past))),
    reached: read.every((r) => r.reached),
  };
}

/** The log's words for a sheet as `sheetOnPhone` read it. */
function sheetSaid(sheet) {
  const body = sheet.body === null ? 'no page' : `its body ${sheet.body.toFixed(1)} px`;
  const end = sheet.reached ? '' : ', !! not to its last line';
  return (
    `${sheet.pages} page(s), ${body}, its text scrolling ${sheet.rises} px inside the sheet` +
    `${end}, ${sheet.past} px past its edge, the frame scrolling ${sheet.scroll} px`
  );
}

/** What is wrong with a sheet as `sheetOnPhone` read it on a phone, held sideways or upright. */
function sheetWrong(sheet) {
  return [
    sheet.spread && 'a book opens two pages on a phone',
    !(sheet.body >= PHONE_BODY) && `its body stands ${sheet.body} px`,
    sheet.scroll > 1 && `the frame scrolls ${sheet.scroll} px`,
    sheet.past > 0 && `a line runs ${sheet.past} px past the sheet's edge`,
    !sheet.reached && "a page's text does not scroll to its last line",
  ].filter(Boolean);
}

/**
 * reading-notepad-landscape.png: the source `player` reads on a phone — `touch`, a touch screen;
 * a window with keys is left alone — the notepad up beside it, with the phone turned sideways:
 * a book on its pages one at a time, never a spread, the body at 14 px at least, its text
 * scrolling inside the sheet to its last line and no line past the sheet's edge, the frame
 * round it not scrolling; and the pad a strip down the right edge, the window's height
 * (`notingSide`). The run fails where any of it is not so. The phone goes back to how it was
 * held.
 */
async function captureSheetSideways(player, touch) {
  if (!touch) {
    return;
  }
  const { page, name } = player;
  const held = page.viewportSize();
  const { width, height } = SIZES[3];
  await page.setViewportSize({ width, height });
  await sleep(600);
  const sheet = await page.evaluate(sheetOnPhone);
  const side = await notingSide(page);
  await capture(page, 'reading-notepad-landscape.png');
  await page.setViewportSize(held);
  await sleep(400);
  console.log(
    `reading-notepad-landscape.png ${name} @ ${width}x${height}: ${sheetSaid(sheet)}; ` +
      `the pad ${side.said}`,
  );
  const wrong = sheetWrong(sheet);
  if (!side.ok) {
    wrong.push('the pad is not a strip beside the page');
  }
  if (wrong.length > 0) {
    fail(`reading-notepad-landscape.png: ${wrong.join(', ')}`);
  }
}

/**
 * device-notepad.png (device-notepad-phone.png on the guest's phone): at an open device the
 * notepad comes up beside it — N, or the tab on the chassis where a finger is — and has to
 * stand beside it, the device left in view; then it goes again.
 */
async function captureDeviceNoting(player, shot) {
  const { page, name } = player;
  const touch = await padUp(page, '.station-modal');
  await sleep(300); // the device's frame settled in the room left to it
  await capture(page, shot);
  const side = await notingSide(page);
  const over = await sideways(page, '.station-modal .panel');
  console.log(
    `${`${shot} `.padEnd(19)}${name}: the pad ${side.said}${touch ? ', up by the tab' : ', up by N'}; ` +
      `the device ${over > 0 ? `!! runs out ${over}px sideways` : 'fits sideways'}`,
  );
  if (!side.ok || over > 0) {
    fail(`${shot}: the notepad does not stand beside the device`);
  }
  await padAway(page);
}

/** How long the walkthrough waits for mission control to speak up at a quiet station, ms. */
const NUDGE_WAIT_MS = 110_000;

/** The lines mission control sent unasked so far, as a page's view has them. */
const nudgesOf = (seen) => (seen.view?.events ?? []).filter((event) => event.kind === 'nudge');

/** Why no nudge is left to wait for at the station `view` has up (nudgesSpent), or null. */
function spentOn({ events, missionId, currentPuzzleIndex, startedAt }) {
  return nudgesSpent(events, nudgeLinesOf(missionId, currentPuzzleIndex), startedAt ?? 0);
}

/**
 * How many lines the mission `id` gives the Leitstelle for its station `index`, as its file in
 * missions/ has them; null for a mission that has none there, a custom one.
 */
function nudgeLinesOf(id, index) {
  const file = fileURLToPath(new URL(`../missions/${id}.json`, import.meta.url));
  try {
    return JSON.parse(readFileSync(file, 'utf8')).puzzles?.[index]?.nudges?.length ?? null;
  } catch (error) {
    if (error?.code === 'ENOENT') {
      return null;
    }
    throw error;
  }
}

/**
 * nudge.png (nudge-phone.png on the guest's phone): with nothing open over the world, the
 * crew lets the station that is up stand quiet until the Leitstelle names the next place —
 * within its 90 s of quiet. Its line has to show in both banners and be spoken by a recording
 * from the manifest, or the run fails. Where every line the mission has for the station went
 * out on the way there — a walkthrough slowed by load lets it stand quiet long enough — it is
 * skipped, saying when each came (pageclock.mjs `nudgesSpent`).
 */
async function captureNudge(players) {
  const [first] = players;
  for (const { page } of players) {
    const onTop = page.locator('.station-modal, .reading-modal').first();
    // A panel that goes on its own meanwhile leaves Esc to the run's menu: escapeWorld shuts it.
    if (await onTop.isVisible()) {
      await escapeWorld(page);
      await onTop.waitFor({ state: 'hidden', timeout: 3000 }).catch(() => undefined);
    }
  }
  const armed = first.seen.view.map.stations.find((s) => s.status === 'armed')?.title ?? 'none';
  const spent = spentOn(first.seen.view);
  if (spent !== null) {
    skip('nudge.png', `"${armed}": ${spent}`);
    return;
  }
  const before = nudgesOf(first.seen).length;
  const from = Date.now();
  if (!(await until(() => nudgesOf(first.seen).length > before, NUDGE_WAIT_MS))) {
    console.log(`nudge.png          !! no word from the Leitstelle at "${armed}" within ${seconds(NUDGE_WAIT_MS)}`);
    fail(`nudge.png: no word from the Leitstelle within ${seconds(NUDGE_WAIT_MS)}`);
    return;
  }
  const line = airLineOf(nudgesOf(first.seen).at(-1));
  const listening = hearRadio(first, RADIO_LISTEN_MS, () => line);
  const banners = await Promise.all(
    players.map(({ page }) =>
      page
        .locator('.radio-banner', { hasText: line.label })
        .waitFor({ state: 'visible', timeout: 3000 })
        .then(
          () => true,
          () => false,
        ),
    ),
  );
  await sleep(400); // past the banner's fade-in
  await Promise.all(
    players.map(({ page }, i) => capture(page, i === 0 ? 'nudge.png' : 'nudge-phone.png')),
  );
  const shown = players.map(({ name }, i) => `${name} ${banners[i] ? 'up' : '!! missing'}`);
  console.log(
    `nudge.png          the Leitstelle at "${armed}" after ${seconds(Date.now() - from)} of ` +
      `quiet waited for: „${line.label}" (${line.person}); banner ${shown.join(', ')}`,
  );
  if (!banners.every(Boolean)) {
    fail('nudge.png: the Leitstelle\'s line is not in every banner');
  }
  await checkRadioVoice(first, listening, `the Leitstelle's nudge at "${armed}"`, line);
}

/**
 * An emergency closes whatever a player has open, and nothing reopens by
 * itself. The walkthrough works no console and mans no valve, so it waits
 * the emergency out and presses E again at the source `target`. Returns how
 * long that took, in ms; throws when `overlay` closed with no emergency on or
 * stays shut after it.
 */
async function reopenAfterEmergency(reader, overlay, target) {
  const { page, seen, name: who } = reader;
  const sabotage = seen.view.map.sabotage;
  if (sabotage === null) {
    throw new Error(`${who}: the book closed while waiting for a note, with no emergency on`);
  }
  const from = Date.now();
  const onTop =
    sabotage.relay === undefined
      ? 'valves'
      : (await page.locator('.relay-modal').isVisible())
        ? 'relay console up'
        : '!! no relay console';
  const over = await until(
    () => seen.view.map.sabotage === null,
    Math.max(0, sabotage.endsAt - Date.now()) + 10_000,
  );
  if (!over || !(await interactUntil(reader, overlay, target))) {
    throw new Error(`${who}: "${sabotage.label}" closed the book, and it did not open again after`);
  }
  console.log(
    `emergency          ${who}: "${sabotage.label}" closed the book (${onTop}), ` +
      'E opened it again after it',
  );
  return Date.now() - from;
}

/**
 * Whether the crew knows of an open source printing the armed station's rules. Where it does
 * not yet, `seen`'s player goes looking where the mission may lay one — each such spot in turn,
 * the shortest walk first — till its view knows one: nobody finds a source from across the room
 * (core discovery.ts).
 */
async function lookForRules(page, seen) {
  const armed = seen.view.map.stations.find((s) => s.status === 'armed')?.puzzleId;
  const known = () =>
    seen.view.map.manuals.some((m) => m.known && m.opened && m.puzzleIds.includes(armed));
  if (armed === undefined || known()) {
    return known();
  }
  const from = tileOf(seen);
  const spots = (await definitionOf(seen.view)).map.manuals
    .filter((manual) => manual.puzzleIds.includes(armed))
    .flatMap((manual) => manual.spots)
    .map((spot) => ({ spot, path: from === null ? null : route(seen.view.map, from, spot) }))
    .filter(({ path }) => path !== null)
    .sort((a, b) => a.path.length - b.path.length);
  for (const { spot } of spots) {
    if ((await walkNear(page, seen, spot)) && (await until(known, 1500))) {
      return true;
    }
  }
  return known();
}

/**
 * hint-*.png: at a source covering the open station, a player asks the last
 * crew for a note in the book's margin — while it is still held back, once it
 * may be asked for, and with the note written in; the other player hears it
 * on the radio meanwhile. Where the crew has come across no such source yet,
 * the player goes looking for one first (`lookForRules`). False when none is
 * in this player's reach.
 */
async function captureNotes(page, seen, who, other) {
  await lookForRules(page, seen);
  const armed = seen.view.map.stations.find((s) => s.status === 'armed')?.puzzleId;
  const source = nearestManual(seen);
  const covers = source !== null && source.puzzleIds.includes(armed);
  if (!covers || !(await walkNear(page, seen, source))) {
    return false;
  }
  const reader = { page, seen, name: who };
  const target = sourceTarget(source);
  const overlay = page.locator('.reading-modal');
  if (!(await interactUntil(reader, overlay, target))) {
    throw new Error(`${who} stands at "${source.id}", but no .reading-modal opened after ${TRIES}`);
  }
  const ask = overlay.locator('.note-ask');
  await ask.waitFor({ state: 'visible', timeout: 3000 }).catch(() => undefined);
  if ((await ask.count()) === 0) {
    throw new Error(`${who} reads "${source.id}", but no .note-ask beside the open station`);
  }
  await capture(page, 'hint-waiting.png');
  let label = (await ask.innerText()).trim();
  console.log(`hint-waiting.png   ${who}: "${label}"`);

  // The last shift's notes are held back for 45 s after a station opens.
  let readyBy = Date.now() + 60_000;
  while (!label.startsWith('Notiz der letzten Schicht') && Date.now() < readyBy) {
    await sleep(1000);
    if (!(await overlay.isVisible())) {
      readyBy += await reopenAfterEmergency(reader, overlay, target);
    }
    label = (await ask.innerText()).trim();
  }
  if (!label.startsWith('Notiz der letzten Schicht')) {
    throw new Error(`the ask button still reads "${label}" after 60 s`);
  }
  await capture(page, 'hint-ready.png');
  console.log(`hint-ready.png     ${who}: "${label}"`);

  await ask.click();
  await overlay.locator('.margin-note').first().waitFor({ timeout: 5000 });
  await sleep(600);
  await capture(page, 'hint-revealed.png');
  const notes = await overlay.locator('.margin-note').count();
  const next = (await textOf(ask)) ?? 'none';
  console.log(`hint-revealed.png  ${who}: ${notes} note(s) in the margin, next button "${next}"`);
  await capture(other, 'radio-banner.png');
  const banner = (await other.locator('.radio-banner').count()) > 0 ? 'up' : '!! missing';
  const panel = (await other.locator('.station-modal').count()) > 0;
  console.log(
    `radio-banner.png   the other player: banner ${banner}, ` +
      (panel ? '!! station panel shown away from the station' : 'no station panel away'),
  );
  await noteTheSlip(page, overlay, who);
  return true;
}

/**
 * The last shift's note just written into the slip, taken down with the slip's own
 * „Notieren": the notepad has to come up with it at its foot, under „… · Notizen der letzten
 * Schicht", word for word as the margin holds it, or the run fails. The pad goes away again.
 */
async function noteTheSlip(page, overlay, who) {
  const take = overlay.locator('.note-slip .note-down');
  if ((await take.count()) === 0) {
    console.log(`hint-noted         ${who}: !! no „Notieren" on the slip`);
    fail('hint-noted: the last shift’s slip offers no „Notieren"');
    return;
  }
  await take.click();
  await page.locator('.notepad').waitFor({ state: 'visible', timeout: 3000 });
  const head = await newestCapture(page);
  const written = await page.locator('.notepad .notepad-capture textarea').last().inputValue();
  const margin = await overlay.locator('.margin-note').allInnerTexts();
  const verbatim = written === margin.map((note) => note.trim()).join('\n');
  const named = (head ?? '').endsWith(' · Notizen der letzten Schicht');
  console.log(
    `hint-noted         ${who}: ${named ? '' : '!! '}„${head}", ` +
      `${margin.length} note(s) ${verbatim ? 'word for word' : '!! not as the margin has them'}`,
  );
  if (!named || !verbatim) {
    fail('hint-noted: the slip’s notes did not come into the notepad as written');
  }
  await padAway(page);
}

/**
 * hint-*.png from the first of two players who reaches a source on the open
 * station, `first` before `second`; a log line when neither does.
 */
async function askForNotes(first, second) {
  if (await captureNotes(first.page, first.seen, first.name, second.page)) {
    return;
  }
  console.log(
    `hint-*.png         ${first.name}: no source on the open station in reach — ` +
      `${second.name} asks`,
  );
  if (!(await captureNotes(second.page, second.seen, second.name, first.page))) {
    skip('hint-*.png', 'no source on the open station in reach of either');
  }
}

/** The HUD's Info button: in the crew strip, or in the row a phone held sideways folds it into. */
const INFO_BUTTON = '.hud-info:not(.hud-notes):not(.hud-mic):not(.hud-menu)';
/** The Laborkennung's chip in the HUD: in the crew strip, or in the row. */
const CHIP = '.hud .edgework, .stage-row .edgework';

/**
 * sign.png: a player has just read the Laborkennung — the note up, the chip
 * in the HUD. The note waits for the briefing to end and for the radio lines
 * queued before it, so this may take a while.
 */
async function captureSign(page, who) {
  const note = await page
    .locator('.toast')
    .waitFor({ state: 'visible', timeout: 25_000 })
    .then(
      () => true,
      () => false,
    );
  await sleep(400); // past its fade-in
  await capture(page, 'sign.png');
  const chip = (await page.locator(CHIP).count()) > 0;
  console.log(
    `sign.png           ${who}: note ${note ? 'up' : '!! missing'}, ` +
      `chip in the HUD ${chip ? 'shown' : '!! missing'}`,
  );
}

/**
 * menu-missions.png on a device that has won no run: the tutorial's card — and no other —
 * says „Erster Einsatz? Hier starten" in a line of its own over its title, nothing stuck over
 * it, and no card carries the browser's own tooltip; or the run fails.
 */
async function checkFirstRunCard(page) {
  const card = page.locator('.mission', { hasText: 'Tutorial' });
  const label = await textOf(card.locator('.mission-text > .mission-first'));
  const labels = await page.locator('.mission-first').count();
  const tooltips = await page.locator('.menu-panel [title]').count();
  const said = label === null ? '!! no line on the tutorial' : `„${label}" on the tutorial`;
  console.log(
    `menu-missions.png  a first run: ${said}` +
      (labels === 1 ? '' : `, !! ${labels} lines in all`) +
      (tooltips === 0 ? ', no tooltips' : `, !! ${tooltips} tooltips`),
  );
  if (label === null || labels !== 1 || tooltips !== 0) {
    fail('menu-missions.png: the tutorial’s card does not say „Erster Einsatz?" alone');
  }
}

/** The menu's scene off the page's probe (client world/menu/stage.ts); null without one. */
const sceneOf = (page) =>
  page.evaluate(() => {
    const scene = globalThis.__escapelab?.scene;
    return scene === undefined ? null : { ...scene };
  });

/** How long a mission picked anew takes to come in over the scene before (client drift.ts). */
const SCENE_FADE_MS = 600;

/**
 * The menu's scene once it is baked for the window's `w` × `h` device pixels (any size where
 * none is given) — of mission `missionId` where one is given — and has come in; null, and the
 * run failed, where it never is.
 */
async function sceneBaked(page, { w = null, h = null, missionId = null } = {}) {
  const want = { w, h, missionId };
  const baked = await page
    .waitForFunction(
      (asked) => {
        const scene = globalThis.__escapelab?.scene;
        const bake = scene?.baked;
        const fits = (b) => asked.w === null || (b.w === asked.w && b.h === asked.h);
        const sized = bake != null && fits(bake);
        return sized && (asked.missionId === null || scene.missionId === asked.missionId);
      },
      want,
      { timeout: 15_000 },
    )
    .then(
      () => true,
      () => false,
    );
  await sleep(SCENE_FADE_MS + 200);
  const scene = await sceneOf(page);
  if (!baked) {
    fail(`menu: no scene baked for ${JSON.stringify(want)}: ${JSON.stringify(scene)}`);
  }
  return baked ? scene : null;
}

/** What the log says of the menu's scene. */
function sceneText(scene) {
  if (scene === null || scene.baked === null) {
    return '!! no scene';
  }
  const { baked } = scene;
  return (
    `the scene: ${scene.missionId}'s lab baked for ${baked.w}×${baked.h} ` +
    `(box ${baked.boxW}×${baked.boxH}) in ${Math.round(scene.bakeMs ?? 0)} ms, ` +
    `${scene.paints} frames drawn, the drift at ${scene.progress.toFixed(2)}`
  );
}

/** The text of the control in the focus on `page`. */
const focusedText = (page) =>
  page.evaluate(() => document.activeElement?.textContent?.trim() ?? '');

/**
 * The menu walked by the keys as a player walks it: an arrow down and up the items, Enter
 * opening „Einsatz starten" with the picked mission's card in the focus, Esc back out of it
 * with the focus on the item again — or the run fails.
 */
async function walkMenuKeys(page) {
  await page.locator('.menu-item').first().focus();
  await page.keyboard.press('ArrowDown');
  const down = await focusedText(page);
  await page.keyboard.press('ArrowUp');
  const up = await focusedText(page);
  await page.keyboard.press('Enter');
  await page.locator('.menu-panel').waitFor({ timeout: 5000 });
  const card = await page.evaluate(
    () => document.activeElement?.matches('.menu-panel .mission-selected') === true,
  );
  await closeMenuPanel(page);
  const back = await focusedText(page);
  const walked = down === 'Beitreten' && up === 'Einsatz starten' && card;
  console.log(
    `menu keys          ↓ ${down} · ↑ ${up} · Enter: the picked card ` +
      `${card ? 'in the focus' : '!! not in the focus'} · Esc: back on ${back}`,
  );
  if (!walked || back !== 'Einsatz starten') {
    fail(`menu keys: ↓ ${down}, ↑ ${up}, the card focused ${card}, Esc back on ${back}`);
  }
}

/**
 * The menu's sound off the page's probe (client world/menuSound.ts): its state, what sounds — an
 * element of the piece heard playing, not a pass laid — and what played.
 */
const menuSoundOf = (page) =>
  page.evaluate(
    () => globalThis.__escapelab?.menuSound ?? { state: '!! no probe', theme: false, played: {} },
  );

/** The music's manifest as the page's server serves it (public/music/manifest.json); {} if none. */
const musicListOf = (page) =>
  page.evaluate(() =>
    globalThis.fetch('/music/manifest.json').then(
      (res) => (res.ok ? res.json() : {}),
      () => ({}),
    ),
  );

/** How long a piece listed may take to sound once wanted, ms: its file, a bar, its crossing. */
const SOUND_WITHIN_MS = 8000;

/** The menu's probe on `page` once `heard` holds of it, or as it stands after SOUND_WITHIN_MS. */
async function menuSoundOnce(page, heard) {
  const until = Date.now() + SOUND_WITHIN_MS;
  let probe = await menuSoundOf(page);
  while (!heard(probe) && Date.now() < until) {
    await sleep(100);
    probe = await menuSoundOf(page);
  }
  return probe;
}

/** What the log says of the menu's music: sounding, not rendered, or listed and never heard. */
function themeText(theme, listed) {
  if (theme) return 'the theme sounding';
  return listed ? '!! the theme listed, never heard' : 'no theme (awaiting its render?)';
}

/** What the log says of the menu's sound: its state, its theme (`listed` or not) and its hum. */
function menuSoundText({ state, theme, hum }, listed) {
  const humSaid = hum ? 'the hum' : 'no hum (awaiting its render?)';
  return `${state}, ${themeText(theme, listed)}, ${humSaid}`;
}

/** Whether the speaker's lamp is lit on `page`: the menu's sound waits for a gesture. */
const lampLit = async (page) => (await page.locator('.sound-toggle--waiting').count()) === 1;

/**
 * The menu's sound before the first key and after it: waiting, the speaker's lamp lit, until a
 * key lets the browser's sound start — then playing, the lamp out, and the theme sounding within
 * SOUND_WITHIN_MS where the music's manifest (`list`) has it; or the run fails.
 */
async function menuSoundAtFirstKey(page, press, list) {
  const before = await menuSoundOf(page);
  const litBefore = await lampLit(page);
  await press();
  const listed = list['menu-theme'] !== undefined;
  const after = await menuSoundOnce(page, (probe) => !listed || probe.theme);
  const litAfter = await lampLit(page);
  console.log(
    `menu sound         before a key: ${before.state}, the speaker’s lamp ` +
      `${litBefore ? 'lit' : '!! out'}; after it: ${menuSoundText(after, listed)}, the lamp ` +
      (litAfter ? '!! still lit' : 'out'),
  );
  if (before.state !== 'waiting' || !litBefore || after.state !== 'playing' || litAfter) {
    fail(`menu sound: ${before.state} before the first key, ${after.state} after it`);
  }
  heardWhereListed(after.theme, listed, 'the theme');
}

/** Fails where the music's manifest lists a piece (`listed`) the menu's sound never `heard`. */
function heardWhereListed(heard, listed, what) {
  if (listed && !heard) fail(`menu sound: ${what} is listed, and never sounded`);
}

/**
 * Whether this browser plays the score's pieces — AAC in .m4a, as a keep cuts them — asked once,
 * where the music's manifest (`list`) names a piece so kept: canPlayType's answer, said; none
 * fails the run, for the game's music would be silent in it.
 */
async function checkPieceCodec(page, list) {
  const pieces = Object.values(list).filter((entry) => entry?.file?.endsWith('.m4a'));
  if (pieces.length === 0) {
    console.log('music codec        no piece of the score kept yet: every recording an MP3');
    return;
  }
  const answer = await page.evaluate(() =>
    new globalThis.Audio().canPlayType('audio/mp4; codecs="mp4a.40.2"'),
  );
  console.log(
    `music codec        ${pieces.length} pieces of the score as AAC in .m4a: canPlayType says ` +
      (answer === '' ? '!! nothing' : `„${answer}"`),
  );
  if (answer === '') fail('music codec: this browser plays no AAC in MP4, the score’s pieces');
}

/**
 * The menu's sound in the lobby on `page`, and whether the music's manifest (`list`) has the
 * lobby's own piece (`listed`): read once that piece sounds where it is listed — a bar and its
 * crossing after the doors close — else as it stands.
 */
async function lobbySoundOf(page, list) {
  const listed = list.lobby !== undefined;
  const probe = await menuSoundOnce(page, (heard) => !listed || heard.piece === 'lobby');
  return { ...probe, listed };
}

/**
 * The lobby's sounds on the host's page — the music kept in the lobby (`lobby`, read there by
 * `lobbySoundOf`): its own piece of the score, sounding where the music's manifest lists it, or
 * the theme at the lobby's weight where that awaits its render — the round's chime as it came up,
 * the ready chirp as the guest said ready — and the menu's sound gone once the run has started;
 * or the run fails.
 */
async function menuSoundAfterStart(page, lobby) {
  const { state, played } = await menuSoundOf(page);
  const { opened = 0, ready = 0 } = played;
  const kept = keptInLobby(lobby);
  console.log(
    `menu sound         in the lobby ${kept ? `playing ${lobbyMusic(lobby)}` : '!! not kept'}` +
      `, the round's chime ${opened}×, the ready chirp ${ready}×; the run started: ${state}`,
  );
  if (!kept || state !== 'off' || opened < 1 || ready < 1) {
    fail(`menu sound: ${lobby.state} in the lobby, ${state} in the run, ${opened}×, ${ready}×`);
  }
  heardWhereListed(lobby.piece === 'lobby', lobby.listed, 'the lobby’s piece');
}

/** What the lobby plays, as the log says it: its own piece, or the theme at its weight. */
const lobbyMusic = (lobby) =>
  lobby.piece === 'lobby' ? 'its own piece' : 'the theme at the lobby’s weight';

/** Whether the menu's sound played on in the lobby (`lobby`: the probe there). */
const keptInLobby = (lobby) => lobby.state === 'playing' && lobby.place === 'lobby';

/** The end card's music off the page's probe (client world/endTheme.ts). */
const endThemeOf = (page) =>
  page.evaluate(() => globalThis.__escapelab?.endTheme ?? { asked: '!! no probe', playing: null });

/** The menu's quiet window holds the screen's pace under SHOTS_SOFTWARE_GL, ms p95. */
const MENU_P95_MS = 16.8;

/**
 * The menu's quiet window (`look`, frameWindow's) against the screen's pace under
 * SHOTS_SOFTWARE_GL (MENU_P95_MS): over it, the run fails where it gates its windows at the
 * gate's budget, and the window is logged for information where SHOTS_FRAME_P95_MS raised the
 * budget for a run that proves its captures alone, its windows gating nothing — as every other
 * window there. The line names the load the window ran at.
 */
function menuPace(look) {
  if (!SOFTWARE_GL || look === null || look.p95 <= MENU_P95_MS) {
    return;
  }
  const reached = `${look.p95.toFixed(2)} ms p95 at ${loadText(look.load)}, over ${MENU_P95_MS}`;
  if (FRAME_P95_MS > DEFAULT_FRAME_P95_MS) {
    console.log(
      `menu               its window reached ${reached}: for information, the windows gating ` +
        `nothing at SHOTS_FRAME_P95_MS=${FRAME_P95_MS}`,
    );
    return;
  }
  fail(`menu: its window reached ${reached}`);
}

/** The hero off the page's probe (client screens/MenuHero.tsx); null without one. */
const heroOf = (page) => page.evaluate(() => globalThis.__escapelab?.hero ?? null);

/**
 * In the page: the hero's canvas, where it shows, and what the hero has to keep clear of — the
 * menu's column, its lead line, the title and a panel open over the menu — each a box in the
 * window's CSS px; null for what is not there.
 */
function heroRoom() {
  const box = (selector) => {
    const el = document.querySelector(selector);
    if (el === null) {
      return null;
    }
    const { left, top, right, bottom } = el.getBoundingClientRect();
    return { left, top, right, bottom };
  };
  return {
    canvas: box('.menu-hero:not([hidden])'),
    clear: {
      menu: box('.menu-body'),
      title: box('.menu-head'),
      panel: box('.menu-panel'),
    },
  };
}

/** Whether the boxes `a` and `b` overlap. */
const overlap = (a, b) =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

/** What the hero's canvas covers of `clear` (heroRoom): their names, none where it covers none. */
const heroCovers = (hero, clear) =>
  Object.entries(clear).flatMap(([name, box]) =>
    box !== null && overlap(hero, box) ? [name] : [],
  );

/**
 * How many scene tiles tall the hero has to stand: about five at 1440×820 and 1280×720, and at
 * 1100×700, beside the widest panel, three and a half at least (client hero.ts FEWEST_TILES).
 */
const HERO_TILES = { laptop: [4.75, 5.25], narrow: [3.5, 4.2] };

/** What the log says of the hero's box as it stands (`box`) and of what it covers. */
function heroText(hero, box, covers) {
  const [left, top, right, bottom] = [box.left, box.top, box.right, box.bottom].map(Math.round);
  const where = `${left}–${right} × ${top}–${bottom}`;
  const clear = covers.length === 0 ? 'clear of the menu, its lead line and the title' : '';
  return (
    `${hero.tiles.toFixed(2)} scene tiles tall, standing ${where} px, ` +
    (clear === '' ? `!! over ${covers.join(', ')}` : clear)
  );
}

/**
 * The hero on `page` with what it has to keep clear of (heroRoom), where it stands on the stage;
 * null, logged as `label` and the run failed, where it does not.
 */
async function heroStanding(page, label) {
  const hero = await heroOf(page);
  const room = await page.evaluate(heroRoom);
  if (hero?.shown === true && room.canvas !== null && hero.box !== null) {
    const { left, top, width, height } = hero.box;
    const drawn = { left, top, right: left + width, bottom: top + height };
    return { hero, room: { ...room, hero: drawn } };
  }
  console.log(`hero               ${label}: !! not standing (${JSON.stringify(hero)})`);
  fail(`hero @ ${label}: not standing on the stage`);
  return null;
}

/**
 * The hero on `page` (`label`, the window's size): it has to stand there — as many of the scene's
 * tiles tall as `tiles` says (HERO_TILES), where it says — nothing of it over the menu, its lead
 * line, the title or a panel open; else the run fails.
 */
async function checkHero(page, label, tiles = null) {
  const standing = await heroStanding(page, label);
  if (standing === null) {
    return null;
  }
  const { hero, room } = standing;
  const covers = heroCovers(room.hero, room.clear);
  console.log(`hero               ${label}: ${heroText(hero, room.hero, covers)}`);
  const off = tiles !== null && (hero.tiles < tiles[0] || hero.tiles > tiles[1]);
  if (covers.length > 0 || off) {
    fail(`hero @ ${label}: ${hero.tiles.toFixed(2)} tiles, over [${covers.join(', ')}]`);
  }
  return hero;
}

/**
 * The hero left out on `page` (`label`): where the room beside the widest panel holds fewer than
 * three and a half scene tiles of it, and on a phone, it stands nowhere, its canvas hidden, the
 * bar's avatar standing for it — or the run fails.
 */
async function heroGone(page, label) {
  await sleep(300);
  const hero = await heroOf(page);
  const hidden = (await page.locator('.menu-hero[hidden]').count()) === 1;
  const gone = hero?.shown !== true && hidden;
  console.log(`hero               ${label}: ${gone ? 'left out' : '!! standing'}`);
  if (!gone) {
    fail(`hero @ ${label}: standing where it is left out`);
  }
}

/**
 * At 1100×700 the hero stands three and a half scene tiles tall at least, clear of the menu and
 * the title — and with „Einsatz starten" open, stepped aside, clear of the panel too; at
 * 1024×768 the room beside the widest panel holds fewer, and it is left out, the bar's avatar
 * standing for it (menu-hero-1024.png) — or the run fails.
 */
async function heroNarrow(page) {
  await page.setViewportSize({ width: 1100, height: 700 });
  await sceneBaked(page, { w: 1100, h: 700 });
  await checkHero(page, '1100x700', HERO_TILES.narrow);
  await openMenuPanel(page, 'Einsatz starten');
  await page
    .waitForFunction(() => globalThis.__escapelab?.hero?.step === 1, null, { timeout: 5000 })
    .catch(() => undefined);
  await checkHero(page, '1100x700, its panel open');
  await closeMenuPanel(page);
  await page.setViewportSize({ width: 1024, height: 768 });
  await sceneBaked(page, { w: 1024, h: 768 });
  await heroGone(page, '1024x768');
  await capture(page, 'menu-hero-1024.png');
  await checkMenuLines(page, 'menu-hero-1024.png');
}

/**
 * The menu's quiet line over the scene on `page` as it stands — where the game comes from, under
 * the title: its text made clear, its box shot, and its colour laid over each
 * pixel behind it (contrast.mjs `lineContrast`); fails the run where a line lies out of the window
 * or under TEXT_CONTRAST at any pixel. The drift moves the lab behind them: this is one moment of
 * it (docs/art-bible.md, The menu, has the whole drift measured).
 */
async function checkMenuLines(page, label) {
  for (const line of ['.menu-sub']) {
    const el = page.locator(line).first();
    const box = await el.boundingBox();
    const view = page.viewportSize();
    if (box === null || view === null || box.y < 0 || box.y + box.height > view.height) {
      fail(`${label}: ${line} lies out of the window (${JSON.stringify(box)})`);
      continue;
    }
    const colour = await el.evaluate((node) => globalThis.getComputedStyle(node).color);
    const clear = await page.addStyleTag({
      content: `${line} { color: transparent !important; text-shadow: none !important; }`,
    });
    const png = await page.screenshot({ clip: box, type: 'png' });
    await clear.evaluate((node) => node.remove());
    const { worst, lightest } = lineContrast(colour, decodePng(png, line).rgba);
    const verdict = worst >= TEXT_CONTRAST ? '' : ` (!! under ${TEXT_CONTRAST}:1)`;
    console.log(
      `${'lines'.padEnd(19)}${label} ${line}: ${worst.toFixed(2)}:1 at its lightest pixel ` +
        `(${lightest.toFixed(4)})${verdict}`,
    );
    if (worst < TEXT_CONTRAST) {
      fail(`${label}: ${line} stands at ${worst.toFixed(2)}:1 over the scene`);
    }
  }
}

/**
 * menu.png: the start screen as a game's menu over its living scene — the lab of the first
 * mission at night, baked for the window and drifting, the title, the menu, the bar's account —
 * walked by
 * the keys (`walkMenuKeys`), its music heard as the music's manifest has it; its quiet window, the
 * scene drifting, has to keep the screen's pace under SHOTS_SOFTWARE_GL (MENU_P95_MS) and the
 * gate's allowance anyway; at 1280×720 it has to fit as at 1440×820 (menu-1280.png), the scene
 * baked anew for each. Returns the music's manifest, which the lobby's check reads too.
 */
async function captureMenu(page) {
  const list = await musicListOf(page);
  const scene = await sceneBaked(page, { w: SIZES[0].width, h: SIZES[0].height });
  await heroArrived(page);
  await capture(page, 'menu.png');
  console.log(`menu.png           ${sceneText(scene)}`);
  await checkMenuLines(page, 'menu.png');
  await checkHero(page, '1440x820', HERO_TILES.laptop);
  await menuSoundAtFirstKey(page, () => walkMenuKeys(page), list);
  await checkPieceCodec(page, list);
  const look = await frameWindow(page, 'on the menu, its scene drifting', () => sleep(SAMPLE_MS));
  menuPace(look);
  await heroLampShot(page);
  await heroHover(page);
  await captureMenuPlaces(page);
  await captureAccountBar(page);
  await overflow(page, 'menu @ 1440x820');
  await page.setViewportSize({ width: 1280, height: 720 });
  await sceneBaked(page, { w: 1280, h: 720 });
  await overflow(page, 'menu @ 1280x720');
  await capture(page, 'menu-1280.png');
  await checkHero(page, '1280x720', HERO_TILES.laptop);
  await capture(page, 'menu-hero-1280.png');
  await heroNarrow(page);
  await page.setViewportSize(SIZES[0]);
  await sceneBaked(page, { w: SIZES[0].width, h: SIZES[0].height });
  await captureHeroEntrance();
  return list;
}

/**
 * In the page: the share of the bar's avatar drawn — the figure's head on its canvas; 0 for none.
 */
function avatarDrawn() {
  const canvas = document.querySelector('.bar-account canvas.avatar');
  const ctx = canvas?.getContext('2d');
  if (ctx === null || ctx === undefined || canvas.width === 0) {
    return 0;
  }
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  let drawn = 0;
  for (let i = 3; i < data.length; i += 4) {
    drawn += data[i] > 0 ? 1 : 0;
  }
  return drawn / (canvas.width * canvas.height);
}

/**
 * menu-account.png: the top bar with the account at its end, off any room — the avatar, the
 * figure's head drawn in the account's colour, and the name typed — a target 36 px tall at least
 * under a mouse; a press opens the settings on „Konto", Esc closes them — or the run fails.
 */
async function captureAccountBar(page) {
  const bar = page.locator('.bar-account');
  const [drawn, said, box] = [
    await page.evaluate(avatarDrawn),
    await bar.getAttribute('aria-label'),
    await bar.boundingBox(),
  ];
  await captureElement(page.locator('.topbar'), 'menu-account.png');
  await bar.click();
  const konto = await attached(page.locator('.settings-tab--on[data-tab="konto"]'), 5000);
  await page.keyboard.press('Escape');
  await page.locator('.overlay.settings').waitFor({ state: 'detached', timeout: 5000 });
  const tall = box !== null && box.height >= 35.5;
  const size = box === null ? '!! no box' : `${Math.round(box.width)}×${Math.round(box.height)}`;
  console.log(
    `menu-account.png   the bar's account "${said}", ${size} px, its avatar ` +
      `${Math.round(drawn * 100)} % drawn; a press opened ${konto ? '„Konto"' : '!! no „Konto"'}`,
  );
  if (drawn < 0.2 || !tall || !konto) {
    fail(`menu-account.png: avatar ${drawn}, ${size}, „Konto" opened ${konto}`);
  }
}

/** How long the hero's entrance takes at most: its walk, the click and the lamp, and a margin. */
const HERO_ENTRANCE_MS = 1850 + 3000;

/** In the page: whether the hero's entrance is over — its lamp on — or there was none. */
const entranceOver = () => globalThis.__escapelab?.hero?.entrance?.done !== false;

/** Waits for the hero on `page` to have walked in and switched its lamp on; logs where not. */
async function heroArrived(page) {
  const over = await page.waitForFunction(entranceOver, null, { timeout: HERO_ENTRANCE_MS }).then(
    () => true,
    () => false,
  );
  if (!over) {
    const entrance = JSON.stringify((await heroOf(page))?.entrance);
    console.log(`hero               !! still entering: ${entrance}`);
  }
}

/** How far into its walk menu-hero-entrance.png holds the hero, ms: half way. */
const HERO_HOLD_MS = 600;

/** In the page, from its first moment: holds the hero's entrance `ms` into it (heroStage.ts). */
function holdHero(ms) {
  globalThis.__heroHold = ms;
}

/** In the page: lets the hero's entrance go on from where it was held. */
function releaseHero() {
  delete globalThis.__heroHold;
}

/** In the page: the hero held in its walk — its entrance where it is held, its lamp off. */
const heroHeld = (ms) => {
  const hero = globalThis.__escapelab?.hero;
  return hero?.entrance?.ms === ms && hero.beam?.on === 0 && hero.shown === true;
};

/** Whether the hero `hero` (its probe) has walked in and switched its lamp on. */
const heroLit = (hero) => hero?.entrance?.done === true && hero.beam?.on === 1;

/** Whether the menu's sound (`sound`, its probe) has clicked the cold open's click. */
const lampClicked = (sound) => (sound.played?.lamp ?? 0) > 0;

/** What the log says of the hero let go: its entrance over, the click heard as the lamp came on. */
function arrivalText(hero, sound, ms) {
  const lamp = heroLit(hero) ? `its lamp on ${ms} ms later` : '!! its lamp never on';
  const click = lampClicked(sound) ? 'the cold open’s click heard' : '!! no click heard';
  return `held ${HERO_HOLD_MS} ms into its walk, its lamp off; let go, ${lamp}, ${click}`;
}

/**
 * menu-hero-entrance.png: a page of its own, its hero held HERO_HOLD_MS into its walk in from the
 * stage's right edge (holdHero, as the pause trick holds a device's fade), its lamp off; a key
 * wakes the menu's sound, and let go the hero has to stop, click the cold open's click and switch
 * its lamp on — or the run fails.
 */
async function captureHeroEntrance() {
  const context = await browser.newContext({ viewport: SIZES[0] });
  try {
    await context.addInitScript(holdHero, HERO_HOLD_MS);
    const page = await openPage(context, 'entrance');
    page.on('pageerror', (e) => console.log('[entrance error]', e.message));
    await page.goto(traced(BASE));
    await sceneBaked(page, { w: SIZES[0].width, h: SIZES[0].height });
    const held = await page
      .waitForFunction(heroHeld, HERO_HOLD_MS, { timeout: 10_000 })
      .then(
        () => true,
        () => false,
      );
    await capture(page, 'menu-hero-entrance.png');
    await page.keyboard.press('Shift');
    await page.waitForFunction(() => globalThis.__escapelab?.menuSound?.state === 'playing');
    await sleep(1000);
    const letGo = Date.now();
    await page.evaluate(releaseHero);
    await heroArrived(page);
    const [hero, sound] = [await heroOf(page), await menuSoundOf(page)];
    console.log(`menu-hero-entrance.png ${arrivalText(hero, sound, Date.now() - letGo)}`);
    if (!held || !heroLit(hero) || !lampClicked(sound)) {
      fail('menu-hero-entrance.png: not held in its walk, no lamp on, or no click');
    }
  } finally {
    await context.close();
  }
}

/** The scene's probe says the hero's beam lies on it, and the hero's that its lamp is on. */
const lampOn = () =>
  globalThis.__escapelab?.scene?.beam?.laid === true &&
  globalThis.__escapelab?.hero?.beam?.on === 1;

/** What the log says of the hero's beam (`beam`, its probe) and the menu's column (`menu`). */
function beamText(beam, menu) {
  const [x, y, reach] = [beam.lens.x, beam.lens.y, beam.reach].map(Math.round);
  const gap = menu === null ? null : Math.round(beam.lens.x - beam.reach - menu.right);
  const short = gap === null ? '!! no menu' : `${gap} px short of the menu`;
  return `its beam ${reach} px long from (${x}, ${y}), ${short}`;
}

/**
 * menu-hero.png: the hero at 1440×820 with its hand lamp on, the beam lighting the scene and
 * ending short of the menu's column — or the run fails.
 */
async function heroLampShot(page) {
  const lit = await page.waitForFunction(lampOn, null, { timeout: 10_000 }).then(
    () => true,
    () => false,
  );
  await capture(page, 'menu-hero.png');
  const beam = (await heroOf(page))?.beam ?? null;
  const { clear } = await page.evaluate(heroRoom);
  const shown = lit && beam !== null;
  console.log(`menu-hero.png      ${shown ? beamText(beam, clear.menu) : '!! no lamp on'}`);
  const over = !shown || clear.menu === null || beam.lens.x - beam.reach < clear.menu.right;
  if (over) {
    fail('menu-hero.png: no lamp on, or its beam reaching over the menu');
  }
}

/** Where the menu's places show in the window: its share across and down (client places.ts). */
const SCENE_ANCHOR = { x: 0.5, y: 0.55 };

/**
 * How long the hero and the scene may take to turn to an item hovered, ms: the camera's pan of
 * 2 s at most (client camera.ts TRAVEL_MS), the beam's turn, and a loaded runner's margin.
 */
const TURNED_WITHIN_MS = 10_000;

/** In the page: whether the scene's camera has come to the place of `item` — null: the drift. */
const cameraArrived = (item) => {
  const camera = globalThis.__escapelab?.scene?.camera;
  return camera?.aimed === item && camera.travelling === false;
};

/**
 * In the page: whether the hero has turned to `item`, hovered — its head to the item, its visor
 * catching the item's glow — and holds its beam on the item's room.
 */
const heldOn = (item) => {
  const hero = globalThis.__escapelab?.hero;
  return (
    hero?.look?.at === item &&
    hero.glow === true &&
    hero.beam?.room === item &&
    hero.beam.holding === true
  );
};

/** How far the beam `beam` (the hero's probe) points from the middle of the room shown, radians. */
function offTheRoom(beam, size) {
  const to = { x: SCENE_ANCHOR.x * size.width, y: SCENE_ANCHOR.y * size.height };
  const toward = Math.atan2(to.y - beam.lens.y, to.x - beam.lens.x);
  return Math.abs(beam.angle - (toward < 0 ? toward + 2 * Math.PI : toward));
}

/** What the log says of the hero turned to an item hovered (`hero`, its probe) after `ms`. */
function hoverText(hero, size, ms) {
  if (hero === null || hero.beam === null) {
    return `!! no hero or no beam: ${JSON.stringify(hero)}`;
  }
  const visor = hero.glow ? 'its visor catching the glow' : '!! its visor dark';
  const off = offTheRoom(hero.beam, size).toFixed(2);
  const after = (ms / 1000).toFixed(1);
  return (
    `its head turned ${(hero.look?.turned ?? 0).toFixed(2)} rad, ${visor}, its beam on the ` +
    `room ${off} rad off its middle, the camera there ${after} s after the hover`
  );
}

/**
 * menu-hero-hover.png: „Beitreten" hovered — the hero's head turned to it, its visor catching the
 * item's glow, its beam held on the item's room (the Flur at the Serverschott), which the scene's
 * camera has come to — or the run fails; the pointer goes off the menu after.
 */
async function heroHover(page) {
  const started = Date.now();
  await page.locator('.menu-item', { hasText: 'Beitreten' }).hover();
  const there = await cameraCame(page, 'join');
  const held = await page
    .waitForFunction(heldOn, 'join', { timeout: TURNED_WITHIN_MS, polling: 50 })
    .then(
      () => true,
      () => false,
    );
  await capture(page, 'menu-hero-hover.png');
  const said = hoverText(await heroOf(page), page.viewportSize(), Date.now() - started);
  console.log(`menu-hero-hover.png ${there && held ? '' : '!! not turned: '}${said}`);
  await page.mouse.move(2, 2);
  if (!there || !held) {
    fail('menu-hero-hover.png: the hero or the scene did not turn to the item hovered');
  }
}

/**
 * The items whose places menu-place-*.png show: Blackout's Archiv for the booklet, its
 * Maschinenraum for the settings (client places.ts).
 */
const PLACE_SHOTS = [
  { item: 'handbook', label: 'Handbuch', shot: 'menu-place-handbook.png' },
  { item: 'settings', label: 'Einstellungen', shot: 'menu-place-settings.png' },
];

/** Waits for the scene's camera on `page` to come to the place of `item`; whether it came. */
const cameraCame = (page, item) =>
  page.waitForFunction(cameraArrived, item, { timeout: TURNED_WITHIN_MS, polling: 50 }).then(
    () => true,
    () => false,
  );

/**
 * The item `label` hovered on `page` until the scene's camera has come to the room of its place
 * (`item`), shot as `shot`; whether the camera came.
 */
async function placeShot(page, { item, label, shot }) {
  const started = Date.now();
  await page.locator('.menu-item', { hasText: label }).hover();
  const there = await cameraCame(page, item);
  await capture(page, shot);
  const after = ((Date.now() - started) / 1000).toFixed(1);
  const came = `the camera at the room of „${label}" ${after} s after the hover`;
  const said = there ? came : '!! no room';
  console.log(`${shot} ${said}`);
  return there;
}

/**
 * menu-place-handbook.png, menu-place-settings.png: each item hovered, the scene's camera come to
 * its room of Blackout's lab; menu-place-idle.png: nothing hovered or in the focus, the scene
 * back on its drift — or the run fails, as it does where the scene shows a lab without places.
 */
async function captureMenuPlaces(page) {
  const lab = (await sceneOf(page))?.missionId ?? null;
  const came = [];
  for (const place of PLACE_SHOTS) {
    came.push(await placeShot(page, place));
  }
  await page.mouse.move(2, 2);
  await page.evaluate(() => document.activeElement?.blur());
  const idle = await cameraCame(page, null);
  await capture(page, 'menu-place-idle.png');
  console.log(`menu-place-idle.png ${idle ? `${lab}'s lab on its drift` : '!! a place held'}`);
  if (lab !== 'blackout' || came.includes(false) || !idle) {
    fail(`menu-place-*.png: the lab ${lab}, its rooms reached ${came.join(', ')}, idle ${idle}`);
  }
}

/**
 * „Einsatz starten" open over the menu, the mission cards in it (menu-missions.png, screens');
 * the walkthrough's mission is picked and „Runde eröffnen" opens its room — where screens is on,
 * the picked lab coming in as the scene behind first, and the door wipe caught on the way
 * (`pickedAndOpened`).
 */
async function openMissionRound(page) {
  await openMenuPanel(page, 'Einsatz starten');
  const cards = () => page.locator('.mission').first().waitFor({ timeout: 10_000 });
  await inGroup('screens', () => shootMissions(page), cards);
  const card = page.locator('.mission', { hasText: MISSION }).first();
  if ((await card.count()) === 0) {
    throw new Error(`no mission card reads "${MISSION}" — SHOTS_MISSION has to name one`);
  }
  await card.click();
  const open = () => page.locator('.menu-panel button', { hasText: 'Runde eröffnen' }).click();
  await inGroup('screens', () => pickedAndOpened(page, open), open);
}

/**
 * menu-missions.png: the mission cards of „Einsatz starten" on a first run (checkFirstRunCard),
 * and the menu's hero stepped aside for the panel (menu-hero-missions.png, `heroStepShot`).
 */
async function shootMissions(page) {
  await sleep(300);
  await capture(page, 'menu-missions.png');
  await heroStepShot(page);
  await checkFirstRunCard(page);
}

/**
 * The walkthrough's mission picked, its lab coming in as the menu's scene, then `open` — „Runde
 * eröffnen" — behind the door wipe (menu-to-lobby.png, `captureDoors`).
 */
async function pickedAndOpened(page, open) {
  const scene = await sceneBaked(page, { missionId: MISSION.toLowerCase() });
  console.log(`menu-missions.png  ${MISSION} picked: ${sceneText(scene)}`);
  await captureDoors(page, open);
}

/**
 * menu-hero-missions.png: with „Einsatz starten" open the hero has to stand half a tile aside,
 * nothing of it under the panel — or the run fails.
 */
async function heroStepShot(page) {
  const stepped = await page
    .waitForFunction(() => globalThis.__escapelab?.hero?.step === 1, null, { timeout: 5000 })
    .then(
      () => true,
      () => false,
    );
  await capture(page, 'menu-hero-missions.png');
  const hero = await checkHero(page, '1440x820, its panel open');
  console.log(`menu-hero-missions.png ${stepped ? 'stepped half a tile aside' : '!! not aside'}`);
  if (!stepped || hero === null) {
    fail('menu-hero-missions.png: the hero did not step aside for the panel');
  }
}

/** The door wipe's close, ms (client screens/DoorWipe.tsx `CLOSE_MS`). */
const DOOR_CLOSE_MS = 170;
/** How far into their close menu-to-lobby.png holds the doors, ms: about two thirds shut. */
const DOOR_SHOT_MS = 130;

/**
 * In the page: holds the door wipe at a step of its own — its leaves paused `ms` into their close,
 * the timers of `delay` ms kept back: the beat's, or the close's that would open them —
 * holdPanelFade's way with a device's fade. Called again, it runs the timers it kept, so that the
 * wipe goes on to its next step, and keeps back those of the new `delay`.
 */
function holdWipeAt({ ms, delay }) {
  let hold = globalThis.__wipeHold;
  if (hold === undefined) {
    const style = document.createElement('style');
    document.head.append(style);
    // The browser's own setTimeout throws unless it is called on the window.
    hold = { plain: globalThis.setTimeout, kept: [], delay, style };
    globalThis.__wipeHold = hold;
    globalThis.setTimeout = (run, wait, ...args) => {
      if (wait !== hold.delay) {
        return hold.plain.call(globalThis, run, wait, ...args);
      }
      hold.kept.push(() => run(...args));
      return hold.plain.call(globalThis, () => undefined, 0);
    };
  }
  hold.style.textContent =
    '.door-wipe--closing .door-leaf ' +
    `{ animation-delay: -${ms}ms !important; animation-play-state: paused !important; }`;
  hold.delay = delay;
  for (const run of hold.kept.splice(0)) {
    hold.plain.call(globalThis, run, 0);
  }
}

/** In the page: lets the wipe held by holdWipeAt go — its kept timers run now, its leaves move. */
function releaseWipe() {
  const hold = globalThis.__wipeHold;
  if (hold !== undefined) {
    hold.style.remove();
    globalThis.setTimeout = hold.plain;
    delete globalThis.__wipeHold;
    for (const run of hold.kept) {
      hold.plain.call(globalThis, run, 0);
    }
  }
}

/** How far the left leaf has shut its half of the window, 0 to 1; null without doors. */
const doorShut = (page) =>
  page.evaluate(() => {
    const leaf = document.querySelector('.door-leaf--left');
    return leaf === null ? null : leaf.getBoundingClientRect().right / (globalThis.innerWidth / 2);
  });

/**
 * „Runde eröffnen" pressed (`open`) with the door wipe held DOOR_SHOT_MS into its close over the
 * menu (holdWipeAt), shot as menu-to-lobby.png, then let go until the lobby stands behind them and
 * they have gone: whether the doors came, how far they had shut, 0 to 1, and whether the menu
 * still stood under them, the lobby not yet there, while they closed.
 */
async function shootHeldDoors(page, open) {
  await page.evaluate(holdWipeAt, { ms: DOOR_SHOT_MS, delay: DOOR_CLOSE_MS });
  await open();
  const came = await page
    .locator('.door-wipe--closing')
    .waitFor({ timeout: 10_000 })
    .then(
      () => true,
      () => false,
    );
  await sleep(150);
  const shut = (await doorShut(page)) ?? 0;
  const menu = await page.locator('.menu').count();
  const lobby = await page.locator('.lobby').count();
  const hero = await heroOf(page);
  await capture(page, 'menu-to-lobby.png');
  await page.evaluate(releaseWipe);
  await page.locator('.lobby').waitFor({ timeout: 10_000 });
  await page.locator('.door-wipe').waitFor({ state: 'detached', timeout: 5000 });
  const away = hero?.leaving === true && Math.sin(hero.facing) < 0;
  return { came, shut, held: menu === 1 && lobby === 0, away };
}

/** Whether the scene `after` is the scene `before` drifting on: the same lab, more frames drawn. */
const driftsOn = (before, after) =>
  before !== null &&
  after !== null &&
  after.missionId === before.missionId &&
  after.paints > before.paints;

/** What the log says of the held doors and of the scene behind the lobby once they have gone. */
function doorShotText({ came, shut, held, away }, before, after, behind) {
  const over = held ? 'the menu' : '!! the lobby';
  const hero = away ? ', its hero turned away to the lab' : ', !! its hero not turned away';
  const doors = came ? `${Math.round(shut * 100)} % shut over ${over}${hero}` : '!! no doors';
  const scene = driftsOn(before, after)
    ? `${after.missionId}'s lab drifting on (${before.paints} → ${after.paints} frames)`
    : '!! a scene anew';
  return (
    `the doors held ${DOOR_SHOT_MS} of their ${DOOR_CLOSE_MS} ms close: ${doors}; the lobby ` +
    `over ${scene}${behind ? '' : ' !! not behind it'}`
  );
}

/**
 * menu-to-lobby.png: the door wipe from the menu to the lobby caught mid-close, the menu between
 * its leaves (shootHeldDoors); then the lobby has to stand over the menu's scene, drifting on —
 * not one made anew — or the run fails.
 */
async function captureDoors(page, open) {
  const before = await sceneOf(page);
  const held = await shootHeldDoors(page, open);
  const after = await sceneOf(page);
  const behind = (await page.locator('.menu-backdrop--lobby:visible').count()) === 1;
  console.log(`menu-to-lobby.png  ${doorShotText(held, before, after, behind)}`);
  if (!held.came || !held.held || !held.away || !driftsOn(before, after) || !behind) {
    fail('menu-to-lobby.png: no doors over the menu, no hero turned, or no scene drifting on');
  }
}

/**
 * In the page — from its first moment as well, as an init script: tells the walkthrough of the
 * door wipe as it goes (`__doorsNote`, noteDoorsOn) — its doors closing, shut, opening, gone —
 * when, and how long its leaves' animations ask for.
 */
function watchDoors() {
  let was = 'gone';
  const note = () => {
    const doors = document.querySelector('.door-wipe');
    const stages = ['closing', 'shut', 'opening'];
    const state = stages.find((each) => doors?.classList.contains(`door-wipe--${each}`)) ?? 'gone';
    if (state === was) {
      return;
    }
    was = state;
    const leaves = [...(doors?.querySelectorAll('.door-leaf') ?? [])];
    const lengths = leaves.flatMap((leaf) =>
      leaf.getAnimations().map((move) => move.effect.getTiming().duration),
    );
    globalThis.__doorsNote({ state, at: Date.now(), lengths });
  };
  const observer = new globalThis.MutationObserver(note);
  observer.observe(document, { subtree: true, childList: true, attributes: true });
}

/**
 * The door wipes on `page` from now on, as the page tells of them (watchDoors) — on every page it
 * loads as well: the stages as they come, `{ state, at, lengths }`.
 */
async function noteDoorsOn(page) {
  const marks = [];
  await page.exposeFunction('__doorsNote', (mark) => marks.push(mark));
  await page.addInitScript(watchDoors);
  await page.evaluate(watchDoors);
  return marks;
}

/** The stages of the wipe noted in `marks` once its doors have gone — taken out of the list. */
async function doorsGone(marks) {
  for (let waited = 0; waited < 10_000; waited += 50) {
    if (marks.length > 1 && marks.at(-1).state === 'gone') {
      break;
    }
    await sleep(50);
  }
  return marks.splice(0);
}

/** How long the wipe in `marks` stood from stage `from` to stage `to`, ms; null without both. */
function doorSpan(marks, from, to) {
  const start = marks.find((mark) => mark.state === from);
  const end = marks.find((mark) => mark.state === to && mark.at >= (start?.at ?? Infinity));
  return start === undefined || end === undefined ? null : end.at - start.at;
}

/** The lengths the wipe in `marks` asked of its leaves' animations, ms, each once. */
const doorLengths = (marks) => [...new Set(marks.flatMap((mark) => mark.lengths))];

/**
 * Logs Cem's door wipes — into the lobby (`there`): closed and opened; out of it (`back`): shut
 * over the lobby, the page loaded anew, opened on the menu — or fails the run where one did not
 * come or go, or its leaves ask for more than 400 ms.
 */
function timeDoors(there, back) {
  const close = doorSpan(there, 'closing', 'opening');
  const open = doorSpan(there, 'opening', 'gone');
  const shut = doorSpan(back, 'closing', 'shut');
  const reopen = doorSpan(back, 'opening', 'gone');
  const asked = [...doorLengths(there), ...doorLengths(back)];
  const into = close === null || open === null ? '!! no doors' : `${close} + ${open} ms`;
  const out = shut === null || reopen === null ? '!! no doors' : `${shut} ms to shut, ${reopen} ms`;
  console.log(
    `door wipe          into the lobby ${into}; back to the menu ${out} to open on the page ` +
      `loaded anew (the sheet's ${doorLengths(there).join(' + ')} ms)`,
  );
  if ([close, open, shut, reopen].includes(null) || asked.some((ms) => ms > 400)) {
    fail(`door wipe: into the lobby ${into}; back to the menu ${out}`);
  }
}

/**
 * The menu's windows on a phone held sideways: today's largest phones and a common one, then
 * what an iPhone's notch leaves of 844 and 667 px (memory: phone-safe-area-insets).
 */
const MENU_SIDEWAYS = [
  { width: 932, height: 430, shot: 'menu-phone-932.png' },
  { width: 844, height: 390 },
  { width: 750, height: 369 },
  { width: 667, height: 375 },
];

/**
 * In the page: how the menu stands in its window — the controls under a fingertip's 44 px, the
 * items running out of the menu's column or the window, where the menu and the title stand, the
 * top bar's account — its box, whether it shows its name — and how far the page runs out
 * sideways.
 */
function menuLayout() {
  const box = (selector) => document.querySelector(selector).getBoundingClientRect();
  const body = box('.menu-body');
  const floor = Math.min(body.bottom, globalThis.innerHeight) + 0.5;
  const controls = [...document.querySelectorAll('.menu button, .menu input, .menu summary')];
  const shown = controls.filter((el) => el.getBoundingClientRect().height > 0);
  const short = shown
    .filter((el) => el.getBoundingClientRect().height < 43.5)
    .map((el) => el.textContent.trim() || el.className);
  const clipped = [...document.querySelectorAll('.menu-item')]
    .filter((el) => el.getBoundingClientRect().bottom > floor)
    .map((el) => el.textContent.trim());
  const account = document.querySelector('.bar-account')?.getBoundingClientRect() ?? null;
  const named = document.querySelector('.bar-account-name')?.getBoundingClientRect().width ?? 0;
  return {
    width: globalThis.innerWidth,
    targets: shown.length,
    short,
    clipped,
    navRight: box('.menu-list').right,
    navTop: box('.menu-list').top,
    headLeft: box('.menu-head').left,
    headBottom: box('.menu-head').bottom,
    account: account === null ? null : { w: account.width, h: account.height, named: named > 0 },
    sideways: document.documentElement.scrollWidth - globalThis.innerWidth,
  };
}

/** What falls short of the top bar's account on a phone (`look`, menuLayout): '' for nothing. */
function phoneAccountFault({ account }) {
  if (account === null) {
    return '!! no account in the bar';
  }
  const small = account.w < 43.5 || account.h < 43.5;
  const size = `${Math.round(account.w)}×${Math.round(account.h)}`;
  return [small ? `!! its account ${size} px` : '', account.named ? '!! its name beside it' : '']
    .filter((fault) => fault !== '')
    .join('; ');
}

/**
 * What the log says of `look` (menuLayout) on a phone — and what falls short, '' where nothing
 * does: upright the menu under the title; sideways the menu left of the title, the scene beside
 * it 40 % wide; the bar's account its avatar alone, a fingertip's target.
 */
function menuLayoutText(look, upright) {
  const placed = upright
    ? look.navTop >= look.headBottom - 1
    : look.navRight <= look.headLeft && look.width - look.navRight >= look.width * 0.4;
  const where = upright
    ? 'the menu under the title'
    : `the menu left (to ${Math.round(look.navRight)} px), the title right`;
  const faults = [
    placed ? '' : `!! not laid out so: ${JSON.stringify(look)}`,
    look.short.length === 0 ? '' : `!! under 44 px: ${look.short.join(', ')}`,
    look.clipped.length === 0 ? '' : `!! cut off: ${look.clipped.join(', ')}`,
    look.sideways <= 0 ? '' : `!! +${look.sideways}px sideways`,
    phoneAccountFault(look),
  ].filter((fault) => fault !== '');
  const text = `${where}, ${look.targets} targets ≥ 44 px, the bar's avatar alone`;
  return { text, faults: faults.join('; ') };
}

/** Logs the menu's layout on `page` (menuLayoutText); fails the run where it falls short. */
async function judgeMenuLayout(page, label, upright) {
  const { text, faults } = menuLayoutText(await page.evaluate(menuLayout), upright);
  console.log(`${label.padEnd(19)}${text}${faults === '' ? '' : `; ${faults}`}`);
  if (faults !== '') {
    fail(`${label}: ${faults}`);
  }
}

/**
 * The menu on the guest's phone: upright, the menu under the title (menu-phone.png, shot
 * before); then turned, in every window of MENU_SIDEWAYS, the menu left in its column whole and
 * the scene beside it, the title over it (menu-phone-932.png) — every target a fingertip's at
 * least, the bar's account its avatar alone, nothing cut off, nothing out sideways; then upright
 * again.
 */
async function checkMenuPhones(page) {
  await judgeMenuLayout(page, 'menu-phone.png', true);
  await heroGone(page, 'menu-phone.png');
  for (const { width, height, shot } of MENU_SIDEWAYS) {
    await page.setViewportSize({ width, height });
    const scene = await sceneBaked(page, { w: width, h: height });
    if (shot !== undefined) {
      await capture(page, shot);
    }
    await judgeMenuLayout(page, shot ?? `menu @ ${width}x${height}`, false);
    await heroGone(page, `${width}x${height}`);
    if (scene?.baked?.w !== width) {
      fail(`menu @ ${width}x${height}: no scene beside the menu (${sceneText(scene)})`);
    }
  }
  await page.setViewportSize(SIZES[2]);
  await sceneBaked(page, { w: SIZES[2].width, h: SIZES[2].height });
}

/** A side page at the laptop's size for a capture of the menu, named `name`. */
async function sidePage(name, contexts) {
  const context = await browser.newContext({ viewport: SIZES[0] });
  contexts.push(context);
  const page = await openPage(context, name);
  page.on('pageerror', (e) => console.log(`[${name} error]`, e.message));
  await page.goto(traced(BASE));
  await typeName(page, name);
  return page;
}

/**
 * menu-open-rounds.png: a second crew opens a round of the other mission — Cem, in a window of
 * his own — and a fourth page's „Offene Runden" lists both rooms, each of their crew standing
 * there as a figure in their colour, painted; or the run fails.
 */
async function captureOpenRounds() {
  const other = MISSION === 'Blackout' ? 'Systemcheck' : 'Blackout';
  const contexts = [];
  try {
    const cem = await sidePage('Cem', contexts);
    const marks = await noteDoorsOn(cem);
    await openRound(cem, other);
    const there = await doorsGone(marks);
    await cem.locator('.room-code strong').waitFor({ timeout: 10_000 });
    const dora = await sidePage('Dora', contexts);
    await openMenuPanel(dora, 'Offene Runden');
    await dora.locator('.menu-panel .room').nth(1).waitFor({ timeout: 10_000 });
    await sleep(800);
    const rooms = await dora.locator('.menu-panel .room').count();
    const figures = await dora.locator('.menu-panel .room-member canvas').count();
    const painted = await dora.evaluate(() => globalThis.__escapelab?.figures?.length ?? 0);
    await capture(dora, 'menu-open-rounds.png');
    console.log(
      `menu-open-rounds.png ${rooms} rooms, ${figures} of their crew standing as figures, ` +
        `${painted} figures painted on the page`,
    );
    if (rooms < 2 || figures < 3 || painted < figures) {
      fail(`menu-open-rounds.png: ${rooms} rooms, ${figures} figures, ${painted} painted`);
    }
    await cem.locator('.lobby button', { hasText: 'Raum verlassen' }).click();
    const back = await doorsGone(marks);
    await cem.locator('.menu-item').first().waitFor({ timeout: 10_000 });
    timeDoors(there, back);
  } finally {
    for (const context of contexts) {
      await context.close();
    }
  }
}

/**
 * menu-join.png: the audience's „Beitreten" with the room's code typed in small letters; the field
 * has to show it in capitals and be no field a browser fills from its passwords — or the run
 * fails. Then „Zuschauen" beside it.
 */
async function watchFromMenu(page, code) {
  await openMenuPanel(page, 'Beitreten');
  const field = page.getByLabel('Raumcode');
  await field.fill(code.toLowerCase());
  const look = await field.evaluate((input) => ({
    value: input.value,
    autocomplete: input.getAttribute('autocomplete'),
    name: input.getAttribute('name'),
    type: input.getAttribute('type'),
  }));
  await capture(page, 'menu-join.png');
  const named = look.type === 'text' && look.name === 'room';
  const plain = look.value === code && look.autocomplete === 'off' && named;
  console.log(
    `menu-join.png      the code typed in small letters stands as „${look.value}"; ` +
      `autocomplete ${look.autocomplete}, name ${look.name}, type ${look.type}`,
  );
  if (!plain) {
    fail(`menu-join.png: the code field shows ${JSON.stringify(look)}`);
  }
  await page.locator('.join-with-code button', { hasText: 'Zuschauen' }).click();
}

/** Whether the hero on `page`, once it has walked in, looks at the run's card first in the menu. */
async function heroLooksAtCard(page) {
  await heroArrived(page);
  return page
    .waitForFunction(() => globalThis.__escapelab?.hero?.look?.at === 'card', null, {
      timeout: 3000,
    })
    .then(
      () => true,
      () => false,
    );
}

/** Logs whether the hero in the drill's tab looks at the run's card (`looks`); fails where not. */
function sayHeroAtCard(looks) {
  const said = looks ? 'looks at the run’s card' : '!! does not look at the run’s card';
  console.log(`hero               in the drill's tab ${said}`);
  if (!looks) {
    fail('menu-bound.png: the hero does not look at the run’s card');
  }
}

/**
 * menu-bound.png: a new tab of Anna's browser while Ben is away from her run, which goes on — the
 * menu opens on the run's card, „EINSATZ LÄUFT", its clock counting down as the run's does,
 * first and lit, every other item dimmed, the line that no other room opens under it; or the
 * run fails. The tab is closed again.
 */
async function captureBound(anna) {
  const page = await openPage(anna.context, 'drill Anna tab');
  try {
    await page.goto(traced(BASE));
    const card = page.locator('.menu-list .bound--run');
    await card.waitFor({ state: 'visible', timeout: 10_000 });
    await sleep(800);
    const kicker = await textOf(card.locator('.bound-kicker'));
    const dimmed = (await page.locator('.menu-list--bound').count()) === 1;
    const first = await page.evaluate(
      () => document.querySelector('.menu-list')?.firstElementChild?.matches('.bound') === true,
    );
    const line = await textOf(page.locator('.bound-line'));
    const left = clockSeconds(await textOf(card.locator('.bound-facts')));
    const looks = await heroLooksAtCard(page);
    await capture(page, 'menu-bound.png');
    await sleep(2200);
    const later = clockSeconds(await textOf(card.locator('.bound-facts')));
    console.log(
      `menu-bound.png     Anna's new tab: „${kicker}" ${first ? 'first' : '!! not first'}, ` +
        `the rest ${dimmed ? 'dimmed' : '!! lit'}; „${line}"; its clock ${left} s → ${later} s`,
    );
    const wrong = wrongOf([
      [kicker !== 'EINSATZ LÄUFT', `„${kicker}"`],
      [!first, 'the card not first'],
      [!dimmed, 'the rest lit'],
      [line === null, 'no line of the run'],
      [left === null || later === null || left - later < 1, `its clock ${left} → ${later}`],
    ]);
    if (wrong.length > 0) {
      fail(`menu-bound.png: ${wrong.join(', ')}`);
    }
    sayHeroAtCard(looks);
  } finally {
    await page.close();
  }
}

/**
 * lobby-title.png: a title comes on as a phosphor screen does, unsteady for a moment, once a
 * page load — the game's on the start screen as the page loads (`joined` says whether it did),
 * then the mission's the first time the lobby shows; shot once it has come on. Fails where
 * either did not come on.
 */
async function captureLobbyTitle(page, joined) {
  const title = page.locator('.lobby-head h1');
  await title.waitFor({ timeout: 10_000 });
  const comesOn = (await title.getAttribute('class'))?.includes('phosphor-title') === true;
  const animation = await title.evaluate((el) => globalThis.getComputedStyle(el).animationName);
  await sleep(1300); // past the 1.2 s it takes
  await capture(page, 'lobby-title.png');
  const start = joined ? 'as the page loaded' : '!! not';
  console.log(
    `lobby-title.png    the start screen's title came on ${start}` +
      `; the lobby's „${await textOf(title)}" ` +
      (comesOn ? `came on (${animation}) the first time it showed` : '!! did not come on'),
  );
  if (!joined || !comesOn) {
    fail(`lobby-title.png: the start screen's title came on ${joined}, the lobby's ${comesOn}`);
  }
}

/**
 * lobby-first.png: the host's device has won no run, so the room it opened stands on
 * „entspannt", the lobby saying why under the levels.
 */
async function captureFirstRun(page, seen) {
  const line = page.locator('.lobby-first-run');
  const shown = await line.waitFor({ state: 'visible', timeout: 3000 }).then(
    () => true,
    () => false,
  );
  await capture(page, 'lobby-first.png');
  const level = seen.view?.difficulty ?? 'no view';
  console.log(
    `lobby-first.png    the host's first room on "${level}", ` +
      (shown ? `„${await textOf(line)}"` : '!! no word why'),
  );
  if (level !== 'entspannt' || !shown) {
    fail(`lobby-first.png: a first room on "${level}"${shown ? '' : ', no word why'}`);
  }
}

/**
 * The host picks „Normal" in its lobby, which the walkthrough plays: its drones' flights, clocks
 * and alarm marks are counted at that level. Throws where the room stays on another.
 */
async function pickNormal(page, seen) {
  await page.locator('.level-chip', { hasText: 'Normal' }).click();
  if (!(await until(() => seen.view?.difficulty === 'normal', 5000))) {
    throw new Error(`the host picked „Normal", but the room stays on "${seen.view?.difficulty}"`);
  }
  await sleep(300);
}

/**
 * Turns `player`'s page to `size` and back, and fails the run unless the
 * HUD's Info button lies whole inside the window there: once the sign is
 * read, the Laborkennung's chip may never push it off the screen. Logs
 * whether the chip was up on that page, so a check without it says so.
 */
async function infoInView(player, size, how) {
  const { page, name } = player;
  const before = page.viewportSize();
  await page.setViewportSize({ width: size.width, height: size.height });
  await sleep(700);
  const box = await page.locator(INFO_BUTTON).boundingBox();
  const chip = (await page.locator(CHIP).count()) > 0;
  const inside =
    box !== null &&
    box.x >= 0 &&
    box.y >= 0 &&
    box.x + box.width <= size.width + 0.5 &&
    box.y + box.height <= size.height + 0.5;
  const edge = box === null ? 'no Info button' : `right edge ${Math.round(box.x + box.width)}`;
  const where = `${name} @ ${size.width}x${size.height} ${how}, chip ${chip ? 'up' : 'not read'}`;
  console.log(
    `${inside ? 'ok  in view' : '!! cut off '} info button, ${where}: ${edge}/${size.width}`,
  );
  if (!inside) {
    fail(`the Info button is cut off @ ${size.width}x${size.height} for ${name} (${edge})`);
  }
  await page.setViewportSize(before);
  await sleep(400);
}

/** What a phone held sideways shows under its thumbs, CSS px: the pad, the buttons, the map. */
function thumbsLayout() {
  const rect = (selector) => {
    const box = document.querySelector(selector)?.getBoundingClientRect();
    return box === undefined || box.width === 0 ? null : box;
  };
  const canvas = document.querySelector('.world-canvas');
  const map = globalThis.__escapelab?.minimap ?? null;
  const cells = [...document.querySelectorAll('.world-pad-cell')].map((cell) => {
    const box = cell.getBoundingClientRect();
    return Math.min(box.width, box.height);
  });
  return {
    mid: canvas === null ? 0 : canvas.getBoundingClientRect().x + canvas.clientWidth / 2,
    pad: rect('.world-pad')?.toJSON() ?? null,
    thumb: rect('.world-thumb')?.toJSON() ?? null,
    cells,
    minimap: map === null ? null : Math.round(map.mh / map.dpr),
  };
}

/**
 * What a phone held sideways shows of its HUD, CSS px: the objective bar — folded into one row
 * with the crew strip, or not — and the band of world below it, from the bar's foot to the
 * canvas's, inside its 1-px border; the window's height and the canvas's.
 */
function hudLayout() {
  const canvas = document.querySelector('.world-canvas');
  const bar = document.querySelector('.stage-top');
  const box = canvas.getBoundingClientRect();
  const border = (box.height - canvas.clientHeight) / 2;
  const below = Math.max(box.top + border, bar === null ? 0 : bar.getBoundingClientRect().bottom);
  return {
    window: globalThis.innerHeight,
    height: canvas.clientHeight,
    bar: bar === null ? 0 : bar.offsetHeight,
    band: box.bottom - border - below,
    row: document.querySelector('.stage-top .stage-row') !== null,
    strip: document.querySelector('.hud') !== null,
    line: document.querySelector('.stage-top .radio-banner, .stage-top .toast') !== null,
  };
}

/** How much of the window's height the band of world below a phone's HUD row holds at least. */
const PHONE_BAND = 0.65;
/** How tall the HUD's one row on a phone held sideways stands at most, CSS px. */
const PHONE_ROW_PX = 44;

/**
 * The HUD of a phone held sideways (`seen`, hudLayout): what is wrong with it — the objective bar
 * and the crew strip not folded into one row of PHONE_ROW_PX at most, or the band of world below
 * it short of PHONE_BAND of the window's height — and its line for the log.
 */
function rowRules(seen) {
  const share = seen.band / seen.window;
  const percent = (x) => `${(x * 100).toFixed(1)} %`;
  const wrong = [
    (!seen.row || seen.strip) && 'the HUD is not folded into one row',
    seen.bar > PHONE_ROW_PX + 0.5 && `the HUD's row stands ${seen.bar} px`,
    share < PHONE_BAND && `the band holds ${percent(share)} of the window`,
  ];
  const text =
    `${seen.row ? 'one row' : '!! no row'} of ${seen.bar} px; the band ${Math.round(seen.band)} ` +
    `of ${seen.window} px, ${percent(share)} of the window, ` +
    `${percent(seen.band / seen.height)} of the canvas${seen.line ? ', a line on the air' : ''}`;
  return { text, wrong: wrong.filter(Boolean) };
}

/**
 * `shot`, the game on `who`'s phone held sideways as it is now: the objective bar and the crew
 * strip folded into one row, and the band of world below it (`rowRules`). The run fails where
 * either is not so.
 */
async function capturePhoneGame(page, shot, who) {
  await capture(page, shot);
  const row = rowRules(await page.evaluate(hudLayout));
  const { width, height } = page.viewportSize();
  console.log(`${shot.padEnd(18)} ${who} @ ${width}x${height}: the HUD ${row.text}`);
  if (row.wrong.length > 0) {
    fail(`${shot}: ${row.wrong.join(', ')}`);
  }
}

/**
 * What a phone held sideways shows of its controls, CSS px: the canvas's box, and inside its
 * 1-px border; the objective bar's foot, the pad's box and the right thumb's cluster's, the
 * cluster's buttons as they show, and how see-through the cluster stands.
 */
function controlsLayout() {
  const canvas = document.querySelector('.world-canvas');
  const box = canvas.getBoundingClientRect();
  const border = (box.width - canvas.clientWidth) / 2;
  const cluster = document.querySelector('.world-thumb');
  const plain = (el) => el.getBoundingClientRect().toJSON();
  return {
    frame: box.toJSON(),
    canvas: {
      left: box.left + border,
      top: box.top + border,
      right: box.right - border,
      bottom: box.bottom - border,
    },
    barFoot: document.querySelector('.stage-top').getBoundingClientRect().bottom,
    pad: plain(document.querySelector('.world-pad')),
    cluster: plain(cluster),
    buttons: [...cluster.children].map(plain).filter((button) => button.width > 0),
    opacity: Number(globalThis.getComputedStyle(cluster).opacity),
  };
}

/** How much of `band` the boxes cover, a share of its area: each box clipped to it. */
function coverOf(boxes, band) {
  const clipped = (box) =>
    Math.max(0, Math.min(box.right, band.right) - Math.max(box.left, band.left)) *
    Math.max(0, Math.min(box.bottom, band.bottom) - Math.max(box.top, band.top));
  const area = (band.right - band.left) * (band.bottom - band.top);
  return boxes.reduce((sum, box) => sum + clipped(box), 0) / area;
}

/** The right thumb's cluster on a touch screen, CSS px: its buttons, the air between, its edge. */
const CLUSTER = { button: 52, gap: 8, edge: 12 };
/** How much of the band of world below the bar the pad and the cluster cover at most. */
const CONTROLS_COVER = 0.3;
/** How long the cluster stays whole after a finger lifted, ms (client world/cluster.ts). */
const CLUSTER_AWAKE_MS = 2000;
/** The cluster's opacity at rest (client styles/world.css). */
const CLUSTER_REST = 0.6;

/**
 * The controls of a phone held sideways (`seen`, controlsLayout): what is wrong with them — the
 * cluster not two by two, its buttons not CLUSTER.button px with CLUSTER.gap between, or not
 * CLUSTER.edge px off the world canvas's right and bottom edges, or the pad and the cluster
 * covering more than CONTROLS_COVER of the band of world below the bar — and its line for the
 * log.
 */
function clusterRules(seen) {
  const band = { ...seen.canvas, top: Math.max(seen.canvas.top, seen.barFoot) };
  const share = coverOf([seen.pad, seen.cluster], band);
  const side = 2 * CLUSTER.button + CLUSTER.gap;
  const off = [seen.frame.right - seen.cluster.right, seen.frame.bottom - seen.cluster.bottom];
  const near = (a, b) => Math.abs(a - b) <= 0.5;
  const square = near(seen.cluster.width, side) && near(seen.cluster.height, side);
  const sized = seen.buttons.every((b) => near(b.width, CLUSTER.button) && near(b.height, b.width));
  const size = `${Math.round(seen.cluster.width)}×${Math.round(seen.cluster.height)}`;
  const edges = off.map(Math.round).join('/');
  const percent = `${(share * 100).toFixed(1)} %`;
  const wrong = [
    !square && `the cluster stands ${size}`,
    !sized && `the cluster's buttons are not ${CLUSTER.button} px`,
    !off.every((px) => near(px, CLUSTER.edge)) && `the cluster stands ${edges} px off the edges`,
    share > CONTROLS_COVER && `the controls cover ${percent} of the band`,
  ];
  const text =
    `the cluster ${size} px, ${seen.buttons.length} buttons, ${edges} px off the edges; ` +
    `pad and cluster cover ${percent} of the band`;
  return { text, wrong: wrong.filter(Boolean) };
}

/**
 * The cluster's wake on `page` (client world/cluster.ts): see-through at rest, whole the moment
 * a press comes down on „Sprint" in it, and see-through again once CLUSTER_AWAKE_MS have passed
 * after it lifted, its fade over — and its line for the log, and what is wrong with it. A press,
 * not a touch: the phone's first touch in a run takes its page fullscreen, and the walkthrough
 * resizes that window later on; any pointer wakes the cluster alike.
 */
async function clusterWake(page) {
  const opacity = () =>
    page.evaluate(() => {
      const cluster = document.querySelector('.world-thumb');
      return Number(globalThis.getComputedStyle(cluster).opacity);
    });
  const rest = await opacity();
  await page.locator('.world-sprint').click();
  const touched = await opacity();
  await sleep(CLUSTER_AWAKE_MS + 600);
  const after = await opacity();
  const asleep = (at) => Math.abs(at - CLUSTER_REST) < 0.01;
  const woke = asleep(rest) && touched > 0.99 && asleep(after);
  const later = `${after} ${CLUSTER_AWAKE_MS + 600} ms after`;
  return {
    text: `${rest} at rest, ${touched} as a press comes down on it, ${later}`,
    wrong: woke ? [] : [`the cluster at ${rest} → ${touched} → ${after}`],
  };
}

/**
 * The pad and the minimap of a phone held sideways (`seen`, thumbsLayout): what is wrong with
 * them — the pad not three by three at 48 px in the left half, the buttons not in the right
 * half, the minimap under 56 px — and its line for the log.
 */
function padRules(seen) {
  const smallest = seen.cells.length === 0 ? 0 : Math.min(...seen.cells);
  const at = (box) => (box === null ? 'none' : `${Math.round(box.x)}–${Math.round(box.right)}`);
  const checks = [
    [seen.pad === null || seen.pad.right > seen.mid, 'the pad is not in the left half'],
    [seen.thumb === null || seen.thumb.x < seen.mid, 'the buttons are not in the right half'],
    [seen.cells.length !== 9 || smallest < 48 - 0.5, `${seen.cells.length} pad cells`],
    [seen.minimap === null || seen.minimap < 56, `the minimap is ${seen.minimap} px tall`],
  ];
  const text =
    `the pad at x ${at(seen.pad)}, the buttons at x ${at(seen.thumb)} (middle ` +
    `${Math.round(seen.mid)}), ${seen.cells.length} cells of ${Math.round(smallest)} px; ` +
    `the minimap ${seen.minimap ?? 'not'} px tall`;
  return { text, wrong: checks.filter(([bad]) => bad).map(([, said]) => said) };
}

/**
 * game-phone-932.png: the guest's phone held sideways as a large phone is (SIZES[4]): the HUD in
 * its one row with the band of world below it (`rowRules`), the pad and the minimap (`padRules`)
 * and the cluster, its share of the band included (`clusterRules`), as on the smaller phone, and
 * nothing of the screen scrolling. The run fails where any of it is not so. Then the phone is
 * held at `then`.
 */
async function captureLargePhone(page, then) {
  const { name, width, height } = SIZES[4];
  await page.setViewportSize({ width, height });
  await sleep(700);
  await capturePhoneGame(page, `game-${name}.png`, "Ben's large phone sideways");
  await overflow(page, `game @ ${width}x${height}, Ben's large phone sideways`);
  const pad = padRules(await page.evaluate(thumbsLayout));
  const controls = clusterRules(await page.evaluate(controlsLayout));
  console.log(`controls           Ben's large phone: ${pad.text}; ${controls.text}`);
  const wrong = [...pad.wrong, ...controls.wrong];
  if (wrong.length > 0) {
    fail(`game-${name}.png: ${wrong.join(', ')}`);
  }
  await page.setViewportSize(then);
}

/**
 * pad-left.png: the guest's phone held sideways, the world under its thumbs —
 * the steering pad of eight ways round a still middle, 48 px a cell, in the
 * left half under the left thumb, and the minimap 56 px tall at least
 * (`padRules`); the buttons in the right half under the right one, two by two,
 * 52 px each, 8 px apart, 12 px off the world's edges, the pad and the cluster
 * covering 30 % of the band of world below the bar at most (`clusterRules`),
 * the cluster at 60 % until a press comes down on it, whole then and at 60 %
 * again 2 s after (`clusterWake`). The run fails where any of it is not so.
 */
async function capturePadLeft(page) {
  const pad = padRules(await page.evaluate(thumbsLayout));
  const controls = clusterRules(await page.evaluate(controlsLayout));
  await capture(page, 'pad-left.png');
  const wake = await clusterWake(page);
  console.log(`pad-left.png       Ben sideways: ${pad.text}`);
  console.log(`cluster            Ben sideways: ${controls.text}; at ${wake.text}`);
  const wrong = [...pad.wrong, ...controls.wrong, ...wake.wrong];
  if (wrong.length > 0) {
    fail(`pad-left: ${wrong.join(', ')}`);
  }
}

/** The stations whose device a phone has shown sideways this run: each once. */
const phoneDevices = new Set();

/**
 * What the page shows of its open device or relay console: the most its frame or the modal
 * round it scrolls; its controls shown, those under a fingertip's 44 px either way, and those
 * cut off by the frame or the window.
 */
function deviceReach() {
  const modal = document.querySelector('.station-modal, .relay-modal');
  const panel = modal?.querySelector('.panel') ?? null;
  if (modal === null || panel === null) {
    return null;
  }
  const frame = panel.getBoundingClientRect();
  const box = (el) => el.getBoundingClientRect();
  const said = (el) => {
    const { width, height } = box(el);
    const name = (el.getAttribute('aria-label') ?? el.textContent ?? '').trim().slice(0, 20);
    return `„${name}" ${Math.round(width)}×${Math.round(height)}`;
  };
  const shown = [...panel.querySelectorAll('button, input, summary')].filter(
    (el) => box(el).width > 0 && globalThis.getComputedStyle(el).visibility !== 'hidden',
  );
  const out = (el) =>
    box(el).top < Math.max(frame.top, 0) - 1 ||
    box(el).bottom > Math.min(frame.bottom, globalThis.innerHeight) + 1 ||
    box(el).left < -1 ||
    box(el).right > globalThis.innerWidth + 1;
  return {
    scroll: Math.max(
      panel.scrollHeight - panel.clientHeight,
      modal.scrollHeight - modal.clientHeight,
    ),
    controls: shown.length,
    small: shown.filter((el) => box(el).width < 43.5 || box(el).height < 43.5).map(said),
    cut: shown.filter(out).map(said),
  };
}

/** How long a device a phone shows gets to finish its animations before it is measured, ms. */
const SETTLE_MS = 3000;

/**
 * In the page: waits until every animation of the open device or relay console that runs now,
 * ends, and moves a control's box — on a control or round one: the panel's rise as it came up,
 * from 0.98 of its size, the device's own from 0.94, a press giving — has ended, or `ms` have
 * passed, and says how long it waited on the page's clock and which of those still ran then: a
 * control measured mid-rise measures short. One that starts meanwhile, or moves no control — a
 * sign of the Signalkette flaring on, a token's bar draining beside its keys — is not waited for.
 */
async function deviceSettled(ms) {
  const modal = document.querySelector('.station-modal, .relay-modal');
  const controls = [...(modal?.querySelectorAll('button, input, summary') ?? [])];
  const t0 = globalThis.performance.now();
  const ends = (a) => a.playState === 'running' && a.effect?.getComputedTiming().endTime < Infinity;
  const moves = (a) => controls.some((control) => a.effect?.target?.contains(control) === true);
  const all = modal?.getAnimations({ subtree: true }) ?? [];
  const running = all.filter((a) => ends(a) && moves(a));
  // An animation cancelled meanwhile, its element gone, has ended too.
  const ended = running.map((a) =>
    a.finished.then(
      () => undefined,
      () => undefined,
    ),
  );
  let timer;
  const waited = new Promise((done) => {
    timer = globalThis.setTimeout(done, ms);
  });
  await Promise.race([Promise.all(ended), waited]);
  globalThis.clearTimeout(timer);
  const still = running
    .filter((a) => a.playState === 'running')
    .map((a) => a.animationName ?? a.transitionProperty ?? 'an animation');
  return { waited: Math.round(globalThis.performance.now() - t0), still };
}

/** The station `player` has open: its id, and its console's letter where it has two. */
function stationSlug(player) {
  const { map, puzzle } = player.seen.view;
  const armed = map.stations.find((station) => station.status === 'armed');
  const id = armed?.puzzleId ?? 'station';
  const two = map.stations.some((station) => station.puzzleId === id && station.console === 'b');
  return two && puzzle?.console != null ? `${id}-${puzzle.console}` : id;
}

/**
 * device-phone-<slug>.png: the device a phone has open — the guest's page, a touch screen —
 * with the phone held sideways: the device whole in the window, nothing of it scrolling, every
 * control in view and 44 px at least each way, measured once its animations ended on the page's
 * clock (deviceSettled). The run fails where it is not so (pageclock.mjs `deviceVerdict`);
 * where the device still rose after SETTLE_MS, a control measured short is skipped, the reason
 * naming the wait. Once a
 * station; a window without touch is left alone. The first device the phone opens is looked at
 * on a large phone held sideways as well (device-phone-932-<slug>.png). The phone goes back to
 * how it was held.
 */
async function captureDevicePhone(player, slug) {
  const { page } = player;
  const touch = await page.evaluate(() => globalThis.matchMedia('(pointer: coarse)').matches);
  if (!touch || phoneDevices.has(slug)) {
    return;
  }
  phoneDevices.add(slug);
  const held = page.viewportSize();
  const sizes = phoneDevices.size === 1 ? [SIZES[3], SIZES[4]] : [SIZES[3]];
  for (const size of sizes) {
    await deviceOnPhone(player, slug, size);
  }
  if (held !== null) {
    await page.setViewportSize(held);
    await sleep(300);
  }
}

/** The device `player`'s phone has open at `size` (`captureDevicePhone`), shot and checked. */
async function deviceOnPhone(player, slug, size) {
  const shot =
    size === SIZES[3] ? `device-phone-${slug}.png` : `device-phone-${size.width}-${slug}.png`;
  await phoneReach(player, size, { shot, unjudged: (why) => skip('device-phone (targets)', why) });
}

/** How a phone whose window is `size` is held. */
const postureOf = (size) => (size.width < size.height ? 'upright' : 'sideways');

/**
 * The device `player`'s phone has open, held at `size`: the device whole in the window, nothing
 * of it scrolling, every control in view and 44 px at least each way (`deviceReach`), measured
 * once its animations ended on the page's clock (deviceSettled), or the run fails (pageclock.mjs
 * `deviceVerdict`) — shot as `shot` where one is named, and logged under `label`, the shot's name
 * by default. Where the device still moved after SETTLE_MS, a control measured short goes to
 * `unjudged` with why, the wait named: the caller skips it under its group's label.
 */
async function phoneReach(player, size, { shot = null, label = shot, unjudged }) {
  const { page } = player;
  await page.setViewportSize({ width: size.width, height: size.height });
  await sleep(500);
  const settled = await page.evaluate(deviceSettled, SETTLE_MS);
  const seen = await page.evaluate(deviceReach);
  if (shot !== null) {
    await capture(page, shot);
  }
  const name = label.padEnd(18);
  if (seen === null) {
    fail(`${label}: no device open on ${player.name}'s phone`);
    console.log(`${name} !! ${player.name}'s phone has no device open`);
    return;
  }
  const rest = settled.still.length === 0 ? '' : ` — !! ${settled.still.join(', ')} still ran`;
  console.log(
    `${name} ${player.name}'s phone ${postureOf(size)} @ ${size.width}x${size.height}: ` +
      `${seen.controls} controls, scrolls ${seen.scroll}px, ${seen.small.length} under 44 px, ` +
      `${seen.cut.length} cut off; measured once settled, ${settled.waited} ms on the page's ` +
      `clock${rest}` +
      [...seen.small, ...seen.cut].map((what) => `\n                   !! ${what}`).join(''),
  );
  const { faults, unjudged: why } = deviceVerdict(seen, settled);
  if (faults.length > 0) {
    fail(`${label}: ${faults.join('; ')}`);
  }
  if (why !== null) {
    unjudged(`${label}: ${why}`);
  }
}

/**
 * After the sign step: the Info button on the guest's phone held sideways —
 * and where the host read the sign, in the host's window at the same size,
 * so that the chip is checked at that width in every mission.
 */
async function infoAfterSign(reader, guest) {
  const turned = SIZES[3];
  await infoInView(guest, turned, '(phone sideways)');
  if (reader !== undefined && reader.page !== guest.page) {
    await infoInView(reader, turned, '(window, no touch)');
  }
}

/**
 * lobby-landscape.png: the host's lobby on a phone held sideways, scrolled
 * to the mission panel's top, so that its strip of mission cards stands
 * clear of the start bar at the window's foot. The lobby may scroll down
 * there, but nothing may run out sideways: the strip scrolls in its own box.
 */
async function captureLobbySideways(page) {
  const { width, height } = SIZES[3];
  await page.setViewportSize({ width, height });
  await sleep(400);
  const shown = (await page.locator('.lobby-missions').count()) > 0;
  await page.locator('.lobby-panel').evaluate((el) => el.scrollIntoView({ block: 'start' }));
  await sleep(200);
  await capture(page, 'lobby-landscape.png');
  const over = await sideways(page, '.content');
  const cards = await page.locator('.lobby-mission').count();
  console.log(
    `lobby-landscape.png Anna's lobby @ ${width}x${height}: ` +
      (shown ? `${cards} mission cards, ` : '!! no mission strip, ') +
      (over > 0 ? `!! +${over}px sideways` : 'fits sideways'),
  );
}

/**
 * The crew figures a traced page paints in its lobby or on its title card
 * (client screens/CrewFigure.tsx, `window.__escapelab.figures`), each with
 * its last pose: colour, mood, how far off the ground (`rise`, tiles) and
 * how far a glance has turned its look (`glance`, radians); null without the
 * probe.
 */
function figuresOn(page) {
  return page.evaluate(() => globalThis.__escapelab?.figures ?? null);
}

/**
 * In the page, until releaseFrames: the animation frames go on until the page's probe shows
 * `spec` — a crew figure in a pose (`figure`: its `mood`, its `key`, `rise` or `glance`, `least`
 * or more either way; `window.__escapelab.figures`) or your own figure's walk in a stretch of its
 * cycle (`gait`: walking, its phase `from` to `to`; `window.__escapelab.graphics`) — and from then
 * the page's frames are kept back: the world and every figure stay as that frame painted them,
 * the world's walk standing still, so that a shot however late shows them so.
 * `window.__frameHold.held` is what the probe showed.
 */
function holdFrames(spec) {
  const plain = globalThis.requestAnimationFrame;
  const kept = [];
  const hold = { held: null };
  const armed = { now: false };
  const figureIn = ({ mood, key, least }) => () =>
    (globalThis.__escapelab?.figures ?? []).find(
      (figure) => figure.mood === mood && Math.abs(figure[key]) >= least,
    ) ?? null;
  const gaitIn = ({ from, to }) => () => {
    const gait = globalThis.__escapelab?.graphics?.gait;
    return gait?.moving === true && gait.phase >= from && gait.phase <= to ? { ...gait } : null;
  };
  const shown = spec.gait === undefined ? figureIn(spec.figure) : gaitIn(spec.gait);
  globalThis.__frameHold = hold;
  globalThis.__frameHeld = { plain, kept };
  // The frames asked for before the hold run as they were asked, painting once more: the hold
  // looks only from the next on, when every frame comes through it.
  plain.call(globalThis, () => {
    armed.now = true;
  });
  const unlessHeld = (run) => (now) => {
    if (hold.held === null) {
      run(now);
    } else {
      kept.push(run);
    }
  };
  // Looked at as each frame is asked for: a loop asks for its next frame in the one that painted
  // it, and a frame asked for before the probe showed `spec` runs no more once it does.
  globalThis.requestAnimationFrame = (run) => {
    if (armed.now) {
      hold.held ??= shown();
    }
    if (hold.held !== null) {
      kept.push(run);
      return 0;
    }
    return plain.call(globalThis, unlessHeld(run));
  };
}

/** In the page: the frames holdFrames kept back run now, and the page moves on. */
function releaseFrames() {
  const held = globalThis.__frameHeld;
  if (held !== undefined) {
    globalThis.requestAnimationFrame = held.plain;
    delete globalThis.__frameHeld;
    for (const run of held.kept) {
      held.plain.call(globalThis, run);
    }
  }
}

/**
 * A shot of `page` with one of its figures in `pose`: the page holds its frames as a figure first
 * stands so (holdFrames), within `ms`, then it is shot and its figures read again — the same
 * pose where the hold held it through the shot — and the frames are let go, however that went.
 * The walkthrough's own reads round a shot timed a slow page's figure out of its pose: at load
 * 42 to 57 a figure read 0.142 tiles up had landed after each of four screenshots. Returns the
 * shot (null where no figure took the pose), the figure as held and as read after the shot, and
 * whether it still stood so.
 */
async function figureShot(page, { pose, ms }) {
  await page.evaluate(holdFrames, { figure: pose });
  try {
    if (!(await pageHolds(page, () => globalThis.__frameHold?.held != null, ms))) {
      return { png: null, found: null, after: null, held: false };
    }
    const found = await page.evaluate(() => globalThis.__frameHold.held);
    const png = await page.screenshot();
    const after = ((await figuresOn(page)) ?? []).find((f) => f.color === found.color) ?? null;
    return { png, found, after, held: figureHeld(found, after, pose) };
  } finally {
    await page.evaluate(releaseFrames);
  }
}

/** Keeps figureShot's last shot as `name`; shoots `page` now where it took none. */
async function keepFigureShot(page, name, caught) {
  if (caught.png === null) {
    await capture(page, name);
    return;
  }
  writeFileSync(join(OUT, name), caught.png);
  taken(name);
}

/** A figure counts as mid look-around turned this far from its way, radians (it turns 1.1). */
const GLANCE_SHOWN = 0.9;
/** How long the lobby gets for one of its figures to look round: each does every 4 to 7 s. */
const GLANCE_WAIT_MS = 15_000;

/**
 * lobby-idle.png: the host's lobby at 1440×1000, shot while a figure of the
 * crew stands turned in a glance round the room — the page holding its frames
 * from the one that turned it through the shot, the figures' probe saying so
 * before and after (figureShot). Fails where no figure looks round within
 * GLANCE_WAIT_MS, or none is still turned once shot.
 */
async function captureLobbyIdle(page) {
  await page.setViewportSize(COLD_OPEN);
  await sleep(400);
  const caught = await figureShot(page, {
    pose: { mood: 'play', key: 'glance', least: GLANCE_SHOWN },
    ms: GLANCE_WAIT_MS,
  });
  await keepFigureShot(page, 'lobby-idle.png', caught);
  const { found, after, held } = caught;
  console.log(
    `lobby-idle.png     Anna's lobby @ ${COLD_OPEN.width}x${COLD_OPEN.height}: ` +
      (found === null
        ? `!! no figure looked round within ${seconds(GLANCE_WAIT_MS)}`
        : `${found.color} turned ${found.glance.toFixed(2)} rad in a glance, held there, ` +
          `${after?.glance.toFixed(2) ?? '?'} once shot${held ? '' : ' !! no longer turned'}`),
  );
  if (!held) {
    fail(`lobby-idle.png: no lobby figure caught turned round within ${seconds(GLANCE_WAIT_MS)}`);
  }
  await page.setViewportSize(SIZES[0]);
  await sleep(300);
}

/**
 * The guest searches the nearest closed locker it can walk to — opened, a locker is a source a
 * player reads a station's rules at (core map.ts `readersOf`), as the Systemcheck's Kabelprüfung
 * wants — and locker.png, reading's, shows it before it, „Durchsuchen" on offer; the find has to
 * reach the HUD line. Lockers lie undiscovered at first, so where they are comes from the
 * audience's view.
 */
async function captureLocker(page, seen, audience) {
  const { locker, why } = lockerInReach(seen, audience);
  if (locker === undefined) {
    await inGroup('reading', () => skip('locker.png', why));
    return;
  }
  if (!(await walkNear(page, seen, locker))) {
    const where = `${locker.x},${locker.y}`;
    const broke = `the guest's walk to the locker at ${where} broke off (stuck, or a door shut)`;
    await inGroup('reading', () => skip('locker.png', broke));
    return;
  }
  const target = sourceTarget(locker);
  const here = await until(() => presentAt(seen.view, target), COUNT_WAIT.ms);
  await inGroup('reading', async () => {
    await sleep(400); // the prompt is drawn from the next frame on
    await capture(page, 'locker.png');
  });
  const opened = () => seen.view.map.manuals.some((m) => m.id === locker.id && m.opened);
  const guest = { page, seen, name: 'the guest' };
  const searched = await pressUntil(guest, target, 'the open locker', opened);
  await inGroup('reading', () => reportLocker(page, locker, here, searched));
}

/**
 * The closed locker nearest by walking to `seen`'s player — where the lockers lie comes from the
 * audience's view (`audience`) — and why there is none, for the skip line.
 */
function lockerInReach(seen, audience) {
  const everything = audience.view?.map ?? seen.view.map;
  const lockers = everything.manuals.filter((m) => m.kind === 'locker' && !m.opened);
  const from = tileOf(seen);
  const options = lockers
    .map((locker) => ({ locker, path: from === null ? null : route(seen.view.map, from, locker) }))
    .filter((option) => option.path !== null)
    .sort((a, b) => a.path.length - b.path.length);
  const where = lockers.map((l) => `${l.x},${l.y}`).join(' · ');
  const why =
    lockers.length === 0
      ? 'no closed locker on this map'
      : `no locker in the guest's reach (${where})`;
  return { locker: options[0]?.locker, why };
}

/** locker.png's line: whether the guest was counted at the locker, and what searching it said. */
async function reportLocker(page, locker, here, searched) {
  const hud = page.locator('.hud-radio');
  const line = searched && (await hud.count()) > 0 ? (await hud.innerText()).trim() : '';
  console.log(
    `locker.png         guest: "${locker.label}" at ${locker.x},${locker.y}, ` +
      `${here ? 'counted at it' : '!! not counted at it'}; E: ` +
      (searched ? `searched, HUD line "${line}"` : '!! still shut'),
  );
}

/**
 * lit-room.png: the first room a solved station lit, with the guest walked
 * inside where a way leads there. The walkthrough solves a sync station
 * only, so elsewhere litRooms stays empty and this only says so.
 */
async function captureLitRoom(page, seen) {
  const map = seen.view?.map;
  const room = map?.litRooms[0];
  if (map == null || room === undefined) {
    skip('lit-room.png', 'litRooms is empty — no station solved in this run');
    return;
  }
  await escapeWorld(page);
  const label = map.labels.find((l) => l.text === room);
  const inside = label !== undefined && (await walkNear(page, seen, label));
  await sleep(1200); // past the lights coming up
  await capture(page, 'lit-room.png');
  console.log(
    `lit-room.png       guest: ${map.litRooms.join(', ')} lit, ` +
      (inside ? `guest inside ${room}` : `!! guest outside ${room}, no way in`),
  );
}

/** A page's voice as `?trace=1` shows it (window.__escapelab.voice); null without one. */
function voiceOf(page) {
  return page.evaluate(() => globalThis.__escapelab?.voice ?? null);
}

/** Every page's link states, for a log line: „Anna connected, Ben connecting". */
async function linkStates(pages) {
  const voices = await Promise.all(pages.map(({ page }) => voiceOf(page)));
  return pages
    .map(({ name }, i) => {
      const states = Object.values(voices[i]?.states ?? {});
      return `${name} ${states.length === 0 ? 'no link' : states.join('/')}`;
    })
    .join(', ');
}

/** Polls until every page has a voice link and all of them are connected; whether they came up. */
async function linksUp(pages) {
  const up = async ({ page }) => {
    const states = Object.values((await voiceOf(page))?.states ?? {});
    return states.length > 0 && states.every((state) => state === 'connected');
  };
  const end = Date.now() + LINK_MS;
  for (;;) {
    const all = (await Promise.all(pages.map(up))).every(Boolean);
    if (all || Date.now() > end) {
      return all;
    }
    await sleep(250);
  }
}

/** Seconds, one decimal, for a log line: „1.3 s". */
const seconds = (ms) => `${(ms / 1000).toFixed(1)} s`;

/**
 * In the lobby both players switch their microphone on as a player would:
 * the button, then „Mikro an". The launch flags make it a fake one, handed
 * out without a prompt; the contexts are allowed to use it. Each page's voice
 * has MIC_MS to say `on`. The log gives how long each took from the click,
 * and how much of that the browser spent handing the microphone out.
 */
async function micsOn(players) {
  const origin = new URL(BASE).origin;
  const asked = [];
  for (const { page } of players) {
    await page.context().grantPermissions(['microphone'], { origin });
    asked.push(Date.now());
    await clickText(page, 'Mikrofon aktivieren');
  }
  const settled = (voice) => voice !== null && voice.mic !== 'off' && voice.mic !== 'asking';
  const outcomes = await Promise.all(
    players.map(async ({ page }, i) => {
      let voice = await voiceOf(page);
      while (!settled(voice) && Date.now() - asked[i] < MIC_MS) {
        await sleep(100);
        voice = await voiceOf(page);
      }
      const shown = voice?.mic === 'on' && (await page.locator('.voice-on').count()) > 0;
      return { voice, ms: Date.now() - asked[i], shown };
    }),
  );
  const lines = players.map(({ name }, i) => {
    const { voice, ms, shown } = outcomes[i];
    const wait = voice?.micWaitMs;
    const browser = wait == null ? '' : `, ${seconds(wait)} of it in the browser`;
    if (voice?.mic !== 'on') {
      return `!! ${name} ${voice?.mic ?? 'has no voice probe'} after ${seconds(ms)}${browser}`;
    }
    return `${name} on after ${seconds(ms)}${browser}` + (shown ? '' : ', !! no „Mikro an" shown');
  });
  console.log(`voice              microphones in the lobby: ${lines.join('; ')}`);
  const off = players.filter((_, i) => !outcomes[i].shown);
  if (off.length > 0) {
    const who = off.map(({ name }) => name).join(' and ');
    fail(`no microphone in the lobby for ${who} within ${seconds(MIC_MS)}`);
  }
}

/** How long the host's page may take to put the Funkprobe on the air once it can start, ms. */
const FUNKPROBE_MS = 3000;

/** The lobby's Funkprobe off the page's probe (client world/radioCheck.ts); none asked without. */
const radioCheckOf = (page) =>
  page.evaluate(
    () => globalThis.__escapelab?.radioCheck ?? { asked: null, by: null, aired: false },
  );

/**
 * How the Funkprobe `probe` stands against the text `expected` by `person`, `recorded` or not,
 * as the log says it: on the air, awaiting its render, or — marked „!!" — not what it should be.
 */
function funkprobeState(probe, expected, person, recorded) {
  if (probe.asked !== expected) {
    return `!! asked for ${probe.asked === null ? 'none' : `„${probe.asked}"`}`;
  }
  if (probe.by !== person) {
    return `!! asked of ${probe.by ?? 'nobody'}`;
  }
  if (probe.aired) {
    return 'on the air';
  }
  return recorded ? '!! not on the air' : 'awaits its render';
}

/**
 * The operator's Funkprobe, once the host can start: the host's page has to ask for the text
 * its view names (core view.ts `radioCheck`) of the operator on duty for the run to come (the
 * view's `cast`) within FUNKPROBE_MS and put it on the air — where the manifest has no recording
 * of it yet, it awaits its render, logged. A mission without one is left alone. Fails otherwise.
 */
async function checkRadioCheck(host) {
  const expected = host.seen.view.radioCheck;
  if (expected === undefined) {
    return;
  }
  const person = host.seen.view.cast.operator;
  const id = voiceIdOf({ label: expected, person });
  const recorded = (await voiceLinesOf(host.page))[id] !== undefined;
  const now = async () => funkprobeState(await radioCheckOf(host.page), expected, person, recorded);
  const end = Date.now() + FUNKPROBE_MS;
  let state = await now();
  while (state.startsWith('!!') && Date.now() < end) {
    await sleep(100);
    state = await now();
  }
  console.log(`radio check        ${host.name}: „${expected}" by ${person} ${state}`);
  if (state.startsWith('!!')) {
    fail(`radio check: ${host.name}'s lobby did not put „${expected}" on the air`);
  }
}

/**
 * The host's start pressed, once it reads „Mission starten" — only once nothing blocks it — its
 * Funkprobe checked before the first press (`checkRadioCheck`).
 */
async function pressStart(host, attempt) {
  const start = host.page.locator('button.lobby-start:enabled', { hasText: 'Mission starten' });
  await start.waitFor({ state: 'visible', timeout: 10_000 });
  if (attempt === 1) await inGroup('audio', () => checkRadioCheck(host));
  await start.click();
}

/**
 * The guest says it is ready, and the host starts once its own page has the
 * guest ready and its start button enabled — its Funkprobe checked first
 * (`checkRadioCheck`); the run then has START_MS to show on both pages. A
 * start the server did not take is pressed once more, logged with what the
 * host's page said. Throws, with what both pages show, when the run does not
 * come up.
 */
async function startRun(host, guest) {
  const from = Date.now();
  const readyOnHost = () =>
    host.seen.view?.players?.some((p) => p.name === guest.name && p.ready && p.connected) === true;
  const started = () => host.seen.view?.phase === 'playing';
  for (let attempt = 1; attempt <= 2 && !started(); attempt++) {
    if (guest.seen.view?.you?.ready !== true) {
      await clickText(guest.page, 'Ich bin bereit');
    }
    if (!(await until(readyOnHost, 5000))) {
      console.log(`start              !! ${host.name}'s page has no ready ${guest.name} after 5 s`);
      continue;
    }
    await pressStart(host, attempt);
    if (!(await until(started, 5000))) {
      const banner = await textOf(host.page.locator('.banner.error'));
      console.log(
        `start              !! press ${attempt} did not start the run` +
          (banner === null ? '' : `: "${banner}"`),
      );
    }
  }
  const up = await Promise.all(
    [host, guest].map(({ page }) =>
      page.locator('.stage').waitFor({ timeout: START_MS }).then(
        () => true,
        () => false,
      ),
    ),
  );
  if (!up.every(Boolean)) {
    const shows = await Promise.all(
      [host, guest].map(async ({ name, page, seen }) => {
        const banner = await textOf(page.locator('.banner.error'));
        return `${name} ${seen.view?.phase ?? 'without a view'}` + (banner ? `, "${banner}"` : '');
      }),
    );
    throw new Error(`the run did not come up within ${seconds(START_MS)}: ${shows.join('; ')}`);
  }
  walking.since = Date.now();
  console.log(
    `start              ${guest.name} ready, the run up on both pages ` +
      `${seconds(Date.now() - from)} after the ready press`,
  );
}

/**
 * voice.png, voice-phone.png: in the run the link between the two comes up
 * on both ends, and while the host holds V for TALK_MS the speaking mark
 * shows beside the host's name — on its own page from its own level, on the
 * guest's from the sound that came over the link. Captured mid-hold.
 */
async function captureVoice(host, guest) {
  const crew = [host, guest];
  if (!(await linksUp(crew))) {
    const states = await linkStates(crew);
    console.log(`voice              !! no link after ${LINK_MS / 1000} s: ${states}`);
    fail('the voice link did not connect');
    return;
  }
  console.log(`voice              linked: ${await linkStates(crew)}`);
  const marked = async ({ page }) => {
    const row = page.locator('.hud-crew li', { hasText: host.name });
    return (await row.locator('.voice-speaking').count()) > 0;
  };
  const seen = crew.map(() => false);
  let shot = false;
  await host.page.keyboard.down('v');
  for (const end = Date.now() + TALK_MS; Date.now() < end; ) {
    const marks = await Promise.all(crew.map(marked));
    marks.forEach((mark, i) => {
      seen[i] ||= mark;
    });
    if (!shot && marks.every(Boolean)) {
      await capture(host.page, 'voice.png');
      await capture(guest.page, 'voice-phone.png');
      shot = true;
    }
    await sleep(100);
  }
  if (!shot) {
    await capture(host.page, 'voice.png');
    await capture(guest.page, 'voice-phone.png');
  }
  await host.page.keyboard.up('v');
  const deaf = crew.filter((_, i) => !seen[i]).map(({ name }) => name);
  console.log(
    `voice.png          ${host.name} held V for ${TALK_MS / 1000} s: ` +
      (deaf.length === 0
        ? 'the speaking mark showed on both pages'
        : `!! no speaking mark on ${deaf.join(' and ')}'s page`),
  );
  if (deaf.length > 0) {
    fail(`no speaking mark for ${host.name} on ${deaf.join(' and ')}'s page while V was held`);
  }
  await sleep(600); // the mark goes out before the next captures
}

/** After the guest's reload its link comes up again, and its microphone with it. */
async function voiceAfterReload(host, guest) {
  const crew = [host, guest];
  const up = await linksUp(crew);
  const mic = (await voiceOf(guest.page))?.mic ?? 'no voice';
  console.log(
    `voice              after ${guest.name}'s reload: ` +
      (up ? 'linked again' : `!! ${await linkStates(crew)}`) +
      `, ${guest.name}'s microphone ${mic === 'on' ? 'back on' : `!! ${mic}`}`,
  );
  if (!up) {
    fail(`the voice link did not come up again after ${guest.name}'s reload`);
  }
}

/** The audience listens in: a receive-only link to every player comes up. */
async function listenIn(watcher, players) {
  const audience = [{ name: 'audience', page: watcher }];
  await clickText(watcher, 'Crew mithören');
  const all = await linksUp(audience);
  const links = Object.keys((await voiceOf(watcher))?.states ?? {}).length;
  const heard = all && links === players.length;
  console.log(
    `voice              the audience listens in: ` +
      (heard ? `linked to all ${links} players` : `!! ${await linkStates(audience)}`),
  );
  if (!heard) {
    fail('the audience did not link up to every player');
  }
}

/** Where on the screen tile x,y of the editor's map is, measured afresh: the map refits. */
async function editorTile(page, x, y) {
  const canvas = page.locator('.editor-canvas');
  const box = await canvas.boundingBox();
  const px = Number(await canvas.getAttribute('data-tile-px'));
  if (box === null || !(px > 0)) {
    throw new Error('the editor shows no map (.editor-canvas with data-tile-px)');
  }
  return { x: box.x + (x + 0.5) * px, y: box.y + (y + 0.5) * px };
}

/** Picks an editor tool and presses its map at tile x,y. */
async function placeWith(page, tool, x, y) {
  await page.locator(`[data-tool="${tool}"]`).click();
  const at = await editorTile(page, x, y);
  await page.mouse.click(at.x, at.y);
}

/** The editor's error findings, as listed. */
async function editorErrors(page) {
  return page.locator('.editor-check-error .editor-finding').allInnerTexts();
}

/** The first line of what went wrong. */
const firstLine = (err) => String(err instanceof Error ? err.message : err).split('\n')[0];

/**
 * From the join screen into the editor: the new mission called „Probe", so
 * it is saved as custom-probe; a 7 × 5 room painted row by row with the
 * floor brush into its blank lab of wall, a start and the keypad's station.
 */
async function paintProbe(page) {
  await page.goto(paged(BASE));
  await page.locator('.menu-item', { hasText: 'Editor' }).click();
  await page.locator('.editor-canvas').waitFor({ timeout: 5000 });
  await page.locator('.editor-tab', { hasText: 'Mission' }).click();
  await page.getByLabel('Titel', { exact: true }).fill('Probe');
  await page.locator('[data-tool="floor"]').click();
  for (let y = 2; y <= 6; y++) {
    const from = await editorTile(page, 2, y);
    const to = await editorTile(page, 8, y);
    await page.mouse.move(from.x, from.y);
    await page.mouse.down();
    await page.mouse.move(to.x, to.y, { steps: 12 });
    await page.mouse.up();
  }
  await placeWith(page, 'spawn', 3, 4);
  await placeWith(page, 'station', 7, 3);
}

/** editor.png with what the validator says now; it has to say something. */
async function captureValidator(page) {
  await sleep(700); // past the pause the validator waits for
  const errors = await editorErrors(page);
  await capture(page, 'editor.png');
  const said = errors.length === 0 ? '!! the validator says nothing' : errors.join(' | ');
  console.log(`editor.png         room, start, station: ${errors.length} error(s) — ${said}`);
  if (errors.length === 0) {
    fail('editor: the validator let a mission with one start pass');
  }
}

/** The editor has to fit a laptop and 1280×720, and a phone sideways. */
async function editorLayouts(page) {
  await overflow(page, 'editor @ 1440x820');
  await page.setViewportSize({ width: 1280, height: 720 });
  await sleep(400);
  await overflow(page, 'editor @ 1280x720');
  await capture(page, 'editor-1280.png');
  await page.setViewportSize({ width: SIZES[2].width, height: SIZES[2].height });
  await sleep(400);
  const over = await sideways(page, '.content');
  await capture(page, 'editor-phone.png');
  const fits = over > 0 ? `!! +${over}px sideways` : 'scrolls down, fits sideways';
  console.log(`editor-phone.png   the editor @ 420x760 ${fits}`);
  if (over > 0) {
    fail(`editor: +${over}px sideways on a phone`);
  }
  await page.setViewportSize(SIZES[0]);
  await sleep(400);
}

/**
 * The „Notiz" tool: pressed deep in the rock it places nothing and the
 * status line says where a note may go; pressed on the wall over the probe's
 * room it pins one there, its form comes up, and the validator finds
 * nothing more to say than before. Fails otherwise.
 */
async function pinProbeNote(page) {
  const before = (await editorErrors(page)).length;
  await placeWith(page, 'note', 15, 9);
  const refused = await textOf(page.locator('.editor-status-note'));
  await placeWith(page, 'note', 5, 1);
  const form = page.locator('.editor-thing', { hasText: 'Notiz der letzten Schicht' });
  const pinned = await form.waitFor({ timeout: 3000 }).then(
    () => true,
    () => false,
  );
  await sleep(700); // past the pause the validator waits for
  const after = (await editorErrors(page)).length;
  console.log(
    `editor             „Notiz": in the rock „${refused ?? '!! no word'}"; on the wall over the ` +
      `room ${pinned ? 'pinned, its form up' : '!! not pinned'}, ` +
      `${after} error(s) as before ${before}`,
  );
  if (refused === null || !pinned || after !== before) {
    fail(`editor: the note tool said „${refused}", pinned ${pinned}, errors ${before} → ${after}`);
  }
}

/** A second start and a book make the probe sound; saved, its card has to be on the join screen. */
async function saveProbe(page) {
  await placeWith(page, 'spawn', 4, 4);
  await placeWith(page, 'source', 7, 5);
  const save = page.locator('.editor-actions button.primary:not([disabled])');
  const sound = await save.waitFor({ timeout: 3000 }).then(
    () => true,
    () => false,
  );
  if (!sound) {
    throw new Error(`the probe stays unsound: ${(await editorErrors(page)).join(' | ')}`);
  }
  await save.click();
  await page.locator('.editor-status-ok').waitFor({ timeout: 5000 });
  await clickText(page, 'Zurück');
  await openMenuPanel(page, 'Einsatz starten');
  await page.locator('.mission', { hasText: 'Probe' }).waitFor({ timeout: 5000 });
  await closeMenuPanel(page);
  console.log('editor             saved as custom-probe, and its card is on the menu’s missions');
}

/** The mission the editor imports for its test run and its link: „Probe", custom-probe. */
const PROBE_FILE = fileURLToPath(new URL('fixtures/probe-mission.json', import.meta.url));

/**
 * The editor at its own address (`path`), a mission file imported through
 * „Importieren" — the probe's, „Probe", unless told otherwise; a draft left
 * unsaved there is discarded when the editor asks.
 */
async function importProbe(page, file = PROBE_FILE, title = 'Probe', path = '/editor') {
  await page.goto(paged(new URL(path, BASE).href));
  await page.locator('.editor-canvas').waitFor({ timeout: 10_000 });
  await page.locator('.editor-actions input[type="file"]').setInputFiles(file);
  const imported = page.locator('.editor-status', { hasText: 'importiert' });
  const asked = page.locator('.editor-confirm button', { hasText: 'Verwerfen' });
  await imported.or(asked).first().waitFor({ timeout: 5000 });
  if (await asked.isVisible()) {
    await asked.click();
    await imported.waitFor({ timeout: 5000 });
  }
  await page.locator('.editor-name strong', { hasText: title }).waitFor({ timeout: 5000 });
}

/**
 * editor-play.png: „Probespiel" with a name saves the probe and opens a room
 * for it; the lobby has to show the probe, and its top bar the way back.
 */
async function playProbe(page) {
  const play = page.locator('.editor-actions button:not([disabled])', { hasText: 'Probespiel' });
  const sound = await play.waitFor({ timeout: 3000 }).then(
    () => true,
    () => false,
  );
  if (!sound) {
    throw new Error(`the imported probe stays unsound: ${(await editorErrors(page)).join(' | ')}`);
  }
  await play.click();
  await page.locator('.editor-play input').fill('Anna');
  await page.locator('.editor-play button[type="submit"]').click();
  await page.locator('.lobby', { hasText: 'Probe' }).waitFor({ timeout: 10_000 });
  const code = (await page.locator('.room-code strong').innerText()).trim();
  await sleep(500);
  await capture(page, 'editor-play.png');
  await overflow(page, 'editor-play @ 1440x820');
  const back = await page.locator('.topbar-editor').isVisible();
  console.log(
    `editor-play.png    Probespiel: room ${code}, the lobby shows „Probe"; ` +
      (back ? '„Zurück zum Editor" in the top bar' : '!! no way back to the editor'),
  );
  if (!back) {
    fail('editor: the test run’s lobby offers no „Zurück zum Editor"');
  }
}

/** „Zurück zum Editor": out of the room, the page reloads on the editor with the probe again. */
async function backToEditor(page) {
  await Promise.all([page.waitForEvent('load'), page.locator('.topbar-editor').click()]);
  await page.locator('.editor-name strong', { hasText: 'Probe' }).waitFor({ timeout: 10_000 });
  const path = new URL(page.url()).pathname;
  console.log(`editor             back from the lobby on ${path}, „Probe" open again`);
  if (path !== '/editor') {
    fail(`editor: back from the test run on ${path}, not on /editor`);
  }
}

/** „Teilen": the link off the clipboard, or out of the box the editor marks it in. */
async function sharedLink(page) {
  await clickText(page, 'Teilen');
  const copied = page.locator('.editor-status-ok', { hasText: 'Link kopiert' });
  const box = page.locator('.editor-share input');
  await copied.or(box).first().waitFor({ timeout: 5000 });
  if (await box.isVisible()) {
    return { link: await box.inputValue(), via: 'the marked box' };
  }
  const link = await page.evaluate(() => globalThis.navigator.clipboard.readText());
  return { link, via: 'the clipboard' };
}

/**
 * editor-shared.png: the link in a page of its own opens the editor on the
 * same mission — its title, and its card's line with the station count —
 * marked as shared and not saved.
 */
async function openShared(context, link, card) {
  const page = await openPage(context);
  page.on('pageerror', (e) => console.log('[shared error]', e.message));
  try {
    await page.goto(paged(link));
    await page.locator('.editor-name strong', { hasText: 'Probe' }).waitFor({ timeout: 10_000 });
    await page.locator('.editor-shared').waitFor({ timeout: 5000 });
    const seen = await page.locator('.editor-card-meta').innerText();
    await sleep(500);
    await capture(page, 'editor-shared.png');
    console.log(`editor-shared.png  the link opens „Probe" (${seen}), marked GETEILT`);
    if (seen !== card) {
      fail(`editor: the shared probe reads "${seen}", the original "${card}"`);
    }
  } finally {
    await page.close();
  }
}

/**
 * editor.png: the editor, opened from the join screen, with a room, a start
 * and a station in its lab and the validator naming what is missing — a
 * second start, a source for the keypad's rules. Made sound, the probe is
 * saved as custom-probe and has to show on the join screen. Then the
 * imported probe mission is played from the editor and shared by link
 * (editor-play.png, editor-shared.png). It is deleted through the API in any
 * case, so the walkthrough after it meets the shipped missions only.
 */
async function captureEditor() {
  // The link „Teilen" makes is read off the clipboard where the page may write it.
  const permissions = ['clipboard-read', 'clipboard-write'];
  const context = await browser.newContext({ viewport: SIZES[0], permissions });
  await wonBefore(context);
  const page = await openPage(context);
  page.on('pageerror', (e) => console.log('[editor error]', e.message));
  try {
    await paintProbe(page);
    await captureValidator(page);
    await editorLayouts(page);
    await pinProbeNote(page);
    await saveProbe(page);
  } catch (err) {
    console.log(`editor             !! ${firstLine(err)}`);
    fail(`editor: ${firstLine(err)}`);
  }
  try {
    await importProbe(page);
    await playProbe(page);
    await backToEditor(page);
    const card = await page.locator('.editor-card-meta').innerText();
    const { link, via } = await sharedLink(page);
    console.log(`editor             „Teilen": a link of ${link.length} characters, from ${via}`);
    await openShared(context, link, card);
  } catch (err) {
    console.log(`editor             !! ${firstLine(err)}`);
    fail(`editor: ${firstLine(err)}`);
  }
  const res = await page.request
    .delete(new URL('/missions/custom/custom-probe', BASE).href)
    .catch(() => null);
  // 404 is fine where the probe never got saved; anything else leaves it behind.
  const status = res?.status() ?? 'no answer';
  console.log(`editor             custom-probe deleted again: ${status}`);
  if (status !== 200 && status !== 404) {
    fail(`editor: custom-probe could not be deleted again (${status})`);
  }
  await context.close();
}

/**
 * The art tour's scratch copy of Blackout, by its id and title: saved as
 * custom-blackout, it keeps Blackout's dressing (the client seeds a custom
 * mission's looks by its id without „custom-").
 */
const ART_MISSION = { id: 'custom-blackout', title: 'Kunstprobe' };
/** The art tour's windows: as large as cold-open.png's. */
const ART_SIZE = COLD_OPEN;
/** How long the art tour's copy keeps its power on, s: its intro, with no announcement. */
const ART_LIGHTS_SEC = 10;
/** How long before the lights are due the opening's shot comes to rest on a spawn (client). */
const SHOT_HOLD_MS = 3000;

/**
 * Blackout as the art tour plays it: ten seconds of power before the lights
 * fail (an intro with no announcement), for two, starting in the Archiv and in
 * the Maschinenraum — a copy the server checks as it checks every mission.
 */
function artMission() {
  const blackout = structuredClone(BLACKOUT);
  // Where a won run leads on to is the shipped mission's business.
  delete blackout.next;
  return {
    ...blackout,
    ...ART_MISSION,
    listOrder: 99,
    players: { min: 2, max: 2 },
    intro: { lightsSec: ART_LIGHTS_SEC },
    map: { ...blackout.map, spawns: [ART_STARTS.archive, ART_STARTS.machine] },
  };
}

/**
 * Where the art tour's two start, from Blackout's map: on the Archiv's spawn, and on the
 * Maschinenraum's name — the tile its label stands on.
 */
const ART_STARTS = (() => {
  const machine = BLACKOUT.map.labels.find((label) => label.kind === 'machine');
  return { archive: BLACKOUT.map.spawns[0], machine: { x: machine.x, y: machine.y } };
})();

/** A page for the art tour in a context of its own, its errors logged under `name`. */
async function artPage(name, size = ART_SIZE) {
  const context = await browser.newContext({ viewport: size });
  await wonBefore(context);
  const page = await openPage(context);
  page.on('pageerror', (e) => console.log(`[${name} error]`, e.message));
  return { name, page, seen: eavesdrop(page), context };
}

/** The art tour's crew in the lobby of the scratch mission, the audience watching. */
async function artLobby() {
  const host = await artPage('art host');
  await host.page.goto(traced(BASE));
  await typeName(host.page, 'Anna');
  await openRound(host.page, ART_MISSION.title);
  await host.page.locator('.room-code strong').waitFor({ timeout: 10_000 });
  const code = (await host.page.locator('.room-code strong').innerText()).trim();
  const guest = await artPage('art guest');
  await guest.page.goto(traced(BASE));
  await typeName(guest.page, 'Ben');
  await byCode(guest.page, code);
  await guest.page.locator('.lobby').waitFor({ timeout: 10_000 });
  const watcher = await artPage('art audience');
  await watcher.page.goto(paged(BASE));
  await byCode(watcher.page, code, true);
  await watcher.page.locator('.spectate').waitFor({ timeout: 10_000 });
  return { host, guest, watcher };
}

/** Who of `players` started on the tile (x, y). */
const startedAt = (players, x, y) =>
  players.find(({ seen }) => {
    const spawn = seen.view?.map?.yourSpawn;
    return spawn?.x === x && spawn?.y === y;
  });

/**
 * The art captures, while the scratch mission's power is on: the audience's
 * whole lab lit (art-overview.png), each player's room round it lit
 * (room-archive.png, room-machine.png); then, two seconds into the dark, the
 * Maschinenraum with only the flashlight and its standby glows
 * (art-dark.png), its player's light probe read first (`checkLight`: under
 * SHOTS_WEBGL on the light layer). Fails where the run does not open with
 * the power on, or a start is not where the copy put it.
 */
async function artCaptures({ host, guest, watcher }) {
  await sleep(2700); // past the opening's card and the lab fading in, the lights at full
  if (host.seen.view?.lights?.out !== false) {
    throw new Error('the art tour’s mission did not open with the power on');
  }
  const crew = [host, guest];
  const archive = startedAt(crew, ART_STARTS.archive.x, ART_STARTS.archive.y);
  const machine = startedAt(crew, ART_STARTS.machine.x, ART_STARTS.machine.y);
  if (archive === undefined || machine === undefined) {
    throw new Error('the art tour’s starts are not the Archiv’s and the Maschinenraum’s');
  }
  await capture(watcher.page, 'art-overview.png');
  // The Archiv's player skips the opening and stands in its own room lit, as the lab with its
  // power on shows a player who walks it; the Maschinenraum's watches on, the shot at rest on
  // its spawn with the lab lit whole, between the bars, until the lights fail by themselves.
  await archive.page.keyboard.press('Space');
  await sleep(600); // the bars gone
  await capture(archive.page, 'room-archive.png');
  const rest = (machine.seen.view?.startedAt ?? Date.now()) + ART_LIGHTS_SEC * 1000 - SHOT_HOLD_MS;
  await sleep(Math.max(0, rest + 500 - Date.now()));
  await capture(machine.page, 'room-machine.png');
  await captureDecals(machine);
  const map = watcher.seen.view?.map;
  const kinds = (map?.labels ?? []).map((label) => `${label.text} ${label.kind ?? 'plain'}`);
  console.log(
    `art-overview.png   the audience, the power on: ${new Set(kinds).size} rooms by kind ` +
      `(${[...new Set(kinds)].join(', ')}), ${map?.decor?.length ?? 0} pieces of furniture; ` +
      `room-archive.png ${archive.name}, skipped into the lit lab; room-machine.png ` +
      `${machine.name}, the opening's shot at rest on its spawn`,
  );
  if (!(await until(() => machine.seen.view?.lights?.out === true, 12_000))) {
    throw new Error('the art tour’s lights never went out');
  }
  // Past the blackout's beat: the title and the bars of the shot it cut.
  await sleep(2500);
  await checkLight(machine);
  await capture(machine.page, 'art-dark.png');
  console.log(`art-dark.png       ${machine.name} in the Maschinenraum, 2.5 s into the dark`);
  await captureStandby(machine);
}

/** The floor's marks that are clutter, not the corridors' markings. */
const CLUTTER = (decal) => decal.kind !== 'lane' && decal.kind !== 'arrow';

/**
 * decals-lab.png: the Labor next door as the Maschinenraum's player sees it lit, four tiles
 * round its label — the marks on its floor (client world/decals.ts): spills, papers, coffee
 * rings, tape. The page's probe has to lay two or more on the Labor's floor and none on
 * furniture, a door, a plate or the exit — none in anybody's way, nothing that reads as a thing
 * to find — or the run fails; a mark under a station or a source, which is drawn over it, is
 * counted, not failed.
 */
async function captureDecals(player) {
  const map = player.seen.view?.map;
  const label = map?.labels.find((l) => l.text === 'LABOR');
  const probe = await graphicsOf(player.page);
  if (map == null || label === undefined || probe === null) {
    fail(`decals-lab.png: ${player.name}'s page shows no Labor, or carries no graphics probe`);
    return;
  }
  await shootAround(player.page, 'decals-lab.png', { x: label.x + 0.5, y: label.y + 0.5 }, 4);
  const key = (t) => `${t.x},${t.y}`;
  const floor = new Set(roomFloorOf(map, label).map(key));
  const solid = new Set([
    ...furniture(map),
    ...[...map.doors, ...map.plates, ...(map.exit === null ? [] : [map.exit])].map(key),
  ]);
  const beneath = new Set([...map.stations, ...map.manuals].map(key));
  const at = (d) => `${Math.floor(d.x)},${Math.floor(d.y)}`;
  const inLab = probe.decals.filter((d) => CLUTTER(d) && floor.has(at(d)));
  const inTheWay = probe.decals.filter((d) => solid.has(at(d))).length;
  const under = probe.decals.filter((d) => beneath.has(at(d))).length;
  const kinds = [...new Set(inLab.map((d) => d.kind))].join(', ');
  const fine = inLab.length >= 2 && inTheWay === 0;
  console.log(
    `decals-lab.png     ${player.name}: ${inLab.length} marks on the Labor's floor (${kinds}), ` +
      `${probe.decals.length} in the lab: ${inTheWay} on furniture, a door, a plate or the ` +
      `exit, ${under} under a station or a source${fine ? '' : ' !!'}`,
  );
  if (!fine) {
    fail(`decals-lab.png: ${inLab.length} marks in the Labor, ${inTheWay} in the way`);
  }
}

/**
 * standby-dark.png: the player in the Maschinenraum walks to its east end, up to the door to
 * the Labor, so that the generators sleep behind them out of their lamp's reach — only their
 * standby lamps and the wall screen glowing in the dark (client render/standby.ts).
 */
async function captureStandby(machine) {
  const door = BLACKOUT.map.doors.find((d) => d.id === 'labortuer');
  if (!(await walkNear(machine.page, machine.seen, { x: door.x - 1, y: door.y }))) {
    fail('standby-dark.png: the walk to the Maschinenraum’s east end found no way');
    return;
  }
  await sleep(1500); // the camera settles behind the walk
  await capture(machine.page, 'standby-dark.png');
  const at = tileOf(machine.seen);
  console.log(
    `standby-dark.png   ${machine.name} at ${at?.x},${at?.y}, the generators asleep behind them`,
  );
}

/**
 * The art tour, for Blackout only: its scratch copy saved through the
 * editor's route, played by two and watched by one through the captures of
 * `artCaptures`, then deleted again whatever happened.
 */
async function captureArtTour() {
  if (MISSION.toLowerCase() !== 'blackout') {
    skip('art-*.png', `the art tour plays Blackout's copy; this run plays ${MISSION}`);
    return;
  }
  const api = await request.newContext({ baseURL: BASE });
  const catalog = await (await api.get('/missions')).json();
  if (catalog.some((info) => info.id === ART_MISSION.id)) {
    skip('art-*.png', `this server has its own ${ART_MISSION.id}: the tour leaves it be`);
    await api.dispose();
    return;
  }
  const saved = await api.post('/missions/custom', { data: artMission() });
  if (saved.status() !== 201) {
    fail(`art tour: the scratch copy was not taken (${saved.status()}): ${await saved.text()}`);
    await api.dispose();
    return;
  }
  const pages = [];
  try {
    const lobby = await artLobby();
    pages.push(lobby.host, lobby.guest, lobby.watcher);
    await clickText(lobby.guest.page, 'Ich bin bereit');
    const start = lobby.host.page.locator('button.lobby-start:enabled', {
      hasText: 'Mission starten',
    });
    await start.waitFor({ state: 'visible', timeout: 10_000 });
    await start.click();
    await lobby.host.page.locator('.stage').waitFor({ timeout: START_MS });
    await lobby.guest.page.locator('.stage').waitFor({ timeout: START_MS });
    await artCaptures(lobby);
  } catch (err) {
    console.log(`art tour           !! ${firstLine(err)}`);
    fail(`art tour: ${firstLine(err)}`);
  } finally {
    for (const { context } of pages) {
      await context.close();
    }
    const gone = await api.delete(`/missions/custom/${ART_MISSION.id}`);
    console.log(`art tour           ${ART_MISSION.id} deleted again: ${gone.status()}`);
    await api.dispose();
  }
}

/**
 * The Serverraum's scratch mission (tools/fixtures/servers-probe.json,
 * „Serverprobe", custom-serverprobe) and the walkthrough of its pinned seed
 * (servers-plan.json): the seed, the table the terminal opens on, and the
 * moves core's solver plans for it from the two consoles' views. Node cannot
 * load core's TypeScript, so the plan is carried; core's test of the module
 * keeps it the solver's own, and the step below fails where the terminal
 * opens on another table.
 */
const SERVERS_FILE = fileURLToPath(new URL('fixtures/servers-probe.json', import.meta.url));
const SERVERS_MISSION = JSON.parse(readFileSync(SERVERS_FILE, 'utf8'));
const SERVERS_PLAN = JSON.parse(
  readFileSync(fileURLToPath(new URL('fixtures/servers-plan.json', import.meta.url)), 'utf8'),
);

/**
 * A player of a scratch mission's drill — `drill` names it in the log: „servers", „access" —
 * in a context of its own at laptop size, a touch screen where `touch` says so.
 */
async function probePlayer(drill, name, touch = false) {
  const context = await browser.newContext({ viewport: SIZES[0], hasTouch: touch });
  await wonBefore(context);
  const page = await openPage(context, `${drill} ${name}`);
  page.on('pageerror', (e) => console.log(`[${drill} ${name} error]`, e.message));
  return { name, page, seen: eavesdrop(page), context };
}

/**
 * The editor at /editor?seed=<seed>, the scratch mission `mission` imported from `file` and
 * started as its test run under `host`'s name: the room is pinned to the seed, as its lobby has
 * to say — the log's lines and a failure under `drill`'s name. Returns the room's code.
 */
async function openProbeRoom(host, { drill, file, mission, seed }) {
  const { title } = mission;
  await importProbe(host.page, file, title, `/editor?seed=${seed}`);
  const play = host.page.locator('.editor-actions button:not([disabled])', {
    hasText: 'Probespiel',
  });
  if (!(await attached(play, 3000))) {
    throw new Error(`„${title}" stays unsound: ${(await editorErrors(host.page)).join(' | ')}`);
  }
  await play.click();
  await host.page.locator('.editor-play input').fill(host.name);
  await host.page.locator('.editor-play button[type="submit"]').click();
  await host.page.locator('.lobby', { hasText: title }).waitFor({ timeout: 10_000 });
  const code = (await host.page.locator('.room-code strong').innerText()).trim();
  await host.page.locator('.room-seed').waitFor({ timeout: 3000 }).catch(() => undefined);
  const shown = await textOf(host.page.locator('.room-seed'));
  const pinned = shown === `Seed ${seed}`;
  console.log(
    `${drill.padEnd(19)}„${title}" imported at /editor, its test run in room ${code}, ` +
      (pinned ? `pinned to seed ${seed}` : `!! not pinned (${shown ?? 'no seed'})`),
  );
  if (!pinned) {
    fail(`${drill}: the test run is not pinned to seed ${seed} — ALLOW_SEED=1?`);
  }
  return code;
}

/** `guest` joins the room `code` from the menu. */
async function joinProbeRoom(guest, code) {
  await guest.page.goto(paged(BASE));
  await typeName(guest.page, guest.name);
  await byCode(guest.page, code);
  await guest.page.locator('.lobby').waitFor({ timeout: 10_000 });
}

/**
 * servers-manual.png: `reader` walks to the locker that holds the rules,
 * searches it and reads them, the first page open. Throws where it cannot.
 */
async function readServersManual(reader) {
  const [locker] = SERVERS_MISSION.map.manuals;
  const [spot] = locker.spots;
  if (!(await walkNear(reader.page, reader.seen, spot))) {
    throw new Error(`${reader.name} found no way to the ${locker.label} at ${spot.x},${spot.y}`);
  }
  const target = sourceTarget({ id: locker.id, label: locker.label, ...spot });
  const opened = () => reader.seen.view.map.manuals.some((m) => m.id === locker.id && m.opened);
  if (!(await pressUntil(reader, target, 'the open locker', opened))) {
    throw new Error(`${reader.name} pressed E at the ${locker.label}, but it stayed shut`);
  }
  const overlay = reader.page.locator('.reading-modal');
  if (!(await interactUntil(reader, overlay, target))) {
    throw new Error(`${reader.name} searched the ${locker.label}, but no .reading-modal opened`);
  }
  await sleep(500); // past the page's fade-in
  await capture(reader.page, 'servers-manual.png');
  const where = await textOf(overlay.locator('.book-where, .terminal-status'));
  const over = await sideways(reader.page, '.reading-modal .panel');
  console.log(
    `servers-manual.png ${reader.name} at the ${locker.label}: ${where ?? 'one sheet'}, ` +
      `${await pagesRunningOver(reader.page)} page(s) run over, ` +
      `panel ${over > 0 ? `!! +${over}px sideways` : 'fits sideways'}`,
  );
  await reader.page.keyboard.press('Escape');
  await overlay.waitFor({ state: 'hidden', timeout: 3000 });
}

/**
 * Whoever the draw put nearer console A works it — the Serverraum's terminal, the
 * Zugangskontrolle's — the other one console B. Returns them in that order.
 */
function probeSeats(players) {
  const consoleA = players[0].seen.view.map.stations.find((s) => s.console === 'a');
  return [...players].sort((p, q) => stepsTo(p.seen, consoleA) - stepsTo(q.seen, consoleA));
}

/**
 * Both walk to their console and open its panel with E — the first E
 * switches the station on. Throws unless the terminal and the rack show.
 */
async function manServers({ terminal, rack }) {
  const stations = terminal.seen.view.map.stations;
  const seats = [
    [terminal, stations.find((s) => s.console === 'a')],
    [rack, stations.find((s) => s.console === 'b')],
  ];
  for (const [player, spot] of seats) {
    if (!(await walkNear(player.page, player.seen, spot))) {
      const where = `console ${spot.console} at ${spot.x},${spot.y}`;
      throw new Error(`${player.name} found no way to ${where}`);
    }
  }
  for (const [player, spot] of seats) {
    const modal = player.page.locator('.station-modal');
    if (!(await interactUntil(player, modal, consoleTarget(spot)))) {
      throw new Error(`${player.name} stands at console ${spot.console}, but no .station-modal`);
    }
  }
  const role = (player) => player.seen.view.puzzle?.role ?? null;
  if (!(await until(() => role(terminal) === 'terminal' && role(rack) === 'rack', 3000))) {
    throw new Error(`the Serverraum's panels say ${role(terminal)} and ${role(rack)}`);
  }
}

/** A table as one line of the log: „netz up, db E23, auth E42 off". */
function tableSaid(rows) {
  return (rows ?? [])
    .map((row) => `${row.service} ${row.running ? 'up' : row.code}${row.power ? '' : ' off'}`)
    .join(', ');
}

/** What each service needs running first, in the order of the table: the printed Netzplan. */
const NEEDS = ['—', 'NETZ', 'NETZ', 'NETZ, DNS', 'AUTH, DB', 'AUTH, DNS'];

/**
 * The terminal's column BRAUCHT as its page shows it, for the log — the run fails unless it is
 * the table's last and lists what each service needs, as NEEDS has it, and the rack has none.
 */
async function checkNeeds(terminal, rack) {
  const screen = terminal.page.locator('.station-modal .servers-crt');
  const heads = await screen.locator('.servers-table thead th').allInnerTexts();
  const needs = await screen.locator('.servers-needs').allInnerTexts();
  const onRack = await rack.page.locator('.station-modal .servers-needs').count();
  const listed = heads.at(-1) === 'BRAUCHT' && JSON.stringify(needs) === JSON.stringify(NEEDS);
  if (!listed || onRack > 0) {
    fail(`servers: BRAUCHT reads ${heads.at(-1)} ${needs.join(' | ')}; ${onRack} on the rack`);
  }
  return listed ? `BRAUCHT ${needs.join(' | ')}` : `!! BRAUCHT missing (${heads.join(' ')})`;
}

/**
 * servers-a.png, servers-b.png: both panels at laptop size, the terminal's
 * screen scrolled in, its table's last column BRAUCHT listing what each
 * service needs first (and none on the rack); each has to fit sideways at
 * 1440×820, 1280×720 and on a phone (420×760).
 */
async function captureServersConsoles({ terminal, rack }) {
  await sleep(1400); // past the panels' fade-in and the terminal's boot scroll
  await capture(terminal.page, 'servers-a.png');
  await capture(rack.page, 'servers-b.png');
  await captureRackDiagram(rack);
  const needs = await checkNeeds(terminal, rack);
  const sizes = [SIZES[0], { width: 1280, height: 720 }, SIZES[2]];
  const over = [];
  for (const player of [terminal, rack]) {
    for (const { width, height } of sizes) {
      await player.page.setViewportSize({ width, height });
      await sleep(250);
      const px = await sideways(player.page, '.station-modal .panel');
      if (px > 0) {
        over.push(`${player.name} @ ${width}x${height} +${px}px`);
      }
    }
    await player.page.setViewportSize(SIZES[0]);
  }
  const table = tableSaid(terminal.seen.view.puzzle?.rows);
  console.log(
    `servers-a.png      ${terminal.name} at ${seatOf(terminal)}: ${table}; ${needs}; ` +
      `servers-b.png ${rack.name} at ${seatOf(rack)}; ` +
      (over.length === 0 ? 'both fit sideways at all three sizes' : `!! ${over.join(', ')}`),
  );
  if (over.length > 0) {
    fail(`servers: a panel runs out sideways (${over.join(', ')})`);
  }
  await sleep(300);
}

/**
 * One move of the plan at its console — a switch at the rack (`rackMove`); a command at the
 * terminal, typed at the prompt where `typed` and the run plays devices (`typeCommand`, shot as
 * `shot` where one is named), else put together on the keys and sent with ⏎ — and its effect in
 * that console's view, or the solve. Returns the move as the log says it; throws where nothing
 * shows.
 */
async function serversMove({ terminal, rack }, move, typed, shot = null) {
  const index = terminal.seen.view.currentPuzzleIndex;
  const solved = () => terminal.seen.view.currentPuzzleIndex > index;
  if (move.by === 'partner') {
    return rackMove(rack, move.input, solved);
  }
  const { cmd, service } = move.input;
  const modal = terminal.page.locator('.station-modal');
  const last = terminal.seen.view.puzzle?.log?.at(-1)?.n ?? 0;
  const onTheKeys = async () => {
    await modal.locator(`.servers-key[data-cmd="${cmd}"]`).click();
    await modal.locator(`.servers-key[data-service="${service}"]`).click();
    await modal.locator('.servers-key--enter').click();
    return false;
  };
  const atThePrompt = async () => {
    await typeCommand(terminal, move.input, shot);
    return true;
  };
  const typedIt = typed ? await inGroup('devices', atThePrompt, onTheKeys) : await onTheKeys();
  const logged = () => (terminal.seen.view.puzzle?.log?.at(-1)?.n ?? 0) > last;
  if (!(await until(() => solved() || logged(), 3000))) {
    throw new Error(`${terminal.name} sent "${cmd} ${service}", but the log took no line`);
  }
  return `A ${cmd} ${service}${typedIt ? ' (getippt)' : ''}`;
}

/**
 * A switch thrown at the rack — `input` names the service and on or off — until its unit stands
 * so on the rack's view or the station solves (`solved`). Returns the move as the log says it;
 * throws where the unit stays.
 */
async function rackMove(rack, { power: service, on }, solved) {
  await rack.page.locator(`.station-modal .servers-switch[data-service="${service}"]`).click();
  const unit = () => rack.seen.view.puzzle?.rack?.find((u) => u.service === service);
  if (!(await until(() => solved() || unit()?.power === on, 3000))) {
    throw new Error(`${rack.name} switched ${service} ${on ? 'on' : 'off'}, but it stayed`);
  }
  return `B ${service} ${on ? 'an' : 'aus'}`;
}

/** Whether the terminal's prompt holds the focus on `page`. */
function promptFocused(page) {
  return page.evaluate(
    () => document.activeElement?.classList.contains('servers-input') === true,
  );
}

/**
 * A command typed at the terminal's prompt as a player types it — terminal-typing.png where
 * `shot` names it. The prompt has to hold the focus as the terminal opened; a click on the
 * screen's table takes the focus away, and the command's first letter typed then has to land at
 * the prompt all the same; Tab completes the command, a letter at a time where the words agree
 * no further, the service's first letter follows — the shot catches the line half typed, the
 * cursor lit after it — and Tab the service; Enter sends it, and the prompt has to hold the
 * focus again. The run fails where any of it does not hold.
 */
async function typeCommand(terminal, { cmd, service }, shot) {
  const { page, name } = terminal;
  const modal = page.locator('.station-modal');
  const input = modal.locator('.servers-input');
  const opened = await promptFocused(page);
  await modal.locator('.servers-table thead th').first().click();
  const lost = !(await promptFocused(page));
  await page.keyboard.type(cmd.charAt(0), { delay: 40 });
  const caught = (await input.inputValue()) === cmd.charAt(0);
  const steps = [];
  /** Tab, then the next letter where Tab stops short, until the line is `line`; whether it got there. */
  const tabTo = async (line) => {
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press('Tab');
      const now = await input.inputValue();
      steps.push(now);
      if (now === line || !line.startsWith(now)) {
        return now === line;
      }
      await page.keyboard.type(line.charAt(now.length), { delay: 40 });
    }
    return false;
  };
  const command = await tabTo(`${cmd} `);
  await page.keyboard.type(service.charAt(0), { delay: 40 });
  const half = await input.inputValue();
  if (shot !== null) {
    // The block cursor blinks: the shot waits for its lit half.
    const lit = () => {
      const cursor = document.querySelector('.station-modal .servers-cursor');
      return cursor !== null && globalThis.getComputedStyle(cursor).opacity === '1';
    };
    await page.waitForFunction(lit, null, { timeout: 1500 }).catch(() => undefined);
    await capture(page, shot);
  }
  const whole = await tabTo(`${cmd} ${service}`);
  await page.keyboard.press('Enter');
  await sleep(150);
  const kept = await promptFocused(page);
  const label = `${shot ?? 'terminal typing'} `.padEnd(19);
  const ok = opened && lost && caught && command && whole && kept;
  console.log(
    `${label}${name}: the prompt ${opened ? 'held' : '!! did not hold'} the focus as it opened; ` +
      `a click on the screen ${lost ? 'took it' : '!! left it there'}, „${cmd.charAt(0)}" typed ` +
      `${caught ? 'went to the prompt' : '!! went elsewhere'}; Tab ${steps.map((s) => `„${s}"`).join(', ')}` +
      `${shot === null ? '' : `; shot at „${half}"`}; Enter sent it, the prompt ` +
      `${kept ? 'kept the focus' : '!! lost the focus'}`,
  );
  if (!ok) {
    fail(`${shot ?? 'terminal typing'}: typing at the terminal's prompt did not hold`);
  }
}

/**
 * servers-solved.png: the device right after the last move, solved — the
 * terminal's table up, the status strip sweeping green — before it closes
 * itself SOLVED_CLOSE_MS later. Returns when the shot came, ms after the
 * device showed solved; null where it never did.
 */
async function captureServersSolved(player) {
  const solved = player.page.locator('.station-modal .device--solved');
  if (!(await attached(solved, 3000))) {
    return null;
  }
  const seen = Date.now();
  await capture(player.page, 'servers-solved.png');
  return Date.now() - seen;
}

/**
 * A plan's moves played at both consoles, move by move, ~150 ms apart — the
 * first command typed at the prompt (`typeCommand`, caught as `typingShot`
 * where one is named), the rest put together on the keys — and the station
 * solved by the last move, without an alarm.
 */
async function playServers(crew, moves = SERVERS_PLAN.moves, typingShot = null) {
  const { terminal } = crew;
  const index = terminal.seen.view.currentPuzzleIndex;
  const alarms = terminal.seen.view.alarms.count;
  const from = Date.now();
  const said = await playMoves(crew, moves, typingShot);
  const shot = await inGroup('devices', () => captureServersSolved(terminal));
  const took = Date.now() - from;
  const solved = await until(() => terminal.seen.view.currentPuzzleIndex > index, 3000);
  const raised = terminal.seen.view.alarms.count - alarms;
  const alarmed = raised === 0 ? 'no alarm' : `!! ${raised} alarm(s)`;
  console.log(
    `servers            ${said.length} moves in ${seconds(took)} (${said.join(', ')}): ` +
      `${solved ? 'solved' : '!! not solved'}, ${alarmed}`,
  );
  const missed = await inGroup('devices', () => reportServersSolved(terminal, shot), () => false);
  if (!solved || raised > 0 || missed) {
    fail(`servers: the plan ended ${solved ? 'solved' : 'unsolved'} with ${raised} alarm(s)`);
  }
}

/**
 * The plan's `moves` at both consoles of `crew`, ~150 ms apart, the first command typed at the
 * prompt (`serversMove`, caught as `typingShot` where one is named). Returns the moves as the
 * log says them.
 */
async function playMoves(crew, moves, typingShot) {
  const said = [];
  for (const move of moves) {
    const typed = move.by === 'operator' && !said.some((line) => line.startsWith('A '));
    said.push(await serversMove(crew, move, typed, typed ? typingShot : null));
    if (said.length < moves.length) {
      await sleep(150);
    }
  }
  return said;
}

/**
 * servers-solved.png's line: how long after the device showed solved the shot came (`shot`, ms),
 * or that it never showed solved — which this returns, for the run to fail on.
 */
function reportServersSolved(terminal, shot) {
  console.log(
    `servers-solved.png ${terminal.name}: ` +
      (shot === null
        ? '!! the device never showed solved'
        : `shot ${shot} ms after it showed solved${shot >= SOLVED_CLOSE_MS ? ' (late)' : ''}`),
  );
  return shot === null;
}

/**
 * The Serverraum, proven in a scratch mission of its own: imported through
 * the editor at a pinned seed and started as its test run, the second player
 * joining by code. The player nearer the terminal reads the rules at the
 * locker first (servers-manual.png); both man their console (servers-a.png,
 * servers-b.png); the terminal's table has to be the one the plan was made
 * for, and the plan is played to the solve (servers-solved.png), logging how
 * long it took. The mission is deleted again whatever happened.
 */
async function captureServers() {
  if (MISSION.toLowerCase() === 'blackout') {
    skip(
      'servers (probe)',
      'Blackout plays its own Serverraum: its servers-*.png come from the run',
    );
    return;
  }
  const crew = [];
  try {
    const host = await probePlayer('servers', 'Anna');
    crew.push(host);
    const room = { drill: 'servers', file: SERVERS_FILE, mission: SERVERS_MISSION };
    const code = await openProbeRoom(host, { ...room, seed: SERVERS_PLAN.seed });
    const guest = await probePlayer('servers', 'Ben');
    crew.push(guest);
    await joinProbeRoom(guest, code);
    await startRun(host, guest);
    // Past the briefing's countdown, as in the walkthrough.
    await sleep(Math.max(0, host.seen.view.startedAt + 4200 - Date.now()));
    const [terminal, rack] = probeSeats([host, guest]);
    await readServersManual(terminal);
    await manServers({ terminal, rack });
    const rows = terminal.seen.view.puzzle?.rows ?? null;
    await captureServersConsoles({ terminal, rack });
    if (JSON.stringify(rows) !== JSON.stringify(SERVERS_PLAN.rows)) {
      console.log(`servers            !! seed ${SERVERS_PLAN.seed} opened on ${tableSaid(rows)}`);
      fail(
        `servers: seed ${SERVERS_PLAN.seed} deals another table than tools/fixtures/` +
          'servers-plan.json was made for — regenerate it from the core test',
      );
      return;
    }
    await playServers({ terminal, rack });
  } catch (err) {
    console.log(`servers            !! ${firstLine(err)}`);
    fail(`servers: ${firstLine(err)}`);
  } finally {
    for (const { context } of crew) {
      await context.close();
    }
    const api = await request.newContext({ baseURL: BASE });
    const gone = await api.delete(`/missions/custom/${SERVERS_MISSION.id}`).catch(() => null);
    const status = gone?.status() ?? 'no answer';
    console.log(`servers            ${SERVERS_MISSION.id} deleted again: ${status}`);
    await api.dispose();
  }
}

/**
 * The Zugangskontrolle's scratch mission (tools/fixtures/access-probe.json, „Zugangsprobe",
 * custom-zugangsprobe) and what its pinned seed deals (access-plan.json): the doors the
 * terminal asks for, the list on the clipboard, and the account core's solver logs in for each
 * door. The tokens are in no plan — they hang on the server's clock —: the drill reads each off
 * the token device as the player there would. Core's test of the module keeps the plan the
 * solver's own.
 */
const ACCESS_FILE = fileURLToPath(new URL('fixtures/access-probe.json', import.meta.url));
const ACCESS_MISSION = JSON.parse(readFileSync(ACCESS_FILE, 'utf8'));
const ACCESS_PLAN = JSON.parse(
  readFileSync(fileURLToPath(new URL('fixtures/access-plan.json', import.meta.url)), 'utf8'),
);
/** The least a period has to have left for the drill to read its token off the device. */
const ACCESS_READ_MS = 4000;
/**
 * How long a drill waits for a device of `periodSec` seconds a period to come round to an
 * account: it turns through three, a period each, so two periods and the one under way, and some
 * slack.
 */
const turnMsOf = (periodSec) => 3 * periodSec * 1000 + 5000;
/** How long the drill waits for the probe's device to come round to an account. */
const ACCESS_TURN_MS = turnMsOf(ACCESS_MISSION.puzzles[0].tokenSec);

/** The open Zugangskontrolle as `player`'s page has it; null for none. */
function accessView(player) {
  const puzzle = player.seen.view?.puzzle ?? null;
  return puzzle?.kind === 'access' ? puzzle : null;
}

/**
 * `player` walks to console `letter` of the probe and opens its panel with E — at console B the
 * first E switches the station on — and the panel has to show its `part`: the terminal or the
 * device. Throws where it does not.
 */
async function manAccess(player, letter, part) {
  const spot = player.seen.view.map.stations.find((station) => station.console === letter);
  if (!(await walkNear(player.page, player.seen, spot))) {
    throw new Error(`${player.name} found no way to console ${letter} at ${spot.x},${spot.y}`);
  }
  const modal = player.page.locator('.station-modal');
  if (!(await interactUntil(player, modal, consoleTarget(spot)))) {
    throw new Error(`${player.name} stands at console ${letter}, but no .station-modal`);
  }
  if (!(await until(() => (accessView(player)?.[part] ?? null) !== null, 3000))) {
    throw new Error(`${player.name}'s console ${letter} shows no ${part}`);
  }
}

/**
 * access-list.png: `reader` walks to the clipboard and reads the list of this shift's accounts
 * under the rules — there once the station is on. The list has to be the one the plan was made
 * for, every account of it on the page, or the run fails naming the seed.
 */
async function readAccessList(reader) {
  const [clipboard] = ACCESS_MISSION.map.manuals;
  const [spot] = clipboard.spots;
  if (!(await walkNear(reader.page, reader.seen, spot))) {
    throw new Error(`${reader.name} found no way to the ${clipboard.label} at ${spot.x},${spot.y}`);
  }
  const target = sourceTarget({ id: clipboard.id, label: clipboard.label, ...spot });
  const overlay = reader.page.locator('.reading-modal');
  if (!(await interactUntil(reader, overlay, target))) {
    throw new Error(`${reader.name} at the ${clipboard.label}, but no .reading-modal opened`);
  }
  const list = overlay.locator('.access-roster');
  await list.waitFor({ timeout: 3000 });
  await sleep(500); // past the page's fade-in
  await capture(reader.page, 'access-list.png');
  const names = await list.locator('tbody tr td:first-child').allInnerTexts();
  const dealt = JSON.stringify(accessView(reader)?.roster) === JSON.stringify(ACCESS_PLAN.roster);
  const shown = ACCESS_PLAN.roster.every(({ name }) => names.includes(name));
  console.log(
    `access-list.png    ${reader.name} at the ${clipboard.label}: ${names.join(', ')}` +
      (dealt && shown ? '' : ` !! the plan's list is ${ACCESS_PLAN.roster.map((a) => a.name)}`),
  );
  await reader.page.keyboard.press('Escape');
  await overlay.waitFor({ state: 'hidden', timeout: 3000 });
  if (!dealt || !shown) {
    fail(
      `access: seed ${ACCESS_PLAN.seed} deals another list than tools/fixtures/access-plan.json ` +
        'was made for — regenerate it from the core test',
    );
  }
}

/**
 * access-terminal.png, access-token.png: both devices at laptop size, the terminal's screen
 * scrolled in; the terminal has to ask for the doors the plan was made for, the device has to
 * show a token in its digits — the one its view holds.
 */
async function captureAccessConsoles({ terminal, token }) {
  await sleep(1400); // past the panels' fade-in and the terminal's boot scroll
  await capture(terminal.page, 'access-terminal.png');
  await capture(token.page, 'access-token.png');
  const doors = doorsAsked(terminal);
  const device = tokenDevice(token);
  const digits = (await textOf(token.page.locator('.station-modal .access-digits'))) ?? '';
  const asked = JSON.stringify(doors) === JSON.stringify(ACCESS_PLAN.doors);
  const read = digits.replace(/\s+/g, '') === device?.token;
  console.log(consolesSaid({ terminal, token, doors, device, digits, asked, read }));
  if (!asked) {
    fail(`access: seed ${ACCESS_PLAN.seed} asks for other doors than access-plan.json names`);
  }
  if (!read) {
    fail(`access: the device shows „${digits}", its view says ${device?.token}`);
  }
}

/** The doors `player`'s terminal asks for, in its order; none where it shows no terminal. */
const doorsAsked = (player) =>
  accessView(player)?.terminal?.doors.map((row) => row.door) ?? [];

/** The token device `player` has open: its account, token and period's end; null for none. */
const tokenDevice = (player) => accessView(player)?.device ?? null;

/** The log's line for both devices as shot (`captureAccessConsoles`). */
function consolesSaid({ terminal, token, doors, device, digits, asked, read }) {
  return (
    `access-terminal.png ${terminal.name} at ${seatOf(terminal)}: asks for ${doors.join(', ')}` +
    `${asked ? '' : ' !! not the plan’s doors'}; access-token.png ${token.name}: ` +
    `${device?.account ?? '?'} „${digits}"${read ? '' : ' !! not the view’s token'}`
  );
}

/** The access drill's phone targets, measured short while a device still moved: skipped. */
const accessUnjudged = (why) => skip('access (targets)', why);

/**
 * access-phone-932.png: the terminal on a large phone held sideways (SIZES[4]) — both pages are
 * touch screens — whole in the window, nothing of it scrolling, every control in view and 44 px
 * at least each way (`phoneReach`); the token device held the same way on its page, checked
 * without a shot. Both go back to laptop size.
 */
async function accessOnPhone({ terminal, token }) {
  await phoneReach(terminal, SIZES[4], { shot: 'access-phone-932.png', unjudged: accessUnjudged });
  await phoneReach(token, SIZES[4], { label: 'access token 932', unjudged: accessUnjudged });
  for (const { page } of [terminal, token]) {
    await page.setViewportSize({ width: SIZES[0].width, height: SIZES[0].height });
  }
  await sleep(300);
}

/**
 * `login <account>` at the terminal's prompt — `typed`: its first letter typed and Tab
 * completing the command, else the bezel's login key —, the account's name typed after it and
 * Enter; the prompt has to ask for the account's token then. Returns the line as sent.
 */
async function accessLogin(terminal, account, typed) {
  const { page } = terminal;
  const modal = page.locator('.station-modal');
  if (typed) {
    await page.keyboard.type('l', { delay: 40 });
    await page.keyboard.press('Tab');
  } else {
    await modal.locator('.servers-key[data-cmd="login"]').click();
  }
  await page.keyboard.type(account, { delay: 40 });
  const line = await modal.locator('.servers-input').inputValue();
  await page.keyboard.press('Enter');
  if (!(await until(() => accessView(terminal)?.terminal?.prompt === account, 3000))) {
    throw new Error(`${terminal.name} sent „${line}", but the prompt asks for no token of ${account}`);
  }
  return line;
}

/**
 * The token device watched — `turnMs` at most, the probe's turn by default — until it shows
 * `account` with ACCESS_READ_MS left at least, then its six digits read off the display — the
 * view's token, or the run fails. Returns them and how long the device took to come round.
 */
async function readToken(token, account, turnMs = ACCESS_TURN_MS) {
  const from = Date.now();
  const ready = () => {
    const device = accessView(token)?.device ?? null;
    return device?.account === account && device.endsAt - Date.now() > ACCESS_READ_MS;
  };
  if (!(await until(ready, turnMs))) {
    throw new Error(`${token.name}'s device came round to ${account} with no time to read`);
  }
  await sleep(300); // the display takes the period's token
  const shown = await textOf(token.page.locator('.station-modal .access-digits'));
  const digits = shown?.replace(/\s+/g, '') ?? '';
  const told = accessView(token)?.device?.token;
  if (digits !== told) {
    throw new Error(`${token.name}'s display reads „${shown}", its view says ${told}`);
  }
  return { digits, waited: Date.now() - from };
}

/**
 * The token at the terminal's prompt — `typed`: in two groups as the device shows them and
 * Enter, else on the pad's keys and ⏎ —; the session has to open.
 */
async function sendToken(terminal, digits, typed) {
  const { page } = terminal;
  const modal = page.locator('.station-modal');
  if (typed) {
    await page.keyboard.type(`${digits.slice(0, 3)} ${digits.slice(3)}`, { delay: 40 });
    await page.keyboard.press('Enter');
  } else {
    for (const digit of digits) {
      await modal.locator(`.access-key[data-digit="${digit}"]`).click();
    }
    await modal.locator('.servers-key--enter').click();
  }
  if (!(await until(() => (accessView(terminal)?.terminal?.session ?? null) !== null, 3000))) {
    const last = accessView(terminal)?.terminal?.log.at(-1)?.text ?? 'nothing';
    throw new Error(`${terminal.name} sent ${digits}, but no session opened: „${last}"`);
  }
}

/** `door` released at the terminal on its key and ⏎; it has to stand released, or the station solve. */
async function releaseDoor(terminal, door) {
  const modal = terminal.page.locator('.station-modal');
  const index = terminal.seen.view.currentPuzzleIndex;
  await modal.locator(`.servers-key[data-door="${door}"]`).click();
  await modal.locator('.servers-key--enter').click();
  const released = () =>
    terminal.seen.view.currentPuzzleIndex > index ||
    accessView(terminal)?.terminal?.doors.some((row) => row.door === door && row.released) === true;
  if (!(await until(released, 3000))) {
    throw new Error(`${terminal.name} released ${door}, but it stays asked for`);
  }
}

/**
 * One door of the plan at both consoles: the login (`accessLogin`), the token read off the
 * device once it shows the account (`readToken`) and sent (`sendToken`), the door released —
 * the first door typed at the prompt, the next on the keys. At the first, the terminal asking
 * for the token is held sideways on the large phone as well, its numeric pad in place of the
 * door keys: whole, nothing scrolling, every control 44 px (`phoneReach`, no shot). Returns the
 * door as the log says it.
 */
async function accessDoor({ terminal, token }, { door, account }, typed) {
  const line = await accessLogin(terminal, account, typed);
  if (typed) {
    await phoneReach(terminal, SIZES[4], { label: 'access pad 932', unjudged: accessUnjudged });
    await terminal.page.setViewportSize({ width: SIZES[0].width, height: SIZES[0].height });
  }
  const { digits, waited } = await readToken(token, account);
  await sendToken(terminal, digits, typed);
  await releaseDoor(terminal, door);
  const how = typed ? 'getippt' : 'Tasten';
  return `${door.toUpperCase()}: „${line}", Token ${digits} nach ${seconds(waited)} (${how})`;
}

/**
 * The plan's doors played at both consoles, one after the other; the station has to solve on
 * the last without an alarm. The log says how long it took and how long the device kept each
 * account waiting.
 */
async function playAccess(crew) {
  const { terminal } = crew;
  const alarms = terminal.seen.view.alarms.count;
  const from = Date.now();
  const said = [];
  for (const [i, login] of ACCESS_PLAN.logins.entries()) {
    said.push(await accessDoor(crew, login, i === 0));
  }
  const solved = await until(() => terminal.seen.view.currentPuzzleIndex > 0, 3000);
  const raised = terminal.seen.view.alarms.count - alarms;
  console.log(
    `access             ${said.length} doors in ${seconds(Date.now() - from)} ` +
      `(${said.join('; ')}): ${solved ? 'solved' : '!! not solved'}, ` +
      (raised === 0 ? 'no alarm' : `!! ${raised} alarm(s)`),
  );
  if (!solved || raised > 0) {
    fail(`access: the plan ended ${solved ? 'solved' : 'unsolved'} with ${raised} alarm(s)`);
  }
}

/**
 * The Zugangskontrolle, proven in a scratch mission of its own, in a Systemcheck run as the
 * Serverraum is (Blackout says it leaves it out): imported through the editor at a pinned seed and
 * started as its test run, the second player joining by code, both on touch screens. The player nearer console B switches the station on at the token device, the other
 * reads the list at the clipboard (access-list.png) and takes the terminal; both devices are
 * shot at laptop size (access-terminal.png, access-token.png) and on a large phone held sideways
 * (access-phone-932.png, the token device checked too); then the plan's doors are played, each
 * token read off the device. The mission is deleted again whatever happened.
 */
async function captureAccess() {
  if (MISSION.toLowerCase() === 'blackout') {
    skip('access (probe)', 'Blackout plays no Zugangskontrolle: its probe plays in a Systemcheck run');
    return;
  }
  const crew = [];
  try {
    const host = await probePlayer('access', 'Anna', true);
    crew.push(host);
    const room = { drill: 'access', file: ACCESS_FILE, mission: ACCESS_MISSION };
    const code = await openProbeRoom(host, { ...room, seed: ACCESS_PLAN.seed });
    const guest = await probePlayer('access', 'Ben', true);
    crew.push(guest);
    await joinProbeRoom(guest, code);
    await startRun(host, guest);
    // Past the briefing's countdown, as in the walkthrough.
    await sleep(Math.max(0, host.seen.view.startedAt + 4200 - Date.now()));
    const [terminal, token] = probeSeats([host, guest]);
    await manAccess(token, 'b', 'device');
    await readAccessList(terminal);
    await manAccess(terminal, 'a', 'terminal');
    await captureAccessConsoles({ terminal, token });
    await accessOnPhone({ terminal, token });
    await playAccess({ terminal, token });
  } catch (err) {
    console.log(`access             !! ${firstLine(err)}`);
    fail(`access: ${firstLine(err)}`);
  } finally {
    for (const { context } of crew) {
      await context.close();
    }
    const api = await request.newContext({ baseURL: BASE });
    const gone = await api.delete(`/missions/custom/${ACCESS_MISSION.id}`).catch(() => null);
    console.log(`access             ${ACCESS_MISSION.id} deleted again: ${gone?.status() ?? 'none'}`);
    await api.dispose();
  }
}

// ── the Paketfilter's drill: one page marks by the policy, the other drops what wears a ring ──

/**
 * The Paketfilter's scratch mission (tools/fixtures/firewall-probe.json, „Filterprobe",
 * custom-filterprobe) and what its pinned seed deals (firewall-plan.json): the Laborkennung, and
 * every wave the run may deal — its own and three a fault would call in — with its packets as
 * the Analysepult shows them and which of them the policy drops. The drill follows its pages,
 * never the plan's seconds (`followFirewall`). Core's test of the module keeps the plan the
 * policy's own.
 */
const FIREWALL_FILE = fileURLToPath(new URL('fixtures/firewall-probe.json', import.meta.url));
const FIREWALL_MISSION = JSON.parse(readFileSync(FIREWALL_FILE, 'utf8'));
const FIREWALL_PLAN = JSON.parse(
  readFileSync(fileURLToPath(new URL('fixtures/firewall-plan.json', import.meta.url)), 'utf8'),
);

/** The open Paketfilter as `player`'s page has it; null for none. */
function firewallView(player) {
  const puzzle = player.seen.view?.puzzle ?? null;
  return puzzle?.kind === 'firewall' ? puzzle : null;
}

/**
 * The packets on their lines now, as `player`'s view has them, in the order they came on: the
 * drill's clock is the server's, both run on this machine.
 */
function firewallLive(player) {
  const fw = firewallView(player);
  if (fw?.clock == null || fw.clock.heldAt !== null || fw.packets === null) {
    return [];
  }
  const t = Date.now() - fw.clock.startedAt;
  return fw.packets.filter((p) => !p.dropped && p.enterMs <= t && t < p.enterMs + fw.fallMs);
}

/** The packets standing on their lines while `player`'s wave is held; none while it runs. */
function firewallStanding(player) {
  const fw = firewallView(player);
  if (fw?.clock == null || fw.clock.heldAt === null || fw.packets === null) {
    return [];
  }
  const t = fw.clock.heldAt - fw.clock.startedAt;
  return fw.packets.filter((p) => !p.dropped && p.enterMs <= t && t < p.enterMs + fw.fallMs);
}

/** The Paketfilter's drill steps, logged under its group's name. */
const fwSaid = (text) => console.log(`${'firewall'.padEnd(19)}${text}`);

/**
 * `player` walks to console `letter` of the probe and opens its panel with E — the first E
 * switches the station on —; the panel has to show its `role`. Throws where it does not.
 */
async function manFirewall(player, letter, role) {
  const spot = player.seen.view.map.stations.find((station) => station.console === letter);
  if (!(await walkNear(player.page, player.seen, spot))) {
    throw new Error(`${player.name} found no way to console ${letter} at ${spot.x},${spot.y}`);
  }
  const modal = player.page.locator('.station-modal');
  if (!(await interactUntil(player, modal, consoleTarget(spot)))) {
    throw new Error(`${player.name} stands at console ${letter}, but no .station-modal`);
  }
  if (!(await until(() => firewallView(player)?.role === role, 3000))) {
    throw new Error(`${player.name}'s console ${letter} shows no ${role}`);
  }
}

/** `reader` walks past the Laborkennung; the view has to name the plan's serial then. */
async function readFirewallSign(reader) {
  const sign = FIREWALL_MISSION.map.edgeworkSign;
  if (!(await walkNear(reader.page, reader.seen, sign))) {
    throw new Error(`${reader.name} found no way to the Laborkennung at ${sign.x},${sign.y}`);
  }
  const serial = () => reader.seen.view.edgework?.serial ?? null;
  const read = await until(() => serial() === FIREWALL_PLAN.serial, CATCH_UP_MS);
  fwSaid(`${reader.name} reads ${serial()} at the sign${read ? '' : ' !! not the plan’s'}`);
  if (!read) {
    fail(`firewall: the sign reads ${serial()}, the plan was made for ${FIREWALL_PLAN.serial}`);
  }
}

/**
 * `reader` steps back from the Analysepult, walks to the binder and opens it on the
 * Sicherheitsrichtlinie. Returns the open pages. Throws where a walk or the binder fails.
 */
async function openFirewallPolicy(reader) {
  await reader.page.keyboard.press('Escape');
  await reader.page.locator('.station-modal').waitFor({ state: 'hidden', timeout: 3000 });
  const [binder] = FIREWALL_MISSION.map.manuals;
  const [spot] = binder.spots;
  if (!(await walkNear(reader.page, reader.seen, spot))) {
    throw new Error(`${reader.name} found no way to the ${binder.label} at ${spot.x},${spot.y}`);
  }
  const overlay = reader.page.locator('.reading-modal');
  const target = sourceTarget({ id: binder.id, label: binder.label, ...spot });
  if (!(await interactUntil(reader, overlay, target))) {
    throw new Error(`${reader.name} at the ${binder.label}, but no .reading-modal opened`);
  }
  return overlay;
}

/** The binder turned on to the page that heads the Sicherheitsrichtlinie; whether it shows. */
async function turnToPolicy(reader, overlay) {
  const heading = overlay.getByText('Sicherheitsrichtlinie', { exact: true }).first();
  const shows = () => heading.isVisible().catch(() => false);
  for (let turn = 0; turn < 6 && !(await shows()); turn++) {
    await reader.page.keyboard.press('ArrowRight');
    await sleep(350);
  }
  return shows();
}

/**
 * The policy's rules as `reader`'s view holds the printed page — under the heading that says how
 * they are read, straight after the Sicherheitsrichtlinie's —; none where it holds no policy.
 */
function policyRules(reader) {
  const manual = firewallView(reader)?.manual ?? [];
  const policy = manual.findIndex((part) => part.heading === 'Sicherheitsrichtlinie');
  const section = policy === -1 ? undefined : manual[policy + 1];
  return section?.blocks.find((block) => block.kind === 'rules')?.items ?? [];
}

/**
 * firewall-policy.png: the binder turned to the Sicherheitsrichtlinie, its heading on the page;
 * the run fails where the reader's view holds no such list of seven rules, the Grundregel last,
 * or the binder never shows its heading. The binder is put down after.
 */
async function firewallPolicyShot(reader, overlay) {
  const shown = await turnToPolicy(reader, overlay);
  await sleep(400); // past the page's turn
  await capture(reader.page, 'firewall-policy.png');
  const policy = policyRules(reader);
  const last = policy.at(-1) ?? '';
  const whole = shown && policy.length === 7 && last.startsWith('Andernfalls');
  const why = shown ? '' : ', its heading never on the page';
  fwSaid(
    `firewall-policy.png ${reader.name} reads ${policy.length} rules, the last „${last}"` +
      (whole ? '' : ` !! not the policy${why}`),
  );
  if (!whole) {
    fail(`firewall-policy.png: ${policy.length} rules, the last „${last}", heading shown ${shown}`);
  }
  await reader.page.keyboard.press('Escape');
  await overlay.waitFor({ state: 'hidden', timeout: 3000 });
}

/** A finger or a mouse on the middle of `locator` as it stands now: a card that keeps moving. */
async function tapMoving(player, locator) {
  const box = await locator.boundingBox();
  if (box === null) {
    return false;
  }
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  await player.page.mouse.click(x, y);
  return true;
}

/**
 * A mark: the card of `id` tapped where it stands on `analysis`'s Analysepult, the ring awaited
 * on `gate`'s Sperrpult — firewall-gate.png at the first. Returns the ms from the view's word to
 * the ring on the page; null where the packet went through before a tap took (an alarm follows,
 * and the drill goes on with the fresh wave).
 */
async function firewallMark({ gate, analysis }, id, shots, marked) {
  const card = analysis.page.locator(`.station-modal .firewall-card[data-packet="${id}"]`);
  await headersShot(analysis, shots, marked);
  // A tap that missed the moving card is tried again; one that took is never repeated, so that
  // no second tap takes the mark back.
  const live = () => firewallLive(analysis).some((p) => p.id === id);
  for (let tries = 0; tries < 3 && live() && !firewallMarked(gate, id); tries++) {
    await tapMoving(analysis, card);
    await until(() => firewallMarked(gate, id), 1500);
  }
  if (!firewallMarked(gate, id)) {
    fwSaid(`!! ${id} went through before ${analysis.name}'s tap took`);
    return null;
  }
  const from = Date.now();
  const ring = gate.page.locator(`.station-modal .firewall-blip--marked[data-packet="${id}"]`);
  await ring.waitFor({ timeout: 2000 }).catch(() => undefined);
  const ms = Date.now() - from;
  if (shots.gate) {
    shots.gate = false;
    const shot = shots.names?.gate ?? 'firewall-gate.png';
    await capture(gate.page, shot);
    fwSaid(`${shot} ${gate.name}'s Sperrpult with ${id} ringed`);
  }
  return ms;
}

/** How many packets of `wave` (a plan's, first to last) the policy drops: the marks it takes. */
const hostileIn = (wave = []) => wave.filter((packet) => packet.hostile).length;

/**
 * A Paketfilter's shots still armed once it is solved fail the run, named: a shot is taken or
 * skipped with its reason, never lost from the count without a word.
 */
function unshot(shots) {
  const armed = ['headers', 'gate', 'held', 'rest'].filter((kind) => shots[kind]);
  const names = armed.map((kind) => shots.names?.[kind] ?? FIREWALL_SHOT_NAMES[kind]);
  if (names.length > 0) {
    fail(`${names.join(', ')}: armed, and neither taken nor skipped`);
  }
}

/** The probe drill's shots by kind, as the run counts them. */
const FIREWALL_SHOT_NAMES = {
  headers: 'firewall-headers.png',
  gate: 'firewall-gate.png',
  held: 'firewall-held.png',
  rest: 'rest-goal.png and rest-kept.png',
};

/**
 * The probe's second wave timed for its emergency, at the first look at it running while its
 * rest is still to be shot (`shots.rest`): where the next one would fall more than
 * REST_INTO_WAVE_S into the wave (rest.mjs `restTiming`), `gate`'s player steps off the
 * Sperrpult — the wave holds, as it holds for any crew whose Sperrpult stands empty — until
 * it is REST_LEAD_S away, and back on. Returns whether it held the wave; logs either way.
 */
async function heldForRest({ gate }, fw, shots) {
  const timing = restTimingAt(gate, fw, shots);
  if (timing === null) {
    return false;
  }
  if (!timing.hold) {
    fwSaid(`rest: the emergency falls ${timing.intoS.toFixed(1)} s into the second wave`);
    return false;
  }
  const from = Date.now();
  await holdTillDue(gate, shots);
  fwSaid(
    `rest: the second wave held ${seconds(Date.now() - from)} for its emergency, ` +
      `which would have fallen ${timing.intoS.toFixed(1)} s into it`,
  );
  return true;
}

/** Seconds until the probe's next emergency, on `gate`'s stream. */
const probeEmergencyIn = (gate) => nextEmergencyIn(gate.seen, FIREWALL_MISSION.map.sabotage);

/**
 * The second wave's timing for its emergency (rest.mjs `restTiming`) at the first look at it
 * running while the rest is still to be shot — marked as looked at; null at any other look.
 */
function restTimingAt(gate, fw, shots) {
  const running = fw?.cleared === 1 && fw.waiting === false && fw.clock?.heldAt === null;
  if (shots.rest !== true || shots.restTimed === true || !running) {
    return null;
  }
  shots.restTimed = true;
  return restTiming((Date.now() - fw.clock.startedAt) / 1000, probeEmergencyIn(gate));
}

/** `gate`'s player off the Sperrpult, the wave held, till the emergency is REST_LEAD_S off. */
async function holdTillDue(gate, shots) {
  await gate.page.keyboard.press('Escape');
  const { spot, man } = heldWays(gate, shots);
  if (!(await walkNear(gate.page, gate.seen, spot))) {
    throw new Error(`${gate.name} found no way off the Sperrpult to ${spot.x},${spot.y}`);
  }
  await until(() => probeEmergencyIn(gate) <= REST_LEAD_S + 2, (probeEmergencyIn(gate) + 5) * 1000);
  await man();
  await until(() => probeEmergencyIn(gate) <= REST_LEAD_S, 5000);
}

/**
 * An emergency on the crew's pages, weathered at the relay (`weather`): none, false. The one the
 * second wave was released for (`shots.restTimed`) — the Paketfilter resting in that wave —
 * takes rest-goal.png as it lands (`restingGoalShot`); after it both consoles are manned again,
 * and the station has to be back without a switch-on, its clean wave kept, the wave that was in
 * the air called off for a fresh one that waits, no alarm counted: rest-kept.png, the Sperrpult.
 * The run fails where it is not so.
 */
async function restedThrough(crew, shots) {
  if (!emergencyOn(crew.gate.seen)) {
    return false;
  }
  if (shots.restTimed === true) {
    [shots.rest, shots.restTimed] = [false, false];
    await shootRest(crew);
  } else {
    await weather();
  }
  return true;
}

/** rest-goal.png as the emergency lands, then rest-kept.png once it is weathered. */
async function shootRest({ gate, analysis }) {
  const alarms = gate.seen.view.alarms.count;
  const title = FIREWALL_MISSION.puzzles[0].title;
  const named = await restingGoalShot(gate, title);
  await weather();
  for (const player of [analysis, gate]) {
    // The panel the emergency shut has to be gone before E opens it again.
    await player.page.locator('.station-modal').waitFor({ state: 'hidden', timeout: 3000 });
  }
  await manFirewall(analysis, 'b', 'analysis');
  await manFirewall(gate, 'a', 'gate');
  const back = (fw) => fw?.cleared === 1 && fw.waiting === true && fw.packets?.length === 0;
  const viewKept = (await until(() => back(firewallView(gate)), CATCH_UP_MS)) &&
    gate.seen.view.alarms.count === alarms;
  const page = await sperrpultUp(gate);
  await capture(gate.page, 'rest-kept.png');
  fwSaid(`rest-kept.png ${gate.name}'s Sperrpult after the emergency: ${page.text}; the view ` +
    `${keptSaid(gate, alarms)}${viewKept ? '' : ' !! not as it stood'}`);
  if (!named || !viewKept || !page.kept) {
    fail(`rest: "${title}" named resting ${named}, back with its clean wave ${viewKept}, ` +
      `on the page ${page.text}`);
  }
}

/** What `gate`'s view says of the Paketfilter after its rest, in words. */
function keptSaid(gate, alarms) {
  const fw = firewallView(gate);
  const raised = gate.seen.view.alarms.count - alarms;
  return `${fw?.cleared} wave(s) clean, ${fw?.waiting ? 'waiting' : 'running'}, ${raised} alarm(s)`;
}

/** Every animation in `locator`'s element and under it run out (a fade, a slide). */
const animationsDone = (locator) =>
  locator.evaluate((el) =>
    Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished.catch(() => undefined))),
  );

/**
 * `gate`'s Sperrpult as its page shows it, its panel up and its fade-in run out: whether it waits
 * for the Freigabe — FREIGABE pressable, no packet on a line — and what it shows, in words.
 */
async function sperrpultUp(gate) {
  const modal = gate.page.locator('.station-modal');
  const up = await settled(modal.waitFor({ state: 'visible', timeout: 3000 }));
  if (!up) {
    return { kept: false, text: 'no panel' };
  }
  await animationsDone(modal);
  const arm = modal.locator('.firewall-arm');
  const armable = (await arm.isVisible()) && (await arm.isEnabled());
  const blips = await modal.locator('.firewall-blip').count();
  const text = `the panel up, FREIGABE ${armable ? 'pressable' : 'not pressable'}, ${blips} ` +
    'packet(s) on the lines';
  return { kept: armable && blips === 0, text };
}

/** How many cards the headers' shot waits for on the lines, until the second wave. */
const HEADERS_CARDS = 3;

/**
 * firewall-headers.png, before the first mark with HEADERS_CARDS cards on the lines, before the
 * first wave's last mark with what is on the lines then (`marked` marks of `shots.hostile`: a
 * short wave may never have that many at a mark), or before the first mark of a later wave: the
 * Analysepult with its cards.
 */
async function headersShot(analysis, shots, marked) {
  if (!shots.headers) {
    return;
  }
  const cards = await analysis.page.locator('.station-modal .firewall-card').count();
  if (!headersDue(analysis, shots, marked, cards)) {
    return;
  }
  shots.headers = false;
  const shot = shots.names?.headers ?? 'firewall-headers.png';
  await capture(analysis.page, shot);
  fwSaid(`${shot} ${analysis.name}'s Analysepult: ${cards} cards on the lines`);
}

/**
 * Whether the headers' shot is due with `cards` on the lines and `marked` marks made: enough
 * cards, a later wave, or the first wave's last mark.
 */
function headersDue(analysis, shots, marked, cards) {
  const later = (firewallView(analysis)?.wave ?? 1) > 1;
  const last = marked + 1 >= (shots.hostile ?? Infinity);
  return cards >= HEADERS_CARDS || later || last;
}

/** Whether `gate`'s view shows packet `id` marked. */
const firewallMarked = (gate, id) =>
  firewallView(gate)?.packets?.some((p) => p.id === id && p.marked) === true;

/**
 * A trip: `line` tapped on `gate`'s Sperrpult — the gate goes there — and SPERREN; its lowest
 * packet has to drop, or the wave move on. Throws where nothing changes.
 */
async function firewallTrip(gate, line) {
  const id = firewallLive(gate).find((p) => p.line === line)?.id ?? null;
  const modal = gate.page.locator('.station-modal');
  const event = firewallView(gate)?.event?.n ?? 0;
  await modal.locator(`.firewall-line[data-line="${line}"]`).click({ timeout: HALL_MOVE_MS });
  await modal.locator('.firewall-trip').click({ timeout: HALL_MOVE_MS });
  const answered = () => (firewallView(gate)?.event?.n ?? Infinity) > event;
  if (!(await until(answered, 3000))) {
    throw new Error(`${gate.name} tripped line ${line + 1} (${id}), but the device said nothing`);
  }
}

/** The Freigabe: FREIGABE pressed on `gate`'s Sperrpult; the wave has to run then. */
async function firewallArm(gate) {
  await gate.page.locator('.station-modal .firewall-arm').click({ timeout: HALL_MOVE_MS });
  if (!(await until(() => firewallView(gate)?.waiting === false, 3000))) {
    throw new Error(`${gate.name} pressed FREIGABE, but the wave still waits`);
  }
}

/** No shot at all: the hall's Paketfilter, shot as its device opens. */
const NO_FIREWALL_SHOTS = Object.freeze({ headers: false, gate: false, held: false });

/** How many cards the held shot waits for on the lines. */
const HELD_CARDS = 2;

/**
 * How opaque each card of the open device on `page` is drawn, its ancestors' opacity with it:
 * a card dimmed under a hold reads worse exactly when its person reads at leisure.
 */
const cardOpacities = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('.station-modal .firewall-card')].map((card) => {
      let opacity = 1;
      for (let at = card; at !== null; at = at.parentElement) {
        opacity *= Number(globalThis.getComputedStyle(at).opacity);
      }
      return Math.round(opacity * 100) / 100;
    }),
  );

/**
 * How the held shot goes for `gate`: where its player walks off the Sperrpult to, the shot's
 * name and the way back to the console — the probe's binder, firewall-held.png and the probe's
 * console A unless the mission played says otherwise (`shots.away`, `.names`, `.man`).
 */
function heldWays(gate, shots) {
  return {
    spot: shots.away ?? FIREWALL_MISSION.map.manuals[0].spots[0],
    shot: shots.names?.held ?? 'firewall-held.png',
    man: shots.man ?? (() => manFirewall(gate, 'a', 'gate')),
  };
}

/**
 * firewall-held.png, once HELD_CARDS cards are on the lines: `gate`'s player steps back from the
 * Sperrpult and walks to the binder, the wave holds, and the Analysepult is shot so — every card
 * drawn whole, the hold's word over the numbers, never across a card; the run fails where a
 * card is dimmed or the word lies over one. Held so, the Analysepult and the audience's page are
 * turned upright (`uprightAnalysis`, `uprightAudience`). Then the Sperrpult is manned again, the
 * wave goes on, and the Analysepult's player steps back in turn for the Sperrpult upright
 * (`uprightGate`) — where the crew has an audience, as the drill's has; Blackout's run, which
 * names its own shot, way off and way back (`heldWays`), takes the held shot alone. Returns
 * whether it did so.
 */
async function heldShot({ gate, analysis, audience }, shots) {
  if (!shots.held || firewallLive(analysis).length < HELD_CARDS) {
    return false;
  }
  shots.held = false;
  await gate.page.keyboard.press('Escape');
  await gate.page.locator('.station-modal').waitFor({ state: 'hidden', timeout: 3000 });
  const { spot, shot, man } = heldWays(gate, shots);
  if (!(await walkNear(gate.page, gate.seen, spot))) {
    throw new Error(`${gate.name} found no way off the Sperrpult to ${spot.x},${spot.y}`);
  }
  const vacant = () => (firewallView(analysis)?.vacant ?? []).join() === 'a';
  if (!(await until(vacant, 3000))) {
    throw new Error(`${gate.name} left the Sperrpult, but the wave holds not`);
  }
  await sleep(400); // the hold drawn
  await capture(analysis.page, shot);
  await heldVerdict(analysis, shot);
  if (audience === undefined) {
    // Blackout's own run: the device upright is the drill's matter in the Systemcheck run.
    await man();
    await firewallRuns(gate);
    return true;
  }
  const from = Date.now();
  const marked = await uprightAnalysis(analysis);
  await uprightAudience(audience);
  const back = Date.now();
  await man();
  await firewallRuns(gate);
  const again = Date.now();
  await uprightGate({ gate, analysis }, marked);
  fwSaid(`the phones held upright took ${seconds(Date.now() - again + back - from)} of the drill`);
  return true;
}

/** The upright phones the Paketfilter has to stand whole on: the largest, then the smallest. */
const FIREWALL_UPRIGHT = [
  { width: 430, height: 932 },
  { width: 360, height: 640 },
];

/**
 * In the page: the page's content — under its top bar, whose keys are the menu's matter — or
 * the panel `within` names scrolling sideways, as a line; none where neither does; that no scope
 * shows where none does.
 */
function scopeSideways(within) {
  const panel = document.querySelector(within);
  if (panel?.querySelector('.firewall-scope') == null) {
    return ['no scope shown'];
  }
  const sideways = [document.querySelector('.content'), panel]
    .filter((box) => box !== null && box.scrollWidth > box.clientWidth + 1)
    .map((box) => `${box.className.split(' ')[0]} ${box.scrollWidth} in ${box.clientWidth}`);
  return sideways.length === 0 ? [] : [`scrolls sideways: ${sideways.join(', ')}`];
}

/**
 * In the page: every part of the Paketfilter's scope in the panel `within` names past the box
 * that holds it, each as a line — the scope past its device, the panel or the window; a line, a
 * number, the hold's word or the Kern's rule past the scope; a card or a tick past its line.
 */
function scopePartsOut(within) {
  const panel = document.querySelector(within);
  const scope = panel?.querySelector('.firewall-scope');
  if (scope == null) {
    return [];
  }
  const span = (box) => `${Math.round(box.left)}..${Math.round(box.right)}`;
  const boundedBy = (boxes) => ({
    left: Math.max(0, ...boxes.map((box) => box.left)),
    right: Math.min(globalThis.innerWidth, ...boxes.map((box) => box.right)),
  });
  const holderOf = (part) => {
    const line = part.closest('.firewall-line');
    if (part === scope) {
      const device = scope.closest('.device') ?? panel;
      return boundedBy([device.getBoundingClientRect(), panel.getBoundingClientRect()]);
    }
    const holder = line === null || line === part ? scope : line;
    return boundedBy([holder.getBoundingClientRect(), scope.getBoundingClientRect()]);
  };
  const names = ['line', 'line-no', 'card', 'tick', 'held', 'kern'].map((p) => `.firewall-${p}`);
  return [scope, ...scope.querySelectorAll(names.join(', '))].flatMap((part) => {
    const box = part.getBoundingClientRect();
    const held = holderOf(part);
    const out = box.left < held.left - 1 || box.right > held.right + 1;
    return out ? [`${part.className.split(' ')[0]} ${span(box)} in ${span(held)}`] : [];
  });
}

/**
 * In the page: every card in the panel `within` names under 44 px high, and every printed line
 * of a card cut at the card's edge or set under 14 px; each as a line.
 */
function scopeCardMisfits(within) {
  const cards = [...document.querySelectorAll(`${within} .firewall-card`)];
  const low = cards
    .filter((card) => card.getBoundingClientRect().height < 43.5)
    .map((card) => `card ${card.dataset.packet} under 44 px high`);
  const fields = cards.flatMap((card) => [...card.querySelectorAll('.firewall-field')]);
  const said = (field) => `„${field.textContent.trim()}"`;
  const cut = fields
    .filter((field) => field.scrollWidth > field.clientWidth + 1)
    .map((field) => `${said(field)} cut: ${field.scrollWidth} in ${field.clientWidth}`);
  const small = fields
    .filter((field) => parseFloat(globalThis.getComputedStyle(field).fontSize) < 14)
    .map((field) => `${said(field)} set under 14 px`);
  return [...low, ...cut, ...small];
}

/** The panel the station's device stands in, and the audience's column of them. */
const STATION_PANEL = '.station-modal .panel';
const AUDIENCE_PANEL = '.spectate-panels .panel';

/**
 * `player`'s Paketfilter held upright at `size`, its scope in the panel `within` judged — nothing
 * scrolling sideways (`scopeSideways`), every part in the window and on its line
 * (`scopePartsOut`), every card a finger high with its header whole (`scopeCardMisfits`): the log
 * says how wide the lines and how high a card stand.
 */
async function scopeFits(player, size, label, within = STATION_PANEL) {
  const wrong = [
    ...(await player.page.evaluate(scopeSideways, within)),
    ...(await player.page.evaluate(scopePartsOut, within)),
    ...(await player.page.evaluate(scopeCardMisfits, within)),
  ];
  const px = (selector) =>
    player.page.locator(`${within} ${selector}`).evaluateAll((all) => {
      const sizes = all.map((el) => el.getBoundingClientRect());
      return sizes.map(({ width, height }) => `${Math.round(width)}×${Math.round(height)}`);
    });
  const [line = 'none'] = await px('.firewall-line');
  const cards = [...new Set(await px('.firewall-card'))].join(', ');
  fwSaid(
    `${label} @ ${size.width}x${size.height}: five lines of ${line} px` +
      (cards === '' ? '' : `, cards of ${cards} px`) +
      (wrong.length === 0 ? ': the scope whole' : '') +
      wrong.map((w) => `\n${''.padEnd(19)}!! ${w}`).join(''),
  );
  if (wrong.length > 0) {
    fail(`${label} @ ${size.width}: ${wrong.join('; ')}`);
  }
}

/** A console of the Paketfilter back at laptop size after a phone's. */
async function laptopAgain(player) {
  await player.page.setViewportSize({ width: SIZES[0].width, height: SIZES[0].height });
  await sleep(300);
}

/**
 * firewall-phone-upright-b.png: the held Analysepult on a phone held upright, the largest and
 * the smallest (FIREWALL_UPRIGHT) — the device whole, nothing scrolling, every control and card
 * 44 px (`phoneReach`), the five lines side by side in the window and no header cut
 * (`scopeFits`). On the smallest a card is tapped where it stands, the rightmost the policy
 * drops, and the shot shows its ring and tick; the marked card is then held to the phones
 * sideways and the laptop (`markedElsewhere`). Returns the id marked; null where the tap took on
 * none.
 */
async function uprightAnalysis(analysis) {
  let marked = null;
  for (const size of FIREWALL_UPRIGHT) {
    const smallest = size === FIREWALL_UPRIGHT.at(-1);
    await analysis.page.setViewportSize(size);
    await sleep(300);
    if (smallest) {
      marked = await markUpright(analysis);
    }
    const shot = smallest ? 'firewall-phone-upright-b.png' : null;
    const label = `firewall b ${size.width}`;
    await phoneReach(analysis, size, { shot, label, unjudged: firewallUnjudged });
    await scopeFits(analysis, size, label);
  }
  await markedElsewhere(analysis);
  return marked;
}

/**
 * firewall-marked-844.png and firewall-marked.png: the held Analysepult with its marked card on
 * the phones held sideways and back at laptop size — the mark takes nothing of a header's room:
 * no card's line cut, on any of them (`scopeFits`).
 */
async function markedElsewhere(analysis) {
  for (const size of [SIZES[3], SIZES[4]]) {
    const shot = size === SIZES[3] ? 'firewall-marked-844.png' : null;
    const label = `firewall b ${size.width} marked`;
    await phoneReach(analysis, size, { shot, label, unjudged: firewallUnjudged });
    await scopeFits(analysis, size, label);
  }
  await laptopAgain(analysis);
  await scopeFits(analysis, SIZES[0], 'firewall b laptop marked');
  await capture(analysis.page, 'firewall-marked.png');
}

/**
 * firewall-phone-upright-audience.png: the audience's page at laptop size and on the phones held
 * upright while the wave holds — its scope of cards in its panel, five lines side by side, no
 * header cut, the page not scrolling sideways (`scopeFits`) —, shot on the smallest phone with
 * the scope in view.
 */
async function uprightAudience(audience) {
  const scope = audience.page.locator(`${AUDIENCE_PANEL} .firewall-scope`);
  await scopeFits(audience, SIZES[0], 'firewall audience laptop', AUDIENCE_PANEL);
  for (const size of FIREWALL_UPRIGHT) {
    await audience.page.setViewportSize(size);
    await sleep(300);
    await scopeFits(audience, size, `firewall audience ${size.width}`, AUDIENCE_PANEL);
  }
  if ((await scope.count()) > 0) {
    await scope.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await sleep(200);
  }
  await capture(audience.page, 'firewall-phone-upright-audience.png');
  await laptopAgain(audience);
}

/**
 * A mark on the phone held upright: the rightmost card on `analysis`'s lines that the policy
 * drops, tapped where it stands — the wave is held —; the view has to show it marked. Returns
 * its id, or null (the run fails) where no such card stands or the tap did not take.
 */
async function markUpright(analysis) {
  const hostile = firewallStanding(analysis).filter(
    (p) => FIREWALL_HOSTILE.has(p.id) && !p.marked,
  );
  const [target] = hostile.sort((p, q) => q.line - p.line);
  if (target === undefined) {
    fail('firewall-phone-upright-b.png: no card of a hostile packet on the held lines to mark');
    return null;
  }
  const card = `.station-modal .firewall-card[data-packet="${target.id}"]`;
  await tapMoving(analysis, analysis.page.locator(card));
  const took = await until(() => firewallMarked(analysis, target.id), 1500);
  fwSaid(
    `${analysis.name} taps ${target.id} on line ${target.line + 1}, the phone upright: ` +
      (took ? 'marked' : '!! no mark'),
  );
  if (!took) {
    fail(`firewall-phone-upright-b.png: the tap on ${target.id}, line ${target.line + 1}, missed`);
  }
  return took ? target.id : null;
}

/** In the page: whether packet `id`'s point wears its ring and its tick whole on its line. */
function ringShown(id) {
  const marked = `.station-modal .firewall-blip--marked[data-packet="${id}"]`;
  const blip = document.querySelector(marked);
  const tick = blip?.querySelector('.firewall-tick')?.getBoundingClientRect();
  const line = blip?.closest('.firewall-line')?.getBoundingClientRect();
  return tick !== undefined && tick.left >= line.left - 1 && tick.right <= line.right + 1;
}

/**
 * firewall-phone-upright-a.png: the Analysepult's player steps back and walks to the binder,
 * the wave holds, and the Sperrpult is held upright, the largest phone and the smallest — the
 * device whole, nothing scrolling, every key 44 px and in the window, the lines side by side,
 * the point of `marked` ringed and ticked whole on its line. Then the Analysepult is manned
 * again and the wave goes on.
 */
async function uprightGate({ gate, analysis }, marked) {
  await analysis.page.keyboard.press('Escape');
  await analysis.page.locator('.station-modal').waitFor({ state: 'hidden', timeout: 3000 });
  const [spot] = FIREWALL_MISSION.map.manuals[0].spots;
  if (!(await walkNear(analysis.page, analysis.seen, spot))) {
    throw new Error(`${analysis.name} found no way off the Analysepult to ${spot.x},${spot.y}`);
  }
  if (!(await until(() => (firewallView(gate)?.vacant ?? []).join() === 'b', 3000))) {
    throw new Error(`${analysis.name} left the Analysepult, but the wave holds not`);
  }
  for (const size of FIREWALL_UPRIGHT) {
    const smallest = size === FIREWALL_UPRIGHT.at(-1);
    const shot = smallest ? 'firewall-phone-upright-a.png' : null;
    const label = `firewall a ${size.width}`;
    await phoneReach(gate, size, { shot, label, unjudged: firewallUnjudged });
    await scopeFits(gate, size, label);
    const ring = marked !== null && (await gate.page.evaluate(ringShown, marked));
    const shown = ring ? 'ringed and ticked on its line' : '!! shows no whole ring and tick';
    fwSaid(`${label}: ${marked} ${shown}`);
    if (!ring) {
      fail(`${label}: the ring and tick of ${marked} do not stand whole on the line`);
    }
  }
  await laptopAgain(gate);
  await manFirewall(analysis, 'b', 'analysis');
  await firewallRuns(gate);
}

/** The held Analysepult judged: every card drawn whole, the word clear of the cards. */
async function heldVerdict(analysis, shot = 'firewall-held.png') {
  const opacities = await cardOpacities(analysis.page);
  const clear = await analysis.page.evaluate(() => {
    const word = document.querySelector('.station-modal .firewall-held')?.getBoundingClientRect();
    const cards = [...document.querySelectorAll('.station-modal .firewall-card')];
    const over = (card) => {
      const box = card.getBoundingClientRect();
      return word !== undefined && box.top < word.bottom && box.bottom > word.top;
    };
    return word !== undefined && !cards.some(over);
  });
  const status = (await textOf(analysis.page.locator('.station-modal .firewall-status'))) ?? '';
  const whole = opacities.length > 0 && opacities.every((o) => o === 1);
  fwSaid(
    `${shot} ${analysis.name} held: „${status}", cards drawn at ${opacities.join(', ')}` +
      `${clear ? ', the word clear of them' : ' !! the word over a card'}`,
  );
  if (!whole || !clear || !status.includes('Sperrpult unbesetzt · Pakete halten')) {
    fail(`${shot}: cards at ${opacities.join(', ')}, word clear ${clear}, „${status}"`);
  }
}

/**
 * One step of the crew at the Paketfilter as its pages stand now: the Freigabe where the wave
 * waits, both manned; a mark on a packet `hostile` names that is on the Analysepult unmarked; a
 * trip on a line whose lowest packet wears a ring. Returns whether it did anything, and a mark's
 * ms to its ring in `rings`.
 */
async function firewallStep(crew, hostile, shots, rings) {
  const { gate, analysis } = crew;
  if (await heldShot(crew, shots)) {
    return true;
  }
  const fw = firewallView(gate);
  if (fw?.waiting === true && fw.vacant.length === 0) {
    await firewallArm(gate);
    return true;
  }
  const mark = firewallLive(analysis).find((p) => hostile.has(p.id) && !p.marked);
  if (mark !== undefined) {
    const ms = await firewallMark(crew, mark.id, shots, rings.length);
    rings.push(...(ms === null ? [] : [ms]));
    return true;
  }
  const live = firewallLive(gate);
  const line = [0, 1, 2, 3, 4].find((l) => live.find((p) => p.line === l)?.marked === true);
  if (line !== undefined) {
    await firewallTrip(gate, line);
    return true;
  }
  return false;
}

/** How long the drill follows the Paketfilter at most: its waves and two called off, ms. */
const FIREWALL_RUN_MS = 240_000;

/**
 * The crew at the Paketfilter, following its pages to the solve: every step its pages allow
 * (`firewallStep`), the packets `hostile` names marked — what the policy drops in every wave
 * the run may deal, a wave called off included —, never on the plan's seconds. Returns whether
 * it solved and how soon each ring showed after the view's word.
 */
async function followFirewall(crew, hostile, shots = NO_FIREWALL_SHOTS) {
  const index = crew.gate.seen.view.currentPuzzleIndex;
  const deadline = Date.now() + FIREWALL_RUN_MS;
  const rings = [];
  const open = () => crew.gate.seen.view.currentPuzzleIndex === index;
  while (open() && Date.now() < deadline) {
    // Before any step of the second wave: its emergency is timed from the first look at it.
    if (
      (await restedThrough(crew, shots)) ||
      (await heldForRest(crew, firewallView(crew.gate), shots))
    ) {
      continue;
    }
    if (!(await firewallStep(crew, hostile, shots, rings))) {
      await sleep(100);
    }
  }
  return { solved: !open(), rings };
}

/** The ids of the packets the probe's policy drops, in every wave its plan deals. */
const FIREWALL_HOSTILE = new Set(
  FIREWALL_PLAN.waves.flat().flatMap((packet) => (packet.hostile ? [packet.id] : [])),
);

/**
 * The probe followed to its solve (`followFirewall`) — the cards shot at a mark, the Sperrpult
 * at its first ring, the Analysepult held with its cards on the lines (`heldShot`) —; the run
 * fails unless it solves, or where it took more than one alarm: one a slow runner's late tap
 * may cost, a called-off wave the drill follows on. The log says how long it took and how soon
 * each ring showed after the view's word.
 */
async function playFirewall(crew) {
  const alarms = crew.gate.seen.view.alarms.count;
  const from = Date.now();
  const hostile = hostileIn(FIREWALL_PLAN.waves[0]);
  const shots = { headers: true, gate: true, held: true, rest: true, hostile };
  const { solved, rings } = await followFirewall(crew, FIREWALL_HOSTILE, shots);
  unshot(shots);
  const raised = crew.gate.seen.view.alarms.count - alarms;
  fwSaid(
    `${rings.length} marks in ${seconds(Date.now() - from)}, rings ` +
      `${Math.max(0, ...rings)} ms at most after the view: ` +
      `${solved ? 'solved' : '!! not solved'}, ` +
      (raised === 0 ? 'no alarm' : `!! ${raised} alarm(s)`),
  );
  if (!solved || raised > 1) {
    fail(`firewall: the drill ended ${solved ? 'solved' : 'unsolved'} with ${raised} alarm(s)`);
  }
}

/** The Paketfilter's phone targets, measured short while a device still moved: skipped. */
const firewallUnjudged = (why) => skip('firewall (targets)', why);

/**
 * The Paketfilter, proven in a scratch mission of its own, in a Systemcheck run (Blackout says it
 * leaves it out): imported through the editor at a pinned seed and started as its test run, the
 * second player joining by code, both on touch screens, a third watching as the audience. The
 * player nearer console B walks past the Laborkennung and switches the station on at the
 * Analysepult, which is held sideways on the large phone, and goes to the binder; the other takes
 * the Sperrpult meanwhile — the wave holds, the device saying so, and the Sperrpult is held
 * sideways too (firewall-phone-932.png) — while the binder is read on the Sicherheitsrichtlinie
 * (firewall-policy.png). Back at the Analysepult the crew follows the pages to the solve
 * (`playFirewall`): FREIGABE where a wave waits, a mark on every packet the policy drops, a trip
 * under every ring — the cards shot at a mark (firewall-headers.png), the Sperrpult at its first
 * ring (firewall-gate.png), both consoles and the audience's page on phones held upright during a
 * hold (`heldShot`), and the station resting through the probe's emergency, timed into its second
 * wave (`heldForRest`, `restedThrough`: rest-goal.png, rest-kept.png). The mission is deleted
 * again whatever happened.
 */
async function captureFirewall() {
  if (MISSION.toLowerCase() === 'blackout') {
    skip('firewall (probe)', 'Blackout plays its own Paketfilter: the probe plays in a Systemcheck run');
    return;
  }
  const crew = [];
  try {
    const from = Date.now();
    const host = await probePlayer('firewall', 'Anna', true);
    crew.push(host);
    const room = { drill: 'firewall', file: FIREWALL_FILE, mission: FIREWALL_MISSION };
    const code = await openProbeRoom(host, { ...room, seed: FIREWALL_PLAN.seed });
    const guest = await probePlayer('firewall', 'Ben', true);
    crew.push(guest);
    await joinProbeRoom(guest, code);
    const audience = await probePlayer('firewall', 'Zuschauer', true);
    crew.push(audience);
    await audience.page.goto(paged(BASE));
    await typeName(audience.page, audience.name);
    await byCode(audience.page, code, true);
    await startRun(host, guest);
    await sleep(Math.max(0, host.seen.view.startedAt + 4200 - Date.now()));
    const [gate, analysis] = probeSeats([host, guest]);
    await readFirewallSign(analysis);
    await manFirewall(analysis, 'b', 'analysis');
    await phoneReach(analysis, SIZES[4], { label: 'firewall b 932', unjudged: firewallUnjudged });
    await analysis.page.setViewportSize({ width: SIZES[0].width, height: SIZES[0].height });
    const binder = await openFirewallPolicy(analysis);
    await manFirewall(gate, 'a', 'gate');
    await firewallHeld(gate);
    await firewallPolicyShot(analysis, binder);
    await manFirewall(analysis, 'b', 'analysis');
    await firewallRuns(gate);
    relayCrew.push(gate, analysis);
    relayPhoneShots = false;
    await playFirewall({ gate, analysis, audience });
    fwSaid(`the drill took ${seconds(Date.now() - from)}`);
  } catch (err) {
    fwSaid(`!! ${firstLine(err)}`);
    fail(`firewall: ${firstLine(err)}`);
  } finally {
    relayCrew.length = 0;
    relayPhoneShots = true;
    for (const { context } of crew) {
      await context.close();
    }
    const api = await request.newContext({ baseURL: BASE });
    const gone = await api.delete(`/missions/custom/${FIREWALL_MISSION.id}`).catch(() => null);
    fwSaid(`${FIREWALL_MISSION.id} deleted again: ${gone?.status() ?? 'none'}`);
    await api.dispose();
  }
}

/**
 * firewall-phone-932.png: the Sperrpult manned with the Analysepult empty — its player at the
 * binder —: the wave has to hold, the device saying whose console stands empty; held sideways on
 * the large phone, it has to stand whole, nothing scrolling, every control 44 px at least
 * (`phoneReach`), then back to laptop size.
 */
async function firewallHeld(gate) {
  const status = gate.page.locator('.station-modal .firewall-status');
  const says = 'Analysepult unbesetzt · Pakete halten';
  const held = await until(() => (firewallView(gate)?.vacant ?? []).join() === 'b', 3000);
  const text = (await textOf(status)) ?? '';
  fwSaid(`${gate.name} at the Sperrpult alone: „${text}"${held ? '' : ' !! not held'}`);
  if (!held || !text.includes(says)) {
    fail(`firewall: the Sperrpult alone says „${text}", not that the wave holds`);
  }
  await phoneReach(gate, SIZES[4], { shot: 'firewall-phone-932.png', unjudged: firewallUnjudged });
  await gate.page.setViewportSize({ width: SIZES[0].width, height: SIZES[0].height });
  await sleep(300);
}

/** Both consoles manned: the wave has to run. Throws where it holds on. */
async function firewallRuns(gate) {
  if (!(await until(() => (firewallView(gate)?.vacant ?? ['?']).length === 0, 3000))) {
    throw new Error(`both consoles are manned, but the wave holds on at ${gate.name}'s`);
  }
}

/**
 * The Anlaufsteuerung's scratch mission (tools/fixtures/startup-probe.json, „Anlaufprobe",
 * custom-anlaufprobe) and what its pinned seed deals stage by stage (startup-plan.json): the load
 * each script starts, the lamps of the Schaltfeld that takes its pulse, the values core's solver
 * sets and the breaker it closes. The moments are in no plan — they hang on the server's
 * clock —: the drill closes each breaker once the ladder shows the pulse on its marked steps, as
 * the player there would. Core's test of the module keeps the plan the solver's own.
 */
const STARTUP_FILE = fileURLToPath(new URL('fixtures/startup-probe.json', import.meta.url));
const STARTUP_MISSION = JSON.parse(readFileSync(STARTUP_FILE, 'utf8'));
const STARTUP_PLAN = JSON.parse(
  readFileSync(fileURLToPath(new URL('fixtures/startup-plan.json', import.meta.url)), 'utf8'),
);
/** How long the drill waits for a pulse to stand on the ladder's marked steps: its travel, more. */
const STARTUP_ARRIVAL_MS = 15_000;

/** The open Anlaufsteuerung as `player`'s page has it; null for none. */
function startupView(player) {
  const puzzle = player.seen.view?.puzzle ?? null;
  return puzzle?.kind === 'startup' ? puzzle : null;
}

/**
 * `player` walks to console `letter` of the probe and opens its panel with E — at console B the
 * first E switches the station on — and the panel has to show its live `role` this stage: the
 * terminal or the board. Throws where it does not.
 */
async function manStartup(player, letter, role) {
  const spot = player.seen.view.map.stations.find((station) => station.console === letter);
  if (!(await walkNear(player.page, player.seen, spot))) {
    throw new Error(`${player.name} found no way to console ${letter} at ${spot.x},${spot.y}`);
  }
  const modal = player.page.locator('.station-modal');
  if (!(await interactUntil(player, modal, consoleTarget(spot)))) {
    throw new Error(`${player.name} stands at console ${letter}, but no .station-modal`);
  }
  if (!(await until(() => startupView(player)?.role === role, 3000))) {
    throw new Error(`${player.name}'s console ${letter} shows no live ${role}`);
  }
}

/** Whether `player`'s view shows the plan's `stage` as dealt: its load and its lamps. */
function startupDealt(typer, board, stage) {
  const lamps = startupView(board)?.board?.feeders.map((feeder) => feeder.lamps);
  const load = startupView(typer)?.terminal?.load;
  return load === stage.load && JSON.stringify(lamps) === JSON.stringify(stage.feeders);
}

/** The step a command takes as it shows in `player`'s view, or the station's solve. */
function startupTook(player, input) {
  const terminal = startupView(player)?.terminal ?? null;
  if (terminal === null) {
    return false;
  }
  const took = {
    setze: () => terminal.values[input.gap] === input.value,
    zeige: () => (terminal.log.at(-1)?.text ?? '').startsWith('zeige:'),
    start: () => terminal.sent,
  };
  return took[input.cmd]();
}

/** `setze <gap> <value>` typed at the prompt, Tab completing the command and the gap. */
async function typeSetting(page, { gap, value }) {
  await page.keyboard.type('se', { delay: 40 });
  await page.keyboard.press('Tab');
  await page.keyboard.type(gap.slice(0, 1), { delay: 40 });
  await page.keyboard.press('Tab');
  await page.keyboard.type(String(value), { delay: 40 });
}

/**
 * A command of the plan on the terminal's keys in `modal`: a gap's number or START, each one
 * press — `zeige`, which has no key, typed at the prompt and sent with Enter. Returns it as said.
 */
async function keySetting(page, modal, input) {
  if (input.cmd === 'setze') {
    const key = `.startup-key[data-gap="${input.gap}"][data-feeder="${input.value}"]`;
    await modal.locator(key).click();
    return `${input.gap} ${input.value}`;
  }
  if (input.cmd === 'start') {
    await modal.locator('.startup-start').click();
    return 'START';
  }
  await page.keyboard.type(input.cmd, { delay: 40 });
  await page.keyboard.press('Enter');
  return input.cmd;
}

/** `setze <gap> <value>` typed at the prompt and sent with Enter; the line as it stood. */
async function typedSetting(page, modal, input) {
  await typeSetting(page, input);
  const line = await modal.locator('.servers-input').inputValue();
  await page.keyboard.press('Enter');
  return line;
}

/**
 * A command of the plan at `player`'s terminal — `typed`: a setze letter by letter at the prompt,
 * Tab completing the command and the gap, else on the terminal's keys —; it has to show in the
 * view: the value in its gap, the pulse sent. Returns the command as sent.
 */
async function startupCommand(player, input, typed) {
  const { page } = player;
  const modal = page.locator('.station-modal');
  const line = await (typed && input.cmd === 'setze'
    ? typedSetting(page, modal, input)
    : keySetting(page, modal, input));
  if (!(await until(() => startupTook(player, input), 3000))) {
    throw new Error(`${player.name} sent „${line}", but it did not take: „${lastLogged(player)}"`);
  }
  return line;
}

/** The last line of `player`'s terminal log; „nothing" where it shows none. */
const lastLogged = (player) => startupView(player)?.terminal?.log.at(-1)?.text ?? 'nothing';

/**
 * The plan's breaker at `player`'s Schaltfeld, closed once the ladder shows the pulse on its
 * marked steps — the view says so — and the stage has to run up, or the station solve. With
 * `shot`, the Schaltfeld is caught first, the pulse on the ladder. Returns the seconds waited.
 */
async function startupBreaker(player, feeder, shot = null) {
  const from = Date.now();
  const index = player.seen.view.currentPuzzleIndex;
  const stage = startupView(player)?.stage;
  const onLadder = () => startupView(player)?.board?.pulse?.arrived === true;
  if (!(await until(onLadder, STARTUP_ARRIVAL_MS))) {
    throw new Error(`${player.name}'s ladder never showed the pulse on its marked steps`);
  }
  if (shot !== null) {
    await capture(player.page, shot);
  }
  await player.page.locator(`.station-modal .startup-breaker[data-breaker="${feeder}"]`).click();
  const ranUp = () =>
    player.seen.view.currentPuzzleIndex > index || startupView(player)?.stage !== stage;
  if (!(await until(ranUp, 3000))) {
    const last = startupView(player)?.last ?? 'nothing';
    throw new Error(`${player.name} closed breaker ${feeder}, but the stage stays: ${last}`);
  }
  return Date.now() - from;
}

/** The pulse in the probe's duct as `player`'s view of the map has it; null for none. */
const ductPulse = (player) => player.seen.view?.map?.conduits?.[0]?.pulse ?? null;

/**
 * startup-duct.png: the audience's world, the pulse running in the duct between the two rooms —
 * no panel in its way —, caught a second and a half after its sending; the view has to carry it.
 */
async function captureDuct(audience) {
  if (!(await until(() => ductPulse(audience) !== null, 3000))) {
    throw new Error("the audience's map carries no pulse in the duct");
  }
  await sleep(Math.max(0, ductPulse(audience).sentAt + 1500 - Date.now()));
  await capture(audience.page, 'startup-duct.png');
  for (const size of [STARTUP_LAPTOP, SIZES[3], SIZES[4]]) {
    await audience.page.setViewportSize({ width: size.width, height: size.height });
    await sleep(300);
    await startupFits(audience, `startup audience ${size.width}`);
  }
  await audience.page.setViewportSize({ width: SIZES[0].width, height: SIZES[0].height });
  const panel = await audience.page.locator('.station-modal').count();
  console.log(
    `startup-duct.png   the audience's world, the pulse in the duct` +
      (panel === 0 ? '' : ' !! a panel over it'),
  );
}

/** The startup drill's phone targets, measured short while a device still moved: skipped. */
const startupUnjudged = (why) => skip('startup (targets)', why);

/** In the page: the device's frame past the window's top or foot, as a line; none where whole. */
function panelMisfit() {
  const frame = document.querySelector('.station-modal .panel')?.getBoundingClientRect();
  const height = globalThis.innerHeight;
  const out = frame !== undefined && (frame.top < -1 || frame.bottom > height + 1);
  return out ? [`panel ${Math.round(frame.top)}..${Math.round(frame.bottom)} in ${height}`] : [];
}

/** In the page: every script line wider than its row — a clue cut at the glass's edge. */
function lineMisfits() {
  return [...document.querySelectorAll('.startup-line')]
    .filter((line) => line.scrollWidth > line.clientWidth + 1)
    .map((line) => {
      const said = line.textContent.trim().slice(0, 30);
      return `„${said}" ${line.scrollWidth} in ${line.clientWidth}`;
    });
}

/** In the page: the log's newest entry and the log's box, where the log shows; null where not. */
function newestLogged() {
  const log = document.querySelector('.startup-log');
  const newest = log?.querySelector('.servers-line:last-child');
  const box = log?.getBoundingClientRect();
  // A log left out for the hint under the prompt (a phone held sideways) holds nothing to see.
  return newest && box && box.height > 0 ? { box, entry: newest.getBoundingClientRect() } : null;
}

/** In the page: the log's newest entry out of its box, or of no height; none where in view. */
function logMisfit() {
  const seen = newestLogged();
  if (seen === null) {
    return [];
  }
  const { box, entry } = seen;
  const out = entry.top < box.top - 1 || entry.bottom > box.bottom + 1 || entry.height === 0;
  return out ? [`newest log entry ${Math.round(entry.top)}..${Math.round(entry.bottom)} cut`] : [];
}

/**
 * `player`'s open Anlaufsteuerung held to fit whole at its window's size: its frame within the
 * window, no script line wider than its row, the log's newest entry in view. Logged; a misfit
 * fails the run under `label`.
 */
async function startupFits(player, label) {
  const misfits = [
    ...(await player.page.evaluate(panelMisfit)),
    ...(await player.page.evaluate(lineMisfits)),
    // The page has neither helper: both go in as source, the first declared for the second.
    ...(await player.page.evaluate(`(() => { ${newestLogged}\nreturn (${logMisfit})(); })()`)),
  ];
  const said = misfits.length === 0 ? 'whole, every line in its row' : '!!';
  console.log(
    `${label.padEnd(18)} ${player.name}: ${said}` +
      misfits.map((m) => `\n                   !! ${m}`).join(''),
  );
  if (misfits.length > 0) {
    fail(`${label}: ${misfits.join('; ')}`);
  }
}

/** A laptop's smallest window the devices are held to: both parts of the device whole in it. */
const STARTUP_LAPTOP = { width: 1280, height: 720 };

/**
 * startup-terminal.png and startup-phone-932.png: the live terminal at laptop size with the
 * first stage's script; both consoles held to a laptop's 1280×720 — whole, nothing scrolling,
 * every control in view at 44 px, as the pages are touch screens —; then the terminal on a large
 * phone held sideways (SIZES[4]) the same way, the live Schaltfeld too, checked without a shot.
 * Both go back to laptop size.
 */
async function captureStartupConsoles({ typer, board }) {
  await sleep(1400); // past the panels' fade-in
  await capture(typer.page, 'startup-terminal.png');
  const laptop = { unjudged: startupUnjudged };
  for (const [player, part] of [[typer, 'terminal'], [board, 'board']]) {
    await phoneReach(player, STARTUP_LAPTOP, { ...laptop, label: `startup ${part} 1280` });
    await startupFits(player, `startup ${part} 1280`);
    await phoneReach(player, SIZES[3], { ...laptop, label: `startup ${part} 844` });
    await startupFits(player, `startup ${part} 844`);
  }
  await phoneReach(typer, SIZES[4], { shot: 'startup-phone-932.png', unjudged: startupUnjudged });
  await startupFits(typer, 'startup terminal 932');
  await phoneReach(board, SIZES[4], { label: 'startup board 932', unjudged: startupUnjudged });
  await startupFits(board, 'startup board 932');
  for (const { page } of [typer, board]) {
    await page.setViewportSize({ width: SIZES[0].width, height: SIZES[0].height });
  }
  await sleep(300);
}

/**
 * `typer`'s terminal held to a phone sideways at 844×390 and 932×430 as it stands — whole, every
 * line in its row, the newest log entry in view (`startupFits`) —, then back to laptop size.
 */
async function startupOnPhones(typer, label) {
  for (const size of [SIZES[3], SIZES[4]]) {
    const at = `${label} ${size.width}`;
    await phoneReach(typer, size, { label: at, unjudged: startupUnjudged });
    await startupFits(typer, at);
  }
  await typer.page.setViewportSize({ width: SIZES[0].width, height: SIZES[0].height });
  await sleep(300);
}

/**
 * A later stage's tallest moments on a phone, made on purpose: `zeige` with both gaps open —
 * the hint under the prompt naming them —, then a start with a wrong `abgang`, refused with an
 * alarm, and `zeige` again — the status strip still saying the start was refused. Each held to
 * both phones (`startupOnPhones`). The refusal is the drill's one alarm.
 */
async function startupRefusal(typer, stage) {
  await startupCommand(typer, { cmd: 'zeige' }, false);
  await startupOnPhones(typer, `startup stage ${stage.stage} zeige`);
  const wrong = { ...stage.values, abgang: (stage.values.abgang % 4) + 1 };
  for (const [gap, value] of Object.entries(wrong)) {
    await startupCommand(typer, { cmd: 'setze', gap, value }, false);
  }
  const modal = typer.page.locator('.station-modal');
  await modal.locator('.startup-start').click();
  const refused = () => startupView(typer)?.terminal?.log.at(-1)?.tag === 'fail';
  if (!(await until(refused, 3000))) {
    throw new Error(`${typer.name}'s wrong start was not refused: „${lastLogged(typer)}"`);
  }
  await startupCommand(typer, { cmd: 'zeige' }, false);
  const status = (await textOf(modal.locator('.startup-status'))) ?? '';
  if (!status.includes('Anlauf verweigert')) {
    fail(`startup: after zeige the status strip no longer says the start was refused: „${status}"`);
  }
  await startupOnPhones(typer, `startup stage ${stage.stage} refused`);
}

/** The stage's values set at `typer`'s terminal — the first stage's first typed —; the lines. */
async function startupSettings(typer, stage, first) {
  const lines = [];
  for (const [i, [gap, value]] of Object.entries(stage.values).entries()) {
    lines.push(await startupCommand(typer, { cmd: 'setze', gap, value }, first && i === 0));
  }
  return lines;
}

/**
 * One stage of the plan at both consoles: its values set and the script started at the typing
 * console — the first stage's first value typed, the rest on the keys —, the breaker closed at
 * the other once the pulse stands on the ladder (`startupBreaker`), the first caught there
 * (startup-ladder.png). In the first the audience catches the pulse in the duct on its way.
 * Returns the stage as the log says it.
 */
async function startupStage(crew, stage, first) {
  const [typer, board] = stage.types === 'a' ? [crew.a, crew.b] : [crew.b, crew.a];
  if (!startupDealt(typer, board, stage)) {
    fail(`startup: seed ${STARTUP_PLAN.seed} deals stage ${stage.stage} unlike startup-plan.json`);
  }
  if (!first) {
    await startupRefusal(typer, stage);
  }
  const lines = await startupSettings(typer, stage, first);
  if (first) {
    await captureStartupConsoles({ typer, board });
  }
  lines.push(await startupCommand(typer, { cmd: 'start' }, false));
  if (first) {
    await captureDuct(crew.audience);
  }
  const waited = await startupBreaker(board, stage.breaker, first ? 'startup-ladder.png' : null);
  const after = `Schalter ${stage.breaker} nach ${seconds(waited)}`;
  return `Stufe ${stage.stage}: „${lines.join('", „')}", ${after}`;
}

/**
 * The plan's stages played at both consoles, the sides swapping; the station has to solve on the
 * last with no alarm but the refusal each later stage makes on purpose (`startupRefusal`). The
 * log says how long it took and how long each pulse travelled.
 */
async function playStartup(crew) {
  const alarms = crew.a.seen.view.alarms.count;
  const from = Date.now();
  const said = [];
  for (const [i, stage] of STARTUP_PLAN.stages.entries()) {
    said.push(await startupStage(crew, stage, i === 0));
  }
  const solved = await until(() => crew.a.seen.view.currentPuzzleIndex > 0, 3000);
  const raised = crew.a.seen.view.alarms.count - alarms;
  const meant = STARTUP_PLAN.stages.length - 1;
  console.log(
    `startup            ${said.length} stages in ${seconds(Date.now() - from)} ` +
      `(${said.join('; ')}): ${solved ? 'solved' : '!! not solved'}, ` +
      (raised === meant ? `${raised} alarm(s), the refusals meant` : `!! ${raised} alarm(s)`),
  );
  if (!solved || raised !== meant) {
    fail(`startup: the plan ended ${solved ? 'solved' : 'unsolved'} with ${raised} alarm(s)`);
  }
}

/**
 * The Anlaufsteuerung, proven in a scratch mission of its own, in a Systemcheck run as the
 * Zugangskontrolle is (Blackout says it leaves it out): imported through the editor at a pinned
 * seed and started as its test run, the second player joining by code, both on touch screens,
 * and a third page watching as the audience. The player nearer console B switches the station
 * on at its Schaltfeld, the other takes console A's terminal; the first stage's terminal is shot
 * at laptop size (startup-terminal.png) and on a large phone held sideways
 * (startup-phone-932.png, the Schaltfeld checked too), the audience's world with the pulse in the
 * duct (startup-duct.png) and the Schaltfeld with the pulse on its ladder (startup-ladder.png).
 * Every stage of the plan is played to the solve. The mission is deleted again whatever happened.
 */
async function captureStartup() {
  if (MISSION.toLowerCase() === 'blackout') {
    const why = 'Blackout plays its own Anlaufsteuerung: the probe plays in a Systemcheck run';
    skip('startup (probe)', why);
    return;
  }
  const pages = [];
  const from = Date.now();
  try {
    const host = await probePlayer('startup', 'Anna', true);
    pages.push(host);
    const room = { drill: 'startup', file: STARTUP_FILE, mission: STARTUP_MISSION };
    const code = await openProbeRoom(host, { ...room, seed: STARTUP_PLAN.seed });
    const guest = await probePlayer('startup', 'Ben', true);
    pages.push(guest);
    await joinProbeRoom(guest, code);
    const audience = await probePlayer('startup', 'Zuschauer');
    pages.push(audience);
    await audience.page.goto(paged(BASE));
    await typeName(audience.page, audience.name);
    await byCode(audience.page, code, true);
    await startRun(host, guest);
    // Past the briefing's countdown, as in the walkthrough.
    await sleep(Math.max(0, host.seen.view.startedAt + 4200 - Date.now()));
    const [a, b] = probeSeats([host, guest]);
    await manStartup(b, 'b', 'board');
    await manStartup(a, 'a', 'terminal');
    await playStartup({ a, b, audience });
  } catch (err) {
    console.log(`startup            !! ${firstLine(err)}`);
    fail(`startup: ${firstLine(err)}`);
  } finally {
    for (const { context } of pages) {
      await context.close();
    }
    const api = await request.newContext({ baseURL: BASE });
    const gone = await api.delete(`/missions/custom/${STARTUP_MISSION.id}`).catch(() => null);
    const status = gone?.status() ?? 'none';
    console.log(`startup            ${STARTUP_MISSION.id} deleted again: ${status}`);
    console.log(`startup            the drill took ${seconds(Date.now() - from)}`);
    await api.dispose();
  }
}

/** Holds the keys towards (tx, ty) as long as the avatar takes to walk there in a line. */
async function walkStraight(player, tx, ty) {
  const at = whereIs(player.seen);
  const dx = tx - at.x;
  const dy = ty - at.y;
  const keys = [
    ...(Math.abs(dx) >= STEP_TOLERANCE ? [dx > 0 ? 'd' : 'a'] : []),
    ...(Math.abs(dy) >= STEP_TOLERANCE ? [dy > 0 ? 's' : 'w'] : []),
  ];
  for (const key of keys) await player.page.keyboard.down(key);
  await sleep((Math.hypot(dx, dy) / SPEED) * 1000);
  for (const key of keys) await player.page.keyboard.up(key);
}

/** Walks `player` onto `tile` and stops in its middle; false where no open way leads there. */
async function standOn(player, tile) {
  return (
    (await walkNear(player.page, player.seen, tile)) &&
    (await stepTo(player.page, player.seen, tile.x + 0.5, tile.y + 0.5))
  );
}

// --- Blackout to the won card: past the drones, through the emergencies ------

/**
 * Blackout on its pinned seed as core's test/blackoutPlan.ts plays it
 * through the reducer: who starts where, where the sources lie, and every
 * station's answer. Node cannot load core's TypeScript, so the plan is
 * carried; the walkthrough checks each instance in the browser against it
 * before it plays the answer, and fails naming the seed where one differs.
 */
const BLACKOUT_PLANS = JSON.parse(
  readFileSync(fileURLToPath(new URL('fixtures/blackout-plan.json', import.meta.url)), 'utf8'),
);
/**
 * The plan of this run's seed: one of the three the file carries, a seed for each station
 * Blackout's Wechselplatz can have — the pinned one's, the Signalkette's, for any other seed,
 * which the walkthrough then does not play out (`playPinnedOut`).
 */
const BLACKOUT_PLAN =
  BLACKOUT_PLANS.runs.find((run) => run.seed === SEED) ??
  BLACKOUT_PLANS.runs.find((run) => run.seed === BLACKOUT_PLANS.pinned);

/** How long a walk past the drones waits for a gap before it runs anyway, in ms. */
const SNEAK_GIVE_UP_MS = 45_000;
/** How soon after a look the avatar sets off at the latest, in s: the keys' way to the page. */
const REACTION_S = 0.05;
/** How long a run stands at a haven before it looks again, in s. */
const SETTLE_S = 0.3;
/** How far a walker caught out in the open looks round for a haven to run to, in tiles. */
const REFUGE_TILES = 8;
/** How far short of a turn a run lets go of its key, in ms of running: inside STEP_TOLERANCE. */
const RUN_SHORT_MS = 30;
/** How long a run waits once it lets go, for the avatar to report where it stopped, in ms. */
const REPORT_MS = 100;

/** The doors shut on `map`, by tile key. */
const shutOn = (map) => new Set(map.doors.filter((d) => !d.open).map((d) => `${d.x},${d.y}`));

/** The tiles of `map`'s camera plates, by key: a walk past the patrols steps round them. */
const cameraPlates = (map) =>
  new Set(map.plates.filter((p) => p.freezesDrone).map((p) => `${p.x},${p.y}`));

/**
 * Every drone awake on `seen`'s stream as patrol.mjs takes it — its beat
 * from Blackout's file — and how old that look is, in s. A drone held still
 * by its plate flies on in the forecast: the plate may be let go any moment.
 */
function dronesOn(seen) {
  const drones = Object.entries(seen.drones ?? {}).flatMap(([id, at]) => {
    const def = BLACKOUT.map.drones.find((d) => d.id === id);
    if (def === undefined) {
      return [];
    }
    const beat = { waypoints: def.waypoints, speed: def.speed ?? 1.5 };
    return [{ id, beat, range: at.range, halfAngleDeg: at.halfAngleDeg, at }];
  });
  return { drones, age: (Date.now() - (seen.dronesAt ?? Date.now())) / 1000 };
}

/** The havens worked out so far, by the doors shut and the drones awake that decide them. */
const havensBy = new Map();

/** The havens of `sight` from `drones` (patrol.mjs `havens`), worked out once for each state. */
function havensOn(drones, sight) {
  const key = `${[...sight.shut].sort().join(';')}|${drones.map((d) => d.id).sort().join(',')}`;
  if (!havensBy.has(key)) {
    havensBy.set(key, havens(drones, sight));
  }
  return havensBy.get(key);
}

/**
 * How the runs went against the pace patrol.mjs RUN allows, for the log's
 * line at the end: how many ran outside it and by how much at most, and the
 * least and most a stop took beyond the running, in s.
 */
const running = { runs: 0, outside: 0, worstS: 0, stopS: [Infinity, 0] };

/** Holds a run of `path` that took `ms` against the fastest and the slowest RUN allows. */
function timeRun(path, ms) {
  const fast = arrivals(path, RUN.tile[0], RUN.corner[0]).at(-1);
  const slow = arrivals(path, RUN.tile[1], RUN.corner[1]).at(-1) + RUN.corner[1];
  const took = ms / 1000;
  const stop = (took - (path.length - 1) / SPEED) / cornersOf(path).length;
  running.runs += 1;
  running.stopS = [Math.min(running.stopS[0], stop), Math.max(running.stopS[1], stop)];
  if (took < fast || took > slow) {
    running.outside += 1;
    running.worstS = Math.max(running.worstS, took < fast ? fast - took : took - slow);
  }
}

/**
 * Runs `player` along `path` as a player runs: the key held down along each
 * straight, then stepped onto the turn — and the end — exactly; patrol.mjs
 * RUN times it so, and each run is held against it (`timeRun`). Stops at the
 * turn where an emergency came meanwhile — the drones flew on through it —
 * for the walk to look again. False where it stopped short.
 */
async function runPath(player, path) {
  const started = Date.now();
  const emergencyCount = () => emergencies.weathered + emergencies.missed;
  const before = emergencyCount();
  for (const i of cornersOf(path)) {
    const at = whereIs(player.seen);
    const [tx, ty] = [path[i].x + 0.5, path[i].y + 0.5];
    const dx = tx - at.x;
    const dy = ty - at.y;
    const key = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 'd' : 'a') : dy > 0 ? 's' : 'w';
    const ms = (Math.hypot(dx, dy) / SPEED) * 1000 - RUN_SHORT_MS;
    if (ms > 0) {
      await player.page.keyboard.down(key);
      await sleep(ms);
      await player.page.keyboard.up(key);
      walking.ms.set(player.page, (walking.ms.get(player.page) ?? 0) + ms);
      await sleep(REPORT_MS);
    }
    if (!(await stepTo(player.page, player.seen, tx, ty)) || emergencyCount() !== before) {
      return false;
    }
  }
  timeRun(path, Date.now() - started);
  return true;
}

/**
 * The way from `here` to the nearest haven within REFUGE_TILES that `unseen`
 * lets a walker run, else to a tile beside it where it may stand a moment
 * unseen; null for neither.
 */
function refugeFrom(map, here, safe, unseen) {
  const ways = [...safe]
    .map((key) => key.split(',').map(Number))
    .filter(([x, y]) => Math.abs(x - here.x) + Math.abs(y - here.y) <= REFUGE_TILES)
    .map(([x, y]) => route(map, here, { x, y }))
    .filter((way) => way !== null && way.length - 1 <= REFUGE_TILES * 2)
    .sort((a, b) => a.length - b.length);
  const aside = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ]
    .map(([dx, dy]) => route(map, here, { x: here.x + dx, y: here.y + dy }))
    .filter((way) => way !== null && way.length === 2);
  return ways.find((way) => unseen(way, SETTLE_S)) ?? aside.find((way) => unseen(way, 1.5)) ?? null;
}

/**
 * What `player` runs next on its way along `path` past the drones: the
 * stretch to the next haven (patrol.mjs `stretchOf`) once no drone's flight,
 * foretold from the stream, would spot it on the way — nor at the end of
 * `path` for `hold` s; or, caught out in the open with that stretch watched,
 * the way to a haven it can reach unseen (`refugeFrom`); null to wait where
 * it is. `late`, it runs the stretch whatever the drones do; `behind` is how far behind its
 * slowest pace the avatar may fall and stay unseen, in s (patrol.mjs LATE_STEPS).
 */
function nextRun(player, map, path, hold, { late, behind }) {
  const sight = { tiles: map.tiles, shut: shutOn(map) };
  const { drones, age } = dronesOn(player.seen);
  const safe = havensOn(drones, sight);
  const stretch = stretchOf(path, safe);
  if (late) {
    return stretch;
  }
  const unseen = (way, stand) => {
    const run = arrivals(way, RUN.tile[1], RUN.corner[1]).at(-1) + RUN.corner[1];
    const delay = age + REACTION_S;
    const flying = flights(drones, delay + behind + run + stand + 0.5);
    return spottedOn(way, flying, sight, { delay, hold: stand, late: behind }) === null;
  };
  const arrives = stretch.length === path.length;
  if (unseen(stretch, arrives ? hold : SETTLE_S)) {
    return stretch;
  }
  const [here] = path;
  return safe.has(`${here.x},${here.y}`) ? null : refugeFrom(map, here, safe, unseen);
}

/** What the walks past the drones came to, for the log's line at the end. */
const sneaking = { walks: 0, waitedMs: 0, ranAnyway: 0, tightest: LATE_S };

/**
 * Whether a walk that has just found no gap where it stands would wait for one a second wide
 * in vain: the patrols, foretold over STEP_WAIT_S, bring none to the stretch ahead (patrol.mjs
 * `gapWithin`) — the escape's way through the Süd-Flur never has one. The walk then asks 0.7 s
 * from the start (`allowanceAt`).
 */
function secondVain(player, map, path, hold) {
  const sight = { tiles: map.tiles, shut: shutOn(map) };
  const { drones, age } = dronesOn(player.seen);
  const stretch = stretchOf(path, havensOn(drones, sight));
  const stand = stretch.length === path.length ? hold : SETTLE_S;
  const run = arrivals(stretch, RUN.tile[1], RUN.corner[1]).at(-1) + RUN.corner[1];
  const delay = age + REACTION_S;
  const flying = flights(drones, delay + STEP_WAIT_S + LATE_S + run + stand + 0.5);
  const gap = { delay, hold: stand, within: STEP_WAIT_S, late: LATE_S };
  return !gapWithin(stretch, flying, sight, gap);
}

/**
 * A walk that finds no gap where it stands waits a look's while: `waited` on by that, and at
 * its first moment whether a second is vain there (`secondVain`).
 */
async function waitOn(player, map, path, hold, waited) {
  const vain = waited.ms === 0 ? secondVain(player, map, path, hold) : waited.vain;
  await sleep(LOOK_EVERY_S * 1000);
  sneaking.waitedMs += LOOK_EVERY_S * 1000;
  return { ms: waited.ms + LOOK_EVERY_S * 1000, vain };
}

/** `player`'s map; throws, saying how the run stands, where its view has none. */
function mapOf(player) {
  const view = player.seen.view;
  if (view?.map == null) {
    const alarms = view?.alarms?.count ?? '?';
    throw new Error(
      `${player.name} has no map to walk on: the run is ${view?.phase}, ${alarms} alarm(s)`,
    );
  }
  return view.map;
}

/**
 * `player` walks onto `target` past the awake drones, as a crew times its
 * run past a patrol: from haven to haven — the tiles no drone ever looks at
 * — each stretch run in one go once no drone would spot it on the way, nor
 * at `target` for `hold` s once there (`nextRun`), round the camera plates.
 * An emergency is weathered first. After SNEAK_GIVE_UP_MS without a gap it
 * runs anyway, and the log says so. Throws where no open way leads there.
 */
async function sneakTo(player, target, hold = 1.2) {
  const since = Date.now();
  let late = false;
  // How long it has waited where it stands for a gap, ms, and whether a second is vain there:
  // the allowance steps down with it (patrol.mjs `allowanceAt`).
  let waited = { ms: 0, vain: false };
  sneaking.walks += 1;
  for (;;) {
    await weather();
    const from = tileOf(player.seen);
    if (from.x === target.x && from.y === target.y) {
      await stepTo(player.page, player.seen, target.x + 0.5, target.y + 0.5);
      return;
    }
    const path = await wayThere(player.seen, target, cameraPlates(mapOf(player)));
    if (path === null) {
      throw new Error(
        `${player.name} found no way from ${from.x},${from.y} to ${target.x},${target.y} — ` +
          doorsSaid(player.seen),
      );
    }
    const map = mapOf(player);
    if (!late && Date.now() - since > SNEAK_GIVE_UP_MS) {
      late = true;
      sneaking.ranAnyway += 1;
      console.log(
        `sneak              !! ${player.name} found no gap in the patrols to ` +
          `${target.x},${target.y}`,
      );
    }
    const behind = allowanceAt(waited.ms / 1000, waited.vain);
    const run = nextRun(player, map, path, hold, { late, behind });
    if (run === null) {
      waited = await waitOn(player, map, path, hold, waited);
      continue;
    }
    sneaking.tightest = Math.min(sneaking.tightest, late ? 0 : behind);
    waited = { ms: 0, vain: false };
    await runPath(player, run);
  }
}

/**
 * Before a step that leaves `player` out in the open where it stands once
 * done — a station solved stops hiding whoever works it: waits until no
 * drone's flight, foretold from the stream, will look there for the next
 * `seconds`. After SNEAK_GIVE_UP_MS it goes on anyway, and the log says so.
 */
async function clearOfDrones(player, seconds) {
  const since = Date.now();
  for (;;) {
    const map = mapOf(player);
    const sight = { tiles: map.tiles, shut: shutOn(map) };
    const { drones, age } = dronesOn(player.seen);
    const flying = flights(drones, age + LATE_S + seconds + RUN.corner[1] + 0.5);
    const here = [tileOf(player.seen)];
    if (spottedOn(here, flying, sight, { delay: age, hold: seconds }) === null) {
      return;
    }
    if (Date.now() - since > SNEAK_GIVE_UP_MS) {
      console.log(`sneak              !! no moment ${player.name}'s spot stays out of sight`);
      return;
    }
    await sleep(60);
    sneaking.waitedMs += 60;
  }
}

/** The run report's line for a drone's sighting (core actions.ts DRONE_ALARM). */
const DRONE_SIGHTING = 'Von einer Drohne erfasst';

/** The drone sightings of the walkthrough, for the log's line at the end. */
const sightings = { count: 0 };

/** Where `seen`'s drones fly and look, for the log. */
function dronesSaid(seen) {
  const drones = Object.entries(seen.drones ?? {}).map(
    ([id, d]) =>
      `${id} at ${d.x.toFixed(1)},${d.y.toFixed(1)} looking ` +
      `${Math.round((d.facing * 180) / Math.PI)}°${d.frozen ? ' (held)' : ''}`,
  );
  return drones.join(', ') || 'no drone awake';
}

/**
 * Logs each drone sighting the moment the first of `crew` hears of it: how
 * long after the blackout, where each of the crew stood and where each drone
 * flew. Returns the function that stops listening.
 */
function watchSightings(crew) {
  const [first] = crew;
  const keyOf = (event) => `${event.at}|${event.kind}|${event.label}`;
  const heard = new Set(first.seen.view.events.map(keyOf));
  const timer = setInterval(() => {
    const view = first.seen.view;
    for (const event of view?.events ?? []) {
      if (heard.has(keyOf(event))) {
        continue;
      }
      heard.add(keyOf(event));
      if (event.kind === 'penalty' && event.label === DRONE_SIGHTING) {
        sightings.count += 1;
        const where = crew.map((p) => {
          const at = whereIs(p.seen);
          return `${p.name} at ${at.x.toFixed(1)},${at.y.toFixed(1)}`;
        });
        console.log(
          `sighting           !! ${seconds(event.at - view.lights.outAt)} after the blackout: ` +
            `${where.join(', ')}; ${dronesSaid(first.seen)}`,
        );
      }
    }
  }, 50);
  return () => clearInterval(timer);
}

/**
 * The crew whose pages weather a relay emergency together: filled while
 * Blackout is played through, empty elsewhere — then `weather` does nothing.
 */
const relayCrew = [];

/** Whether `seen`'s view has an emergency on. */
const emergencyOn = (seen) => seen.view?.map?.sabotage != null;

/** A control's name as a pattern that matches it whole. */
const wholeName = (name) => new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`);

/**
 * `owner` carries out the instruction `holder` reads out, on the relay
 * console the emergency put up on owner's page — a switch thrown, a dial
 * set, a button pressed — and waits for holder's instruction to move on.
 * False where the console does not show the control yet.
 */
async function carryOut(owner, holder, order) {
  const card = owner.page
    .locator('.relay-modal .relay-control')
    .filter({ has: owner.page.locator('.relay-name', { hasText: wholeName(order.control) }) });
  if ((await card.count()) === 0) {
    return false;
  }
  const before = JSON.stringify(order);
  if (typeof order.value === 'boolean') {
    const toggle = card.locator('.relay-switch');
    if ((await toggle.getAttribute('aria-pressed')) !== String(order.value)) {
      await toggle.click({ timeout: 2000 });
    }
  } else if (typeof order.value === 'number') {
    await card.locator('.relay-dial button', { hasText: wholeName(String(order.value)) }).click();
  } else {
    await card.locator('.relay-press').click({ timeout: 2000 });
  }
  const moved = () =>
    JSON.stringify(holder.seen.view.map?.sabotage?.relay?.instruction ?? null) !== before;
  await until(moved, 2000);
  return true;
}

/**
 * Whether a relay emergency's phone shot is taken (device-phone-relay.png): Blackout's crew's;
 * the Paketfilter drill's crew, at the relay meanwhile, takes none.
 */
let relayPhoneShots = true;

/** device-phone-relay.png of each of `relayCrew` whose relay console is up, where it is taken. */
async function relayPhones() {
  if (!relayPhoneShots) {
    return;
  }
  for (const player of relayCrew) {
    if (await player.page.locator('.relay-modal').isVisible()) {
      await inGroup('devices', () => captureDevicePhone(player, 'relay'));
    }
  }
}

/** The emergencies the walkthrough weathered, for the log's line at the end. */
const emergencies = { weathered: 0, missed: 0 };

/** The run report's lines for how an emergency ended (core actions.ts EMERGENCY_*). */
const EMERGENCY_CLEARED = 'Notfall behoben';
const EMERGENCY_MISSED = 'Notfall nicht rechtzeitig behoben';

/**
 * How the newest emergency on `seen`'s run report ended: the first line
 * after its start that clears or misses it — a sighting or a radio line may
 * follow it at once — or undefined while none has.
 */
function emergencyEnd(seen) {
  const events = seen.view.events;
  const start = events.findLastIndex(
    (e) => e.kind === 'sabotage' && e.label !== EMERGENCY_CLEARED,
  );
  return events
    .slice(start + 1)
    .find((e) => e.label === EMERGENCY_CLEARED || e.label === EMERGENCY_MISSED);
}

/**
 * A relay emergency weathered from both pages: each player's instruction is
 * carried out at the console of the player it names, round after round,
 * until it is over, the relay device's phone shot taken on the way (`relayPhones`). Nothing
 * while none is on, or where no crew is at the relay. Logs how it went.
 */
async function weather() {
  if (relayCrew.length === 0 || !relayCrew.some((p) => emergencyOn(p.seen))) {
    return;
  }
  const from = Date.now();
  const label = relayCrew.find((p) => emergencyOn(p.seen))?.seen.view.map.sabotage.label;
  await relayPhones();
  while (relayCrew.some((p) => emergencyOn(p.seen)) && Date.now() - from < 70_000) {
    let acted = false;
    for (const holder of relayCrew) {
      const order = holder.seen.view.map?.sabotage?.relay?.instruction ?? null;
      const owner = relayCrew.find((p) => p.seen.view.you.name === order?.playerName);
      if (order !== null && owner !== undefined) {
        acted = (await carryOut(owner, holder, order)) || acted;
      }
    }
    if (!acted) {
      await sleep(100);
    }
  }
  const end = emergencyEnd(relayCrew[0].seen);
  const cleared = end?.label === EMERGENCY_CLEARED;
  emergencies[cleared ? 'weathered' : 'missed'] += 1;
  console.log(
    `emergency          "${label}" at both relay consoles for ${seconds(Date.now() - from)}: ` +
      (cleared ? 'cleared' : `!! ${end?.label ?? 'no word of it'}`),
  );
  if (!cleared) {
    fail(`emergency "${label}" was not cleared at the relay consoles`);
  }
}

/**
 * Seconds until the next emergency of Blackout's schedule, as its file has
 * it: once its `afterSolved` stations are done and until the last one is,
 * the first `firstAfterSec` after the lights went out, then every
 * `everySec`; Infinity while none can come, or one is on.
 */
function nextEmergencyIn(seen, sabotage = BLACKOUT.map.sabotage) {
  const view = seen.view;
  const solved = view.currentPuzzleIndex;
  if (emergencyOn(seen) || solved < sabotage.afterSolved || solved >= view.puzzleCount) {
    return Infinity;
  }
  const since = (Date.now() - view.lights.outAt) / 1000;
  const first = sabotage.firstAfterSec;
  const every = sabotage.everySec;
  const next = since < first ? first : Math.ceil((since - first) / every) * every + first;
  return next - since;
}

/**
 * Whether this run plays its mission with no capture group beside the run itself
 * (SHOTS_ONLY=run): the capture-free measure of a mission's length (backlog N-6).
 */
const CAPTURE_FREE = PLAN.on.size === 1 && PLAN.on.has('run');

/**
 * Before a step of about `seconds` that an emergency must not cut short —
 * `bare` s in a capture-free run, whose step takes none of its shots —
 * where the next one is due before it would be done, wait for it and
 * weather it first. The bare lengths are some three times the longest such
 * a step took (19.11.2026: Serverraum 5.2 s, Signalkette 5.0, Notstromkasten
 * 3.6, reactor 2.4, Funkpult 1.5): a capture-free run no longer stands idle
 * for an emergency it would be done before.
 */
async function clearOfEmergencies(player, seconds, bare = seconds) {
  const due = nextEmergencyIn(player.seen);
  if (due > (CAPTURE_FREE ? bare : seconds)) {
    return;
  }
  console.log(`emergency          due in ${due.toFixed(1)} s: waited for it before the next step`);
  await until(() => emergencyOn(player.seen), (due + 6) * 1000);
  await weather();
}

/**
 * The drones a spot to work `player`'s station at hand from has to keep clear of, as
 * patrol.mjs takes them: those awake now and those its solve wakes — solved, a station hides
 * nobody, and its crew still stands there a moment — at Blackout's own reach and pace.
 */
function patrolsAround(player) {
  const index = player.seen.view.currentPuzzleIndex;
  return BLACKOUT.map.drones
    .filter((drone) => drone.activeAfterSolved <= index + 1)
    .map((drone) => ({
      id: drone.id,
      beat: { waypoints: drone.waypoints, speed: drone.speed ?? 1.5 },
      range: drone.range ?? 4.5,
      halfAngleDeg: drone.halfAngleDeg ?? 30,
    }));
}

/**
 * Where `player` stands to work or read at `target` — a station's console, the place the plan
 * lays a source — on the map as its page shows it: a free tile beside it, or the tile itself,
 * where the server counts it there; of those, one no drone ever looks at (`patrolsAround`,
 * patrol.mjs `havens`) where the room has one — a station hides whoever works it only once its
 * panel is open — then one beside the target rather than on it, then the nearest to `player`.
 * Never a camera plate: it would hold a drone still. Throws where no tile is free.
 */
function workSpot(player, target) {
  const map = mapOf(player);
  const solid = furniture(map);
  const plates = cameraPlates(map);
  const free = ({ x, y }) =>
    map.tiles[y]?.[x] === '.' && !solid.has(`${x},${y}`) && !plates.has(`${x},${y}`);
  const safe = havensOn(patrolsAround(player), { tiles: map.tiles, shut: shutOn(map) });
  const here = tileOf(player.seen) ?? target;
  const rank = (tile) => [
    safe.has(`${tile.x},${tile.y}`) ? 0 : 1,
    tile.x === target.x && tile.y === target.y ? 1 : 0,
    Math.abs(tile.x - here.x) + Math.abs(tile.y - here.y),
  ];
  const order = (a, b) => {
    const [first, second] = [rank(a), rank(b)];
    const i = first.findIndex((value, k) => value !== second[k]);
    return i < 0 ? 0 : first[i] - second[i];
  };
  const [spot] = [...NEIGHBOURS, [0, 0]]
    .map(([dx, dy]) => ({ x: target.x + dx, y: target.y + dy }))
    .filter(free)
    .sort(order);
  if (spot === undefined) {
    throw new Error(`no free tile to stand on by ${target.x},${target.y}`);
  }
  return spot;
}

/** Where `player` stands at the armed station's console `side` ('a', 'b', or null for one). */
const atConsole = (player, side) => workSpot(player, armedAt(player, side));

/**
 * Blackout's source of `kind` and where the pinned seed lays it: the crew
 * comes across it only once somebody is near, so the plan says where.
 */
function pinnedSource(kind) {
  const source = BLACKOUT.map.manuals.find((m) => m.kind === kind);
  const at = source === undefined ? undefined : BLACKOUT_PLAN.places[source.id];
  if (source === undefined || at === undefined) {
    throw new Error(`Blackout has no ${kind}, or its plan lays none`);
  }
  return { id: source.id, label: source.label, ...at };
}

/** Once `player` has come near, the crew knows of `source`, where the plan lays it. */
async function foundWherePinned(player, source) {
  const shown = () => player.seen.view.map.manuals.find((m) => m.id === source.id && m.known);
  await until(() => shown() !== undefined, 3000);
  const found = shown();
  if (found?.x !== source.x || found.y !== source.y) {
    const shown = found === undefined ? 'nowhere in sight' : `at ${found.x},${found.y}`;
    differs(source.label, shown, `at ${source.x},${source.y}`);
  }
}

/** Fails the walkthrough where an instance differs from what Blackout's pinned plan holds. */
function differs(what, shown, pinned) {
  throw new Error(
    `Blackout seed ${SEED} no longer deals the pinned ${what}: ${shown} instead of ${pinned} — ` +
      'regenerate tools/fixtures/blackout-plan.json from core test/blackoutPlan.ts',
  );
}

/** The armed station's spot at console `side` ('a', 'b'), or its only one (null). */
function armedAt(player, side) {
  const spots = player.seen.view.map.stations.filter((s) => s.status === 'armed');
  const spot = spots.find((s) => (s.console ?? null) === side);
  if (spot === undefined) {
    throw new Error(`no armed station${side === null ? '' : ` with a console ${side}`}`);
  }
  return spot;
}

/**
 * `player` opens the armed station's panel with E at its console `side` ('a', 'b', or null for
 * its only one); throws where none comes.
 */
async function openPanel(player, side) {
  const spot = armedAt(player, side);
  const modal = player.page.locator('.station-modal');
  if (!(await interactUntil(player, modal, consoleTarget(spot)))) {
    const at = `${player.name} stands at "${spot.title}"`;
    throw new Error(`${at}, but no .station-modal after ${TRIES}`);
  }
  await sleep(300); // past its fade-in
}

/** Whether the station `index` is solved on `player`'s view. */
const solvedPast = (player, index) => player.seen.view.currentPuzzleIndex > index;

/**
 * The meter at console B reads every wire still whole that it has no reading
 * of this round — once its page has heard of the cut before, which `box`'s
 * page shows first — and the readings have to be the plan's for this round.
 */
async function measureRound(meter, box, round, r) {
  const left = (player) => player.seen.view.puzzle?.liveLeft;
  const since = Date.now();
  if (!(await until(() => left(meter) === left(box), CATCH_UP_MS))) {
    throw new Error(
      `${meter.name}'s meter shows ${left(meter)} live wire(s) after ${seconds(CATCH_UP_MS)}, ` +
        `${box.name}'s box ${left(box)}`,
    );
  }
  const waited = Date.now() - since;
  if (waited >= 100) {
    console.log(
      `circuit            ${meter.name}'s meter caught up with the cut after ${waited} ms`,
    );
  }
  const wires = meter.seen.view.puzzle?.readings ?? [];
  for (const [i, pinned] of round.readings.entries()) {
    if (pinned !== null && wires[i] == null) {
      await meter.page.locator(`.station-modal .circuit-probe[data-index="${i}"]`).click();
      await until(() => meter.seen.view.puzzle?.readings?.[i] != null, 3000);
      await sleep(120);
    }
  }
  const read = JSON.stringify(meter.seen.view.puzzle?.readings ?? null);
  if (read !== JSON.stringify(round.readings)) {
    differs(`readings of round ${r + 1}`, read, JSON.stringify(round.readings));
  }
}

/**
 * The open fuse box's wires from the top and the Laborkennung's serial, as the box's and the
 * meter's views show them; fails naming the seed where either is not what the plan pins.
 */
function pinnedBox(box, meter) {
  const pin = BLACKOUT_PLAN.notstrom;
  const wires = (box.seen.view.puzzle?.wires ?? []).map((wire) => wire.colour).join(', ');
  if (wires !== pin.wires.join(', ')) {
    differs('fuse box', wires, pin.wires.join(', '));
  }
  const serial = box.seen.view.edgework?.serial ?? meter.seen.view.edgework?.serial;
  if (serial !== BLACKOUT_PLAN.serial) {
    differs('Laborkennung', serial, BLACKOUT_PLAN.serial);
  }
  return { wires, serial };
}

/**
 * The open Notstrom-Kasten worked as the pinned seed wires it: the meter at console B reads
 * every wire still live and the box at console A cuts the one the rules name — round after
 * round, the readings and the cuts the plan pins — until it solves. Fails naming the seed where
 * the box's wires, the serial or a round's readings differ.
 */
async function cutAsPinned(box, meter) {
  const pin = BLACKOUT_PLAN.notstrom;
  const index = box.seen.view.currentPuzzleIndex;
  const { wires, serial } = pinnedBox(box, meter);
  for (const [r, round] of pin.rounds.entries()) {
    await measureRound(meter, box, round, r);
    const cut = box.page.locator(`.station-modal .circuit-board [data-index="${round.cut}"]`);
    await cut.click({ timeout: 3000 });
    const done = () => solvedPast(box, index) || box.seen.view.puzzle?.wires?.[round.cut]?.cut;
    if (!(await until(done, 3000))) {
      throw new Error(`${box.name} cut wire ${round.cut + 1} of round ${r + 1}, but it held`);
    }
  }
  if (!(await until(() => solvedPast(box, index), 5000))) {
    throw new Error('every pinned wire is cut, but the Notstrom-Kasten did not solve');
  }
  console.log(
    `notstrom           ${meter.name} measured, ${box.name} cut wires ` +
      `${pin.rounds.map((round) => round.cut + 1).join(', ')} of ${wires} (serial ` +
      `${serial}, seed ${SEED}): solved`,
  );
}

/**
 * The Serverraum's rules in its locker: `reader` searches it with E, reads
 * them (servers-manual.png) — `watcher`'s window showing them reading it
 * (pose-reading.png) — and puts them down again. Throws where it cannot.
 */
async function readLocker(reader, locker, watcher) {
  const target = sourceTarget(locker);
  const opened = () => reader.seen.view.map.manuals.some((m) => m.id === locker.id && m.opened);
  if (!(await pressUntil(reader, target, 'the open locker', opened))) {
    throw new Error(`${reader.name} pressed E at the ${locker.label}, but it stayed shut`);
  }
  const overlay = reader.page.locator('.reading-modal');
  if (!(await interactUntil(reader, overlay, target))) {
    throw new Error(`${reader.name} searched the ${locker.label}, but no .reading-modal opened`);
  }
  await sleep(500); // past the page's fade-in
  await inGroup('devices', () => capture(reader.page, 'servers-manual.png'));
  await inGroup('graphics', () => capturePose(watcher, reader, 'reading', 'pose-reading.png'));
  await inGroup('devices', async () => {
    const where = (await textOf(overlay.locator('.book-where, .terminal-status'))) ?? 'one sheet';
    console.log(`servers-manual.png ${reader.name} at the ${locker.label}: ${where}`);
  });
  await reader.page.keyboard.press('Escape');
  await overlay.waitFor({ state: 'hidden', timeout: 3000 });
}

/**
 * The Serverraum on the pinned seed: the host walks past the patrol to the
 * terminal, the guest to the locker; it searches it and reads the rules
 * (servers-manual.png). Clear of the next emergency the guest takes the rack
 * — out in the open until the panels are up — and both open their panels at
 * once (servers-a.png, servers-b.png), the terminal has to open on the plan's
 * table, and the plan's moves are played at both consoles (`playServers`), the
 * first command typed at the prompt (terminal-typing.png, `typeCommand`) —
 * at a moment no drone will look at the rack for a while: solved, the
 * station hides nobody, and the guest stands there until the next walk. An
 * emergency that drops the station anyway is weathered, and it is opened and
 * played again.
 */
async function playServerraum(host, guest) {
  const locker = pinnedSource('locker');
  await sneakTo(host, atConsole(host, 'a'));
  await inGroup('graphics', () => captureRackLeds(host));
  await sneakTo(guest, workSpot(guest, locker));
  await foundWherePinned(guest, locker);
  await readLocker(guest, locker, host);
  await clearOfEmergencies(host, 55, 15);
  await sneakTo(guest, atConsole(guest, 'b'), 3);
  const crew = { terminal: host, rack: guest };
  const role = (player) => player.seen.view.puzzle?.role ?? null;
  const { moves } = BLACKOUT_PLAN.subsysteme;
  await pastEmergencies(async () => {
    await openPanel(host, 'a');
    await openPanel(guest, 'b');
    if (!(await until(() => role(host) === 'terminal' && role(guest) === 'rack', 3000))) {
      throw new Error(`the Serverraum's panels say ${role(host)} and ${role(guest)}`);
    }
    // After an emergency the station is back with what was done at it: a second try reads
    // from the terminal's log how far the plan has come (planleft.mjs) and goes on with the
    // rest — the table and its shots are the untouched station's.
    const taken = movesTaken(moves, host.seen.view.puzzle?.log ?? []);
    if (taken === 0) {
      const rows = host.seen.view.puzzle?.rows ?? null;
      await inGroup('devices', () => captureServersConsoles(crew));
      await inGroup('devices', () => captureDevicePhone(guest, stationSlug(guest)));
      if (JSON.stringify(rows) !== JSON.stringify(BLACKOUT_PLAN.subsysteme.rows)) {
        differs('terminal table', tableSaid(rows), tableSaid(BLACKOUT_PLAN.subsysteme.rows));
      }
    }
    await clearOfDrones(guest, 9);
    const shot = taken === 0 ? 'terminal-typing.png' : null;
    await playServers(crew, moves.slice(taken), shot);
  });
}

/**
 * A step of a station that an emergency may cut short: run once more after the
 * emergency is weathered — the station is back on its consoles with what was done at it
 * (core state.ts `resting`), so a step takes it up from where it stands.
 * Throws what the second try throws, or the first where no emergency came.
 */
async function pastEmergencies(step) {
  const sabotages = (p) => p.seen.view.events.filter((e) => e.kind === 'sabotage').length;
  const before = sabotages(relayCrew[0]);
  try {
    await step();
  } catch (err) {
    if (sabotages(relayCrew[0]) === before && !relayCrew.some((p) => emergencyOn(p.seen))) {
      throw err;
    }
    console.log(`emergency          cut a station short (${firstLine(err)}): once more after it`);
    await weather();
    await step();
  }
}

/** E at a loose part or a drop-off where `player` stands, until `done` holds; throws otherwise. */
async function handle(player, what, done) {
  for (let i = 0; i < 3 && !done(); i++) {
    await player.page.keyboard.press('e');
    await until(done, 1500);
  }
  if (!done()) {
    throw new Error(`${player.name} pressed E for ${what}, but nothing happened`);
  }
}

/**
 * The settings, as a player opens them: in a room the gear opens the room's menu and its
 * „Einstellungen" the settings over it; off any room the gear opens them at once. They open on
 * the tab opened last; `tab` („ton", „bild", „steuerung", „zugang", „konto") picks one.
 */
async function openSettings(page, tab = null) {
  const card = page.locator('.settings-card');
  const item = page.locator('.pause-menu [data-item="settings"]');
  await page.locator('.settings-toggle').click();
  await card.or(item).first().waitFor({ timeout: 3000 });
  if (await item.isVisible()) {
    await item.click();
    await card.waitFor({ timeout: 3000 });
  }
  if (tab !== null) {
    await page.locator(`.settings-tab[data-tab="${tab}"]`).click();
    await page.locator(`.settings-tab--on[data-tab="${tab}"]`).waitFor({ timeout: 2000 });
  }
}

/**
 * Esc puts the settings away, and once more the room's menu they were opened from; whether
 * both went within 2 s.
 */
async function closeSettings(page) {
  await page.keyboard.press('Escape');
  const card = page.locator('.settings-card');
  const gone = await settled(card.waitFor({ state: 'hidden', timeout: 2000 }));
  const menu = page.locator('.pause-menu');
  if (!(await menu.isVisible())) {
    return gone;
  }
  await page.keyboard.press('Escape');
  return gone && (await settled(menu.waitFor({ state: 'hidden', timeout: 2000 })));
}

/**
 * Picks the text size reading `label` („Klein", „Normal", „Groß") in the settings' „Bild", then
 * Esc.
 */
async function chooseTextSize(page, label) {
  await openSettings(page, 'bild');
  const sizes = page.locator('.settings-options[aria-label="Textgröße"]');
  await sizes.waitFor({ timeout: 3000 });
  await sizes.locator('.settings-option', { hasText: label }).click();
  await closeSettings(page);
}

/** How the open book shows its Morsetafel: the page it stands on, its rows, the table facing it. */
function morseOnShow() {
  const pages = [...document.querySelectorAll('.reading-modal .book-pages > .book-leaves > .page')];
  const headed = (page, first) =>
    [...page.querySelectorAll('.manual-table table')].find(
      (table) => table.querySelector('th')?.textContent?.trim() === first,
    ) ?? null;
  const morse = pages.find((page) => headed(page, 'Buchstabe') !== null) ?? null;
  const facing = pages.some((page) => page !== morse && headed(page, 'Wort') !== null);
  const table = morse === null ? null : headed(morse, 'Buchstabe');
  return {
    page: morse?.getAttribute('aria-label') ?? null,
    rows: table === null ? 0 : table.querySelectorAll('tbody tr').length,
    facing,
  };
}

/** Pages of the open book whose lines run past the sheet's edge, or past its foot. */
function pagesCut() {
  return [...document.querySelectorAll('.reading-modal .page')].filter((page) => {
    const text = page.querySelector('.page-text');
    if (text === null) {
      return false;
    }
    const sheet = page.getBoundingClientRect();
    const wide = [...text.querySelectorAll('*')].some(
      (el) => el.getBoundingClientRect().right > sheet.right + 0.5,
    );
    const over = text.scrollHeight > text.clientHeight + 1;
    return wide || text.scrollWidth > text.clientWidth + 1 || over;
  }).length;
}

/**
 * book-morse-1.15.png: the pages of the cabinet `reader` stands at (`cabinet`, a source target)
 * at the large text size („Groß") at 1280×720, where they lie open as a spread: the Morsetafel
 * whole on its page — all 13 rows, over no page turn — and the Frequenztabelle facing it, read
 * together; no line runs past the sheet's edge and no page past its foot. The run fails where
 * the table breaks, the two lie apart or a page is cut. The text size goes back to normal, and
 * the cabinet is read once more on the phone held sideways (captureBookSideways) and upright
 * beside the notepad's drawer (captureBookUpright), which leaves the window the phone it was.
 */
async function captureMorseBook(reader, cabinet) {
  const { page } = reader;
  await page.setViewportSize({ width: 1280, height: 720 });
  await chooseTextSize(page, 'Groß');
  const overlay = page.locator('.reading-modal');
  if (!(await interactUntil(reader, overlay, cabinet))) {
    throw new Error(`${reader.name} stands at the cabinet, but no .reading-modal opened`);
  }
  await sleep(500);
  let shown = await page.evaluate(morseOnShow);
  for (let turns = 0; shown.page === null && turns < 6; turns++) {
    await page.keyboard.press('ArrowRight');
    await sleep(600);
    shown = await page.evaluate(morseOnShow);
  }
  const cut = await page.evaluate(pagesCut);
  await capture(page, 'book-morse-1.15.png');
  const where = await textOf(overlay.locator('.book-where'));
  console.log(
    `book-morse-1.15.png ${reader.name} at the AKTENSCHRANK, „Groß": ${where}, the Morsetafel ` +
      `on ${shown.page ?? '!! no page'} with ${shown.rows} rows, the Frequenztabelle ` +
      `${shown.facing ? 'facing it' : '!! not in view'}, ${cut} page(s) cut`,
  );
  const wrong = [
    shown.rows !== 13 && `the Morsetafel shows ${shown.rows} of 13 rows on one page`,
    !shown.facing && 'the Frequenztabelle does not face the Morsetafel',
    cut > 0 && `${cut} page(s) cut at the sheet's edge or foot`,
  ];
  if (wrong.some(Boolean)) {
    fail(`book-morse-1.15: ${wrong.filter(Boolean).join(', ')}`);
  }
  await page.keyboard.press('Escape');
  await overlay.waitFor({ state: 'hidden', timeout: 3000 });
  await chooseTextSize(page, 'Normal');
  await captureBookSideways(reader, cabinet);
  await captureBookUpright(reader, cabinet);
}

/** How long a turned leaf takes to lie still: Book.tsx LEAF_MS, 450 ms, and a margin. */
const LEAF_TURN_MS = 600;

/**
 * Every page of the open book from its first to its last, turned over with the arrow keys —
 * or, where `tapped`, by the arrows under the sheet, as a thumb turns it while the notepad
 * holds the keys — as `sheetOnPhone` reads it, with the words under the book that say where it
 * lies open.
 */
async function bookThrough(page, tapped = false) {
  const back = page.locator('.reading-modal .turn-back');
  const next = page.locator('.reading-modal .turn-next');
  const turn = async (dir) => {
    if (tapped) {
      await (dir < 0 ? back : next).click();
    } else {
      await page.keyboard.press(dir < 0 ? 'ArrowLeft' : 'ArrowRight');
    }
    await sleep(LEAF_TURN_MS);
  };
  for (let i = 0; i < 16 && !(await back.isDisabled()); i++) {
    await turn(-1);
  }
  const read = [];
  for (let i = 0; i < 16; i++) {
    const where = await textOf(page.locator('.reading-modal .book-where'));
    read.push({ where, ...(await page.evaluate(sheetOnPhone)) });
    if (await next.isDisabled()) {
      break;
    }
    await turn(1);
  }
  return read;
}

/**
 * book-phone-landscape.png: the pages of `cabinet` on `reader`'s phone held sideways (844×390)
 * at the normal text size, shot where the book opens. Every page from the first to the last
 * lies open alone, its body at 14 px at least, its text scrolling inside the sheet to its last
 * line — the Morsetafel's at least — no line past the sheet's edge, the frame not scrolling.
 * The run fails where any of it is not so; the book is put down after.
 */
async function captureBookSideways(reader, cabinet) {
  const { page, name } = reader;
  const { width, height } = SIZES[3];
  await page.setViewportSize({ width, height });
  const overlay = page.locator('.reading-modal');
  if (!(await interactUntil(reader, overlay, cabinet))) {
    throw new Error(`${name} stands at the cabinet, but no .reading-modal opened sideways`);
  }
  await sleep(500);
  await capture(page, 'book-phone-landscape.png');
  const opened = await page.evaluate(sheetOnPhone);
  const pages = await bookThrough(page);
  const scrolling = pages.filter((sheet) => sheet.rises > 0).map((sheet) => sheet.where);
  console.log(
    `book-phone-landscape.png ${name} at the AKTENSCHRANK @ ${width}x${height}: ` +
      `${sheetSaid(opened)}; ${pages.length} page(s) turned through, the text scrolling ` +
      `inside the sheet on ${scrolling.length} (${scrolling.join(', ')})`,
  );
  const wrong = pages.flatMap((sheet) =>
    sheetWrong(sheet).map((what) => `${sheet.where}: ${what}`),
  );
  if (scrolling.length === 0) {
    wrong.push('no page scrolls inside its sheet');
  }
  if (wrong.length > 0) {
    fail(`book-phone-landscape.png: ${wrong.join(', ')}`);
  }
  await page.keyboard.press('Escape');
  await overlay.waitFor({ state: 'hidden', timeout: 3000 });
}

/**
 * book-phone-notepad.png: the pages of `cabinet` on `reader`'s phone held upright (420×760) at
 * the normal text size, read as the book opens with the notepad's drawer down, then shot with
 * the drawer up under the frame by its tab. Either way the page lies open alone, its body at
 * 14 px at least, no line past the sheet's edge, the frame not scrolling; with the drawer up
 * every page from the first to the last — turned by the arrows under the sheet, the pad holding
 * the keys — its text scrolling inside the sheet to its last line, and the drawer along the
 * foot (`notingSide`). The run fails where any of it is not so; the book is put down by its tab
 * after, and the pad goes away. An emergency due meanwhile is waited out first: it would shut
 * the book halfway through.
 */
async function captureBookUpright(reader, cabinet) {
  const { page, name } = reader;
  const { width, height } = SIZES[2];
  await page.setViewportSize({ width, height });
  await clearOfEmergencies(reader, 20);
  const overlay = page.locator('.reading-modal');
  if (!(await interactUntil(reader, overlay, cabinet))) {
    throw new Error(`${name} stands at the cabinet, but no .reading-modal opened upright`);
  }
  await sleep(500);
  const down = await page.evaluate(sheetOnPhone);
  const touch = await padUp(page, '.reading-modal');
  await sleep(600); // the drawer up, the frame settled above it
  await capture(page, 'book-phone-notepad.png');
  const up = await page.evaluate(sheetOnPhone);
  const side = await notingSide(page);
  const pages = await bookThrough(page, true);
  const scrolling = pages.filter((sheet) => sheet.rises > 0).map((sheet) => sheet.where);
  console.log(
    `book-phone-notepad.png ${name} at the AKTENSCHRANK @ ${width}x${height}: the drawer down, ` +
      `${sheetSaid(down)}; up${touch ? ' by its tab' : ' by N'}, ${sheetSaid(up)}; ` +
      `${pages.length} page(s) turned through, the text scrolling inside the sheet on ` +
      `${scrolling.length} (${scrolling.join(', ')}); the pad ${side.said}`,
  );
  const wrong = [
    ...sheetWrong(down).map((what) => `the drawer down: ${what}`),
    ...pages.flatMap((sheet) => sheetWrong(sheet).map((what) => `${sheet.where}: ${what}`)),
  ];
  if (scrolling.length === 0) {
    wrong.push('no page scrolls inside its sheet beside the drawer');
  }
  if (!side.ok) {
    wrong.push('the pad is not a drawer under the page');
  }
  if (wrong.length > 0) {
    fail(`book-phone-notepad.png: ${wrong.join(', ')}`);
  }
  await putSourceDown(page, overlay, touch, 'book-phone-notepad.png', 'AKTENSCHRANK');
}

/**
 * The radio panel in the Labor on the pinned seed: the guest, left at the
 * rack in the open, takes the key there round to the cabinet past the
 * patrols and unlocks it from a haven beside it, reads it at the
 * large text size (book-morse-1.15.png), while the host waits by the
 * terminal, where no drone looks either; then the host walks to the panel,
 * switches it on — from then on the panel hides them both — and tunes and
 * sends as the plan pins it. Fails naming the seed where the lamp or the
 * dial differ.
 */
async function playFrequenz(host, guest) {
  const pin = BLACKOUT_PLAN.frequenz;
  // The key on the guest's map, glimpsed or known — out of the guest's sight, where it was laid.
  const key =
    guest.seen.view.map.items.find((item) => item.kind === 'key') ??
    BLACKOUT.map.items.find((item) => /schl/i.test(item.label));
  if (key === undefined) {
    throw new Error('the cabinet’s key lies nowhere on the map');
  }
  await sneakTo(guest, { x: Math.floor(key.x), y: Math.floor(key.y) }, 2.5);
  const you = guest.seen.view.you.id;
  await handle(guest, 'the key', () => guest.seen.view.map.items.some((i) => i.carriedBy === you));
  const cabinet = pinnedSource('cabinet');
  await sneakTo(guest, workSpot(guest, cabinet), 2.5);
  await foundWherePinned(guest, cabinet);
  const atCabinet = sourceTarget(cabinet);
  const unlocked = () => guest.seen.view.map.manuals.some((m) => m.id === cabinet.id && m.opened);
  if (!(await pressUntil(guest, atCabinet, 'the unlocked cabinet', unlocked))) {
    throw new Error(`${guest.name} pressed E for the cabinet, but nothing happened`);
  }
  await inGroup('reading', () => captureMorseBook(guest, atCabinet));
  await sneakTo(host, atConsole(host, null));
  await clearOfEmergencies(host, 25, 8);
  const index = host.seen.view.currentPuzzleIndex;
  // After an emergency the panel is back as the dial stood: a second try finds it wherever
  // the first left it, and turns what is left.
  let dialFits = (dial) => dial === pin.dial;
  await pastEmergencies(async () => {
    await openPanel(host, null);
    const lamp = host.seen.view.puzzle;
    if (lamp?.pattern !== pin.pattern || !dialFits(lamp?.dial)) {
      const shown = `${lamp?.pattern} at step ${lamp?.dial}`;
      differs('radio panel', shown, `${pin.pattern} at ${pin.dial}`);
    }
    dialFits = () => true;
    const left = pin.dial + pin.turns - lamp.dial;
    const knob = left < 0 ? 'Frequenz runter' : 'Frequenz hoch';
    for (let i = 0; i < Math.abs(left); i++) {
      const button = host.page.locator(`.station-modal button[aria-label="${knob}"]`);
      await button.click({ timeout: 3000 });
      await sleep(150);
    }
    const tuned = () => host.seen.view.puzzle?.dial === pin.dial + pin.turns;
    if (!(await until(tuned, 3000))) {
      const dial = host.seen.view.puzzle?.dial;
      throw new Error(`${host.name} turned the dial, but it stands at ${dial}`);
    }
    await host.page.locator('.station-modal .morse-send').click({ timeout: 3000 });
    if (!(await until(() => solvedPast(host, index), 5000))) {
      const step = pin.dial + pin.turns;
      throw new Error(`${host.name} sent at step ${step}, but the radio panel held`);
    }
  });
  console.log(
    `frequenz           ${guest.name} unlocked the cabinet, ${host.name} turned the dial ` +
      `${pin.turns} from step ${pin.dial} and sent (seed ${SEED}): solved`,
  );
}

/** The spare fuse as `player`'s view shows it once the crew has found it; undefined before. */
const knownFuse = (player) =>
  player.seen.view.map.items.find((item) => item.known && item.requiredFor !== null);

/**
 * The spare fuse to the reactor and the restart, on the pinned seed: the
 * guest, out in the open at the cabinet once the radio panel is done, goes
 * round to the reactor first; the host goes to where the plan lays the fuse —
 * nobody finds it from across the room — takes it up and puts it in at its
 * drop-off, both past the patrols, and both press the reactor together
 * (`pressLastSync`). Fails naming the seed where the fuse or its drop-off lie
 * elsewhere than pinned.
 */
async function playReaktor(host, guest) {
  const pin = BLACKOUT_PLAN.ersatzsicherung;
  await sneakTo(guest, atConsole(guest, null));
  await sneakTo(host, pin.from);
  await until(() => knownFuse(host) !== undefined, 3000);
  const fuse = knownFuse(host);
  if (fuse === undefined) {
    differs('spare fuse', 'nowhere found', `at ${pin.from.x},${pin.from.y}`);
  }
  if (fuse.deliverTo?.x !== pin.to.x || fuse.deliverTo.y !== pin.to.y) {
    differs('fuse drop-off', JSON.stringify(fuse.deliverTo), JSON.stringify(pin.to));
  }
  const lies = { x: Math.floor(fuse.x), y: Math.floor(fuse.y) };
  if (lies.x !== pin.from.x || lies.y !== pin.from.y) {
    differs('spare fuse', `at ${lies.x},${lies.y}`, `at ${pin.from.x},${pin.from.y}`);
  }
  const you = host.seen.view.you.id;
  await handle(host, 'the fuse', () => host.seen.view.map.items.some((i) => i.carriedBy === you));
  await sneakTo(host, pin.to);
  await handle(host, 'its drop-off', () =>
    host.seen.view.map.items.some((i) => i.id === fuse.id && i.delivered));
  console.log(
    `fuse               ${host.name} carried the fuse from ${lies.x},${lies.y} to ` +
      `${pin.to.x},${pin.to.y} and put it in`,
  );
  await clearOfEmergencies(host, 25, 8);
  const onPhone = () => inGroup('devices', () => captureDevicePhone(guest, stationSlug(guest)));
  await pastEmergencies(() => pressLastSync([host, guest], onPhone));
}

/**
 * Both make for the hatch in the Archiv's corner the moment it opens — the
 * escape on the loop, each by the shortest way past the patrols — up to the
 * tiles beside it, from where the escape's captures go on (`captureEscape`).
 */
async function runForTheHatch(host, guest) {
  const exit = host.seen.view.map.exit;
  if (!(await until(() => host.seen.view.map.exit?.open === true, 5000))) {
    throw new Error('every station is solved, but the hatch did not open');
  }
  const [beside, other] = besideTheHatch(host.seen.view.map, exit);
  const from = Date.now();
  await sneakTo(guest, other);
  await sneakTo(host, beside);
  console.log(
    `escape             ${host.name} and ${guest.name} ran from the reactor to the hatch in ` +
      `${seconds(Date.now() - from)}`,
  );
}

/**
 * How much of the clock the scripted crew has to leave at least, as a share of the mission's
 * limit at „Normal": a win that leaves less says the limit is to be weighed anew (N-xxl).
 */
const CLOCK_LEFT_AT_LEAST = 0.4;

/** „381.3 s left on the clock, 42 % of 900 s" — and „!!" where the share falls under the floor. */
function clockLeft(leftMs, limitSec) {
  const share = leftMs / 1000 / limitSec;
  const under = share < CLOCK_LEFT_AT_LEAST ? ` !! under ${CLOCK_LEFT_AT_LEAST * 100} %` : '';
  const percent = Math.round(share * 100);
  return `${seconds(leftMs)} left on the clock, ${percent} % of ${limitSec} s${under}`;
}

/** A run in which no relay emergency came says that device-phone-relay.png is left out. */
function relayLeftOut() {
  if (!phoneDevices.has('relay')) {
    skip('device-phone-relay', 'no relay emergency came in this run (v-relay.mjs measures it)');
  }
}

/** The shot `name` where the run plays devices, else none: a step takes it or leaves it out. */
const deviceShot = (name) => (groupOn('devices') ? name : null);

/** A step that may take a devices' shot, run under that group's gate where it is on. */
const atDevices = (step) => inGroup('devices', step, step);

/**
 * The typing and the taking console of `stage`, once both pages show it live and dealt as the
 * plan pins it — its load at the terminal, its lamps at the Schaltfeld; fails naming the seed
 * where they differ.
 */
async function anlaufSides({ a, b }, stage) {
  const [typer, board] = stage.types === 'a' ? [a, b] : [b, a];
  const live = () => startupView(typer)?.role === 'terminal' && startupView(board)?.role === 'board';
  if (!(await until(live, CATCH_UP_MS)) || !startupDealt(typer, board, stage)) {
    const lamps = startupView(board)?.board?.feeders.map((feeder) => feeder.lamps);
    const shown = `${startupView(typer)?.terminal?.load} with ${JSON.stringify(lamps)}`;
    const pinned = `${stage.load} with ${JSON.stringify(stage.feeders)}`;
    differs(`stage ${stage.stage} of the Anlaufsteuerung`, shown, pinned);
  }
  return { typer, board };
}

/**
 * One stage of Blackout's Anlaufsteuerung as its plan pins it: the stage has to be dealt as
 * pinned (`anlaufSides`), its values are set and the script started, and the breaker closes
 * once the pulse stands on the ladder's marked steps (`startupBreaker`). With `shots`, the
 * first stage is caught: the terminal with its values set (anlauf-terminal.png), the pulse in
 * the duct under the Flur on `shots.world`'s page (anlauf-duct.png) and the Schaltfeld with the
 * pulse on its ladder (anlauf-ladder.png).
 */
async function anlaufStage(crew, stage, shots) {
  const { typer, board } = await anlaufSides(crew, stage);
  const first = shots !== null && stage.stage === 1;
  // Typed at the prompt where the typing page has keys; on the bezel's keys under a finger.
  const lines = await startupSettings(typer, stage, !(await isTouch(typer.page)));
  if (first) {
    await inGroup('devices', () => capture(typer.page, 'anlauf-terminal.png'));
  }
  lines.push(await startupCommand(typer, { cmd: 'start' }, false));
  if (first) {
    await inGroup('devices', () => anlaufDuct(typer, shots.world));
  }
  const shot = first ? deviceShot('anlauf-ladder.png') : null;
  const waited = await atDevices(() => startupBreaker(board, stage.breaker, shot));
  const set = `„${lines.join('", „')}"`;
  return `Stufe ${stage.stage}: ${set}, Schalter ${stage.breaker} nach ${seconds(waited)}`;
}

/** Whether `page` is worked by a finger. */
const isTouch = (page) => page.evaluate(() => globalThis.matchMedia('(pointer: coarse)').matches);

/**
 * anlauf-duct.png: the pulse in the duct between the Flur's console and the Maschinenraum's, on
 * `world` — a page with no panel over its world, the audience's —, a second and a half after it
 * was sent; `typer`'s view of the map has to carry it, as every view does.
 */
async function anlaufDuct(typer, world) {
  if (!(await until(() => ductPulse(typer) !== null, 3000))) {
    throw new Error(`${typer.name}'s map carries no pulse in the duct`);
  }
  const pulse = ductPulse(typer);
  await sleep(Math.max(0, pulse.sentAt + 1500 - Date.now()));
  await capture(world, 'anlauf-duct.png');
  const lit = (await world.evaluate(() => globalThis.__escapelab?.conduits ?? null)) ?? 'unprobed';
  console.log(
    `anlauf-duct.png    the audience's world ${seconds(Date.now() - pulse.sentAt)} after the ` +
      `start, the pulse on its way to console ${pulse.reversed ? 'A' : 'B'} ` +
      `(the page's probe: ${JSON.stringify(lit)})`,
  );
}

/**
 * Blackout's Anlaufsteuerung played as the plan pins it at both consoles, already open: every
 * stage (`anlaufStage`), the sides swapping, until it solves — without an alarm.
 */
async function playAnlauf(crew, shots = null) {
  const index = crew.a.seen.view.currentPuzzleIndex;
  const alarms = crew.a.seen.view.alarms.count;
  const from = Date.now();
  const said = [];
  for (const stage of BLACKOUT_PLAN.anlauf.stages) {
    said.push(await anlaufStage(crew, stage, shots));
  }
  if (!(await until(() => solvedPast(crew.a, index), 5000))) {
    throw new Error('every pinned stage ran up, but the Anlaufsteuerung did not solve');
  }
  const raised = crew.a.seen.view.alarms.count - alarms;
  console.log(
    `anlauf             ${said.length} stages in ${seconds(Date.now() - from)} (${said.join('; ')}, ` +
      `seed ${SEED}): solved` + (raised === 0 ? '' : ` !! ${raised} alarm(s)`),
  );
  if (raised > 0) {
    fail(`anlauf: the plan's stages raised ${raised} alarm(s)`);
  }
}

/**
 * The Anlaufsteuerung to the end, as the pinned seed deals it: both walk back to their console
 * and open it — the guest's phone held sideways shot on the way (devices) — and its stages are
 * played as the plan pins them (`playAnlauf`), the first caught at the terminal, in the duct and
 * on the ladder.
 */
async function finishAnlauf(a, b, world) {
  for (const [player, side] of [
    [a, 'a'],
    [b, 'b'],
  ]) {
    if (!(await walkNear(player.page, player.seen, armedAt(player, side)))) {
      throw new Error(`${player.name} found no way back to console ${side} of the Anlaufsteuerung`);
    }
    await openPanel(player, side);
  }
  await inGroup('devices', () => captureDevicePhone(b, stationSlug(b)));
  await playAnlauf({ a, b }, { world });
}

/** The ids of the packets the policy drops in every wave Blackout's Paketfilter may deal. */
const FILTER_HOSTILE = new Set(
  BLACKOUT_PLAN.paketfilter.waves.flat().flatMap((packet) => (packet.hostile ? [packet.id] : [])),
);

/** `player` walks up to console `side` of the armed station and opens its panel; throws if not. */
async function manArmed(player, side) {
  if (!(await walkNear(player.page, player.seen, armedAt(player, side)))) {
    throw new Error(`${player.name} found no way to console ${side} of the armed station`);
  }
  await openPanel(player, side);
}

/**
 * schott-open.png: the Serverschott as the Paketfilter's solve opens it, on `player`'s page once
 * its device has closed itself — the view has to show the door open and the Serverraum lit.
 */
async function schottOpens(player) {
  await player.page.locator('.station-modal').waitFor({ state: 'hidden', timeout: CATCH_UP_MS });
  const schott = () => mapOf(player).doors.find((door) => door.id === 'serverschott');
  const open = await until(() => schott()?.open === true, 3000);
  await inGroup('devices', () => capture(player.page, 'schott-open.png'));
  const lit = mapOf(player).litRooms ?? [];
  console.log(
    `schott-open.png    ${player.name}: the Serverschott ${open ? 'open' : '!! shut'}, lit ` +
      `${lit.join(', ')}`,
  );
  if (!open || !lit.includes('SERVERRAUM')) {
    fail(`schott-open.png: the Schott ${open ? 'open' : 'shut'}, lit ${lit.join(', ')}`);
  }
}

/**
 * The crew at Blackout's Paketfilter: the guest walks past the policy on the Flur's south wall,
 * where the plan lays it, the phone held upright as it has been all run — the Analysepult
 * stands whole on a phone so (F-firewall-upright) —; both open their panels, which have to be
 * the Sperrpult and the Analysepult; the guest's device is shot on the phone held sideways
 * too (devices), the host's notepad beside the Sperrpult where it is still owed.
 */
async function manPaketfilter(host, guest) {
  const policy = pinnedSource('chart');
  // Onto the tile beside it: a tile short of that the policy lies at the edge of what is found
  // in passing, and whether the lamp falls on it hangs on the last step's direction.
  if (!(await standOn(guest, workSpot(guest, policy)))) {
    throw new Error(`${guest.name} found no way to the ${policy.label}`);
  }
  await foundWherePinned(guest, policy);
  await manArmed(host, 'a');
  await manArmed(guest, 'b');
  const role = (player) => firewallView(player)?.role ?? null;
  if (!(await until(() => role(host) === 'gate' && role(guest) === 'analysis', 3000))) {
    throw new Error(`the Paketfilter's panels say ${role(host)} and ${role(guest)}`);
  }
  await inGroup('devices', () => captureDevicePhone(guest, stationSlug(guest)));
  await payDeviceNoting(host);
}

/**
 * Blackout's Paketfilter on the pinned seed: the guest walks past the policy on the Flur's
 * south wall, where the plan lays it, to the Analysepult east of the Schott, the host to the
 * Sperrpult; both open their panels — the guest's phone, upright, shot sideways too
 * (devices), the host's notepad beside the Sperrpult where it is still owed (`payDeviceNoting`) — and the crew
 * follows its pages to the solve (`followFirewall`): FREIGABE where a wave waits, a mark on
 * every packet the plan says the policy drops, a trip under every ring — the Analysepult's
 * cards shot at a mark (filter-headers.png), the Sperrpult at its first ring (filter-gate.png),
 * and once the host steps off it, the wave held (filter-held.png). Then the Schott opens
 * (schott-open.png). Fails unless it solves, or where it took more than one alarm.
 */
async function playPaketfilter(host, guest) {
  await manPaketfilter(host, guest);
  const crew = { gate: host, analysis: guest };
  const alarms = host.seen.view.alarms.count;
  const from = Date.now();
  const gateAt = armedAt(host, 'a');
  const on = groupOn('devices');
  const shots = {
    headers: on,
    gate: on,
    held: on,
    names: { headers: 'filter-headers.png', gate: 'filter-gate.png', held: 'filter-held.png' },
    hostile: hostileIn(BLACKOUT_PLAN.paketfilter.waves[0]),
    // Three tiles along the wall: out of the Sperrpult's reach, and back.
    away: { x: gateAt.x + 3, y: gateAt.y + 1 },
    man: () => manArmed(host, 'a'),
  };
  const { solved, rings } = await atDevices(() => followFirewall(crew, FILTER_HOSTILE, shots));
  unshot(shots);
  const raised = host.seen.view.alarms.count - alarms;
  console.log(
    `paketfilter        ${rings.length} marks in ${seconds(Date.now() - from)}, rings ` +
      `${Math.max(0, ...rings)} ms at most after the view (seed ${SEED}): ` +
      `${solved ? 'solved' : '!! not solved'}, ` +
      (raised === 0 ? 'no alarm' : `!! ${raised} alarm(s)`),
  );
  if (!solved || raised > 1) {
    throw new Error(`the Paketfilter ended ${solved ? 'solved' : 'unsolved'}, ${raised} alarm(s)`);
  }
  await schottOpens(host);
}

/** How long a crew stays where it stood at a station it has just solved, ms. */
const PARKED_MS = 12_000;

/**
 * `players` stay where they stand at the consoles of the station just solved (`where`), a good
 * ten seconds: no drone may catch them for it, and nobody moves. Played after the Serverraum,
 * whose solve wakes both patrols — the one moment a crew still at its consoles meets drones it
 * has not seen fly; server test/blackoutParked.test.ts holds every console and source of every
 * draw to the same, this is its proof in the browser.
 */
async function parkedUnseen(players, where) {
  const caught = sightings.count;
  const stood = players.map((player) => tileOf(player.seen));
  await sleep(PARKED_MS);
  const raised = sightings.count - caught;
  const patrols = Object.keys(players[0].seen.drones ?? {}).length;
  const moved = players.filter((player, i) => {
    const now = tileOf(player.seen);
    return now?.x !== stood[i]?.x || now?.y !== stood[i]?.y;
  });
  console.log(
    `parked             ${players.map((p) => p.name).join(' and ')} stood ` +
      `${seconds(PARKED_MS)} at ${where} after its solve, ${patrols} drone(s) out: ` +
      (raised === 0 ? 'unseen' : `!! caught ${raised} time(s)`),
  );
  if (raised > 0 || moved.length > 0 || patrols === 0) {
    fail(
      `parked at ${where}: caught ${raised} time(s), ${patrols} drone(s) out, ` +
        `${moved.map((p) => p.name).join(', ') || 'nobody'} moved`,
    );
  }
}

/**
 * out-of-service.png: `player` walks up to a console of a station out of service this run — the
 * one of `BLACKOUT_PLAN.outOfService` nearest its way — past the patrols; its tag's words have
 * to stand under it on the page, the view has to tell it out, and E there has to open nothing.
 */
async function captureResting(player) {
  const resting = BLACKOUT.map.stations.filter((spot) =>
    BLACKOUT_PLAN.outOfService.includes(spot.puzzleId));
  const here = tileOf(player.seen);
  const far = (spot) => Math.abs(spot.x - here.x) + Math.abs(spot.y - here.y);
  const safe = havensOn(patrolsAround(player), { tiles: mapOf(player).tiles, shut: shutOn(mapOf(player)) });
  // One in the Maschinenraum or the Flur's havens before one a patrol looks at.
  const watched = (spot) => (safe.has(`${workSpot(player, spot).x},${workSpot(player, spot).y}`) ? 0 : 1);
  const [spot] = [...resting].sort((one, other) => watched(one) - watched(other) || far(one) - far(other));
  if (spot === undefined) {
    throw new Error('the plan names no station out of service');
  }
  await sneakTo(player, workSpot(player, spot));
  const told = () =>
    mapOf(player).stations.find((s) => s.x === spot.x && s.y === spot.y)?.status === 'out';
  const out = await until(told, CATCH_UP_MS);
  await sleep(600); // the camera settles, the tag's words are up
  const tags = await tagsOnScreen(player.page);
  const opened = await pressOpensDevice(player);
  await inGroup('devices', () => capture(player.page, 'out-of-service.png'));
  console.log(
    `out-of-service.png ${player.name} at the console of "${spot.puzzleId}" at ${spot.x},${spot.y}: ` +
      `${out ? 'out of service on the map' : '!! not told out'}, ${tags} tag(s) ` +
      `„${OUT_OF_SERVICE_TAG}" on screen, E ${opened ? '!! opened a device' : 'opens nothing'}`,
  );
  if (!out || tags === 0 || opened) {
    fail(`out-of-service.png: told out ${out}, ${tags} tag(s), E opened ${opened}`);
  }
}

/**
 * The Notstromkasten where the run has it at its Wechselplatz: the guest walks to the
 * Wartungsbuch in the Labor, where the plan lays it, and on to the meter a few steps on,
 * the host to the fuse box inside the Maschinenraum's door, both past the patrols; clear of the
 * next emergency they open their panels, the meter measures every wire once — the needle's
 * swing shot (meter-swing.png) — and the box is cut as the plan pins it (`cutAsPinned`).
 */
async function playNotstrom(host, guest) {
  const book = BLACKOUT.map.manuals.find((manual) => manual.puzzleIds.includes('notstrom'));
  const lies = { id: book.id, label: book.label, ...BLACKOUT_PLAN.places[book.id] };
  await sneakTo(guest, workSpot(guest, lies));
  await foundWherePinned(guest, lies);
  await sneakTo(host, atConsole(host, 'a'));
  await sneakTo(guest, atConsole(guest, 'b'));
  await clearOfEmergencies(host, 45, 12);
  const title = armedAt(host, 'a').title;
  await openPanel(host, 'a');
  await openPanel(guest, 'b');
  await inGroup('devices', () => captureDevicePhone(guest, stationSlug(guest)));
  await inGroup('devices', () => measureEveryWire(guest, title));
  await cutAsPinned(host, guest);
}

/**
 * The Signalkette where the run has it at its Wechselplatz, both patrols out: the guest walks
 * past them to console A in the Archiv, the host to console B in the Maschinenraum
 * (`atConsole`, each from haven to haven); clear of the next emergency they open their panels
 * and work it as the plan pins it (`solveSignal`).
 */
async function playSignalkette(host, guest) {
  const title = armedAt(host, 'a').title;
  await sneakTo(guest, atConsole(guest, 'a'));
  await sneakTo(host, atConsole(host, 'b'));
  await clearOfEmergencies(host, 75, 15);
  await openPanel(guest, 'a');
  await inGroup('devices', () => captureDevicePhone(guest, stationSlug(guest)));
  await openPanel(host, 'b');
  await solveSignal([host, guest], title, BLACKOUT_PLAN.signalkette.stages);
}

/** What the goal line says after the title of a station resting through an emergency (client). */
const RESTING_GOAL = 'ruht — Stand gehalten';

/**
 * rest-goal.png: `host`'s page in the emergency, the goal line naming the station of `title`
 * as resting with its progress held. Returns whether it does.
 */
async function restingGoalShot(host, title) {
  const goal = host.page.locator('.stage-goal h1');
  const said = `${title} ${RESTING_GOAL}`;
  const named = await untilAsync(async () => (await goal.textContent()) === said, 3000);
  const shown = await goal.textContent();
  // The relay console up over the world, its own fade run out; the station's panel gone.
  const relay = host.page.locator('.relay-modal');
  await relay.waitFor({ state: 'visible', timeout: 3000 }).catch(() => undefined);
  await animationsDone(relay).catch(() => undefined);
  await host.page.locator('.station-modal').waitFor({ state: 'hidden', timeout: 3000 })
    .catch(() => undefined);
  await capture(host.page, 'rest-goal.png');
  console.log(
    `rest-goal.png      ${host.name}'s goal line in the emergency: „${shown}"` +
      (named ? '' : ` !! not „${said}"`),
  );
  return named;
}

/** The play of each station Blackout's Wechselplatz can have, by its id. */
const WECHSEL_PLAYS = {
  signalkette: (host, guest) => playSignalkette(host, guest),
  frequenz: (host, guest) => playFrequenz(host, guest),
  notstrom: (host, guest) => playNotstrom(host, guest),
};

/**
 * Blackout's Wechselplatz on the run's seed: the host first walks up to a console out of
 * service this run (out-of-service.png), then the station the seed draws is played as its plan
 * pins it, and the reactor's two doors have to stand open after.
 */
async function playWechselplatz(host, guest) {
  const drawn = BLACKOUT_PLAN.drawn;
  const armed = armedAt(host, drawn === 'frequenz' ? null : 'a');
  if (armed.puzzleId !== drawn) {
    differs('station at the Wechselplatz', armed.puzzleId, drawn);
  }
  await captureResting(host);
  await WECHSEL_PLAYS[drawn](host, guest);
  await viewsCaughtUp([host, guest]);
  const doors = ['reaktortuer', 'reaktorschott'].map((id) => mapOf(host).doors.find((d) => d.id === id));
  const open = doors.every((door) => door?.open === true);
  console.log(
    `wechselplatz       „${armed.title}" in service (seed ${SEED}), ` +
      `${BLACKOUT_PLAN.outOfService.join(' and ')} out of it: solved, the reactor's doors ` +
      (open ? 'open' : '!! shut'),
  );
  if (!open) {
    throw new Error(`"${armed.title}" is solved, but the reactor's doors stay shut`);
  }
}

/**
 * Blackout from the end of the station step to the won card, on its pinned
 * seed: the Anlaufsteuerung finished, the Paketfilter, the Serverraum, the
 * station the seed draws at the Wechselplatz, the spare fuse and the reactor — each instance checked
 * against the plan before its answer is played — past the patrols and
 * through the emergencies; then the escape round the loop and the win
 * (escape.png, pullback.png, won.png, end.png, won-phone.png). Logs each
 * drone sighting as it comes (`watchSightings`), and how long the run took
 * from the blackout to the win.
 */
/** Which of `playBlackoutToTheEnd`'s steps is the Serverraum: its solve wakes the drones. */
const SERVERRAUM_STEP = 2;

async function playBlackoutToTheEnd(host, guest, watcher) {
  relayCrew.push(host, guest);
  const stopWatching = watchSightings([host, guest]);
  try {
    await guest.page.setViewportSize(SIZES[2]);
    const stations = [
      () => finishAnlauf(host, guest, watcher),
      () => playPaketfilter(host, guest),
      () => playServerraum(host, guest),
      () => playWechselplatz(host, guest),
      () => playReaktor(host, guest),
    ];
    for (const [i, station] of stations.entries()) {
      await station();
      // The next step plans its walks from both pages' views: both have to show this solve.
      await viewsCaughtUp([host, guest]);
      if (i === SERVERRAUM_STEP) {
        await parkedUnseen([host, guest], 'the Serverraum');
      }
    }
    await runForTheHatch(host, guest);
    await inGroup('devices', relayLeftOut);
    await captureEscape(host, guest);
    await captureEnd(host, watcher);
  } finally {
    stopWatching();
  }
  const { lights, finishedAt, deadlineAt, penaltySeq } = host.seen.view;
  console.log(
    `blackout           won ${seconds(finishedAt - lights.outAt)} after the lights went out, ` +
      `${clockLeft(deadlineAt - finishedAt, BLACKOUT.timeLimitSec)}, ${penaltySeq} alarm(s), ` +
      `${sightings.count} of them drones; ${sneaking.walks} walks past the drones, ` +
      `${seconds(sneaking.waitedMs)} waited for a gap, ${sneaking.ranAnyway} run without one, ` +
      `the tightest taken with ${sneaking.tightest} s to spare for a late avatar; ` +
      `${running.runs} runs, ${running.outside} outside the pace foretold ` +
      `(by up to ${seconds(running.worstS * 1000)}), a stop ` +
      `${running.stopS.map((s) => s.toFixed(2)).join('–')} s; ` +
      `${emergencies.weathered} emergencies cleared, ${emergencies.missed} missed`,
  );
  await inGroup('audio', () => radioCensus(host));
  await capturePhoneCard(guest);
}

/**
 * The lines on the air of a run won, by their moment on `player`'s view: each source once at
 * its moment and never twice — the start once, a line for every solve but the last, the escape
 * once, the last word once and last, no word of a run lost, the first alarm once at most, each
 * call of the clock once at most, the plant's message and the operator's line on every
 * emergency, and a line on every end of one — and how many of them have a recording yet.
 * Fails on a count that is off.
 */
async function radioCensus(player) {
  const { events, puzzleCount } = player.seen.view;
  // A line on the air with its moment: a radio line, or a nudge, logged as one of its own kind.
  const on = (moment) => events.filter((e) => e.moment === moment);
  const count = (moment) => on(moment).length;
  const started = events.filter((e) => e.kind === 'sabotage' && e.label !== EMERGENCY_CLEARED);
  const cleared = events.filter((e) => e.kind === 'sabotage' && e.label === EMERGENCY_CLEARED);
  const missed = events.filter((e) => e.kind === 'penalty' && e.label === EMERGENCY_MISSED);
  const clocks = on('clock').map((e) => e.label);
  const checks = [
    ['start', count('start') === 1],
    ['solved', count('solved') === puzzleCount - 1],
    ['escape', count('escape') === 1],
    ['won', count('won') === 1 && events.at(-1)?.moment === 'won'],
    ['lost', count('lost') === 0],
    ['alarm', count('alarm') <= 1],
    ['clock', clocks.length <= 3 && new Set(clocks).size === clocks.length],
    ['announce', count('announce') === started.length],
    ['emergency', count('emergency') === started.length],
    ['cleared', count('cleared') === cleared.length],
    ['missed', count('missed') === missed.length],
  ];
  const lines = await voiceLinesOf(player.page);
  // Whoever of the night's cast says a line, it is counted by its moment and found by its person.
  const voiced = events.filter((e) => (e.kind === 'radio' || e.kind === 'nudge') && e.moment);
  const recorded = voiced.filter((e) => lines[voiceIdOf(airLineOf(e))] !== undefined).length;
  const tally = checks.map(([moment, ok]) => `${moment} ${count(moment)}${ok ? '' : ' !!'}`);
  console.log(
    `radio census       ${player.name}: ${tally.join(', ')}, nudge ${count('nudge')} — ` +
      `${recorded} of ${voiced.length} lines recorded, the rest awaiting their render`,
  );
  const off = checks.filter(([, ok]) => !ok).map(([moment]) => moment);
  if (off.length > 0) {
    fail(`radio census: ${off.join(', ')} off on ${player.name}'s run`);
  }
}

/**
 * The Kabelprüfung as the pinned seed draws it: `holder` stands on the
 * Kontrolle's plate, beside the locker, holding its door open while
 * `cutter` walks through to the box, opens it and cuts the pinned wire.
 * Throws, naming the seed, where the box shows other wires than pinned.
 */
async function cutPinnedWire(cutter, holder, pinned) {
  const map = cutter.seen.view.map;
  const box = map.stations.find((s) => s.status === 'armed');
  const plate = map.plates.find((p) => !p.freezesDrone);
  if (box === undefined || plate === undefined) {
    throw new Error('the Kabelprüfung is not armed, or there is no plate to hold its door');
  }
  await holdPlate(holder, plate);
  if (!(await walkNear(cutter.page, cutter.seen, box))) {
    throw new Error(`${holder.name} holds the plate, but ${cutter.name} found no way to "${box.title}"`);
  }
  const modal = cutter.page.locator('.station-modal');
  if (!(await interactUntil(cutter, modal, consoleTarget(box)))) {
    const at = `${cutter.name} stands at "${box.title}"`;
    throw new Error(`${at}, but no .station-modal after ${TRIES}`);
  }
  await until(() => cutter.seen.view.puzzle?.wires != null, 3000);
  const colors = (cutter.seen.view.puzzle?.wires ?? []).map((wire) => wire.color);
  if (colors.join(',') !== pinned.colors.join(',')) {
    throw new Error(
      `Systemcheck seed ${SEED} no longer draws the pinned wiring box: ` +
        `${colors.join(', ') || 'no wires'} instead of ${pinned.colors.join(', ')} — ` +
        'draw the box for the seed anew and update PINNED_WIRING',
    );
  }
  const index = cutter.seen.view.currentPuzzleIndex;
  await modal.locator(`button[aria-label^="Kabel ${pinned.cut},"]`).click({ timeout: 3000 });
  if (!(await until(() => cutter.seen.view.currentPuzzleIndex > index, 5000))) {
    const alarms = cutter.seen.view.alarms.count;
    throw new Error(
      `${cutter.name} cut wire ${pinned.cut} of "${box.title}", but it did not solve ` +
        `(${alarms} alarm(s))`,
    );
  }
  console.log(
    `wiring             ${holder.name} holds the plate by the locker, ${cutter.name} cuts wire ` +
      `${pinned.cut} of ${colors.join(', ')} (seed ${SEED}): "${box.title}" solved`,
  );
}

// Read each half from the player who can actually see it. Use the same
// radio buttons and physical controls available to a crew without voice.
async function coolReactor(players) {
  const panel = (p) => p.seen.view.puzzle?.cooling;
  for (let n = panel(players[0])?.done.length ?? 2; n < 2; n++) {
    await until(() => players.every(p => panel(p)?.done.length === n), 4000);
    const scout = players.find(p => panel(p)?.leak);
    const meter = players.find(p => panel(p)?.gauges);
    const wheel = players.find(p => panel(p)?.canTurn);
    if (!scout || !meter || !wheel || scout === meter) throw new Error('Missing Kaltstart roles');
    if (!n) {
      await capture(scout.page, 'kaltstart.png');
      await capture(meter.page, 'messpult.png');
    }
    const radio = p => p.page.getByRole('button', { name: 'Durchfunken' }).click();
    if (panel(meter).selected === null) {
      if (!panel(meter).message) await radio(scout);
      await until(() => panel(scout)?.leak && panel(meter)?.message === panel(scout).leak, 4000);
      await meter.page.locator('[data-valve="'+panel(meter).message+'"]').click();
    }
    await until(() => panel(scout)?.leak && panel(wheel)?.selected === panel(scout).leak, 4000);
    if (!panel(wheel).message) await radio(meter);
    await until(() => ['left', 'right'].includes(panel(wheel)?.message), 4000);
    await wheel.page.locator('[data-turn="'+panel(wheel).message+'"]').click();
    await until(() => players.every(p => panel(p)?.done.length === n + 1), 4000);
    console.log('cooling            circuit '+(n+1)+' stable, called by '+scout.name);
  }
}

/**
 * The last station, a sync for the whole crew: all gather at it, open it and press together;
 * `opened` comes in between, with the panels up.
 */
async function pressLastSync(players, opened = async () => undefined) {
  const station = players[0].seen.view.map.stations.find((s) => s.status === 'armed');
  if (station === undefined) {
    throw new Error('no station is armed after the Kabelprüfung');
  }
  // In this order: whoever holds a plate door open steps off it last.
  await gatherAt(station, players);
  for (const player of players) {
    const modal = player.page.locator('.station-modal');
    if (!(await interactUntil(player, modal, consoleTarget(station)))) {
      throw new Error(`${player.name} stands at "${station.title}", but no .station-modal`);
    }
  }
  await sleep(400); // past the panel's fade-in
  await opened();
  await coolReactor(players);
  const solved = await pressTogether(players, station);
  const line = `"${station.title}"`;
  await inGroup('audio', () => checkRadioVoice(players[0], solved.listening, line));
}

/**
 * The two tiles beside the hatch the crew runs for: diagonally below it to
 * the right where that is free floor — as the Systemcheck has it — else the
 * nearest free floor round it; the first for the host, the second for the
 * guest. Throws where fewer than two are free.
 */
function besideTheHatch(map, exit) {
  const solid = furniture(map);
  const free = ({ x, y }) =>
    map.tiles[y]?.[x] === '.' && !solid.has(`${x},${y}`) && !(x === exit.x && y === exit.y);
  const round = [
    [1, 1],
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ]
    .map(([dx, dy]) => ({ x: exit.x + dx, y: exit.y + dy }))
    .filter(free);
  if (round.length < 2) {
    throw new Error(`fewer than two free tiles beside the hatch at ${exit.x},${exit.y}`);
  }
  return round.slice(0, 2);
}

/** What the host's page says of the escape: the goal, the checklist, the clock. */
async function escapeHud(page) {
  return page.evaluate(() => {
    const text = (selector) => document.querySelector(selector)?.textContent?.trim() ?? null;
    const mates = [...document.querySelectorAll('.escape-mate')].map(
      (li) => `${li.textContent.trim()}${li.classList.contains('escape-mate--out') ? ' ✓' : ' …'}`,
    );
    return {
      goal: text('.stage-goal--escape h1'),
      mates,
      clock: document.querySelector('.stage-clock .countdown')?.className ?? 'no clock',
    };
  });
}

/** In the escape: the music under pressure, and what each page keeps decoded. */
async function soundOfTheEscape(host, guest) {
  await escapeMusic(host);
  await audioKept([host, guest], 'in the escape');
}

/**
 * escape.png: the hatch open and the siren on — the light turned red, the
 * clock pulsing, the checklist under the goal. The host walks up beside the
 * hatch and its frames are sampled there (the escape's quiet window); the
 * guest steps onto it and is ticked off. The shot waits until the hatch has
 * ground open. Fails unless the goal, the checklist and the clock say so.
 */
async function captureEscape(host, guest) {
  const open = () => host.seen.view.map?.exit?.open === true;
  if (!(await until(open, 5000))) {
    throw new Error('every station is solved, but the hatch did not open');
  }
  const exit = host.seen.view.map.exit;
  const openedAt = Date.now();
  const [beside] = besideTheHatch(host.seen.view.map, exit);
  if (!(await standOn(host, beside))) {
    throw new Error(`${host.name} found no way to ${beside.x},${beside.y} beside the hatch`);
  }
  const siren = 'in the escape, the siren on';
  const pacing = () => pace(host, SAMPLE_MS);
  await frameWindow(host.page, siren, pacing);
  await inGroup('graphics', () => keySceneAtTwo(host, siren, pacing, 'escape-dpr2.png'));
  await inGroup('audio', () => soundOfTheEscape(host, guest));
  const guestId = guest.seen.view.you.id;
  const ticked = () => host.seen.view.map?.exit?.atExit.includes(guestId) === true;
  if (!(await standOn(guest, exit)) || !(await until(ticked, 3000))) {
    throw new Error(`${guest.name} did not get onto the hatch, or the checklist never ticked`);
  }
  await inGroup('audio', () => partnerSide(host, guest, 'at the hatch'));
  await sleep(Math.max(600, openedAt + 2400 - Date.now())); // the hatch ground open, the light red
  await capture(host.page, 'escape.png');
  const hud = await escapeHud(host.page);
  console.log(
    `escape.png         ${host.name}: "${hud.goal}", checklist ${hud.mates.join(', ')}, ` +
      `clock "${hud.clock}"`,
  );
  const tickedOff = hud.mates.some((mate) => mate.startsWith(guest.name) && mate.endsWith('✓'));
  // Amber with minutes left: red is the clock's last minute only.
  const amber = hud.clock.includes('countdown--escape') && !hud.clock.includes('critical');
  if (hud.goal !== 'NOTAUSGANG ENTRIEGELT' || !tickedOff || !amber) {
    fail(`escape.png: goal "${hud.goal}", checklist ${hud.mates.join(', ')}, clock ${hud.clock}`);
  }
}

/** The end screen whole: the window as tall as the screen runs, then back. */
async function captureWholeEnd(page) {
  await page.locator('.standing, .standing-line').first().waitFor({ timeout: 5000 }).catch(() => {});
  const before = page.viewportSize();
  const height = await page.evaluate(() => {
    const content = document.querySelector('.content');
    return Math.ceil(content.getBoundingClientRect().top + content.scrollHeight + 4);
  });
  await page.setViewportSize({ width: before.width, height: Math.max(before.height, height) });
  await sleep(500);
  await capture(page, 'end.png');
  await page.setViewportSize(before);
  return height;
}

/**
 * won-phone.png: the guest's title card on a phone held upright; the card
 * may not run out sideways there. Then won-landscape.png: the phone turned
 * sideways (`captureLandscapeCard`).
 */
async function capturePhoneCard(guest) {
  const { page } = guest;
  await page.setViewportSize({ width: SIZES[2].width, height: SIZES[2].height });
  if (!(await attached(page.locator('.end-title'), 6000))) {
    throw new Error(`${guest.name}'s page never showed the title card`);
  }
  await sleep(1700); // past the card's way out of the white
  await capture(page, 'won-phone.png');
  const over = await sideways(page, '.content');
  console.log(
    `won-phone.png      ${guest.name} @ 420x760: ` +
      (over > 0 ? `!! +${over}px sideways` : 'the card fits sideways'),
  );
  if (over > 0) {
    fail(`won-phone.png: the end screen runs out ${over}px sideways on a phone`);
  }
  await captureLandscapeCard(guest);
}

/**
 * won-landscape.png: the title card on a phone held sideways, 844×390, in two
 * columns — the crew's shot left; the word, the time and the rank right, all
 * of them in the window, and the top bar on one line. Fails where the scene
 * is not beside the words, or the facts lie below the window's foot.
 */
async function captureLandscapeCard(guest) {
  const { page } = guest;
  const turned = SIZES[3];
  await page.setViewportSize({ width: turned.width, height: turned.height });
  await sleep(500);
  await capture(page, 'won-landscape.png');
  const layout = await page.evaluate(() => {
    const box = (selector) => document.querySelector(selector)?.getBoundingClientRect() ?? null;
    const [scene, word, facts] = ['.end-scene', '.end-title-word', '.end-facts'].map((selector) =>
      box(`.end-title ${selector}`),
    );
    const bar = document.querySelector('.topbar');
    // One line: the bar no higher than twice its tallest item — a second row would be.
    const tallest = Math.max(0, ...[...(bar?.children ?? [])].map((c) => c.offsetHeight));
    const oneLine = bar !== null && bar.offsetHeight < 2 * tallest;
    return { scene, word, facts, oneLine, barHeight: bar?.offsetHeight ?? 0 };
  });
  const { scene, word, facts, oneLine, barHeight } = layout;
  const columns = scene !== null && word !== null && facts !== null &&
    scene.right <= word.left && scene.right <= facts.left;
  const inView = facts !== null && facts.bottom <= turned.height;
  console.log(
    `won-landscape.png  ${guest.name} @ ${turned.width}x${turned.height}: ` +
      `${columns ? 'two columns' : '!! not two columns'}, ` +
      `the facts ${inView ? 'in the window' : '!! below its foot'}, ` +
      `the top bar ${oneLine ? 'one line' : '!! wrapped'} (${barHeight}px)`,
  );
  if (!columns || !inView || !oneLine) {
    fail(`won-landscape.png: two columns ${columns}, facts in view ${inView}, bar ${oneLine}`);
  }
}

/** A won card's figure counts as mid-jump this far off the ground, tiles (it jumps 10/64). */
const JUMP_SHOWN = 0.12;
/** How long the card gets for one of its figures to be caught mid-jump: each jumps every 1.6 s. */
const JUMP_WAIT_MS = 5000;
/** Whether figure-celebrate.png was taken: only a run played to its end has a won card. */
let celebrateShot = false;

/**
 * Whether the won card's figures lie wholly in the window, below the top bar: a figure out of
 * it stops moving (client CrewFigure.tsx `runFigure`), its probe keeping its last pose.
 */
function figuresInView(page) {
  return page.locator('.end-title').evaluate((card) => {
    const bar = document.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 0;
    const figures = [...card.querySelectorAll('.end-mate canvas')];
    return (
      figures.length > 0 &&
      figures.every((figure) => {
        const box = figure.getBoundingClientRect();
        return box.top >= bar && box.bottom <= globalThis.innerHeight;
      })
    );
  });
}

/**
 * figure-celebrate.png: the host's won card at 1440×1000, scrolled back to its top — „Bild
 * speichern" (captureAchievements) scrolls it down, and on a page whose card runs taller its
 * figures leave the window and stand still — and shot while a figure of the crew is high in
 * its jump, the page holding its frames from that one through the shot, still in the air after
 * it as the figures' probe says (figureShot). Fails
 * where the figures do not lie in the window, a figure on the card does not celebrate, or none
 * is caught in the air within JUMP_WAIT_MS.
 */
async function captureCelebrate(page) {
  celebrateShot = true;
  const before = page.viewportSize();
  await page.setViewportSize(COLD_OPEN);
  await page.locator('.end-title').evaluate((card) => {
    for (let box = card.parentElement; box !== null; box = box.parentElement) {
      box.scrollTop = 0;
    }
  });
  await sleep(500);
  const inView = await figuresInView(page);
  const caught = await figureShot(page, {
    pose: { mood: 'celebrate', key: 'rise', least: JUMP_SHOWN },
    ms: JUMP_WAIT_MS,
  });
  await keepFigureShot(page, 'figure-celebrate.png', caught);
  reportCelebrate(caught, (await figuresOn(page)) ?? [], inView);
  if (before !== null) {
    await page.setViewportSize(before);
  }
  await sleep(300);
}

/** figure-celebrate.png's line in the log; the run fails where the crew was not caught so. */
function reportCelebrate({ found, after, held }, shot, inView) {
  const cheering = shot.filter((figure) => figure.mood === 'celebrate').length;
  console.log(
    `figure-celebrate.png Anna's card @ ${COLD_OPEN.width}x${COLD_OPEN.height}: ` +
      (inView ? '' : '!! its figures out of the window; ') +
      (found === null
        ? '!! no figure caught in the air'
        : `${found.color} ${found.rise.toFixed(3)} tiles up, held there, ` +
          `${after?.rise.toFixed(3) ?? '?'} once shot${held ? '' : ' !! landed'}`) +
      `; ${cheering} of ${shot.length} figures celebrating`,
  );
  if (!inView || !held || shot.length === 0 || cheering !== shot.length) {
    fail(
      `figure-celebrate.png: ${cheering} of ${shot.length} figures celebrate, in the window ` +
        `${inView}, caught in the air ${held}`,
    );
  }
}

/**
 * pullback.png, won.png, end.png: the host steps onto the hatch beside the
 * guest and the run is won. The world plays its end — pullback.png in the
 * middle of it — then the end screen opens on its title card (won.png),
 * its crew jumping (figure-celebrate.png), and end.png has all of it. The
 * audience's page has to show the same card, its crew jumping too
 * (won-audience.png).
 */
async function captureEnd(host, watcher) {
  const exit = host.seen.view.map.exit;
  // One straight walk: once the run is won the world takes no keys, so no step corrects it.
  const won = () => host.seen.view?.phase === 'won';
  const walk = walkStraight(host, exit.x + 0.5, exit.y + 0.5);
  if (!(await until(won, 5000))) {
    throw new Error('both stand on the hatch, but the run was not won');
  }
  const wonAt = Date.now();
  await walk;
  await sleep(700);
  await capture(host.page, 'pullback.png');
  const card = host.page.locator('.end-title');
  if (!(await attached(card, 6000))) {
    throw new Error('the run was won, but no title card came up');
  }
  const cardAt = Date.now() - wonAt;
  await sleep(1700); // past the card's way out of the white
  await capture(host.page, 'won.png');
  await captureAchievements(host);
  const says = await textOf(card.locator('.end-title-word'));
  const figures = await card.locator('.end-mate canvas').count();
  const facts = (await textOf(card.locator('.end-facts')))?.replace(/\s+/g, ' ') ?? 'none';
  await inGroup('graphics', () => captureCelebrate(host.page));
  const tall = await captureWholeEnd(host.page);
  const watched = watcher.locator('.spectate .end-title-word');
  const audience = (await attached(watched, 6000)) ? await textOf(watched) : null;
  if (audience !== null) {
    await sleep(1700); // past the card's way out of the white there too
    await capture(watcher, 'won-audience.png');
  }
  const crowd = ((await figuresOn(watcher)) ?? []).filter((f) => f.mood === 'celebrate').length;
  console.log(
    `won.png            ${host.name}: the card after ${seconds(cardAt)}, "${says}", ` +
      `${figures} figures outside, "${facts}"; end.png ${tall}px tall; ` +
      `the audience's card "${audience ?? '!! none'}", ${crowd} figures celebrating on it`,
  );
  if (says !== 'GESCHAFFT' || figures !== 2 || audience !== 'GESCHAFFT' || crowd !== 2) {
    fail(`won.png: "${says}", ${figures} figures, the audience's card "${audience}" (${crowd})`);
  }
  await inGroup('audio', () => checkEndMusic(host.page));
}

/**
 * The won card's music on the host's page: its card asked for the won sting and theme — the
 * theme playing, or none while it awaits its render — or the run fails.
 */
async function checkEndMusic(page) {
  const { asked, line, playing } = await endThemeOf(page);
  const theme = playing ?? 'no theme (awaiting its render?)';
  const word = line == null ? 'no last word' : `the last word „${line}"`;
  console.log(`end music          the card asked for its ${asked} sting, ${word}, then ${theme}`);
  if (asked !== 'won') {
    fail(`end music: the won card asked for ${asked}`);
  }
}

/**
 * next-mission.png: the end screen of a won run whose mission leads on to
 * another offers it as the main button, „Nochmal" beside it. The guest
 * clicks it, then the host, whose click names the mission; it has to open
 * on both pages, with the power on where it has an intro. Throws where the
 * button is missing, fails where the next run does not come up.
 */
async function captureNextMission(host, guest) {
  const onward = (page) =>
    page.locator('.end-screen .actions button.primary', { hasText: 'Weiter:' });
  if (!(await attached(onward(host.page), 5000))) {
    throw new Error('the won run leads on to another mission, but no „Weiter" on its end screen');
  }
  await host.page.locator('.end-screen .actions').scrollIntoViewIfNeeded();
  await sleep(400);
  await capture(host.page, 'next-mission.png');
  const label = await textOf(onward(host.page));
  const again = host.page.locator('.end-screen .actions button', { hasText: 'Nochmal' });
  const beside = await textOf(again);
  const next = host.seen.view.nextMissionId;
  const guestReady = () => host.seen.view.players.some((p) => p.name === guest.name && p.ready);
  await onward(guest.page).click();
  const confirmed = await until(guestReady, 3000);
  await onward(host.page).click();
  const there = ({ seen }) => seen.view?.phase === 'playing' && seen.view.missionId === next;
  const opened = await until(() => [host, guest].every(there), START_MS);
  const lit = opened && host.seen.view.lights.out === false;
  const yes = confirmed ? 'said yes' : '!! no yes from the guest';
  const outcome = opened
    ? `${next} opened on both pages, ${lit ? 'the power on' : '!! the lights out'}`
    : `!! ${next} never opened`;
  console.log(
    `next-mission.png   ${host.name}: "${label}", beside it "${beside}"; ` +
      `${guest.name} ${yes}, then ${host.name}: ${outcome}`,
  );
  if (!label?.startsWith('Weiter: ') || beside !== 'Nochmal' || !confirmed || !opened || !lit) {
    fail(`next-mission.png: "${label}" beside "${beside}", ${next} opened ${opened}, lit ${lit}`);
  }
  await inGroup('audio', () => checkEndMusicGone(host.page));
}

/** The end card's music gone with its card once the next run is up; or the run fails. */
async function checkEndMusicGone(page) {
  const { asked } = await endThemeOf(page);
  console.log(`end music          ${asked === null ? 'gone with its card' : `!! still ${asked}`}`);
  if (asked !== null) {
    fail(`end music: the next run still holds the ${asked} card's music`);
  }
}

/**
 * The Systemcheck on its pinned seed to the end: the Kabelprüfung, the
 * Synchronkalibrierung, the escape and the win (escape.png, pullback.png,
 * won.png, end.png, won-phone.png), then on into the mission it leads on to
 * (next-mission.png).
 */
async function playToTheEnd(host, guest, watcher, pinned) {
  await cutPinnedWire(host, guest, pinned);
  await viewsCaughtUp([host, guest]);
  await pressLastSync([host, guest]);
  await captureEscape(host, guest);
  await captureEnd(host, watcher);
  await capturePhoneCard(guest);
  await captureNextMission(host, guest);
  await captureAccount(host, guest);
}

/** What the first row of „Meine Einsätze" has to say of the Systemcheck just won. */
const WON_ROW = [/Systemcheck/, /Geschafft/, /Anna/, /Ben/];

/**
 * my-runs.png and account-delete.png, after the won Systemcheck: a second tab of the host's
 * browser — its pass, its account — opens „Meine Einsätze" off the menu, the run just won leading
 * the list with the crew and a rank, and fitting a phone sideways; then the settings delete the
 * account at the second word, „Konto löschen" and „Endgültig löschen" (account-delete.png shows
 * the first answered), the top bar's account says it has no name and no runs, and „Meine
 * Einsätze" lists nothing any more. The run fails wherever that does not hold.
 */
async function captureAccount(host, guest) {
  const page = await openPage(host.page.context(), 'host tab');
  try {
    await page.goto(paged(BASE));
    const row = await captureMyRuns(page);
    await page.locator('.history-back').click();
    await captureLogin(page, host, guest);
    await deleteAccount(page);
    const said = await page.locator('.bar-account').getAttribute('aria-label');
    await page.locator('.menu-item', { hasText: 'Meine Einsätze' }).click();
    const empty = await attached(page.getByText('Noch kein Einsatz mit diesem Konto.'), 10_000);
    const gone = said === 'Konto: Ohne Namen';
    console.log(
      `account-delete.png ${host.name}'s account deleted: the bar says "${said}"` +
        `${gone ? ', no name, no runs' : ' !! not emptied'}` +
        (empty ? ', „Meine Einsätze" empty' : ', !! „Meine Einsätze" still lists runs'),
    );
    if (!gone || !empty) {
      fail(`account-delete: the bar says "${said}", runs listed ${!empty} (row ${row})`);
    }
  } finally {
    await page.close();
  }
}

/**
 * my-runs.png: „Meine Einsätze" off the menu of `page`, its first row the run just won (WON_ROW)
 * with a rank, the page fitting both the window and a phone; the row's text, for the log.
 */
async function captureMyRuns(page) {
  await page.locator('.menu-item', { hasText: 'Meine Einsätze' }).click();
  const first = page.locator('.my-runs-table tbody tr').first();
  if (!(await attached(first, 10_000))) {
    fail('my-runs: „Meine Einsätze" lists no run after the won Systemcheck');
    return null;
  }
  await sleep(300);
  await capture(page, 'my-runs.png');
  const row = (await first.innerText()).replace(/\s+/g, ' ').trim();
  const ranked = (await first.locator('.my-runs-rank').count()) === 1;
  const { width, height } = page.viewportSize();
  await overflow(page, `my-runs @ ${width}x${height}`);
  await page.setViewportSize({ width: SIZES[2].width, height: SIZES[2].height });
  await sleep(300);
  const over = await sideways(page, '.content');
  await page.setViewportSize({ width, height });
  const holds = WON_ROW.every((part) => part.test(row)) && ranked;
  console.log(
    `my-runs.png        first row "${row}"${ranked ? '' : ' !! no rank'}; ` +
      (over > 0 ? `!! +${over}px sideways on a phone` : 'fits a phone sideways'),
  );
  if (!holds || over > 0) {
    fail(`my-runs: first row "${row}", ranked ${ranked}, ${over}px sideways on a phone`);
  }
  return row;
}

/** The Kennwort the walkthrough's accounts take (`captureLogin`). */
const KENNWORT = 'Kaltenbrunn 1986';

/**
 * What „Konto"'s Ausweis shows on `page`, read off it: the size of its smallest text and of the
 * Ausweisnummer, the least contrast of its texts against what they stand on, the lowest of its
 * controls, whether its last control stands within the settings' view, and how far the card runs
 * out sideways.
 */
function loginLook(page) {
  return page.evaluate(() => {
    const style = (el) => globalThis.getComputedStyle(el);
    const luminance = (color) => {
      const [r, g, b] = (color.match(/[\d.]+/g) ?? []).slice(0, 3).map((c) => {
        const v = Number(c) / 255;
        return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    // What a text stands on: the nearest ground with a colour of its own.
    const groundOf = (el) => {
      for (let at = el; at !== null; at = at.parentElement) {
        const ground = style(at).backgroundColor;
        if (!/rgba\([^)]*,\s*0\)$/.test(ground) && ground !== 'transparent') {
          return luminance(ground);
        }
      }
      return 0;
    };
    const shown = (el) => el.getBoundingClientRect().height > 0;
    const section = document.querySelector('.settings-login');
    const texts = [...section.querySelectorAll('p, span, code, button')].filter(
      (el) => shown(el) && el.textContent.trim() !== '',
    );
    const contrast = Math.min(
      ...texts.map((el) => {
        const [light, dark] = [luminance(style(el).color), groundOf(el)].sort((a, b) => b - a);
        return (light + 0.05) / (dark + 0.05);
      }),
    );
    const number = section.querySelector('.settings-login-big, .settings-login-code');
    const controls = [...section.querySelectorAll('button, input')].filter(shown);
    const last = controls.at(-1)?.getBoundingClientRect();
    const view = document.querySelector('.settings-body').getBoundingClientRect();
    const card = document.querySelector('.settings-card');
    return {
      smallest: Math.min(...texts.map((el) => Number.parseFloat(style(el).fontSize))),
      number: number === null ? null : Number.parseFloat(style(number).fontSize),
      contrast,
      lowest: Math.min(...controls.map((el) => Math.round(el.getBoundingClientRect().height))),
      inView: last !== undefined && last.bottom <= view.bottom + 0.5,
      sideways: card.scrollWidth - card.clientWidth,
    };
  });
}

/**
 * What falls short in `look` (`loginLook`): a text under 12 px or under 4.5:1, the Ausweisnummer
 * under `numberAt` px, a control under `target` px, its way on below the fold, the card out
 * sideways; none where nothing does.
 */
function loginFaults(look, target, numberAt) {
  return [
    look.smallest >= 12 ? '' : `!! text at ${look.smallest} px`,
    look.number === null || look.number >= numberAt ? '' : `!! the number at ${look.number} px`,
    look.contrast >= 4.5 ? '' : `!! contrast ${look.contrast.toFixed(1)}:1`,
    look.lowest >= target ? '' : `!! a control ${look.lowest} px tall`,
    look.inView ? '' : '!! its way on below the fold',
    look.sideways <= 0 ? '' : `!! +${look.sideways}px sideways`,
  ].filter((fault) => fault !== '');
}

/**
 * Captures `page` as `shot` and judges its Ausweis (`loginLook`, `loginFaults`): its texts at 12
 * px or more and 4.5:1, the Ausweisnummer at `numberAt` px or more where it shows, every control a
 * target of 36 px — 44 under a finger — its last one in sight, nothing out sideways; or the run
 * fails. `what` says what it shows, for the log.
 */
async function judgeLogin(page, shot, what, numberAt = 18) {
  await sleep(300);
  await capture(page, shot);
  const look = await loginLook(page);
  const touch = await page.evaluate(() => globalThis.matchMedia('(pointer: coarse)').matches);
  const faults = loginFaults(look, touch ? 44 : 36, numberAt);
  const { width, height } = page.viewportSize();
  const number = look.number === null ? '' : `, the number ${look.number} px`;
  console.log(
    `${`${shot} `.padEnd(19)}${what} @ ${width}x${height}: smallest ${look.smallest} px` +
      `${number}, contrast ${look.contrast.toFixed(1)}:1, controls ${look.lowest} px` +
      faults.map((fault) => `; ${fault}`).join(''),
  );
  if (faults.length > 0) {
    fail(`${shot}: ${faults.join('; ')}`);
  }
}

/**
 * „Konto" opened in `page`'s settings off the menu, as a player opens it: by the account in the
 * top bar (BarAccount.tsx), behind the menu's shutter, on its own tab.
 */
async function openKonto(page) {
  await page.locator('.bar-account').click();
  await page.locator('.settings-tab--on[data-tab="konto"]').waitFor({ timeout: 5000 });
  await page.locator('.settings-login').waitFor({ timeout: 10_000 });
}

/**
 * A first Kennwort for the account of `page`'s pass in „Konto": typed twice and set, the
 * Ausweisnummer minted shown large till „Notiert" — captured as `shot` where given. Returns the
 * Ausweisnummer; null where none came.
 */
async function setKennwort(page, shot = null) {
  await openKonto(page);
  await page.locator('[data-login="set"]').click();
  await page.locator('input[name="password"]').fill(KENNWORT);
  await page.locator('input[name="again"]').fill(KENNWORT);
  await page.locator('.settings-login-send').click();
  const big = page.locator('.settings-login-big');
  if (!(await attached(big, 15_000))) {
    return null;
  }
  const number = (await big.textContent())?.trim() ?? null;
  if (shot !== null) {
    await judgeLogin(page, shot, `the Ausweisnummer ${number} minted`, 24);
  }
  await page.locator('.settings-login-noted').click();
  await page.keyboard.press('Escape');
  await page.locator('.settings-card').waitFor({ state: 'hidden', timeout: 3000 });
  return number;
}

/** The first row of „Meine Einsätze" on `page`, and the seat marked in it; null where none came. */
async function firstRun(page) {
  await page.locator('.menu-item', { hasText: 'Meine Einsätze' }).click();
  const first = page.locator('.my-runs-table tbody tr').first();
  if (!(await attached(first, 10_000))) {
    await page.locator('.history-back').click();
    return null;
  }
  const row = (await first.innerText()).replace(/\s+/g, ' ').trim();
  const you = (await first.locator('.my-runs-you').textContent())?.trim() ?? null;
  await page.locator('.history-back').click();
  return { row, you };
}

/**
 * The Ausweis of the won Systemcheck's accounts: the host's tab `page` sets a Kennwort
 * (account-password.png, the number large), a tab of the guest's browser sets one too; a second
 * browser of the guest's — another device, a guest of its own — signs into the host's account by
 * „Konto"'s „Anmelden" (account-signin.png, the form filled) and finds the run with the host's
 * seat marked in „Meine Einsätze", then switches to the guest's account in one go
 * (account-switch.png, the form filled) on a new pass and finds the guest's seat marked. The run
 * fails wherever that does not hold.
 */
async function captureLogin(page, host, guest) {
  const hosts = await setKennwort(page, 'account-password.png');
  const tab = await openPage(guest.page.context(), 'guest tab');
  const guests = await (async () => {
    await tab.goto(paged(BASE));
    return setKennwort(tab).finally(() => tab.close());
  })();
  if (hosts === null || guests === null) {
    fail(`account-password: no Ausweisnummer minted (host ${hosts}, guest ${guests})`);
    return;
  }
  const device = await browser.newContext({ viewport: SIZES[0] });
  try {
    const other = await openPage(device, 'guest device');
    await other.goto(paged(BASE));
    await signInOn(other, hosts, host.name);
    await switchOn(other, guests, guest.name);
  } finally {
    await device.close();
  }
}

/**
 * What is wrong with `run`, the first row of „Meine Einsätze" (`firstRun`), where it should be the
 * won Systemcheck (WON_ROW) with `name`'s seat marked; '' where nothing is.
 */
function wrongRun(run, name) {
  if (run === null) {
    return '!! „Meine Einsätze" lists nothing';
  }
  if (!WON_ROW.every((part) => part.test(run.row))) {
    return `!! the first row "${run.row}"`;
  }
  return run.you === name ? '' : `!! ${run.you ?? 'nobody'} marked, not ${name}`;
}

/** Logs `label`'s line — what was seen, then each fault — and fails the run where any came. */
function judged(label, seen, faults) {
  const wrong = faults.filter((fault) => fault !== '');
  console.log(`${label.padEnd(19)}${seen}${wrong.map((fault) => `; ${fault}`).join('')}`);
  if (wrong.length > 0) {
    fail(`${label}: ${wrong.join('; ')}`);
  }
}

/**
 * `page`, a device of its own, signs into the account of `number` by „Konto"'s „Anmelden"
 * (account-signin.png) and finds the run with `name`'s seat marked; or the run fails.
 */
async function signInOn(page, number, name) {
  await openKonto(page);
  await page.locator('[data-login="sign-in"]').click();
  await page.locator('.settings-login input[name="number"]').fill(number.toLowerCase());
  await page.locator('.settings-login input[name="password"]').fill(KENNWORT);
  await judgeLogin(page, 'account-signin.png', `${number} typed in`);
  await page.locator('.settings-login-send').click();
  const signed = await attached(page.getByText('Angemeldet.'), 15_000);
  await page.keyboard.press('Escape');
  const run = await firstRun(page);
  judged('account-signin', `signed into ${number}; „Meine Einsätze" marks ${run?.you}`, [
    signed ? '' : '!! not signed in',
    wrongRun(run, name),
  ]);
}

/**
 * `page` switches to the account of `number` in „Konto" (account-switch.png): the page loads
 * anew on a new pass, and „Meine Einsätze" marks `name`'s seat; or the run fails.
 */
async function switchOn(page, number, name) {
  const passOf = () =>
    page.evaluate(() => JSON.parse(globalThis.localStorage.getItem('escapelab-pass')).id);
  const before = await passOf();
  await openKonto(page);
  await page.locator('[data-login="switch"]').click();
  await page.locator('.settings-login input[name="number"]').fill(number);
  await page.locator('.settings-login input[name="password"]').fill(KENNWORT);
  await judgeLogin(page, 'account-switch.png', `${number} typed in`);
  const loaded = settled(page.waitForEvent('load', { timeout: 15_000 }));
  await page.locator('.settings-login-send').click();
  const anew = await loaded;
  await page.locator('.menu-item').first().waitFor({ timeout: 10_000 });
  const fresh = (await passOf()) !== before;
  const run = await firstRun(page);
  judged('account-switch', `switched to ${number}; „Meine Einsätze" marks ${run?.you}`, [
    anew ? '' : '!! not loaded anew',
    fresh ? '' : '!! on the same pass',
    wrongRun(run, name),
  ]);
}

/**
 * The account of `page`'s pass deleted in the settings' „Konto": „Konto löschen" asks first,
 * saying what goes (account-delete.png), „Endgültig löschen" sends it off, the settings say it is
 * gone, and Esc closes them.
 */
async function deleteAccount(page) {
  await page.locator('.menu-item', { hasText: 'Einstellungen' }).click();
  await page.locator('.settings-tab[data-tab="konto"]').click();
  await page.locator('.settings-account-delete').click();
  await page.locator('.settings-account-ask').waitFor({ timeout: 5000 });
  await sleep(400);
  const inSight = await page.locator('.settings-account-actions').evaluate((actions) => {
    const card = actions.closest('.settings-card').getBoundingClientRect();
    return actions.getBoundingClientRect().bottom <= card.bottom + 0.5;
  });
  await capture(page, 'account-delete.png');
  if (!inSight) {
    fail('account-delete: „Endgültig löschen" asked below the settings’ fold');
  }
  await clickText(page, 'Endgültig löschen');
  const gone = await attached(page.getByText('Konto gelöscht.', { exact: false }), 10_000);
  if (!gone) {
    fail('account-delete: the settings never said the account is gone');
  }
  await page.keyboard.press('Escape');
  await page.locator('.settings-card').waitFor({ state: 'hidden', timeout: 3000 });
}

/**
 * Where the mission's seed is pinned — the Systemcheck's wiring box,
 * Blackout's every station — the walkthrough plays the run out to the card;
 * elsewhere the captures of the end are skipped, saying why. Where the run plays graphics, the
 * hatch's dust is watched for meanwhile, and the watch stopped however the play ends: one
 * left polling after a step threw would hold the process open, and a CI job
 * with it, until the job's time limit.
 */
async function playPinnedOut(anna, ben, watcher) {
  const stopHatchDust = whenOn(
    'graphics',
    () => watchHatchDust(watcher, anna.seen),
    async () => undefined,
  );
  try {
    const mission = MISSION.toLowerCase();
    const pinned = mission === 'systemcheck' ? PINNED_WIRING.get(SEED) : undefined;
    if (pinned !== undefined) {
      await playToTheEnd(anna, ben, watcher, pinned);
    } else if (mission === 'blackout' && SEED === BLACKOUT_PLAN.seed) {
      await playBlackoutToTheEnd(anna, ben, watcher);
      skip('next-mission.png', 'Blackout leads on to no other mission');
      for (const shot of ['my-runs.png', 'account-password.png', 'account-signin.png']) {
        skip(shot, 'taken after the won Systemcheck, with account-delete.png');
      }
      skip('account-switch.png', 'taken after the won Systemcheck, with account-delete.png');
    } else if (mission === 'blackout') {
      skip('escape.png', `seed ${SEED} is not the one tools/fixtures/blackout-plan.json pins`);
    }
  } finally {
    await stopHatchDust();
  }
}

// ── the Übungshalle's drill: every station type once, in any order, without a clock ──────────
//
// A room of its own, before the walkthrough, in a Systemcheck run (a Blackout run leaves it to
// that one): Anna opens a round of the Übungshalle on the seed tools/fixtures/hall-plan.json is
// made for, Ben joins by its code, and the run starts, lit and without an intro. Past the briefing
// an audience joins (hall-overview.png), both walk past the sign, every station is played in the
// plan's order (hall-<type>.png), and the last one wins the run (hall-won.png). Any step that
// fails, fails the run.

/** How long a move of the hall's plan gets for its effect to reach the mover's page, ms. */
const HALL_MOVE_MS = 3000;
/** How long the hall's button is held at most for the digit its release waits for, ms. */
const HOLD_FOR_DIGIT_MS = 12_000;
/** The top rank's words for a run without a clock (core grade.ts), as the won card prints them. */
const CLOCKLESS_TOP = 'keine Notiz gebraucht';

/**
 * Fails the drill where the Übungshalle deals other than its pinned plan holds: the hall or one
 * of its modules changed since the plan was written.
 */
function hallDiffers(what, shown, pinned) {
  throw new Error(
    `Übungshalle seed ${HALL_PLAN.seed} no longer deals the pinned ${what}: ${shown} instead of ` +
      `${pinned} — write tools/fixtures/hall-plan.json anew (core test/writeHall.ts)`,
  );
}

/**
 * The control on an open device that makes an input of the hall's plan, by station type: a
 * selector inside the device, from the input and the mover's view of the puzzle — a wire stands
 * where the view lists its id. The button and the Rechnernetz have drivers of their own
 * (HALL_DRIVERS).
 */
const HALL_CONTROLS = {
  'button-sync': () => '.big-button',
  wiring: ({ wireId }, puzzle) =>
    `.wiring-wire >> nth=${puzzle.wires.findIndex((wire) => wire.id === wireId)}`,
  keypad: ({ keyIndex }) => `.keypad-key >> nth=${keyIndex}`,
  switches: ({ check, switchIndex }) =>
    check === true ? '.switches-check' : `.switches-item >> nth=${switchIndex}`,
  simon: ({ color }) => `.simon-key.simon-${color}`,
  maze: ({ dir }) => `.maze-btn--${['up', 'right', 'down', 'left'][dir]}`,
  memory: ({ position }) => `.memory-key >> nth=${position}`,
  morse: ({ transmit, tune }) =>
    transmit === true
      ? '.morse-send'
      : `button[aria-label="Frequenz ${tune < 0 ? 'runter' : 'hoch'}"]`,
  signal: ({ press }) => `button.signal-key[data-token="${press}"]`,
  circuit: ({ probe, cut }) =>
    probe === undefined
      ? `.circuit-board [data-index="${cut}"]`
      : `.circuit-probe[data-index="${probe}"]`,
};

/**
 * A move of the hall's button on the host's device, as a hand makes it: a press is a click; a
 * hold keeps the pointer down on the button until the view says it is held; the release lets it
 * up once the device's clock — the time run, in the hall — shows the digit the plan lets go on.
 * Throws where the hold does not take or the digit never comes.
 */
async function buttonMove(host, station, { kind }) {
  const { page, name } = host;
  const face = page.locator('.station-modal .button-face');
  if (kind === 'press') {
    await face.click({ timeout: HALL_MOVE_MS });
    return;
  }
  if (kind === 'hold') {
    await face.hover({ timeout: HALL_MOVE_MS });
    await page.mouse.down();
    if (!(await until(() => host.seen.view.puzzle?.holding === true, HALL_MOVE_MS))) {
      throw new Error(`${name} holds the button of "${station.title}", but it is not held`);
    }
    return;
  }
  const digit = String(station.releaseAt);
  const shows = (wanted) =>
    document.querySelector('.station-modal .button-clock-time')?.textContent?.includes(wanted) ===
    true;
  const wait = { timeout: HOLD_FOR_DIGIT_MS, polling: 50 };
  if (!(await settled(page.waitForFunction(shows, digit, wait)))) {
    throw new Error(`the clock at "${station.title}" showed no ${digit} while ${name} held on`);
  }
  await page.mouse.up();
}


/** Who makes a move: the host the operator's, the guest the partner's, both the whole crew's. */
const moversOf = ({ host, guest }, { by }) =>
  by === 'everyone' ? [host, guest] : [by === 'partner' ? guest : host];

/**
 * A move of the hall's plan on the devices of its movers at once — the control HALL_CONTROLS
 * names clicked on each — then its effect in a mover's view, or the solve. Throws where none
 * shows.
 */
async function deviceMove(crew, station, move) {
  const movers = moversOf(crew, move);
  const index = crew.host.seen.view.currentPuzzleIndex;
  const before = movers.map((player) => JSON.stringify(player.seen.view.puzzle));
  const control = HALL_CONTROLS[station.type];
  await Promise.all(
    movers.map(({ page, seen }) =>
      page
        .locator('.station-modal')
        .locator(control(move.input, seen.view.puzzle))
        .click({ timeout: HALL_MOVE_MS }),
    ),
  );
  const shown = () =>
    crew.host.seen.view.currentPuzzleIndex > index ||
    movers.some((player, i) => JSON.stringify(player.seen.view.puzzle) !== before[i]);
  if (!(await until(shown, HALL_MOVE_MS))) {
    const who = movers.map((player) => player.name).join(' and ');
    throw new Error(`${who} at "${station.title}": ${JSON.stringify(move.input)} changed nothing`);
  }
}

/**
 * A move of the hall's Zugangskontrolle on the devices, as the crew makes it: a login on the
 * terminal's key, the account typed; a token read off the guest's device once it shows the
 * account the prompt asks for (`readToken`) — the device's, not the plan's digits, which were the
 * solver's on its own clock — and sent on the pad; a door released on its key. Throws where the
 * guest holds no device or a step does not take.
 */
async function accessMove({ host, guest }, input) {
  if (input.cmd === 'login') {
    await accessLogin(host, input.account, false);
    return;
  }
  if (input.cmd === 'freigeben') {
    await releaseDoor(host, input.door);
    return;
  }
  const device = accessView(guest)?.device ?? null;
  if (device === null) {
    throw new Error(`${guest.name} holds no token device at the Zugangskontrolle`);
  }
  const account = accessView(host)?.terminal?.prompt;
  const { digits } = await readToken(guest, account, turnMsOf(device.periodSec));
  await sendToken(host, digits, false);
}

/**
 * A move of the hall's Anlaufsteuerung at its mover's console — the host's console A, the
 * guest's B —: a command pressed on the terminal's keys (`startupCommand`), a breaker closed
 * once the ladder shows the pulse on its marked steps (`startupBreaker`), not at the plan's moment,
 * which was the solver's on its own clock.
 */
async function startupMove(crew, move) {
  const [player] = moversOf(crew, move);
  if ('breaker' in move.input) {
    await startupBreaker(player, move.input.breaker);
    return;
  }
  await startupCommand(player, move.input, false);
}

/**
 * The stations whose moves are not a control clicked on their device: the button, held on the
 * clock (`buttonMove`), the Rechnernetz, its commands put together on the terminal's keys and
 * its switches thrown at the rack (`serversMove`), the Zugangskontrolle (`accessMove`) and the
 * Anlaufsteuerung (`startupMove`). The Paketfilter takes no moves one by one: the crew follows
 * its pages (`followFirewall`).
 */
const HALL_DRIVERS = {
  button: ({ host }, station, move) => buttonMove(host, station, move.input),
  servers: ({ host, guest }, _station, move) =>
    serversMove({ terminal: host, rack: guest }, move, false),
  access: (crew, _station, move) => accessMove(crew, move.input),
  startup: (crew, _station, move) => startupMove(crew, move),
};

/** How the walkthrough makes a move at a station of `type`; null for a type it knows no way of. */
function driverOf(type) {
  if (type in HALL_DRIVERS) {
    return HALL_DRIVERS[type];
  }
  return type in HALL_CONTROLS ? deviceMove : null;
}

/**
 * The stations of the hall the crew works by following their pages, not move by move: the
 * Paketfilter, marking what the plan's `hostile` names (`followFirewall`).
 */
const HALL_FOLLOWERS = {
  firewall: ({ host, guest }, station) =>
    followFirewall({ gate: host, analysis: guest }, new Set(station.hostile ?? [])),
};

// The walkthrough's tables are the hall's ways (tools/hallWays.mjs), or it stops as it loads.
const MISWORKED = waysMatch(HALL_WAYS, {
  controls: Object.keys(HALL_CONTROLS),
  drivers: Object.keys(HALL_DRIVERS),
  followers: Object.keys(HALL_FOLLOWERS),
});
if (MISWORKED.length > 0) {
  throw new Error(`the hall's ways and the walkthrough's tables differ: ${MISWORKED.join('; ')}`);
}

/** The tile a target stands on: a station's (first) console, or the source itself. */
const tileOfTarget = (target) => (target.of === 'station' ? target.consoles[0] : target);

/**
 * Where the crew works a station of the hall, from the hall's file: the host at its console A —
 * the only one, where it has one — and the guest at console B where it has two, at the same
 * console where the whole crew presses (the plan's moves are everyone's), else nowhere: the host
 * works a station of one console alone, the guest staying where they stand (null).
 */
function hallPlaces(station) {
  const [a, b] = HALL_MISSION.map.stations.filter((spot) => spot.puzzleId === station.id);
  const at = (spot) => consoleTarget({ ...spot, title: station.title });
  if (b !== undefined) {
    return { host: at(a), guest: at(b) };
  }
  if (station.moves.some((move) => move.by === 'everyone')) {
    return { host: at(a), guest: at(a) };
  }
  return { host: at(a), guest: null };
}

/** `player` opens the device at `target` with E; throws where none comes up. */
async function openDevice(player, target) {
  if (!(await interactUntil(player, player.page.locator('.station-modal'), target))) {
    const at = `${player.name} stands at ${targetSaid(target)}`;
    throw new Error(`${at}, but no .station-modal after ${TRIES}`);
  }
}

/**
 * The crew at its places for a station of the hall (`hallPlaces`), walking there at once, and
 * the device open: the host's E switches the station on, the guest's opens console B or the
 * whole crew's button where the guest has a place. Throws where a walk or a device fails.
 */
async function manHallStation({ host, guest }, station) {
  const places = hallPlaces(station);
  const walks = [
    [host, places.host],
    [guest, places.guest],
  ].filter(([, target]) => target !== null);
  const there = await Promise.all(
    walks.map(([player, target]) => walkNear(player.page, player.seen, tileOfTarget(target))),
  );
  const stuck = walks.filter((_, i) => !there[i]);
  if (stuck.length > 0) {
    const said = stuck.map(([player, target]) => `${player.name} to ${targetSaid(target)}`);
    throw new Error(`no way through the hall: ${said.join(', ')}`);
  }
  await openDevice(host, places.host);
  if (places.guest !== null) {
    await openDevice(guest, places.guest);
  }
}

/**
 * What the host's device opens on, field by field as the plan pins it (`opens`), once the page
 * shows it; the walkthrough fails naming the seed where it differs.
 */
async function checkOpens(host, station) {
  const fields = Object.keys(station.opens);
  const shown = () => JSON.stringify(fields.map((key) => host.seen.view.puzzle?.[key] ?? null));
  const pinned = JSON.stringify(Object.values(station.opens));
  if (!(await until(() => shown() === pinned, HALL_MOVE_MS))) {
    hallDiffers(`"${station.title}"`, shown(), pinned);
  }
}

/** Both devices gone once a station is solved — each closes itself — or the walkthrough throws. */
async function devicesClosed(players, station) {
  for (const { name, page } of players) {
    const gone = page.locator('.station-modal').waitFor({ state: 'hidden', timeout: 3000 });
    if (!(await settled(gone))) {
      throw new Error(`${name}'s device stayed open after "${station.title}" was solved`);
    }
  }
}

/**
 * The plan's moves at a station of the hall, each as its type makes it (`driverOf`) — but where
 * the crew follows the device's pages to the solve (`HALL_FOLLOWERS`).
 */
async function playHallMoves(crew, station) {
  if (HALL_WAYS[station.type] === 'follow') {
    await HALL_FOLLOWERS[station.type](crew, station);
    return;
  }
  const drive = driverOf(station.type);
  for (const move of station.moves) {
    await drive(crew, station, move);
    await sleep(120);
  }
}

/**
 * A station of the hall as the plan takes it: the crew at its places, the device open
 * (`manHallStation`), what the host's device opens on held to the plan, the device shot as it
 * opens (hall-<type>.png), the plan's moves made (`driverOf`), and the station solved without an
 * alarm — or the run fails; then both pages caught up and both devices closed by themselves.
 */
async function playHallStation(crew, station) {
  const { host, guest } = crew;
  const index = host.seen.view.currentPuzzleIndex;
  const alarms = host.seen.view.penaltySeq;
  await manHallStation(crew, station);
  await checkOpens(host, station);
  await sleep(300); // past the device's fade-in
  const shot = `hall-${station.type}.png`;
  await capture(host.page, shot);
  const from = Date.now();
  await playHallMoves(crew, station);
  if (!(await until(() => host.seen.view.currentPuzzleIndex > index, 5000))) {
    throw new Error(`the plan's moves are made at "${station.title}", but it did not solve`);
  }
  const raised = host.seen.view.penaltySeq - alarms;
  console.log(
    `${`${shot} `.padEnd(19)}${host.name} and ${guest.name} at "${station.title}": ` +
      `${station.moves.length} moves in ${seconds(Date.now() - from)}, solved, ` +
      (raised === 0 ? 'no alarm' : `!! ${raised} alarm(s)`),
  );
  if (raised > 0) {
    fail(`${shot}: "${station.title}" solved with ${raised} alarm(s)`);
  }
  await viewsCaughtUp([host, guest]);
  await devicesClosed([host, guest], station);
}

/** Who starts where, as the plan has the draw; the walkthrough fails naming the seed where not. */
function checkHallDraw({ host, guest }) {
  for (const [player, pinned] of [
    [host, HALL_PLAN.spawns.host],
    [guest, HALL_PLAN.spawns.guest],
  ]) {
    const at = player.seen.view.map.yourSpawn;
    if (at.x !== pinned.x || at.y !== pinned.y) {
      hallDiffers(`start of ${player.name}`, `${at.x},${at.y}`, `${pinned.x},${pinned.y}`);
    }
  }
}

/**
 * Both walk up to the Laborkennung at the entrance, as the plan has them before the first
 * station; both views have to name its serial then, the plan's.
 */
async function passTheSign({ host, guest }) {
  const sign = HALL_MISSION.map.edgeworkSign;
  const crew = [host, guest];
  const there = await Promise.all(crew.map((p) => walkNear(p.page, p.seen, sign)));
  if (!there.every(Boolean)) {
    throw new Error(`no way to the Laborkennung at ${sign.x},${sign.y} for the whole crew`);
  }
  const serials = () => crew.map((p) => p.seen.view.edgework?.serial ?? 'none');
  const read = () => serials().every((serial) => serial === HALL_PLAN.serial);
  if (!(await until(read, CATCH_UP_MS))) {
    hallDiffers('Laborkennung', serials().join(' and '), HALL_PLAN.serial);
  }
  console.log(
    `sign               ${host.name} and ${guest.name} read ${HALL_PLAN.serial} at the sign`,
  );
}

/**
 * The hall has no hatch: its last station wins the run, every station counted, and its won card
 * comes up (`hallCard`). Throws where the run is not won with it.
 */
async function hallWon(host, watcher) {
  const won = () => host.seen.view.phase === 'won';
  if (!(await until(won, 5000))) {
    throw new Error('every station of the hall is solved, but the run was not won');
  }
  const { currentPuzzleIndex, puzzleCount } = host.seen.view;
  console.log(
    `hall               the last station won the run: ${currentPuzzleIndex} of ${puzzleCount} ` +
      'stations counted, no hatch to reach',
  );
  if (currentPuzzleIndex !== puzzleCount) {
    fail(`hall: ${currentPuzzleIndex} of ${puzzleCount} stations counted at the win`);
  }
  await hallCard(host, watcher);
}

/** The text `locator` shows once it is there, or null where it never comes. */
async function textOnceThere(locator) {
  return (await attached(locator, 6000)) ? textOf(locator) : null;
}

/**
 * hall-won.png: the host's won card once it is out of the white — its word, the time the run took
 * and its grade, the top rank in the words of a run without a clock — and the audience's card;
 * the run fails unless both say GESCHAFFT and the grade is a clockless run's. Throws where no
 * card comes up.
 */
async function hallCard(host, watcher) {
  const card = host.page.locator('.end-title');
  if (!(await attached(card, 6000))) {
    throw new Error('the hall was won, but no title card came up');
  }
  await sleep(1700); // past the card's way out of the white
  await capture(host.page, 'hall-won.png');
  const says = await textOf(card.locator('.end-title-word'));
  const facts = (await textOf(card.locator('.end-facts')))?.replace(/\s+/g, ' ') ?? 'none';
  const audience = await textOnceThere(watcher.page.locator('.spectate .end-title-word'));
  console.log(
    `hall-won.png       ${host.name}: "${says}", "${facts}"; ` +
      `the audience's card "${audience ?? '!! none'}"`,
  );
  if (says !== 'GESCHAFFT' || audience !== 'GESCHAFFT' || !facts.includes(CLOCKLESS_TOP)) {
    fail(`hall-won.png: "${says}", "${facts}", the audience's card "${audience}"`);
  }
}

/**
 * hall-overview.png: an audience in `context` joins by the room's code from the menu as the run
 * begins — its world the whole hall, lit from the start, every station in its bay, the crew at
 * the entrance; the run fails where its view misses a station or leaves a room unlit. Returns the
 * audience: its page and what its socket hears.
 */
async function watchTheHall(context, code) {
  const page = await openPage(context, 'hall audience');
  const seen = eavesdrop(page);
  // Traced: the drill samples the audience's frames on the armed hall (`sampleArmedAudience`).
  await page.goto(traced(BASE));
  await byCode(page, code, true);
  await page.locator('.spectate').waitFor({ timeout: 10_000 });
  await sleep(1200); // the world drawn, the panels in
  await capture(page, 'hall-overview.png');
  reportOverview(seen.view?.map ?? { stations: [], litRooms: [] });
  return { page, seen };
}

/**
 * How bright a player's world in the lit hall may be, its canvas's mean luma 0–255 (client
 * gl/luma.ts): lit once, the host's world at the entrance measured 126 on the M4's GL path, on
 * the Canvas pass and on CI's SwiftShader alike (2026-11-17). Each of the hall's fourteen names
 * lighting its one floor again burnt it to a white sheet at 234; the same hall with its lights
 * never on (`lit` false) lay dark round the crew's lamps at 19, on both paths.
 */
const HALL_PLAYER_LUMA_MIN = 70;
const HALL_PLAYER_LUMA_MAX = 180;

/**
 * hall-player.png: the host's own world in the hall past the briefing — a player's, on the way
 * its light takes on this machine (the audience lights the hall another way, whole) — and its
 * mean luma; the run fails where the world burns to a white sheet (over HALL_PLAYER_LUMA_MAX),
 * lies dark (under HALL_PLAYER_LUMA_MIN) or the page has no light probe to read it.
 */
async function seeTheHall(host) {
  await framesOf(host.page, 3);
  await capture(host.page, 'hall-player.png');
  const light = await lightOf(host.page);
  const luma = await canvasLuma(host.page);
  const said = luma === null ? 'no luma read' : `mean luma ${luma.toFixed(0)}`;
  console.log(
    `hall-player.png    ${host.name} in the hall on the ${light?.path ?? 'unknown'} path: ${said}` +
      ` (${HALL_PLAYER_LUMA_MIN} to ${HALL_PLAYER_LUMA_MAX})`,
  );
  if (luma === null || luma < HALL_PLAYER_LUMA_MIN || luma > HALL_PLAYER_LUMA_MAX) {
    const bounds = `${HALL_PLAYER_LUMA_MIN} to ${HALL_PLAYER_LUMA_MAX}`;
    fail(`hall-player.png: ${host.name}'s world in the lit hall, ${said}, not ${bounds}`);
  }
}

/**
 * hall-overview.png's line in the log, from the audience's map: how many of the hall's
 * stations it shows, how many of its rooms lit; the run fails where one is missing.
 */
function reportOverview(map) {
  const stations = new Set(map.stations.map((spot) => spot.puzzleId)).size;
  const lit = map.litRooms.length;
  const rooms = HALL_MISSION.map.labels.length;
  console.log(
    `hall-overview.png  the audience @ ${COLD_OPEN.width}x${COLD_OPEN.height}: ${stations} of ` +
      `${HALL_PLAN.stations.length} stations, ${lit} of ${rooms} rooms lit`,
  );
  if (stations !== HALL_PLAN.stations.length || lit !== rooms) {
    fail(`hall-overview.png: ${stations} stations, ${lit} of ${rooms} rooms lit`);
  }
}

/**
 * Where the drill samples the host's frames while every station stands armed: between the
 * second and the third row of bays, seven tiles apart, so that a player's window — some twenty
 * tiles by eleven and a half on a laptop — frames the consoles of both rows. In a row's own
 * aisle it frames that row's alone, at the sign by the south wall one beacon; the log counts
 * what it framed. The audience's window frames the whole hall (`sampleArmedAudience`).
 */
const HALL_SAMPLE_AT = { x: 21, y: 13 };

/**
 * What `page`'s window frames now of the hall's beacons — one over each console of an armed
 * station — and of its books, as the log says it: the middles of their tiles on the world's
 * canvas (`worldOnPage`); null without a camera.
 */
async function hallFramed(page) {
  const world = await worldOnPage(page);
  const box = await page.locator('.world-canvas').first().boundingBox();
  if (world === null || box === null) {
    return null;
  }
  const inBox = ({ x, y }) =>
    x >= box.x && x <= box.x + box.width && y >= box.y && y <= box.y + box.height;
  const framed = (spots) =>
    spots.filter(({ x, y }) => inBox(world.toPage(x + 0.5, y + 0.5))).length;
  const { stations, manuals } = HALL_MISSION.map;
  const books = manuals.flatMap((manual) => manual.spots);
  return (
    `${framed(stations)} of ${stations.length} beacons and ${framed(books)} of ${books.length} ` +
    'books in view'
  );
}

/** How many of the hall's stations `view` has armed, each counted once. */
const armedOf = (view) =>
  new Set((view.map?.stations ?? []).filter((s) => s.status === 'armed').map((s) => s.puzzleId))
    .size;

/**
 * The host's frames sampled for information at HALL_SAMPLE_AT while every station stands armed,
 * the log saying what they were measured under: the stations armed and what the window frames
 * (`hallFramed`) — its line counting the frames as every window does. Throws where the host
 * finds no way there.
 */
async function sampleArmedHall(host) {
  const at = HALL_SAMPLE_AT;
  const there = await walkNear(host.page, host.seen, at);
  if (!there || !(await stepTo(host.page, host.seen, at.x + 0.5, at.y + 0.5))) {
    throw new Error(`${host.name} found no way to ${at.x},${at.y} in the hall`);
  }
  await sleep(1500); // the camera settles behind the walk
  const framed = (await hallFramed(host.page)) ?? 'no camera to say what is in view';
  const armed = `${armedOf(host.seen.view)} of ${HALL_PLAN.stations.length} stations armed`;
  const when = `at ${at.x},${at.y} in the hall, ${armed}, ${framed}`;
  await sampleFrames(host.page, when, () => pace(host, SAMPLE_MS), { gating: false });
}

/**
 * The audience's frames sampled for information while every station stands armed: its window the
 * whole hall, every beacon and book in view — the most the armed hall puts on one screen — the
 * log saying what they were measured under, as the host's (`sampleArmedHall`).
 */
async function sampleArmedAudience(watcher) {
  const framed = (await hallFramed(watcher.page)) ?? 'no camera to say what is in view';
  const armed = `${armedOf(watcher.seen.view)} of ${HALL_PLAN.stations.length} stations armed`;
  const when = `the audience's whole hall, ${armed}, ${framed}`;
  await sampleFrames(watcher.page, when, () => sleep(SAMPLE_MS), { gating: false });
}

/**
 * The Übungshalle on its pinned seed to the won card: the draw the plan's; both past the
 * Laborkennung; the frames of the host among the bays and of the audience on the whole hall
 * sampled for information while every station stands armed (`sampleArmedHall`,
 * `sampleArmedAudience`); every station in the plan's order (`playHallStation`), the last of
 * them winning the run (`hallWon`). Logs how long the stations took and the run.
 */
async function playHall(crew, watcher) {
  const { host } = crew;
  checkHallDraw(crew);
  const unknown = unworked(HALL_PLAN.stations.map((station) => station.type));
  if (unknown.length > 0) {
    const types = unknown.join(', ');
    throw new Error(`the walkthrough knows no way to work ${types}: give tools/hallWays.mjs it`);
  }
  await passTheSign(crew);
  await sampleArmedHall(host);
  await sampleArmedAudience(watcher);
  const from = Date.now();
  for (const station of HALL_PLAN.stations) {
    await playHallStation(crew, station);
  }
  const took = Date.now() - from;
  await hallWon(host, watcher);
  const { startedAt, finishedAt, penaltySeq } = host.seen.view;
  console.log(
    `hall               won: ${HALL_PLAN.stations.length} stations in ${seconds(took)}, the run ` +
      `${seconds(finishedAt - startedAt)} from its start, ${penaltySeq} alarm(s) ` +
      `(seed ${HALL_PLAN.seed})`,
  );
}

/**
 * Anna opens a round of the Übungshalle from the menu, her page asking for the seed the plan
 * pins. Returns the room's code; throws where the room is not pinned to that seed — a server
 * takes one only with ALLOW_SEED=1.
 */
async function openHallRoom(host) {
  // Traced: the drill samples the host's frames (`playHall`).
  await host.page.goto(seeded(traced(BASE), HALL_PLAN.seed));
  await typeName(host.page, host.name);
  await openRound(host.page, HALL_MISSION.title);
  await host.page.locator('.room-code strong').waitFor({ timeout: 10_000 });
  const code = (await host.page.locator('.room-code strong').innerText()).trim();
  await host.page.locator('.room-seed').waitFor({ timeout: 3000 }).catch(() => undefined);
  const seed = await textOf(host.page.locator('.room-seed'));
  if (seed !== `Seed ${HALL_PLAN.seed}`) {
    const said = `room ${code} is not pinned to seed ${HALL_PLAN.seed} (${seed})`;
    throw new Error(`${said} — the server takes one only with ALLOW_SEED=1`);
  }
  console.log(`hall               „${HALL_MISSION.title}" in room ${code}, seed ${HALL_PLAN.seed}`);
  return code;
}

/**
 * The Übungshalle's drill (hall): in a Systemcheck run, Anna opens the hall's room on the plan's
 * seed (`openHallRoom`), Ben joins by its code and the run starts; past the briefing an audience
 * joins (`watchTheHall`), and the hall is played to its won card (`playHall`). A Blackout run
 * leaves it to the Systemcheck's. Every page it opened is closed again, however it ends.
 */
async function captureHall() {
  if (MISSION.toLowerCase() === 'blackout') {
    skip('hall', 'the Systemcheck run plays the Übungshalle');
    return;
  }
  const contexts = [];
  try {
    const host = await drillPlayer('Anna');
    contexts.push(host.context);
    const guest = await drillPlayer('Ben');
    contexts.push(guest.context);
    const code = await openHallRoom(host);
    await joinByCode(guest, code);
    await guest.page.locator('.lobby').waitFor({ timeout: 10_000 });
    await startRun(host, guest);
    // Past the briefing's countdown, as in the walkthrough.
    await sleep(Math.max(0, host.seen.view.startedAt + 4200 - Date.now()));
    await seeTheHall(host);
    const audience = await browser.newContext({ viewport: COLD_OPEN });
    contexts.push(audience);
    await playHall({ host, guest }, await watchTheHall(audience, code));
  } catch (err) {
    console.log(`hall               !! ${firstLine(err)}`);
    fail(`hall: ${firstLine(err)}`);
  } finally {
    for (const context of contexts) {
      await context.close();
    }
  }
}

/** Whether `promise` settles in time: true when it resolves, false when it rejects. */
const settled = (promise) =>
  promise.then(
    () => true,
    () => false,
  );

/** One of the settings' volumes as its row reads: „Funk 100". */
const rowText = (text) => text.replace(/\s+/g, ' ').trim();

/** Waits up to 2 s for the top bar's sound switch to stand `on`; whether it did. */
const switchStands = (page, on) =>
  settled(
    page.waitForFunction(
      (want) => document.querySelector('.sound-toggle')?.getAttribute('aria-pressed') === want,
      String(on),
      { timeout: 2000 },
    ),
  );

/**
 * „Ton"'s mutes against the top bar's sound switch, which is „Gesamt"'s: „Gesamt" pressed, the
 * switch has to turn, and pressed again, turn back; then settings-ton.png with „Musik" muted, its
 * row dimmed, heard again after. What was wrong.
 */
async function muteChecks(page) {
  const mute = (bus) => page.locator(`.settings-mute[aria-label="${bus} stumm"]`);
  const on = (await page.locator('.sound-toggle').getAttribute('aria-pressed')) === 'true';
  await mute('Gesamt').click();
  const turned = await switchStands(page, !on);
  await mute('Gesamt').click();
  const back = await switchStands(page, on);
  await mute('Musik').click();
  const dimmed = await attached(page.locator('.settings-bus--muted'), 2000);
  await sleep(200);
  await capture(page, 'settings-ton.png');
  // The words as written: the label shows them in capitals.
  const muted = await page.locator('.settings-bus--muted .settings-label').allTextContents();
  await mute('Musik').click();
  const heard = await settled(
    page.locator('.settings-bus--muted').waitFor({ state: 'detached', timeout: 2000 }),
  );
  return wrongOf([
    [!turned, '„Gesamt" muted, the sound switch stood'],
    [!back, '„Gesamt" heard again, the sound switch stood'],
    [!dimmed || muted.join() !== 'Musik', `„Musik" muted dimmed ${muted.join() || 'nothing'}`],
    [!heard, '„Musik" stayed muted'],
  ]);
}

/**
 * The arrows on the tab bar: → from „Ton", ← back, each tab opening as it comes, the bar standing
 * still meanwhile; the tabs they opened, and „moved" where the bar did.
 */
async function tabSteps(page) {
  const open = () => page.locator('.settings-tab--on').getAttribute('data-tab');
  const bar = page.locator('.settings-tabs');
  await page.locator('.settings-tab[data-tab="ton"]').focus();
  const before = await bar.boundingBox();
  await page.keyboard.press('ArrowRight');
  const right = await open();
  const after = await bar.boundingBox();
  await page.keyboard.press('ArrowLeft');
  const moved = before?.y === after?.y ? '' : ' moved';
  return `${right} ${await open()}${moved}`;
}

/**
 * settings.png: the gear in the top bar opens the run's menu, and its „Einstellungen" the
 * settings over the running world, on „Ton" — the whole lab's volume and each bus's, a mute each,
 * the talk key — and nothing pauses under them: the clock counts on. Esc closes them again, and
 * the menu under them; N and I pressed under them open nothing of the run's. The run fails where
 * no panel comes up, where it runs out sideways, where the clock stands still under it, where a
 * key reaches the run, or where Esc leaves it open. The mutes and the tab bar are the lobby's to
 * prove (`lobbySettings`), off the run's clock.
 */
async function captureSettings(page) {
  const clock = page.locator('.stage-top .countdown');
  const ticking = await clock.isVisible();
  if (!(await settled(openSettings(page, 'ton')))) {
    fail('settings: the gear in the top bar and the menu under it opened no panel');
    return;
  }
  const before = ticking ? await textOf(clock) : null;
  await sleep(1300);
  const after = ticking ? await textOf(clock) : null;
  const over = await sideways(page, '.settings-card');
  await capture(page, 'settings.png');
  const volumes = (await page.locator('.settings-volume').allInnerTexts()).map(rowText);
  const key = await textOf(page.locator('.settings-kbd'));
  // The run's own keys under the settings over its menu: none of them may reach the run.
  const runPanels = page.locator('.notepad, .info-card');
  const openBefore = await runPanels.count();
  await page.keyboard.press('n');
  await page.keyboard.press('i');
  const closed = await closeSettings(page);
  const under = (await runPanels.count()) - openBefore;
  for (let left = under; left > 0; left--) {
    await page.keyboard.press('Escape');
  }
  const stood = ticking && before === after;
  const clockSaid = !ticking
    ? 'no clock up'
    : stood
      ? `!! the clock stood at ${before}`
      : `the clock ran on, ${before} → ${after}`;
  const wrong = wrongOf([
    [stood, 'the clock stood'],
    [!closed, 'Esc left it open'],
    [over > 0, `+${over}px sideways`],
    [under > 0, 'N or I under the settings opened the run’s notepad or info panel'],
  ]);
  console.log(
    `settings.png       ${volumes.join(', ')}; talk key ${key}; ${clockSaid}` +
      (closed ? '; Esc closed it' : '') +
      (under === 0 ? '; N and I under them reached nothing' : ''),
  );
  if (wrong.length > 0) {
    fail(`settings: ${wrong.join(', ')}`);
  }
}

/**
 * settings-ton.png and settings-steuerung.png, in the lobby before the run's start: the gear opens
 * the lobby's menu and its „Einstellungen" the settings on „Ton" — „Gesamt"'s mute turns the top
 * bar's sound switch and back, „Musik" mutes alone (settings-ton.png, `muteChecks`), the arrows
 * step along the tab bar and back, the bar standing still (`tabSteps`) —, then the controller's
 * D-pad steps from „Ton" to „Steuerung" (settings-steuerung.png, `captureSteering`). Esc closes
 * them, and the menu under them. The run fails where any of it is not so.
 */
async function lobbySettings(page) {
  if (!(await settled(openSettings(page, 'ton')))) {
    fail('settings-ton.png: the lobby’s gear and its menu opened no settings');
    return;
  }
  const mutes = await muteChecks(page);
  const steps = await tabSteps(page);
  await captureSteering(page);
  const closed = await closeSettings(page);
  const wrong = [
    ...mutes,
    ...wrongOf([
      [steps !== 'bild ton', `→ and ← opened ${steps}`],
      [!closed, 'Esc left it open'],
    ]),
  ];
  console.log(
    `settings-ton.png   the lobby's settings: → ← ${steps}` +
      (wrong.length === 0 ? '; the switch is „Gesamt", „Musik" mutes alone, Esc closed it' : ''),
  );
  if (wrong.length > 0) {
    fail(`settings-ton.png: ${wrong.join(', ')}`);
  }
}

/**
 * The pause menu as it stands in the window, read in the page (whole, as page.evaluate takes a
 * function): its name, its items' words, feet and heights, its line, the focus, what it fits.
 */
function pauseMenuShown() {
  const menu = document.querySelector('.pause-menu');
  if (menu === null) {
    return null;
  }
  const panel = menu.querySelector('.pause-menu-panel');
  const said = (selector) => menu.querySelector(selector)?.textContent ?? '';
  const items = [...menu.querySelectorAll('.menu-item')].map((el) => {
    const box = el.getBoundingClientRect();
    return { label: el.textContent.trim(), bottom: box.bottom, height: box.height };
  });
  return {
    title: said('.pause-menu-title'),
    items,
    line: said('.pause-menu-line'),
    scrolls: panel.scrollHeight > panel.clientHeight + 1,
    focused: document.activeElement?.getAttribute('data-item') ?? null,
    height: globalThis.innerHeight,
  };
}

/** The pause menu `shown` with nothing in it, for a window that showed none. */
const NO_PAUSE_MENU = { title: '', items: [], line: '', scrolls: false, focused: null, height: 0 };

/** Whether `seen`'s latest view marks the crew member `name` at the pause menu. */
const atMenuIn = (seen, name) =>
  seen.view?.players.some((p) => p.name === name && p.menu === 'pause') === true;

/** What is wrong with the pause menu `shown`: items too small or too low, the list scrolling. */
function pauseMenuFaults(shown, least) {
  return [
    ...shown.items.filter((item) => item.height < least).map((i) => `${i.label} ${i.height}px`),
    ...shown.items.filter((item) => item.bottom > shown.height).map((i) => `${i.label} cut off`),
    ...(shown.scrolls ? ['the list scrolls'] : []),
  ];
}

/** The words of `checks` — [wrong, words] pairs — that hold. */
const wrongOf = (checks) => checks.filter(([wrong]) => wrong).map(([, words]) => words);

/**
 * What a look at the pause menu over Anna's run found wrong: its items, its focus, its line, the
 * clock standing (`clock`, before and after), Ben's view marking nothing (`mark`, while open and
 * once closed), Esc leaving it open.
 */
function pauseMenuWrong(shown, clock, mark, closed) {
  const items = shown.items.map((item) => item.label).join(', ');
  const wanted = 'Weiter, Einstellungen, Handbuch, Zum Hauptmenü, Einsatz aufgeben';
  return wrongOf([
    [items !== wanted, `items ${items}`],
    [shown.focused !== 'resume', `focus on ${shown.focused}`],
    [!shown.line.startsWith('Die Uhr läuft weiter'), 'no line that the clock runs on'],
    [clock.before === clock.after, `the clock stood at ${clock.before}`],
    [!mark.open, 'Ben sees no mark'],
    [!closed, 'Esc left it open'],
    [!mark.gone, 'the mark stayed'],
  ]);
}

/** Esc over Anna's world, nothing open: whether the pause menu came up within 3 s. */
async function menuByEscape(page) {
  await page.keyboard.press('Escape');
  return settled(page.locator('.pause-menu').waitFor({ timeout: 3000 }));
}

/**
 * pause-menu.png: Esc over Anna's running world with nothing open opens the pause menu — the
 * mission's name over „Weiter", „Einstellungen", „Handbuch", „Zum Hauptmenü", „Einsatz aufgeben",
 * „Weiter" in the focus, and the line that the clock runs on — and nothing stands still for it:
 * the clock counts on, and Ben's view marks Anna at the menu. Esc closes it again, and the mark
 * goes. The run fails where any of it is not so. The ask before giving up and the way to the
 * main menu are the reconnect drill's (`captureReconnect`), the phone's menu the lobby's.
 */
async function capturePauseMenu(anna, ben) {
  const page = anna.page;
  const clock = page.locator('.stage-top .countdown');
  if (!(await menuByEscape(page))) {
    fail('pause-menu.png: Esc over the world with nothing open opened no menu');
    return;
  }
  const before = await textOf(clock);
  await sleep(1300);
  const ticked = { before, after: await textOf(clock) };
  const open = await until(() => atMenuIn(ben.seen, anna.name), 3000);
  await capture(page, 'pause-menu.png');
  const shown = (await page.evaluate(pauseMenuShown)) ?? NO_PAUSE_MENU;
  await page.keyboard.press('Escape');
  const closed = await settled(page.locator('.pause-menu').waitFor({ state: 'hidden' }));
  const gone = await until(() => !atMenuIn(ben.seen, anna.name), 3000);
  const wrong = pauseMenuWrong(shown, ticked, { open, gone }, closed);
  console.log(
    `pause-menu.png     "${shown.title}": ${shown.items.map((i) => i.label).join(', ')}; ` +
      `focus on ${shown.focused}; "${shown.line}"; the clock ${ticked.before} → ${ticked.after}; ` +
      `Ben's view marked Anna ${open ? 'at the menu' : '!! nowhere'}, ` +
      `then ${gone ? 'no more' : '!! still'}`,
  );
  if (wrong.length > 0) {
    fail(`pause-menu.png: ${wrong.join(', ')}`);
  }
}

/** What the ask before giving up shows: its lines, the focused button, whether it came. */
async function askShown(page, asked) {
  const ask = page.locator('.give-up-ask');
  return {
    asked,
    lines: asked ? await ask.locator('p').allInnerTexts() : [],
    focused: await page.evaluate(() => document.activeElement?.textContent ?? null),
  };
}

/**
 * leave-ask.png: „Einsatz aufgeben" on `player`'s menu over the run asks once, on a card of its
 * own over the menu that says what it means — the seat gone for good, and what becomes of the run
 * — with „Zurück" in the focus; „Zurück" steps back to the menu, and Esc closes that. The run
 * fails where no card comes, it says otherwise, or a way back sticks.
 */
async function captureLeaveAsk(player) {
  const { page, name } = player;
  const menu = page.locator('.pause-menu');
  if (!(await menuByEscape(page))) {
    fail('leave-ask.png: Esc over the world opened no menu');
    return;
  }
  await menu.locator('[data-item="give-up"]').click();
  const ask = page.locator('.give-up-ask');
  const asked = await settled(ask.waitFor({ timeout: 3000 }));
  await sleep(200);
  await capture(page, 'leave-ask.png');
  const shown = await askShown(page, asked);
  await ask.locator('.give-up-back').click({ timeout: 2000 }).catch(() => undefined);
  const back = await settled(ask.waitFor({ state: 'hidden', timeout: 2000 }));
  const stays = await menu.isVisible();
  await page.keyboard.press('Escape');
  const closed = await settled(menu.waitFor({ state: 'hidden', timeout: 2000 }));
  console.log(
    `leave-ask.png      ${name}'s ask: ${shown.lines.map((line) => `„${line}"`).join(' ')}; ` +
      `the focus on „${shown.focused}"; „Zurück" ${back && stays ? 'to the menu' : '!! stuck'}`,
  );
  const wrong = wrongOf([
    [!asked, 'no ask came'],
    [shown.lines.length !== 2, `${shown.lines.length} lines`],
    [!String(shown.lines[0]).startsWith('Der Platz wird aufgegeben'), 'no word of the seat'],
    [shown.focused !== 'Zurück', `the focus on ${shown.focused}`],
    [!back, '„Zurück" left the ask open'],
    [!stays, '„Zurück" closed the menu too'],
    [!closed, 'Esc left the menu open'],
  ]);
  if (wrong.length > 0) {
    fail(`leave-ask.png: ${wrong.join(', ')}`);
  }
}

/** The main menu's card of the run as it stands: first in the list, in the focus, its ways. */
function boundShown() {
  const list = document.querySelector('.menu-list');
  const card = document.querySelector('.menu-list .bound');
  const ways = card === null ? [] : [...card.querySelectorAll('.bound-actions button')];
  return {
    first: card !== null && list.firstElementChild === card,
    focused: document.activeElement?.classList.contains('bound-back') === true,
    ways: ways.map((button) => button.textContent.trim()),
  };
}

/** Whether `seen`'s latest view has `name` away from the run, gone to the main menu. */
const awayAtMenu = (seen, name) =>
  seen.view?.away?.some((member) => member.name === name && member.menu === true) === true;

/** Whether `seen`'s latest view has mission control say on the air that `name` signed off. */
const signedOff = (seen, name) =>
  seen.view?.events?.some((e) => e.kind === 'away' && e.label === `${name} hat sich abgemeldet.`);

/**
 * menu-bound-after-leave.png: „Zum Hauptmenü" on `ben`'s menu over the run closes the line on
 * purpose — the doors shut, the page comes back on the main menu with the run's card first and
 * lit, „Zurück zum Einsatz" in the focus and „Einsatz aufgeben" after it —, while `anna`'s run
 * goes on, her crew strip saying „im Hauptmenü" by the name and mission control on the air that
 * <name> signed off; „Zurück zum Einsatz" takes the page back into the run. The run fails where
 * any of it is not so.
 */
async function captureLeaveToMenu(ben, anna) {
  const page = ben.page;
  if (!(await menuByEscape(page))) {
    fail('menu-bound-after-leave.png: Esc over the world opened no menu');
    return;
  }
  await page.locator('.pause-menu [data-item="main-menu"]').click();
  const there = await settled(page.locator('.menu-list .bound--run').waitFor({ timeout: 15_000 }));
  const gone = await until(() => awayAtMenu(anna.seen, ben.name), 5000);
  await sleep(600);
  const said = await lineOf(anna.page.locator('.hud-crew li.hud-away', { hasText: ben.name }));
  const aired = signedOff(anna.seen, ben.name) === true;
  const shown = await page.evaluate(boundShown);
  await capture(page, 'menu-bound-after-leave.png');
  await page.locator('.bound-back').click({ timeout: 2000 }).catch(() => undefined);
  const back = await settled(page.locator('.stage').waitFor({ timeout: 15_000 }));
  const going = await until(() => !awayIn(anna.seen, ben.name), 10_000);
  console.log(
    `menu-bound-after-leave.png ${ben.name}'s menu: the run's card ` +
      `${shown.first ? 'first' : '!! not first'}, ways ${shown.ways.join(' · ')}; ` +
      `${anna.name}'s strip „${said}", ${aired ? 'the air saying so' : '!! nothing on the air'}; ` +
      `„Zurück zum Einsatz" ${back && going ? 'took it back, playing on' : '!! did not'}`,
  );
  const wrong = wrongOf([
    [!there, 'no card of the run on the main menu'],
    [!shown.first, 'the card not first'],
    [!shown.focused, 'the way back not in the focus'],
    [shown.ways.join('|') !== 'Zurück zum Einsatz|Einsatz aufgeben', `ways ${shown.ways}`],
    [!gone, `${anna.name}’s run has nobody gone to the main menu`],
    [!/im Hauptmenü · \d+:\d\d/.test(said ?? ''), `${anna.name}’s strip says „${said}"`],
    [!aired, `nothing on the air of ${ben.name} signing off`],
    [!back, 'the way back did not open the run'],
    [!going, `${ben.name} still away`],
  ]);
  if (wrong.length > 0) {
    fail(`menu-bound-after-leave.png: ${wrong.join(', ')}`);
  }
}

/** Ben's phone turned to 932×430; returns the size it had. */
async function turnTo932(page) {
  const was = page.viewportSize();
  const large = SIZES.find((size) => size.name === 'phone-932');
  await page.setViewportSize({ width: large.width, height: large.height });
  await sleep(700);
  return was;
}

/**
 * pause-menu-phone-932.png: Ben's phone in the lobby held sideways at 932×430 opens the lobby's
 * menu by the gear: every item a fingertip's 44 px tall and in the window, the list scrolling not
 * at all; its „Einstellungen" opens the settings there (settings-phone-932.png,
 * `captureSettingsPhone`), and „Weiter" closes it again. The run fails where any of it is not so;
 * the phone goes back to the size it had.
 */
async function capturePauseMenuPhone(page) {
  const was = await turnTo932(page);
  const menu = page.locator('.pause-menu');
  await page.locator('.settings-toggle').click();
  const opened = await settled(menu.waitFor({ timeout: 3000 }));
  await sleep(300);
  await capture(page, 'pause-menu-phone-932.png');
  const shown = (await page.evaluate(pauseMenuShown)) ?? NO_PAUSE_MENU;
  const wrong = [...pauseMenuFaults(shown, 44), ...wrongOf([[!opened, 'no menu came up']])];
  if (opened) {
    await captureSettingsPhone(page);
  }
  await menu.locator('[data-item="resume"]').click({ timeout: 2000 }).catch(() => undefined);
  const closed = await settled(menu.waitFor({ state: 'hidden', timeout: 2000 }));
  wrong.push(...wrongOf([[!closed, '„Weiter" left it open']]));
  const heights = shown.items.map((item) => Math.round(item.height)).join('/');
  console.log(
    `pause-menu-phone-932.png Ben @ 932x430: items ${heights} px tall; ` +
      (wrong.length === 0 ? 'all in the window, none scrolling, „Weiter" closed it' : ''),
  );
  if (wrong.length > 0) {
    fail(`pause-menu-phone-932.png: ${wrong.join(', ')}`);
  }
  await page.setViewportSize(was);
  await sleep(400);
}

/**
 * The settings as they stand in the window, read in the page (whole, as page.evaluate takes a
 * function): each tab's name, height and whether it lies inside the bar, whether the bar
 * scrolls, where the bar and the card lie, the window's height.
 */
function settingsShown() {
  const box = (el) => el.getBoundingClientRect();
  const bar = document.querySelector('.settings-tabs');
  const card = document.querySelector('.settings-card');
  if (bar === null || card === null) {
    return null;
  }
  const tabs = [...bar.querySelectorAll('.settings-tab')].map((tab) => ({
    name: tab.textContent.trim(),
    height: Math.round(box(tab).height),
    inside: box(tab).left >= box(bar).left - 0.5 && box(tab).right <= box(bar).right + 0.5,
  }));
  return {
    tabs,
    scrolls: bar.scrollWidth > bar.clientWidth + 1,
    bar: { top: box(bar).top, bottom: box(bar).bottom },
    card: { top: box(card).top, bottom: box(card).bottom },
    height: globalThis.innerHeight,
  };
}

/**
 * What is wrong with the settings `shown` on a phone: a tab too small or off its bar, the bar
 * scrolling, the bar or the card cut off by the window.
 */
function settingsFaults(shown) {
  if (shown === null) {
    return ['no settings to read'];
  }
  const { tabs, bar, card, height } = shown;
  return [
    ...tabs.filter((tab) => tab.height < 44).map((tab) => `${tab.name} ${tab.height}px`),
    ...tabs.filter((tab) => !tab.inside).map((tab) => `${tab.name} off the bar`),
    ...wrongOf([
      [shown.scrolls, 'the tab bar scrolls'],
      [bar.top < 0 || bar.bottom > height, 'the tab bar runs out of the window'],
      [card.top < 0 || card.bottom > height + 0.5, 'the card runs out of the window'],
    ]),
  ];
}

/**
 * settings-phone-932.png: „Einstellungen" off the pause menu on Ben's phone held sideways — the
 * panel in the window, its tab bar whole and still, every tab a fingertip high, only the tab's
 * controls scrolling under it. Esc puts it away again, back to the menu.
 */
async function captureSettingsPhone(page) {
  await page.locator('.pause-menu [data-item="settings"]').click({ timeout: 2000 });
  const card = page.locator('.settings-card');
  if (!(await settled(card.waitFor({ timeout: 3000 })))) {
    fail('settings-phone-932.png: „Einstellungen" in the pause menu opened no panel');
    return;
  }
  await sleep(300);
  await capture(page, 'settings-phone-932.png');
  const shown = await page.evaluate(settingsShown);
  await page.keyboard.press('Escape');
  const closed = await settled(card.waitFor({ state: 'hidden', timeout: 2000 }));
  const wrong = [...settingsFaults(shown), ...wrongOf([[!closed, 'Esc left it open']])];
  const tabs = (shown?.tabs ?? []).map((tab) => `${tab.name} ${tab.height}`).join(', ');
  console.log(
    `settings-phone-932.png Ben @ 932x430: tabs ${tabs} px; ` +
      (wrong.length === 0 ? 'the bar whole and still, the card in the window, Esc closed it' : ''),
  );
  if (wrong.length > 0) {
    fail(`settings-phone-932.png: ${wrong.join(', ')}`);
  }
}

/** A colour as '#rrggbb', from its channels. */
const hexOf = (rgb) => `#${rgb.map((c) => c.toString(16).padStart(2, '0')).join('')}`;

/** Whether the channels `rgb` come out as the colour `hex`, give or take a little blending. */
function looksLike(rgb, hex) {
  const want = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  return want.every((c, i) => Math.abs(c - (rgb[i] ?? 0)) <= 40);
}

/**
 * minimap-goal.png: the world with its minimap pointing at the goal — the console(s) of the
 * station up next, a pulsing dot each (client render/hud.ts). The traced page says where the
 * minimap lies and what it points at (`window.__escapelab.minimap`); a dot has to show in the
 * goal's colour on the canvas, unless somebody of the crew stands on it and their dot covers it.
 * A world whose minimap points at nothing skips the shot.
 */
async function captureMinimapGoal({ name, page, seen }) {
  const probe = await page.evaluate(() => globalThis.__escapelab?.minimap ?? null);
  if (probe === null || probe.goal.length === 0) {
    skip('minimap-goal.png', probe === null ? `${name}'s minimap is off` : 'no goal on it now');
    return;
  }
  // The pixel the dot's middle lies in: on a lab of 36 tiles a cell is 5 px, the dot's teal core
  // under its dark rim not 2 px across, and the pixel half a step on already takes the rim's edge.
  const spots = probe.goal.map((dot) => ({
    x: Math.floor(probe.ox + dot.x * probe.cell),
    y: Math.floor(probe.oy + dot.y * probe.cell),
  }));
  const colors = await page.evaluate((at) => {
    const g = document.querySelector('.world-canvas')?.getContext('2d');
    const rgbAt = ({ x, y }) => [...g.getImageData(x, y, 1, 1).data.slice(0, 3)];
    return at.map((spot) => (g == null ? null : rgbAt(spot)));
  }, spots);
  await capture(page, 'minimap-goal.png');
  const crew = Object.values(seen.crew ?? {});
  const covered = (dot) => crew.some((p) => Math.hypot(p.x - dot.x, p.y - dot.y) < 0.75);
  const shows = probe.goal.some((dot, i) => colors[i] !== null && looksLike(colors[i], dot.color));
  const hidden = probe.goal.every(covered);
  const where = probe.goal.map((dot) => `${dot.x - 0.5},${dot.y - 0.5}`).join(' and ');
  console.log(
    `minimap-goal.png   ${name}: ${probe.goal.length} goal dot(s) in ${probe.goal[0].color} at ` +
      `${where}, ${probe.cell} px a cell; on the canvas ` +
      `${colors.map((c) => (c === null ? 'nothing' : hexOf(c))).join(', ')}` +
      (shows ? '' : hidden ? ' (under the crew’s dots)' : " !! none in the goal's colour"),
  );
  if (!shows && !hidden) {
    fail('minimap-goal: no goal dot shows on the minimap');
  }
}

/** The keys that walk one tile's way, by its step. */
const WALK_KEYS = new Map([
  ['1,0', 'd'],
  ['-1,0', 'a'],
  ['0,1', 's'],
  ['0,-1', 'w'],
]);

/**
 * The longest straight run of open floor out of `tile` — no wall, furniture, shut door or
 * tile `avoid` names — as its step and its length in tiles.
 */
function longestRun(map, tile, avoid) {
  const closed = new Set(map.doors.filter((d) => !d.open).map((d) => `${d.x},${d.y}`));
  const solid = furniture(map);
  const blocked = (key) => closed.has(key) || solid.has(key);
  const open = (x, y) => map.tiles[y]?.[x] === '.' && !blocked(`${x},${y}`) && !avoid(x, y);
  let best = null;
  for (const [dx, dy] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ]) {
    let tiles = 0;
    while (open(tile.x + dx * (tiles + 1), tile.y + dy * (tiles + 1))) {
      tiles += 1;
    }
    if (best === null || tiles > best.tiles) {
      best = { dx, dy, tiles };
    }
  }
  return best;
}

/**
 * The avatar watched in the page for `ms`, frame by frame on the page's own clock: how far it
 * went and when each footfall landed (the traced page's `self` and `footfalls`), and where the
 * camera led it at the end.
 */
async function watchGait(page, ms) {
  return page.evaluate(
    (wait) =>
      new Promise((resolve) => {
        const probe = globalThis.__escapelab;
        const from = { ...probe.self, t: globalThis.performance.now() };
        const falls = [];
        let count = probe.footfalls;
        const tick = (now) => {
          if (probe.footfalls !== count) {
            count = probe.footfalls;
            falls.push(now);
          }
          if (now - from.t < wait) {
            globalThis.requestAnimationFrame(tick);
          } else {
            const to = { ...probe.self, t: now };
            resolve({ from, to, falls, lead: probe.camera?.lead ?? null });
          }
        };
        globalThis.requestAnimationFrame(tick);
      }),
    ms,
  );
}

/**
 * One leg of the sprint check: `keys` held for `ms`; from 120 ms in to `measureMs` the pace,
 * in tiles a second, and the footfalls a second, from the time between the first and the last
 * that landed meanwhile — then a shot, which `shoot` names, the keys still held — and the
 * camera's lead as the watch ended.
 */
async function leg({ page }, keys, ms, measureMs, shoot) {
  for (const key of keys) {
    await page.keyboard.down(key);
  }
  const start = Date.now();
  await sleep(120);
  const { from, to, falls, lead } = await watchGait(page, Math.max(200, measureMs - 120));
  if (shoot !== null) {
    await capture(page, shoot);
  }
  await sleep(Math.max(0, start + ms - Date.now()));
  for (const key of [...keys].reverse()) {
    await page.keyboard.up(key);
  }
  walking.ms.set(page, (walking.ms.get(page) ?? 0) + (Date.now() - start));
  await sleep(200); // the last update goes out
  const pace = Math.hypot(to.x - from.x, to.y - from.y) / ((to.t - from.t) / 1000);
  const span = falls.length < 2 ? null : (falls.at(-1) - falls[0]) / (falls.length - 1);
  return { pace, steps: span === null ? null : 1000 / span, lead };
}

/**
 * sprint.png: the player runs out along the longest straight stretch of open floor from where
 * they stand, Shift held, and is shot halfway with the camera leading the run; then walks back
 * to the same tile. The log gives both paces and both footfall rates; the run fails where the
 * sprint is not about 1.3 times the walk, or its steps come no faster. Plates, the hatch and an
 * unread Laborkennung stay off the stretch: nothing the walkthrough does later changes.
 */
async function captureSprint(player) {
  const { name, page, seen } = player;
  const map = seen.view?.map;
  const home = tileOf(seen);
  if (map == null || home === null) {
    skip('sprint.png', `${name} stands on no map`);
    return;
  }
  const sign = seen.view.presence.signSeen ? null : map.edgeworkSign;
  const avoid = (x, y) =>
    map.plates.some((p) => p.x === x && p.y === y) ||
    (map.exit !== null && map.exit.x === x && map.exit.y === y) ||
    (sign !== null && Math.hypot(sign.x - x, sign.y - y) < 2.5);
  const run = longestRun(map, home, avoid);
  if (run === null || run.tiles < 3) {
    skip('sprint.png', `${name} has no 3 tiles of open floor in a line from ${home.x},${home.y}`);
    return;
  }
  await stepTo(page, seen, home.x + 0.5, home.y + 0.5);
  const out = WALK_KEYS.get(`${run.dx},${run.dy}`);
  const back = WALK_KEYS.get(`${-run.dx},${-run.dy}`);
  const outMs = ((run.tiles - 0.4) / (SPEED * SPRINT_FACTOR)) * 1000;
  const sprint = await leg(player, [out, 'Shift'], outMs, Math.min(800, outMs - 150), 'sprint.png');
  const away = whereIs(seen);
  const gone = Math.hypot(away.x - (home.x + 0.5), away.y - (home.y + 0.5));
  const backMs = (Math.max(0.3, gone - 0.2) / SPEED) * 1000;
  const walk = await leg(player, [back], backMs, Math.min(900, backMs - 60), null);
  await stepTo(page, seen, home.x + 0.5, home.y + 0.5);
  reportSprint(name, run, sprint, walk);
}

/** The sprint check's line in the log, and its failure where the sprint is no sprint. */
function reportSprint(name, run, sprint, walk) {
  const fixed = (n, digits = 2) => (n === null ? '?' : n.toFixed(digits));
  const ratio = sprint.pace !== null && walk.pace !== null ? sprint.pace / walk.pace : null;
  const quicker = sprint.steps !== null && walk.steps !== null ? sprint.steps / walk.steps : null;
  const lead = sprint.lead === null ? null : Math.hypot(sprint.lead.x, sprint.lead.y);
  const fine = ratio !== null && ratio > 1.15 && ratio < 1.45 && quicker !== null && quicker > 1.1;
  console.log(
    `sprint.png         ${name} over ${run.tiles} tiles: ` +
      `sprinting ${fixed(sprint.pace)} tiles/s, ` +
      `walking ${fixed(walk.pace)} (×${fixed(ratio)}); footfalls ${fixed(sprint.steps, 1)}/s ` +
      `against ${fixed(walk.steps, 1)}/s (×${fixed(quicker)}); camera ${fixed(lead)} tiles ahead` +
      (fine ? '' : ' !! no sprint'),
  );
  if (!fine) {
    fail(`sprint: ×${fixed(ratio)} the walk's pace, ×${fixed(quicker)} its footfalls`);
  }
}

// ── the gameplay package's captures: the controller, the keys, the Erfolge, the Tagesschicht
//
// The host's page opens with `?fakepad=1` (`padded`): the client's controller layer then takes a
// controller the walkthrough plays through `window.__escapelab.pad` (client input/padRuntime.ts),
// for nothing until it is used.
//
// daily.png  the host's lobby with the Tagesschicht switched on, named by today's UTC day — the
//   server's view has to say so — then off again, as the walkthrough plays the room's pinned
//   seed; a mission without one skips it
// settings-steuerung.png  in the lobby, the settings' „Steuerung", two steps of the controller's
//   D-pad along the tab bar from „Ton": the focus has to open each tab it comes to
// settings-controller.png  the settings' controller section with R1, Y and L2 held on the
//   walkthrough's controller: those have to light up in the live test, the controller has to
//   count as connected, and the key table has to list all thirteen actions
// gamepad-prompts.png  the host beside the nearest source or the station up, the controller used
//   last: the HUD's buttons have to name its buttons (X, View); a key pressed has to turn them
//   back (N, I)
// pad-quickchat.png  the quick chat the controller's ▶ opened in the world, its first phrase in
//   the focus and its button naming ▶; ▼ and A have to say the second phrase and shut it, and ◀
//   has to ping the floor within two tiles of the host
// chat-slot.png  Blackout's wheel on the second step of „Nummer …", „Nummer 3" in the focus: A has
//   to send it filled in, the guest hear „Nummer 3" and the host's HUD strip show it; C, the
//   digit of „Dienst …" and 2 have to say „Dienst DNS" — a mission without such phrases skips it
// console-plate.png  the heads of a two-console station's devices, one over the other: each has
//   to engrave what the view says its machine does, the two apart — or the run fails
// partner-funk.png  the PARTNER LED line of the first seat's device at that station, both
//   players at its consoles: each line has to end in „· Funk" and each page has to play the
//   partner over the station's intercom in full, gain 1 — or the run fails
// rack-diagram.png  the rack console's cabling diagram as its player opens it: six boxes, each
//   LED as the rack's unit says, no code anywhere — or the run fails
// achievements.png  the won card once its plaques are in: the ones the view says the run earned,
//   all new to the host's device — or the run fails
// share-card.png  the picture „Bild speichern" downloads from the won card, 1200 × 630
// danger-sense.png  Blackout's scratch copy with its drones up from the start: the player
//   starting at (21,8) the moment a drone closes in within five tiles — the probe naming it
//   (client world/danger.ts); a Systemcheck run skips it
// drone-close.png  right after it, the window round the nearest awake drone: its rotors' blur,
//   its nav lights blinking red and green out of step, its hotspot on the floor ahead (client
//   world/droneLights.ts) — or the run fails

/** `url` with `?fakepad=1`: the page takes the walkthrough's controller. */
function padded(url) {
  const withPad = new URL(url);
  withPad.searchParams.set('fakepad', '1');
  return withPad.href;
}

/** Saves what `locator` shows as `name` in the output folder, and counts it. */
async function captureElement(locator, name) {
  await locator.screenshot({ path: join(OUT, name) });
  taken(name);
}

/** Calls `method` on the page's controller with `args` (client input/padRuntime.ts PadProbe). */
function onPad(page, method, ...args) {
  return page.evaluate(
    ([name, rest]) => globalThis.__escapelab?.pad?.[name](...rest),
    [method, args],
  );
}

/** Today's UTC day, as the Tagesschicht names it, and as the lobby's switch prints it. */
function todayShift() {
  const day = new Date().toISOString().slice(0, 10);
  return { day, label: `Tagesschicht ${day.slice(8, 10)}.${day.slice(5, 7)}.` };
}

/**
 * daily.png: the host switches the Tagesschicht on in the lobby — the server's view has to say
 * so and the switch name today's UTC date — and off again for the pinned seed the walkthrough
 * plays. A mission without one skips it.
 */
async function captureDaily(page, seen) {
  const toggle = page.locator('.lobby-levels button.daily-switch');
  if ((await toggle.count()) === 0) {
    skip('daily.png', `${MISSION} offers no Tagesschicht`);
    return;
  }
  const { day, label } = todayShift();
  await toggle.click();
  const on = await until(() => seen.view?.daily?.on === true, 3000);
  await sleep(300);
  await capture(page, 'daily.png');
  const said = await textOf(toggle);
  await toggle.click();
  const off = await until(() => seen.view?.daily?.on === false, 3000);
  console.log(
    `daily.png          "${said}": ${on ? `on, today ${day}` : '!! never on'}, ` +
      (off ? 'off again for the pinned seed' : '!! still on'),
  );
  if (!on || !off || said !== label) {
    fail(`daily.png: "${said}" (${label}), on ${on}, off again ${off}`);
  }
}

/** Where the focus stands in the page: the pause menu's item by its name, or what it is in. */
function focusShown() {
  const active = document.activeElement;
  if (active?.closest('.pause-menu') != null) {
    return active.getAttribute('data-item');
  }
  return `outside the menu, in ${active?.closest('[role="dialog"]')?.className ?? active?.tagName}`;
}

/**
 * The controller's Start over an open panel, the info panel: the pause menu comes over it, and
 * the D-pad steps in the menu — not in the panel under it, which a menu leaves inert — from
 * „Weiter" to „Einstellungen"; Start closes the menu again, the panel still open. Logged; the run
 * fails where the D-pad stepped anywhere else.
 */
async function padOverPanel(page) {
  const menu = page.locator('.pause-menu');
  await onPad(page, 'tap', 'start');
  const opened = await settled(menu.waitFor({ timeout: 3000 }));
  await sleep(150); // „Weiter" takes the focus once the menu is painted
  await onPad(page, 'tap', 'ddown');
  await sleep(150);
  const focused = await page.evaluate(focusShown);
  await onPad(page, 'tap', 'start');
  const closed = await settled(menu.waitFor({ state: 'hidden', timeout: 3000 }));
  const panel = await page.locator('.info-card').isVisible();
  console.log(
    `pad over a panel   Start ${opened ? 'opened the menu' : '!! opened nothing'} over the info ` +
      `panel, ▼ to „${focused}", Start ${closed ? 'closed it' : '!! left it'}, the panel ` +
      (panel ? 'still open' : '!! gone'),
  );
  if (!opened || focused !== 'settings' || !closed || !panel) {
    fail(`pad over a panel: opened ${opened}, focus ${focused}, closed ${closed}, panel ${panel}`);
  }
}

/** The buttons the live test lights, by their names. */
function litButtons(page) {
  return page.locator('.pad-test .pad-key--lit').evaluateAll((els) =>
    els.map((el) => el.getAttribute('data-button')),
  );
}

/**
 * The controller's D-pad stepping along the settings' tab bar from „Ton", two to the right: the
 * focus goes from tab to tab, each opening as it comes. The tab it reached.
 */
async function padToSteering(page) {
  await page.locator('.settings-tab[data-tab="ton"]').focus();
  await onPad(page, 'tap', 'dright');
  await sleep(150);
  await onPad(page, 'tap', 'dright');
  await sleep(150);
  return page.locator('.settings-tab--on').getAttribute('data-tab');
}

/** settings-steuerung.png: „Steuerung" as two steps of the D-pad from „Ton" open it, or fails. */
async function captureSteering(page) {
  const reached = await padToSteering(page);
  await sleep(300);
  await capture(page, 'settings-steuerung.png');
  console.log(`settings-steuerung.png the D-pad stepped from „Ton" to „${reached}"`);
  if (reached !== 'steuerung') {
    fail(`settings-steuerung.png: two steps of the D-pad from „Ton" opened „${reached}"`);
  }
}

/**
 * settings-controller.png: the gear opens the settings on „Steuerung", its controller's section
 * in view; the walkthrough's controller holds R1, Y and L2 — none of them acts over a dialog —
 * and the live test has to light exactly those, the controller connected, the key table all
 * thirteen actions. Esc closes the settings again: a real key, which turns the prompts back to the
 * keys.
 */
async function captureControllerSettings(page) {
  await settled(openSettings(page, 'steuerung'));
  const section = page.locator('.settings-pad');
  if (!(await settled(section.waitFor({ timeout: 3000 })))) {
    fail('settings-controller.png: the settings show no controller');
    return;
  }
  const held = ['r1', 'y', 'l2'];
  for (const button of held) {
    await onPad(page, 'press', button);
  }
  await section.scrollIntoViewIfNeeded();
  await sleep(300);
  await capture(page, 'settings-controller.png');
  const lit = await litButtons(page);
  const status = await textOf(section.locator('.settings-note').first());
  const actions = await page.locator('.settings-bindings tr[data-action]').count();
  for (const button of held) {
    await onPad(page, 'release', button);
  }
  const closed = await closeSettings(page);
  console.log(
    `settings-controller.png lit ${lit.join(', ') || 'nothing'}; "${status}"; ` +
      `${actions} actions with their keys; ${closed ? 'Esc closed it' : '!! still open'}`,
  );
  const lights = [...lit].sort().join(' ') === [...held].sort().join(' ');
  if (!lights || !status?.startsWith('Verbunden') || actions !== 13 || !closed) {
    fail(`settings-controller.png: lit ${lit.join(' ')}, "${status}", ${actions} actions`);
  }
}

/** What the HUD's notepad and info buttons say now. */
async function hudButtons(page) {
  const notes = await textOf(page.locator('.hud .hud-notes'));
  const info = await textOf(page.locator(`.hud ${INFO_BUTTON}`));
  return `${notes} · ${info}`;
}

/**
 * gamepad-prompts.png: the player walks up to the nearest open source — else the station up —
 * the E prompt over it, then taps L3 on the walkthrough's controller, which does nothing but
 * count as using it: the HUD's buttons have to name the controller's buttons; a key pressed
 * has to turn them back. Then back to where the player stood.
 */
async function captureGamepadPrompts(player) {
  const { page, seen } = player;
  const from = tileOf(seen);
  const station = seen.view?.map?.stations.find((s) => s.status === 'armed');
  const target = nearestManual(seen) ?? station;
  if (from === null || target === undefined || !(await walkNear(page, seen, target))) {
    skip('gamepad-prompts.png', `${player.name} found no source or station to stand at`);
    return;
  }
  await sleep(400); // the prompt over it, the camera settled
  await onPad(page, 'tap', 'l3');
  await sleep(250);
  await capture(page, 'gamepad-prompts.png');
  const pad = await hudButtons(page);
  const prompt = await page.evaluate(() => globalThis.__escapelab?.highlight?.subject ?? null);
  await page.keyboard.press('Shift');
  await sleep(250);
  const keys = await hudButtons(page);
  console.log(
    `gamepad-prompts.png ${player.name} at ${JSON.stringify(prompt)}: "${pad}" on the ` +
      `controller, "${keys}" after a key`,
  );
  if (pad !== 'Notizen [X] · Info [View]' || keys !== 'Notizen [N] · Info [I]') {
    fail(`gamepad-prompts.png: "${pad}" on the controller, "${keys}" after a key`);
  }
  await walkNear(page, seen, from);
}

/** Where the page's focus is in the quick chat's wheel: its phrase's place from 1; 0 for none. */
function wheelFocus(page) {
  return page.evaluate(() => {
    const items = [...document.querySelectorAll('.chat-wheel [role="menuitem"]')];
    return items.indexOf(document.activeElement) + 1;
  });
}

/**
 * pad-quickchat.png: in the world, the walkthrough's controller's ▶ opens the quick chat — its
 * first phrase in the focus, the chat's button naming ▶ — then ▼ moves to the second phrase and
 * A says it: the wheel has to shut and the host's page send that line. Then ◀ pings: the page has
 * to send a ping on the floor within two tiles of where the avatar stands. Any of these that
 * fails, fails the run.
 */
async function captureQuickChat(player) {
  const { page, seen } = player;
  const sentBefore = seen.sent.length;
  await onPad(page, 'tap', 'dright');
  const wheel = page.locator('.chat-wheel');
  const open = await settled(wheel.waitFor({ timeout: 3000 }));
  await sleep(250);
  const first = await wheelFocus(page);
  const glyph = await textOf(page.locator('.world-chat-toggle .world-key'));
  await capture(page, 'pad-quickchat.png');
  await onPad(page, 'tap', 'ddown');
  await sleep(250);
  const second = await wheelFocus(page);
  await onPad(page, 'tap', 'a');
  const shut = await settled(wheel.waitFor({ state: 'detached', timeout: 3000 }));
  const said = seen.sent.slice(sentBefore).find((msg) => msg.kind === 'chat');
  const at = whereIs(seen);
  await onPad(page, 'tap', 'dleft');
  const sentPing = () => seen.sent.slice(sentBefore).find((msg) => msg.kind === 'ping');
  const pinged = await until(() => sentPing() !== undefined, 3000);
  const ping = sentPing();
  const away =
    ping === undefined || at === null ? Infinity : Math.hypot(ping.x - at.x, ping.y - at.y);
  const phrase = said === undefined ? null : seen.view?.chat?.[said.phrase];
  const saidText = said === undefined ? '!! nothing' : `„${phrase?.text ?? said.phrase}"`;
  console.log(
    `pad-quickchat.png  ▶ ${open ? 'opened the wheel' : '!! opened nothing'}, phrase ${first} in ` +
      `the focus, the button "${glyph}"; ▼ to ${second}, A said ${saidText}` +
      `${shut ? ', the wheel shut' : ' !! the wheel still open'}; ◀ pinged ` +
      (pinged ? `(${ping.x}, ${ping.y}), ${away.toFixed(2)} tiles away` : '!! nothing'),
  );
  if (!open || first !== 1 || glyph !== '[▶]' || second !== 2 || said === undefined || !shut) {
    const what = `open ${open}, focus ${first} then ${second}, "${glyph}", said ${said}`;
    fail(`pad-quickchat.png: ${what}`);
  }
  if (!pinged || !(away <= 2.05)) {
    fail(`pad-quickchat.png: ◀ pinged ${JSON.stringify(ping)} from ${JSON.stringify(at)}`);
  }
  await wheelEscape(page);
}

/**
 * Esc on the open quick chat: the chat key opens the wheel, Esc shuts it and opens nothing else,
 * not the run's menu. Logged; the run fails where the wheel stays or the menu comes.
 */
async function wheelEscape(page) {
  const wheel = page.locator('.chat-wheel');
  await page.keyboard.press('c'); // the chat's key, as the walkthrough leaves it bound
  const open = await settled(wheel.waitFor({ timeout: 3000 }));
  await page.keyboard.press('Escape');
  const shut = await settled(wheel.waitFor({ state: 'detached', timeout: 3000 }));
  await page.evaluate(() => new Promise((done) => globalThis.requestAnimationFrame(done)));
  const menu = await page.locator('.pause-menu').isVisible();
  if (menu) {
    await page.keyboard.press('Escape');
  }
  const wrong = wrongOf([
    [!open, 'the chat key opened no wheel'],
    [!shut, 'Esc left the wheel open'],
    [menu, 'Esc opened the run’s menu as well'],
  ]);
  console.log(`wheel and Esc      ${wrong.length === 0 ? 'Esc shut the wheel alone' : '!! wrong'}`);
  if (wrong.length > 0) {
    fail(`wheel and Esc: ${wrong.join(', ')}`);
  }
}

/**
 * The HUD's radio strip on `page` once it reads `line`, or as it reads after `ms` of waiting
 * for it; null while it carries nothing — a radio line on the air holds it.
 */
async function hudLineOnceIt(page, line, ms) {
  const end = Date.now() + ms;
  let strip = await textOf(page.locator('.hud .hud-radio'));
  while (strip !== line && Date.now() < end) {
    await sleep(100);
    strip = await textOf(page.locator('.hud .hud-radio'));
  }
  return strip;
}

/**
 * The phrase with a slot of the kind `slot` (`{n}`, `{name}`) in a page's quick chat, by its
 * place in the wheel; -1 where it has none.
 */
const slotPhrase = (seen, slot) =>
  (seen.view?.chat ?? []).findIndex((phrase) => phrase.text.includes(slot));

/**
 * The quick chat's second step, driven by keys: C opens the wheel, the digit of the phrase
 * with a name in its slot opens its second step, 2 says it with the slot's second name. What
 * the page sent for it, or null.
 */
async function sayByKeys(player, place) {
  const { page, seen } = player;
  const sentBefore = seen.sent.length;
  await page.keyboard.press('c'); // the chat's key, as the walkthrough leaves it bound
  await page.keyboard.press(String(place + 1));
  const stepped = await settled(page.locator('.chat-wheel--slot').waitFor({ timeout: 3000 }));
  await page.keyboard.press('2');
  const sent = await until(() => seen.sent.length > sentBefore, 3000);
  return stepped && sent ? (seen.sent.at(-1) ?? null) : null;
}

/**
 * chat-slot.png: Blackout's quick chat carries a station's data. The walkthrough's controller
 * opens the wheel with ▶, ▼ walks down to „Nummer …" and A opens its second step, the first
 * value in the focus; ▶ ▶ moves to „Nummer 3", which is shot, and A says it: the host's page has
 * to send the phrase's place with „3", the guest has to hear „Nummer 3" from the host, and the
 * host's HUD strip has to show „Anna: Nummer 3" unless a radio line holds it. Then the keys do
 * the same for „Dienst …": C, its digit, 2 — „Dienst DNS". A mission without such phrases skips
 * it; anything else that goes wrong fails the run.
 */
async function captureChatSlot(player, other) {
  const { page, seen } = player;
  const wire = slotPhrase(seen, '{n}');
  const service = slotPhrase(seen, '{name}');
  if (wire < 0 || service < 0) {
    skip('chat-slot.png', `${MISSION}'s quick chat carries no number and no name`);
    return;
  }
  await sleep(1300); // past the server's chat cooldown after pad-quickchat.png's line
  const sentBefore = seen.sent.length;
  const eventsBefore = seen.view?.events?.length ?? 0;
  await onPad(page, 'tap', 'dright');
  const opened = await settled(page.locator('.chat-wheel').waitFor({ timeout: 3000 }));
  await sleep(250); // the first phrase takes the focus as the wheel comes up
  for (let step = 0; step < wire; step++) {
    await onPad(page, 'tap', 'ddown');
    await sleep(200);
  }
  const onPhrase = await wheelFocus(page);
  await onPad(page, 'tap', 'a');
  const stepped = await settled(page.locator('.chat-wheel--slot').waitFor({ timeout: 3000 }));
  await sleep(250);
  const firstValue = await wheelFocus(page);
  for (let step = 0; step < 2; step++) {
    await onPad(page, 'tap', 'dright');
    await sleep(150);
  }
  const onValue = await wheelFocus(page);
  await capture(page, 'chat-slot.png');
  await onPad(page, 'tap', 'a');
  const wheelGone = page.locator('.chat-wheel').waitFor({ state: 'detached', timeout: 3000 });
  const shut = await settled(wheelGone);
  const said = seen.sent.slice(sentBefore).find((msg) => msg.kind === 'chat');
  const me = seen.view?.you?.id;
  const heard = await until(
    () => other.seen.heard.some((line) => line.playerId === me && line.text === 'Nummer 3'),
    3000,
  );
  const shown = `${player.name}: Nummer 3`;
  const strip = await hudLineOnceIt(page, shown, 5000);
  // The strip carries the newer of the last chat line and the run's last line: one the run
  // said after the chat — the mission control's hint, as a longer walkthrough may meet it —
  // takes it over, rightly.
  const newer = (seen.view?.events?.length ?? 0) > eventsBefore;
  await sleep(1300); // past the cooldown again
  const keyed = await sayByKeys(player, service);
  const keyedHeard = await until(
    () => other.seen.heard.some((line) => line.playerId === me && line.text === 'Dienst DNS'),
    3000,
  );
  console.log(
    `chat-slot.png      ▶ ${opened ? 'opened the wheel' : '!! opened nothing'}, ▼ to ` +
      `${onPhrase}, A ${stepped ? 'opened the second step' : '!! opened no second step'}, ` +
      `${firstValue} in the focus, ▶▶ to ${onValue}; A sent ${JSON.stringify(said ?? null)}` +
      `${shut ? ', the wheel shut' : ' !! the wheel still open'}; ${other.name} heard ` +
      `${heard ? '„Nummer 3"' : '!! nothing'}; the HUD strip "${strip ?? '(on the air)'}"` +
      `${strip !== shown && newer ? ', a line of the run newer than the chat' : ''}; ` +
      `keys sent ${JSON.stringify(keyed)}, ${other.name} heard ` +
      `${keyedHeard ? '„Dienst DNS"' : '!! nothing'}`,
  );
  const wrong = [
    !opened && 'the wheel never opened',
    onPhrase !== wire + 1 && `▼ came to ${onPhrase}, not ${wire + 1}`,
    !stepped && 'A opened no second step',
    firstValue !== 1 && `the second step opened on ${firstValue}`,
    onValue !== 3 && `▶▶ came to ${onValue}`,
    (said?.phrase !== wire || said?.value !== '3') && `A sent ${JSON.stringify(said)}`,
    !shut && 'the wheel stayed open',
    !heard && `${other.name} never heard „Nummer 3"`,
    strip !== null && strip !== shown && !newer && `the HUD strip read "${strip}"`,
    (keyed?.phrase !== service || keyed?.value !== 'DNS') &&
      `the keys sent ${JSON.stringify(keyed)}`,
    !keyedHeard && `${other.name} never heard „Dienst DNS"`,
  ].filter(Boolean);
  if (wrong.length > 0) {
    fail(`chat-slot.png: ${wrong.join('; ')}`);
  }
}

/**
 * settings-controller.png, gamepad-prompts.png, pad-quickchat.png and chat-slot.png, one after
 * the other.
 */
async function captureControls(player, other) {
  await captureControllerSettings(player.page);
  await captureGamepadPrompts(player);
  await captureQuickChat(player);
  await captureChatSlot(player, other);
}

/**
 * rack-diagram.png: the rack console's cabling diagram (client puzzles/RackDiagram.tsx) as its
 * player opened it — six boxes, each LED as the view's unit says, no code anywhere — or the run
 * fails.
 */
async function captureRackDiagram(rack) {
  const diagram = rack.page.locator('.station-modal .rack-diagram');
  if (!(await settled(diagram.waitFor({ timeout: 3000 })))) {
    fail('rack-diagram.png: the rack shows no cabling diagram');
    return;
  }
  await captureElement(diagram, 'rack-diagram.png');
  const leds = await diagram.locator('.services-box').evaluateAll((boxes) =>
    boxes.map((box) => [
      box.getAttribute('data-service'),
      box.querySelector('.services-led')?.getAttribute('class') ?? '',
    ]),
  );
  const units = rack.seen.view?.puzzle?.rack ?? [];
  const off = units.filter(
    (unit) => !leds.some(([service, led]) => service === unit.service && led.endsWith(unit.led)),
  );
  const codes = /E\d\d/.test(await diagram.innerText());
  console.log(
    `rack-diagram.png   ${rack.name}: ${leds.length} boxes, ` +
      `${units.map((unit) => `${unit.service} ${unit.led}`).join(', ')}` +
      `${off.length > 0 ? ` !! LEDs off the rack: ${off.map((u) => u.service).join(', ')}` : ''}` +
      `${codes ? ' !! a code on the rack' : ''}`,
  );
  if (leds.length !== 6 || off.length > 0 || codes) {
    fail(`rack-diagram.png: ${leds.length} boxes, ${off.length} LEDs off, codes ${codes}`);
  }
}

/** How long the won card's plaques take to come in: after 1.2 s, 300 ms apart, 450 ms each. */
const plaquesInMs = (count) => 1200 + 300 * Math.max(0, count - 1) + 450 + 300;

/** A PNG's size, from its header. */
function pngSize(path) {
  const png = readFileSync(path);
  return { width: png.readUInt32BE(16), height: png.readUInt32BE(20) };
}

/**
 * achievements.png: the won card once its plaques are in — the ones the view says the run
 * earned, every one new to the host's device, which has won nothing before; share-card.png:
 * the picture „Bild speichern" downloads, 1200 × 630. Fails otherwise.
 */
async function captureAchievements(player) {
  const { page, seen } = player;
  const earned = seen.view?.achievements ?? [];
  await sleep(plaquesInMs(earned.length));
  await captureElement(page.locator('.end-title'), 'achievements.png');
  const shown = await page
    .locator('.end-title .plaque')
    .evaluateAll((plaques) => plaques.map((plaque) => plaque.getAttribute('data-achievement')));
  const fresh = await page.locator('.end-title .plaque--new').count();
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 5000 }),
    page.locator('.end-title .share-save').click(),
  ]);
  const path = join(OUT, 'share-card.png');
  await download.saveAs(path);
  taken('share-card.png');
  const { width, height } = pngSize(path);
  console.log(
    `achievements.png   ${player.name}: ${shown.join(', ') || 'no plaque'} (${fresh} new); ` +
      `share-card.png "${download.suggestedFilename()}" ${width}×${height}`,
  );
  const plaques = JSON.stringify(shown) === JSON.stringify(earned) && fresh === earned.length;
  if (!plaques || width !== 1200 || height !== 630) {
    const said = `${shown.join(' ')} of ${earned.join(' ')}, ${fresh} new`;
    fail(`achievements: ${said}, the picture ${width}×${height}`);
  }
}

/** The danger sense's scratch copy of Blackout, by its id and title. */
const DANGER_MISSION = { id: 'custom-gefahr', title: 'Gefahrprobe' };
/** How long the danger sense gets to hear a drone close in, ms: a patrol's round and more. */
const DANGER_WAIT_MS = 45_000;
/** What stands over the world as a run starts: the location card, the briefing's count. */
const DANGER_COVERS = '.intro-card, .briefing';
/** How near the shot wants the drone sensed, tiles: nearer, its glow shows plainer. */
const DANGER_SHOT_TILES = 3.5;

/**
 * Where the danger sense's player starts: by the Flurwache's beat, on the tile nearest to it
 * that the drone never looks at (patrol.mjs `havens`, every door shut as the run starts) — so
 * that it passes within DANGER_SHOT_TILES of a player it does not spot — and on nothing else of
 * the map: no plate, door, console or part, and no source's only place.
 */
const UNDER_THE_PATROL = (() => {
  const { map } = BLACKOUT;
  const drone = map.drones.find((d) => d.frozenByPlate !== undefined);
  const beat = { waypoints: drone.waypoints, speed: drone.speed };
  const shut = new Set(map.doors.map((door) => `${door.x},${door.y}`));
  const watcher = { beat, range: drone.range, halfAngleDeg: drone.halfAngleDeg };
  const safe = havens([watcher], { tiles: map.tiles, shut });
  const middles = drone.waypoints.map(({ x, y }) => ({ x: x + 0.5, y: y + 0.5 }));
  const offLeg = (p, a, b) => {
    const [dx, dy] = [b.x - a.x, b.y - a.y];
    const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / Math.hypot(dx, dy) ** 2;
    const along = Math.max(0, Math.min(1, Number.isFinite(t) ? t : 0));
    return Math.hypot(p.x - a.x - along * dx, p.y - a.y - along * dy);
  };
  const legs = middles.map((a, i) => [a, middles[(i + 1) % middles.length]]);
  const offBeat = ({ x, y }) =>
    Math.min(...legs.map(([a, b]) => offLeg({ x: x + 0.5, y: y + 0.5 }, a, b)));
  // A source with a place to spare gives one up to the drill's copy (`dangerMission`): the
  // Flur's havens by the beat are the pillars' shadows, where Blackout lays its Klemmbrett.
  const spots = map.manuals.flatMap((m) => (m.spots.length > 1 ? [] : m.spots));
  const things = [map.plates, map.doors, map.stations, map.items, spots].flat();
  const taken = new Set(things.map(({ x, y }) => `${x},${y}`));
  const solid = furniture(map);
  return [...safe]
    .filter((key) => !taken.has(key) && !solid.has(key))
    .map((key) => key.split(',').map(Number))
    .map(([x, y]) => ({ x, y }))
    .sort((a, b) => offBeat(a) - offBeat(b))[0];
})();

/**
 * Blackout as the danger sense's capture plays it: no intro, so the lights are out from the
 * start; its drones up with them; for two, one starting under the Flur's patrol
 * (UNDER_THE_PATROL), the other on the Archiv's spawn.
 */
function dangerMission() {
  const blackout = structuredClone(BLACKOUT);
  delete blackout.next;
  delete blackout.intro;
  return {
    ...blackout,
    ...DANGER_MISSION,
    listOrder: 98,
    daily: false,
    players: { min: 2, max: 2 },
    map: {
      ...blackout.map,
      spawns: [UNDER_THE_PATROL, blackout.map.spawns[0]],
      // No source lies where the drill's player starts: it keeps its other places.
      manuals: blackout.map.manuals.map((manual) => ({
        ...manual,
        spots: manual.spots.filter(
          (spot) => spot.x !== UNDER_THE_PATROL.x || spot.y !== UNDER_THE_PATROL.y,
        ),
      })),
      drones: blackout.map.drones.map((drone) => ({ ...drone, activeAfterSolved: 0 })),
    },
  };
}

/** The danger probe of a traced page (client world/danger.ts); null before its first look. */
function dangerOf(page) {
  return page.evaluate(() => globalThis.__escapelab?.danger ?? null);
}

/**
 * Waits up to `ms` for `page`'s danger sense to name a drone closing in, DANGER_SHOT_TILES or
 * nearer: the probe, or null.
 */
async function dangerSensed(page, ms) {
  for (const end = Date.now() + ms; Date.now() < end; await sleep(100)) {
    const danger = await dangerOf(page);
    if (danger?.drone != null && danger.distance <= DANGER_SHOT_TILES) {
      return danger;
    }
  }
  return null;
}

/**
 * danger-sense.png: Blackout's scratch copy, saved through the editor's route and played by
 * two; the player starting under the Flur's patrol stands still, past the location card, until a
 * drone closes in, and is shot the moment the probe names it DANGER_SHOT_TILES away, the edge
 * glowing toward it. Fails where none comes that near in DANGER_WAIT_MS, or a card still covers
 * the world. The copy is deleted again whatever happened.
 */
async function captureDangerSense() {
  if (MISSION.toLowerCase() !== 'blackout') {
    skip('danger-sense.png', `the danger sense plays Blackout's copy; this run plays ${MISSION}`);
    return;
  }
  const api = await request.newContext({ baseURL: BASE });
  const saved = await api.post('/missions/custom', { data: dangerMission() });
  if (saved.status() !== 201) {
    fail(`danger-sense: the scratch copy was not taken (${saved.status()}): ${await saved.text()}`);
    await api.dispose();
    return;
  }
  const pages = [];
  try {
    const host = await artPage('Anna', SIZES[0]);
    pages.push(host);
    await host.page.goto(traced(BASE));
    await typeName(host.page, 'Anna');
    await openRound(host.page, DANGER_MISSION.title);
    await host.page.locator('.room-code strong').waitFor({ timeout: 10_000 });
    const code = (await host.page.locator('.room-code strong').innerText()).trim();
    const guest = await artPage('Ben', SIZES[0]);
    pages.push(guest);
    await guest.page.goto(traced(BASE));
    await typeName(guest.page, 'Ben');
    await byCode(guest.page, code);
    await guest.page.locator('.lobby').waitFor({ timeout: 10_000 });
    await startRun(host, guest);
    const { x, y } = UNDER_THE_PATROL;
    const under = startedAt([host, guest], x, y);
    if (under === undefined) {
      throw new Error(`nobody of the danger sense’s crew started at (${x},${y})`);
    }
    // The location card, and under it the briefing's count, stand over the world as the run
    // starts: the glow shows once both are gone.
    await under.page.locator('.intro-card').waitFor({ state: 'attached', timeout: 5000 });
    await under.page.waitForFunction(
      (covers) => document.querySelector(covers) === null,
      DANGER_COVERS,
      { timeout: 20_000 },
    );
    const danger = await dangerSensed(under.page, DANGER_WAIT_MS);
    if (danger === null) {
      const near = `${DANGER_SHOT_TILES} tiles in ${seconds(DANGER_WAIT_MS)}`;
      fail(`danger-sense.png: no drone closed in on ${under.name} to ${near}`);
      return;
    }
    await capture(under.page, 'danger-sense.png');
    if ((await under.page.locator(DANGER_COVERS).count()) > 0) {
      fail('danger-sense.png: the location card or the briefing stood over the world at the shot');
    }
    console.log(
      `danger-sense.png   ${under.name} at ${x},${y}: ${danger.drone} closing in, ` +
        `${danger.distance.toFixed(1)} tiles, ${danger.ticks} tick(s)`,
    );
    await captureDroneClose(under);
  } catch (err) {
    console.log(`danger-sense       !! ${firstLine(err)}`);
    fail(`danger-sense: ${firstLine(err)}`);
  } finally {
    for (const { context } of pages) {
      await context.close();
    }
    const gone = await api.delete(`/missions/custom/${DANGER_MISSION.id}`);
    console.log(`danger-sense       ${DANGER_MISSION.id} deleted again: ${gone.status()}`);
    await api.dispose();
  }
}

/** How many times, and how far apart, a drone's nav lights are read: over two of their beats. */
const NAV_READS = 20;
const NAV_READ_MS = 100;

/**
 * drone-close.png: a drone close by in the dark (client world/droneLights.ts), right after the
 * danger sense's shot — the window round the awake drone nearest the player, two and a half
 * tiles each way: its rotors' blur, its nav lights, its searchlight's hotspot on the floor ahead.
 * The page's probe has to name that hotspot ahead of the drone where it looks, and its nav
 * lights read NAV_READS times NAV_READ_MS apart have to blink — each lit and out at least once
 * — and never burn together, or the run fails.
 */
async function captureDroneClose(player) {
  const { page } = player;
  const self = await selfOn(page);
  const near = (d) => Math.hypot(d.x - (self?.x ?? 0), d.y - (self?.y ?? 0));
  const probe = await graphicsWhen(page, (p) => p.drones.some((d) => d.hotspot !== null), 3000);
  const drone = (probe?.drones ?? [])
    .filter((d) => !d.frozen && d.hotspot !== null)
    .sort((a, b) => near(a) - near(b))[0];
  if (drone === undefined) {
    skip('drone-close.png', 'no awake drone with its hotspot on the floor in this window');
    return;
  }
  await shootAround(page, 'drone-close.png', drone, 2.5);
  const reads = [];
  for (let i = 0; i < NAV_READS; i++) {
    const seen = (await graphicsOf(page))?.drones.find((d) => d.id === drone.id);
    if (seen !== undefined) {
      reads.push(seen.nav);
    }
    await sleep(NAV_READ_MS);
  }
  const lit = (side) => reads.filter((nav) => nav[side] > 0).length;
  const both = reads.filter((nav) => nav.port > 0 && nav.starboard > 0).length;
  const blinks = ['port', 'starboard'].every((side) => lit(side) > 0 && lit(side) < reads.length);
  const { hotspot } = drone;
  const way = Math.atan2(hotspot.y - drone.y, hotspot.x - drone.x);
  const fine = blinks && both === 0 && Math.cos(way - drone.facing) > 0.99;
  const where = `${hotspot.x.toFixed(2)},${hotspot.y.toFixed(2)}`;
  const at = `${drone.x.toFixed(2)},${drone.y.toFixed(2)}`;
  console.log(
    `drone-close.png    ${player.name}: ${drone.id} at ${at}, its hotspot at ${where}; ` +
      `red lit ${lit('port')}, green ${lit('starboard')}, both ${both} of ${reads.length} reads` +
      (fine ? '' : ' !!'),
  );
  if (!fine) {
    fail(`drone-close.png: hotspot ${where}, nav red ${lit('port')} green ${lit('starboard')}`);
  }
}

// ── the reconnect drill: a crew of three in Blackout, one away and back ──────────────────────
//
// A room of its own, before the walkthrough: Anna opens Blackout, Ben and Cem join, all three
// switch their microphones on and skip the opening. Ben's network goes (`context.setOffline`):
// his page finds its line dead and says so over the world (reconnect-overlay.png); the server,
// whose pings Ben's browser still answers, cuts his silent socket, and the run goes on: no card
// over Anna's world, her crew strip greys Ben and counts his time away (away-badge.png), her
// clock runs on as the wall's does; 60 s into his absence her bar offers the way on without him,
// Anna presses it and the clock runs on (continue-without.png). Ben's network back, his page is
// back on its pass at once and Anna's says so (back-toast.png); the voice links come up again.
// Ben in a new tab of his browser finds the run's card on the join screen and goes back
// (rejoin-card.png), his first tab told the seat went to the other. Ben's network goes once
// more, a phone named Ben asks for his seat by the room's code and his name, Anna's card at the
// top asks her (takeover-ask.png), she lets it in, and his browser, back, is refused
// (takeover.png). Any step that fails, fails the run.

/** How long the drill waits for what one step brings, ms. */
const DRILL_STEP_MS = 40_000;
/** The run's first drop lets the crew go on after this long (core FIRST_WAIT_MS), ms. */
const DRILL_WAIT_MS = 60_000;
/** How far past the minute the button may come: the bar's margin and a poll, ms. */
const DRILL_BUTTON_SLACK_MS = 3000;
/** How far the run's clock may stray from the wall's over Ben's minute away: two reads, s. */
const DRILL_CLOCK_SLACK_S = 2;

/** A player of the drill: a page of its own in a context of its own, its socket listened in on. */
async function drillPlayer(name) {
  const context = await browser.newContext({ viewport: SIZES[0] });
  await wonBefore(context);
  const page = await openPage(context, `drill ${name}`);
  page.on('pageerror', (e) => console.log(`[drill ${name} error]`, e.message));
  return { name, context, page, seen: eavesdrop(page) };
}

/** `player` joins room `code` from the menu, by the code's own field. */
async function joinByCode(player, code) {
  await player.page.goto(traced(BASE));
  await typeName(player.page, player.name);
  await byCode(player.page, code);
}

/**
 * A drill's room: Anna opens a round of the mission from the menu at `url`, and `guests` join
 * it by its code, each to the lobby. Returns the room's code.
 */
async function drillRoom(anna, guests, url) {
  await anna.page.goto(url);
  await typeName(anna.page, 'Anna');
  await openRound(anna.page, MISSION);
  await anna.page.locator('.room-code strong').waitFor({ timeout: 10_000 });
  const code = (await anna.page.locator('.room-code strong').innerText()).trim();
  for (const player of guests) {
    await joinByCode(player, code);
    await player.page.locator('.lobby').waitFor({ timeout: 10_000 });
  }
  return code;
}

/**
 * A drill's run: `guests` say yes, Anna starts it, and the whole `crew` skips the opening, on
 * into Blackout's dark. Throws where somebody never stands ready or the lights stay on.
 */
async function drillStart(anna, guests, crew) {
  for (const player of guests) {
    await clickText(player.page, 'Ich bin bereit');
  }
  const ready = () => anna.seen.view?.players?.filter((p) => p.ready).length === guests.length;
  if (!(await until(ready, 10_000))) {
    throw new Error(`${guests.map((p) => p.name).join(' and ')} never stood ready on Anna’s page`);
  }
  await clickText(anna.page, 'Mission starten');
  for (const { page } of crew) {
    await page.locator('.stage').waitFor({ timeout: START_MS });
  }
  await sleep(1800); // past the location card
  for (const { page } of crew) {
    await page.keyboard.press('Space');
  }
  if (!(await until(() => anna.seen.view?.lights?.out === true, 15_000))) {
    throw new Error('the drill’s lights never went out');
  }
  await sleep(2500); // past the title of the blackout
}

/**
 * The drill's crew in Blackout's dark: Anna opens the room, Ben and Cem join and say yes,
 * the microphones on, the run started, the opening skipped by all three.
 */
async function drillCrew() {
  const anna = await drillPlayer('Anna');
  const ben = await drillPlayer('Ben');
  const cem = await drillPlayer('Cem');
  const crew = [anna, ben, cem];
  const code = await drillRoom(anna, [ben, cem], traced(BASE));
  await micsOn(crew);
  await drillStart(anna, [ben, cem], crew);
  return { code, anna, ben, cem, crew };
}

/** Whether `seen`'s latest view has `name` away from the run, the seat kept. */
const awayIn = (seen, name) => seen.view?.away?.some((member) => member.name === name) === true;

/** A clock as the bar or a card reads it, „mm:ss", in seconds; null for none. */
function clockSeconds(text) {
  const parts = /(\d+):(\d\d)/.exec(text ?? '');
  return parts === null ? null : Number(parts[1]) * 60 + Number(parts[2]);
}

/** The run's clock on `page`'s bar, in seconds, and the wall's time it was read at, epoch ms. */
async function clockRead(page) {
  const wall = Date.now();
  return { wall, clock: clockSeconds(await textOf(page.locator('.stage-top .countdown'))) };
}

/**
 * How far the run's clock on `page` ran since `from` (`clockRead`), against the wall's clock:
 * both in seconds; the clock's null where either read found none.
 */
async function clockRan(page, from) {
  const now = await clockRead(page);
  const ran = from.clock === null || now.clock === null ? null : from.clock - now.clock;
  return { clock: ran, wall: (now.wall - from.wall) / 1000 };
}

/** Polls `check` (async) until it holds or `ms` have passed; whether it held. */
async function untilAsync(check, ms) {
  const end = Date.now() + ms;
  for (;;) {
    if (await check()) {
      return true;
    }
    if (Date.now() > end) {
      return false;
    }
    await sleep(200);
  }
}

/**
 * Fails the run where a card stood over Anna's world for Ben's drop, her strip did not count his
 * time away, or her clock did not run on as the wall's did while he was away (`clockRan`).
 */
function judgeAway(badge, card, ran) {
  if (card > 0 || !/getrennt · \d+:\d\d/.test(badge ?? '')) {
    fail(`away-badge.png: ${card} card(s) over the world, the strip says „${badge}"`);
  }
  if (ran.clock === null || Math.abs(ran.clock - ran.wall) > DRILL_CLOCK_SLACK_S) {
    fail(`away-badge.png: the clock ran ${ran.clock} s while ${seconds(ran.wall * 1000)} went by`);
  }
}

/** Fails the run where the way on came off the minute, or the clock stood after the press. */
function judgeWayOn(offeredAfter, before, after) {
  if (offeredAfter < DRILL_WAIT_MS || offeredAfter > DRILL_WAIT_MS + DRILL_BUTTON_SLACK_MS) {
    fail(`continue-without: the way on came ${seconds(offeredAfter)} into Ben’s drop, not at 60 s`);
  }
  if (before === null || before === after) {
    fail(`continue-without.png: the clock stands at ${before} after the press`);
  }
}

/**
 * Anna's way on without Ben in her bar, once a minute of his absence is over, pressed: when it
 * came, and how far her clock had run since `from` by then (`clockRan`).
 */
async function annaGoesOn(anna, from) {
  const button = anna.page.locator('.away-offer .pause-go-on', { hasText: 'Ohne Ben weiter' });
  await button.waitFor({ state: 'visible', timeout: DRILL_WAIT_MS + DRILL_STEP_MS });
  const offered = Date.now();
  const ran = await clockRan(anna.page, from);
  await button.click();
  const waived = () => anna.seen.view?.away?.some((m) => m.name === 'Ben' && m.waived) === true;
  if (!(await until(waived, 5000))) {
    throw new Error('the run did not go on without Ben after the press');
  }
  return { offered, ran };
}

/** What a locator's text says on one line, its line breaks as spaces; null for none. */
async function lineOf(locator) {
  return (await textOf(locator))?.replace(/\s+/g, ' ') ?? null;
}

/**
 * Ben's network goes: his page's own card, the server's cut; on Anna's page no card, her strip
 * greying Ben and counting his time away, her clock running on as the wall's does; the way on in
 * her bar a minute into his absence, the clock running on once Anna pressed it.
 */
async function benAway({ anna, ben }) {
  const off = Date.now();
  await ben.context.setOffline(true);
  if (!(await until(() => awayIn(anna.seen, 'Ben'), DRILL_STEP_MS))) {
    throw new Error(`Anna’s page never saw Ben away, ${seconds(Date.now() - off)} offline`);
  }
  const since = anna.seen.view?.away?.find((member) => member.name === 'Ben')?.since ?? off;
  const from = await clockRead(anna.page);
  await sleep(2500);
  const badge = await lineOf(anna.page.locator('.hud-crew li.hud-away'));
  const card = await anna.page.locator('.overlay.pause').count();
  await capture(anna.page, 'away-badge.png');
  await arcadeWhileAway(anna);
  await captureBound(anna);
  const { offered, ran } = await annaGoesOn(anna, from);
  const offeredAfter = offered - since;
  await sleep(600);
  const before = await textOf(anna.page.locator('.countdown'));
  await sleep(2200);
  const after = await textOf(anna.page.locator('.countdown'));
  await capture(anna.page, 'continue-without.png');
  console.log(
    `away-badge.png     Ben away ${seconds(since - off)} after his network went: Anna's strip ` +
      `„${badge}", ${card} card(s); her clock ran ${ran.clock} s in ${seconds(ran.wall * 1000)}; ` +
      `the way on after ${seconds(offeredAfter)}; continue-without.png the clock ` +
      `${before} → ${after}`,
  );
  judgeAway(badge, card, ran);
  judgeWayOn(offeredAfter, before, after);
  return off;
}

/** Ben's own card while his network is gone: the line lost, the next try and the ways on. */
async function benOwnCard({ ben }) {
  const card = ben.page.locator('.line-lost');
  await card.waitFor({ state: 'visible', timeout: DRILL_STEP_MS });
  const retry = await textOf(card.locator('.line-retry'));
  const ways = await card.locator('button').allInnerTexts();
  await capture(ben.page, 'reconnect-overlay.png');
  console.log(`reconnect-overlay.png Ben's own card: „${retry}", ${ways.join(' · ')}`);
  if (!/^Verbinde neu · Versuch \d+/.test(retry ?? '')) {
    fail(`reconnect-overlay.png: the card says „${retry}", no try counted`);
  }
  const wanted = ['Jetzt versuchen', 'Seite neu laden', 'Einsatz aufgeben'];
  if (wanted.some((way) => !ways.includes(way))) {
    fail(`reconnect-overlay.png: the card offers ${ways.join(', ')}`);
  }
}

/**
 * Ben's network back: his page back on its pass, the card gone, Anna's page saying so, the
 * voice links of all three up again.
 */
async function benBack({ anna, ben, crew }, off) {
  await ben.context.setOffline(false);
  const back = Date.now();
  await ben.page.locator('.line-lost').waitFor({ state: 'hidden', timeout: DRILL_STEP_MS });
  const toast = anna.page.locator('.crew-back');
  const said = await toast.waitFor({ state: 'visible', timeout: 10_000 }).then(
    () => true,
    () => false,
  );
  const words = said ? await textOf(toast) : null;
  if (said) {
    await capture(anna.page, 'back-toast.png');
  }
  const linked = await linksUp(crew);
  console.log(
    `back-toast.png     Ben back ${seconds(Date.now() - back)} after his network, away ` +
      `${seconds(back - off)}: Anna's page says „${words}"; voice ` +
      (linked ? 'linked again' : `!! ${await linkStates(crew)}`),
  );
  if (words !== 'Ben ist zurück') {
    fail(`back-toast.png: Anna's page said „${words}" for Ben's return`);
  }
  if (!linked) {
    fail('the voice links did not come up again after Ben’s reconnect');
  }
}

/** Ben in a new tab of his browser: the run's card on the join screen, and back to the run. */
async function benRejoins({ ben }) {
  const page = await openPage(ben.context, 'drill Ben tab');
  const tab = { name: 'Ben', context: ben.context, page, seen: eavesdrop(page) };
  await page.goto(traced(BASE));
  const card = page.locator('.bound--run');
  await card.waitFor({ state: 'visible', timeout: 10_000 });
  const facts = await textOf(card.locator('.bound-facts'));
  await capture(page, 'rejoin-card.png');
  await card.locator('.bound-back').click();
  await page.locator('.stage').waitFor({ timeout: 10_000 });
  const moved = ben.page.locator('.banner.error', { hasText: 'anderen Fenster' });
  const told = await moved.waitFor({ timeout: 5000 }).then(
    () => true,
    () => false,
  );
  console.log(
    `rejoin-card.png    Ben's new tab finds the run (${facts}) and goes back to it; ` +
      `the first tab ${told ? 'told the seat went to the other' : '!! told nothing'}`,
  );
  if (!told) {
    fail('rejoin: Ben’s first tab was not told that his seat went to the new one');
  }
  return tab;
}

/**
 * A phone named Ben asks for his seat by the room's code and his name: Anna's card at the top
 * has to ask her, whose seat and with the time left (takeover-ask.png), and she lets it in.
 */
async function annaLetsIn(anna, phone, code) {
  await joinByCode(phone, code);
  const ask = anna.page.locator('.takeover-ask', { hasText: 'Ben meldet sich' });
  await ask.waitFor({ state: 'visible', timeout: DRILL_STEP_MS });
  const words = await textOf(ask.locator('p'));
  await capture(anna.page, 'takeover-ask.png');
  console.log(`takeover-ask.png   Anna's card: „${words}"`);
  await ask.locator('.takeover-allow').click();
}

/**
 * Ben's network goes once more; a phone named Ben asks for his seat, Anna lets it in
 * (`annaLetsIn`), it sits down; his browser, back, is refused.
 */
async function benTakenOver({ code, anna }, tab) {
  await tab.context.setOffline(true);
  if (!(await until(() => awayIn(anna.seen, 'Ben'), DRILL_STEP_MS))) {
    throw new Error('Anna’s page never saw Ben away the second time');
  }
  const phone = await drillPlayer('Ben');
  try {
    await annaLetsIn(anna, phone, code);
    await phone.page.locator('.stage').waitFor({ timeout: 10_000 });
    const on = await until(() => !awayIn(anna.seen, 'Ben'), 5000);
    await tab.context.setOffline(false);
    const refusal = tab.page.locator('.banner.error', { hasText: 'anderen Gerät' });
    const refused = await refusal.waitFor({ timeout: DRILL_STEP_MS }).then(
      () => true,
      () => false,
    );
    // The banner's own words, without its „schließen".
    const words = refused
      ? await refusal.evaluate((banner) => banner.firstChild?.textContent?.trim() ?? null)
      : null;
    await capture(tab.page, 'takeover.png');
    console.log(
      `takeover.png       a phone named Ben, let in, sits down on his seat` +
        (on ? ', back on the line' : ' — !! Ben still away') +
        `; his browser back: „${words ?? 'nothing said'}"`,
    );
    if (!on || !refused) {
      fail('takeover: the phone did not take Ben’s seat, or his browser was not refused');
    }
  } finally {
    await phone.context.close();
  }
}

/**
 * „Einsatz aufgeben" on Cem's menu, asked first (leave-ask.png, `captureLeaveAsk`) and then
 * meant: Cem's page loads anew — onto the main menu, its doors open, no card of the run on it, a
 * reload the guard of the back button left alone — and Anna's run goes on with two. The run
 * fails where any of it is not so.
 */
async function cemGivesUp({ anna, cem }) {
  const page = cem.page;
  await captureLeaveAsk(cem);
  await page.evaluate(() => {
    globalThis.__beforeGivingUp = true;
  });
  if (!(await menuByEscape(page))) {
    fail('give-up: Esc over Cem’s world opened no menu');
    return;
  }
  await page.locator('.pause-menu [data-item="give-up"]').click();
  await page.locator('.give-up-confirm').click({ timeout: 3000 });
  const wrong = await afterGivingUp(page, anna);
  console.log(
    `give-up            Cem's page ` +
      (wrong.length === 0
        ? 'loaded anew onto the main menu, doors open, no card of the run; Anna goes on with two'
        : `!! ${wrong.join(', ')}`),
  );
  if (wrong.length > 0) {
    fail(`give-up: ${wrong.join(', ')}`);
  }
}

/**
 * What is wrong with a page that gave its seat up, marked before it did (`__beforeGivingUp`): it
 * has to load anew onto the main menu, its doors open, no card of the run on it, and `anna`'s run
 * has to count two.
 */
async function afterGivingUp(page, anna) {
  const loaded = await settled(
    page.waitForFunction(() => globalThis.__beforeGivingUp === undefined, null, {
      timeout: DRILL_STEP_MS,
    }),
  );
  const onMenu = await settled(page.locator('.menu-list').waitFor({ timeout: 10_000 }));
  await sleep(600); // the doors open over 210 ms
  const shut = await page.locator('.door-wipe--shut').count();
  const card = await page.locator('.menu-list .bound--run').count();
  const two = await until(() => anna.seen.view?.players?.length === 2, 5000);
  return wrongOf([
    [!loaded, 'never loaded anew'],
    [!onMenu, 'not on the main menu'],
    [shut > 0, 'its doors shut'],
    [card > 0, 'the run’s card still there'],
    [!two, 'Anna’s run still counts three'],
  ]);
}

/**
 * The reconnect drill (see above): Blackout for three, Ben away and back, Cem to the main menu
 * and back (menu-bound-after-leave.png, `captureLeaveToMenu`), Ben on in a new tab, Cem giving
 * his seat up (`cemGivesUp`), Ben taken over by a phone. Skipped for any other mission; the
 * contexts closed whatever happened.
 */
async function captureReconnect() {
  if (MISSION.toLowerCase() !== 'blackout') {
    skip('reconnect', `the reconnect drill plays Blackout for three; this run plays ${MISSION}`);
    return;
  }
  const from = Date.now();
  const contexts = [];
  try {
    const drill = await drillCrew();
    contexts.push(...drill.crew.map(({ context }) => context));
    const off = await benAway(drill);
    await benOwnCard(drill);
    await benBack(drill, off);
    // Off the run's clock: after Ben's first drop, whose wait of a minute the drill measures.
    await captureLeaveToMenu(drill.cem, drill.anna);
    const tab = await benRejoins(drill);
    await cemGivesUp(drill);
    await benTakenOver(drill, tab);
  } catch (err) {
    console.log(`reconnect          !! ${firstLine(err)}`);
    fail(`reconnect: ${firstLine(err)}`);
  } finally {
    for (const context of contexts) {
      await context.close();
    }
    console.log(`reconnect          the drill took ${seconds(Date.now() - from)}`);
  }
}

// ── the server the run owns, and the restart drill ────────────────────────────────────────────
//
// Where the run owns its server (SHOTS_SERVER), a room of its own after the reconnect drill:
// Anna, Ben and Cem in Blackout's dark. Cem's tab goes first, and the run goes on without him.
// The server gets SIGTERM, as Render sends it before a deploy replaces the instance: it stands
// the run still, hands every page on the line the room's last snapshot and closes its socket
// with 1012, and exits 0. Anna's and Ben's own cards say the server restarts
// (restart-maintenance.png). Started again on the same port with the same ROOM_SECRET, the
// server knows no room: their pages resume with their snapshots, the room is taken up again, and
// both are back in the run within RESTART_BACK_MS, the clock going on where it stood — the
// restart waits for nobody whose line had dropped before it, and Anna's strip still greys Cem
// (restart-recovered.png). Cem's tab back, he plays on in the run. Skipped, the reason logged,
// where the run does not own its server or plays another mission.

/** The server the run started (`startServer`), and how it ended; null while it owns none. */
let owned = null;

/** How long every page may take to be back in the run once the server is up again, ms. */
const RESTART_BACK_MS = 15_000;

/** Whether the server at BASE answers /health, asked over `api`. */
async function healthy(api) {
  try {
    return (await api.get('/health', { timeout: 2000 })).ok();
  } catch {
    return false;
  }
}

/**
 * Runs of Blackout's chain before the Wechselplatz, as the run log kept them: their reports name
 * no draw, so the Bestenliste ranks them on the mission's „Frühere Anlage" alone
 * (history-archive.png). Won on normal by three crews in November 2026, and one lost.
 */
const ARCHIVE_RUNS = [
  { crew: ['Ada', 'Bo'], seconds: 412, outcome: 'won', at: Date.UTC(2026, 10, 10, 18) },
  { crew: ['Cem', 'Dana'], seconds: 455, outcome: 'won', at: Date.UTC(2026, 10, 11, 18) },
  { crew: ['Eli', 'Fe'], seconds: 498, outcome: 'won', at: Date.UTC(2026, 10, 12, 18) },
  { crew: ['Gus', 'Hel'], seconds: 900, outcome: 'lost:time', at: Date.UTC(2026, 10, 12, 19) },
];

/** One of ARCHIVE_RUNS as a report the server's run log takes (server store.ts `isLoggedRun`). */
function archiveReport({ crew, seconds, outcome, at }) {
  const start = at - seconds * 1000;
  return {
    version: 2,
    missionId: 'blackout',
    roomCode: 'ALT1',
    difficulty: 'normal',
    timeLimitSec: 900,
    alarmLimit: 5,
    crewSize: crew.length,
    crew,
    spawns: {},
    startedAt: start,
    lightsOutAt: start,
    finishedAt: at,
    outcome,
    stations: [],
    emergencies: { count: 0, failed: 0 },
    penalties: [],
    credits: {},
  };
}

/**
 * The run log the owned server keeps, RUNS_LOG where the run's environment names one, else
 * runs.jsonl under OUT: started there the first time with ARCHIVE_RUNS, and kept over a restart.
 */
function ownedRunsLog() {
  if (process.env.RUNS_LOG) {
    return process.env.RUNS_LOG;
  }
  // Absolute: the server runs from packages/server, and OUT may be relative to the run's folder.
  const file = resolve(OUT, 'runs.jsonl');
  if (!existsSync(file)) {
    const lines = ARCHIVE_RUNS.map((run) => `${JSON.stringify(archiveReport(run))}\n`);
    writeFileSync(file, lines.join(''));
  }
  return file;
}

/**
 * Starts the server the run owns (SHOTS_SERVER) on BASE's port, its log appended to server.log
 * and its runs kept in `ownedRunsLog` under OUT; resolves once it answers /health, and throws
 * where it has not within SERVER_UP_MS or ended meanwhile — or where another server answers
 * there already, one the run would only think it owns.
 */
async function startServer() {
  mkdirSync(OUT, { recursive: true });
  if (await healthyAtBase()) {
    throw new Error(`${BASE} answers already: the run cannot own a server there`);
  }
  const port = new URL(BASE).port || '80';
  const args = SERVER_ENTRY.endsWith('.ts') ? ['--import', 'tsx', SERVER_ENTRY] : [SERVER_ENTRY];
  const log = createWriteStream(join(OUT, 'server.log'), { flags: 'a' });
  const child = spawn(process.execPath, args, {
    cwd: SERVER_DIR,
    env: {
      ...process.env,
      PORT: port,
      ALLOW_SEED: '1',
      TLS: 'off',
      ROOM_SECRET,
      RUNS_LOG: ownedRunsLog(),
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  child.stdout.pipe(log, { end: false });
  child.stderr.pipe(log, { end: false });
  const exited = new Promise((done) => {
    child.once('exit', (code, signal) => done({ code, signal }));
  });
  const server = { child, exited, ended: null };
  exited.then((end) => {
    server.ended = end;
  });
  owned = server;
  const from = Date.now();
  const api = await request.newContext({ baseURL: BASE });
  try {
    while (!(await healthy(api))) {
      if (server.ended !== null || Date.now() - from > SERVER_UP_MS) {
        throw new Error(`the server at ${BASE} did not come up (${JSON.stringify(server.ended)})`);
      }
      await sleep(200);
    }
  } finally {
    await api.dispose();
  }
  console.log(`server             ${SERVER_ENTRY} up on ${port} in ${seconds(Date.now() - from)}`);
}

/** Whether a server answers /health at BASE right now. */
async function healthyAtBase() {
  const api = await request.newContext({ baseURL: BASE });
  try {
    return await healthy(api);
  } finally {
    await api.dispose();
  }
}

/** Ends the server the run owns with `signal`; how it ended — null where it owns none. */
async function stopServer(signal = 'SIGTERM') {
  if (owned === null) {
    return null;
  }
  const { child, exited } = owned;
  owned = null;
  child.kill(signal);
  return exited;
}

/** Whether `player`'s page shows its line's card saying the server restarts. */
const restartCard = (player) =>
  player.page
    .locator('.line-lost h1', { hasText: 'WARTUNG · Der Server startet neu' })
    .isVisible();

/**
 * Whether `player`'s page is back in the run: no card of its line, the run on and no more
 * standing still for the server's maintenance.
 */
async function backInTheRun(player) {
  const view = player.seen.view;
  const card = await player.page.locator('.line-lost').count();
  return card === 0 && view?.phase === 'playing' && view.pausedAt === null;
}

/**
 * Cem's tab goes before the restart — on to a page of the server's that is no game, /health, its
 * socket closed and the tab's room kept — and Anna's page has to see him away: a seat whose line
 * dropped before the server went down.
 */
async function cemGoesFirst({ anna, cem }) {
  const gone = Date.now();
  await cem.page.goto(new URL('/health', BASE).href);
  if (!(await until(() => awayIn(anna.seen, 'Cem'), DRILL_STEP_MS))) {
    throw new Error('Anna’s page never saw Cem away before the restart');
  }
  cem.seen.view = null;
  const took = seconds(Date.now() - gone);
  console.log(`restart            Cem's tab gone: Anna's page has him away in ${took}`);
}

/**
 * SIGTERM for the server the run owns: it exits 0, and the own card of every page still on the
 * line — Anna's and Ben's — says the server restarts (restart-maintenance.png). Returns when the
 * server went down.
 */
async function serverDown({ anna, ben }) {
  const clock = await textOf(anna.page.locator('.countdown'));
  const sent = Date.now();
  const end = await stopServer('SIGTERM');
  const took = Date.now() - sent;
  if (end?.code !== 0) {
    fail(`restart: the server ended ${JSON.stringify(end)} on SIGTERM, not exit 0`);
  }
  const shown = await untilAsync(
    async () => (await Promise.all([anna, ben].map(restartCard))).every(Boolean),
    DRILL_STEP_MS,
  );
  const retry = await textOf(anna.page.locator('.line-lost .line-retry'));
  await capture(anna.page, 'restart-maintenance.png');
  console.log(
    `restart-maintenance.png SIGTERM: the server exits ${end?.code} in ${seconds(took)}, the ` +
      `clock at ${clock}; ` +
      (shown ? `Anna's and Ben's: „WARTUNG · Der Server startet neu", „${retry}"` : '!! not'),
  );
  if (!shown) {
    fail('restart-maintenance.png: the pages of Anna and Ben do not both say it restarts');
  }
  return { clock };
}

/**
 * The server started again on the same port, the same ROOM_SECRET: Anna and Ben back in the run
 * within RESTART_BACK_MS, the clock going on where it stood, though Cem is not back — Anna's
 * strip greying him (restart-recovered.png).
 */
async function serverBack({ anna, ben }, { clock }) {
  await startServer();
  const up = Date.now();
  const back = await untilAsync(
    async () => (await Promise.all([anna, ben].map(backInTheRun))).every(Boolean),
    RESTART_BACK_MS,
  );
  const took = Date.now() - up;
  await sleep(1200);
  const after = await textOf(anna.page.locator('.countdown'));
  const cem = await lineOf(anna.page.locator('.hud-crew li.hud-away'));
  await capture(anna.page, 'restart-recovered.png');
  console.log(
    `restart-recovered.png ` +
      (back ? `Anna and Ben back in the run ${seconds(took)} after the server was up` : '!! not') +
      `, Cem still away („${cem}"); the clock ${clock} → ${after}`,
  );
  if (!back || !awayIn(anna.seen, 'Cem')) {
    fail(`restart-recovered.png: the run did not go on without Cem within ${seconds(took)}`);
  }
  if (after === clock) {
    fail(`restart-recovered.png: the clock stands at ${after} after the restart`);
  }
}

/** Cem's tab back on the room: he plays on in the run, and Anna's page has nobody away. */
async function cemBack({ anna, cem }) {
  const from = Date.now();
  await cem.page.goto(traced(BASE));
  const back = await untilAsync(
    async () => (await backInTheRun(cem)) && !awayIn(anna.seen, 'Cem'),
    DRILL_STEP_MS,
  );
  console.log(
    `restart            Cem's tab back: ` +
      (back ? `in the run after ${seconds(Date.now() - from)}` : '!! not back in the run'),
  );
  if (!back) {
    fail('restart: Cem’s tab did not come back into the run that went on');
  }
}

/**
 * The restart drill (see above): skipped where the run does not own its server or plays another
 * mission; the contexts closed, and the server running again, whatever happened.
 */
async function captureRestart() {
  if (MISSION.toLowerCase() !== 'blackout') {
    skip('restart', `the restart drill plays Blackout for three; this run plays ${MISSION}`);
    return;
  }
  if (owned === null) {
    skip('restart', 'the run does not own its server (SHOTS_SERVER unset): none to restart');
    return;
  }
  const from = Date.now();
  const contexts = [];
  try {
    const drill = await drillCrew();
    contexts.push(...drill.crew.map(({ context }) => context));
    await cemGoesFirst(drill);
    const before = await serverDown(drill);
    await serverBack(drill, before);
    await cemBack(drill);
  } catch (err) {
    console.log(`restart            !! ${firstLine(err)}`);
    fail(`restart: ${firstLine(err)}`);
  } finally {
    for (const context of contexts) {
      await context.close();
    }
    if (owned === null) {
      await startServer();
    }
    console.log(`restart            the drill took ${seconds(Date.now() - from)}`);
  }
}

/** The pack the game plays until another is picked: the game's own score (client packFile.ts). */
const SCORE_PACK = 'nachtschicht';

/** How far the music has to stand under a piece played for the ear: its 24 dB, 4 dB to spare. */
const PREVIEW_DUCKED = 10 ** (-20 / 20);

/** The places of the music a pack fills, by the music's ids for them (client packFile.ts). */
const MUSIC_PLACES = [
  'menu-theme',
  'lobby',
  'title',
  'calm',
  'tense',
  'critical',
  'end-won',
  'end-lost',
];

/** In the page: the packs „Musik" lists, in their order — each one's id, and whether it is lit. */
const packsListed = () =>
  [...document.querySelectorAll('.settings-music .music-pack')].map((button) => ({
    id: button.dataset.pack,
    on: button.getAttribute('aria-checked') === 'true',
  }));

/** The ids of the packs lit among `packs` (`packsListed`), joined: the one in force. */
const litOf = (packs) =>
  packs
    .filter((pack) => pack.on)
    .map((pack) => pack.id)
    .join(', ');

/**
 * In the page: „Musik" as it stands in the window — how far the settings' card runs out
 * sideways, px, the least height of a press in it and the least size of a text in it, px.
 */
function musicBlockShown() {
  const block = document.querySelector('.settings-music');
  const card = document.querySelector('.settings-card');
  if (block === null || card === null) {
    return null;
  }
  const presses = [...block.querySelectorAll('button')].map((b) => b.getBoundingClientRect());
  const said = (el) =>
    [...el.childNodes].some((node) => node.nodeType === 3 && node.textContent.trim() !== '');
  const sizes = [...block.querySelectorAll('*')]
    .filter(said)
    .map((el) => parseFloat(globalThis.getComputedStyle(el).fontSize));
  return {
    over: card.scrollWidth - card.clientWidth,
    press: Math.round(Math.min(...presses.map((box) => box.height))),
    text: Math.min(...sizes),
  };
}

/**
 * A key on `page` wakes the menu's sound; its probe once it plays and `heard` holds of it — or as
 * it stands after SOUND_WITHIN_MS.
 */
async function wakeMenuSound(page, heard) {
  await page.keyboard.press('Shift');
  return menuSoundOnce(page, (probe) => probe.state === 'playing' && heard(probe));
}

/**
 * settings-music.png: the settings opened on „Ton" over the menu, scrolled to „Musik" — the packs
 * shipped, the score's lit, the Feinwahl's button and the Nennungen of the score's pieces in play:
 * those the music's manifest (`list`) has a recording of. Returns the packs listed (`packsListed`)
 * and what was wrong.
 */
async function musicBlockShot(page, list) {
  if (!(await settled(openSettings(page, 'ton')))) {
    return { packs: [], wrong: ['the gear opened no settings'] };
  }
  const block = page.locator('.settings-music');
  await block.evaluate((el) => el.scrollIntoView({ block: 'start' }));
  await sleep(300);
  await capture(page, 'settings-music.png');
  const packs = await page.evaluate(packsListed);
  const credits = await block.locator('[data-credit]').count();
  const lit = litOf(packs);
  console.log(
    `settings-music.png ${packs.length} packs (${packs.map((pack) => pack.id).join(', ')}), ` +
      `${lit || '!! none'} lit; ${credits} Nennungen`,
  );
  const playing = MUSIC_PLACES.filter((place) => list[place] !== undefined).length;
  const wrong = wrongOf([
    [packs.length < 2, `${packs.length} packs listed`],
    [lit !== SCORE_PACK, `${lit || 'none'} lit, not the score`],
    [credits !== playing, `${credits} Nennungen, not the ${playing} pieces in play`],
  ]);
  return { packs, wrong };
}

/**
 * Another pack than the score pressed in „Musik": its theme has to sound on the menu within
 * SOUND_WITHIN_MS — at once, crossing the score's — and its button has to be lit. Returns the pack
 * pressed and what was wrong.
 */
async function packSwitch(page, packs) {
  const picked = packs.find((pack) => !pack.on)?.id ?? null;
  if (picked === null) {
    return { picked, wrong: ['no other pack to press'] };
  }
  const from = Date.now();
  await page.locator(`.music-pack[data-pack="${picked}"]`).click();
  const heard = await menuSoundOnce(page, (probe) => probe.pack === picked && probe.theme);
  const took = seconds(Date.now() - from);
  const lit = litOf(await page.evaluate(packsListed));
  const sounds = heard.pack === picked && heard.theme;
  console.log(
    `music pack         ${picked} pressed: ` +
      (sounds
        ? `its theme sounding ${took} later, ${heard.sounding} of the music's elements playing`
        : `!! ${heard.pack ?? 'nothing'} heard ${took} later`) +
      `; ${lit} lit`,
  );
  const wrong = wrongOf([
    [!sounds, `${picked}'s theme never sounded on the menu`],
    [lit !== picked, `${lit || 'none'} lit after ${picked} was pressed`],
  ]);
  return { picked, wrong };
}

/**
 * The Feinwahl opened: eight places, each with the piece of every one of the `count` packs; ▶
 * beside the calm piece of `picked` plays it, the menu's music pulled PREVIEW_DUCKED down under
 * it at least (the probe's `preview` and `musicDuck`). What was wrong.
 */
async function previewDucks(page, picked, count) {
  await page.locator('.music-fine-toggle').click();
  const slots = page.locator('.music-slot');
  await settled(slots.first().waitFor({ timeout: 2000 }));
  const [places, pieces] = [await slots.count(), await page.locator('.music-piece-row').count()];
  const key = `${picked}/calm`;
  const row = page.locator('.music-piece-row', { has: page.locator(`[data-piece="${key}"]`) });
  await row.locator('.music-play').click();
  const probe = await menuSoundOnce(
    page,
    (heard) => heard.preview === key && heard.musicDuck <= PREVIEW_DUCKED,
  );
  const db = (20 * Math.log10(Math.max(probe.musicDuck ?? 1, 1e-6))).toFixed(1);
  console.log(
    `music preview      the Feinwahl: ${places} places, ${pieces} pieces; ▶ ${key}: ` +
      (probe.preview === key ? `the menu's music at ${db} dB under it` : '!! nothing played'),
  );
  return wrongOf([
    [places !== 8, `${places} places in the Feinwahl`],
    [pieces !== 8 * count, `${pieces} pieces in the Feinwahl, not ${8 * count}`],
    [probe.preview !== key, `▶ ${key} played nothing`],
    [!(probe.musicDuck <= PREVIEW_DUCKED), `the music only ${db} dB under the piece played`],
  ]);
}

/**
 * „Musik" on a phone held sideways (`asLargePhone`), the Feinwahl open: the settings' card runs
 * out sideways nowhere, every press is a fingertip's 44 px high, every text 14 px. What was wrong.
 */
async function musicOnPhone(page) {
  let shown = null;
  await asLargePhone(page, async () => {
    shown = await page.evaluate(musicBlockShown);
  });
  if (shown === null) {
    return ['no „Musik" to read on the phone'];
  }
  console.log(
    `music on a phone   932x430, the Feinwahl open: +${shown.over} px sideways; ` +
      `every press ${shown.press} px high at least, every text ${shown.text} px at least`,
  );
  return wrongOf([
    [shown.over > 0, `the settings run +${shown.over} px out sideways`],
    [shown.press < 44, `a press only ${shown.press} px high`],
    [shown.text < 14, `a text at ${shown.text} px`],
  ]);
}

/**
 * Esc puts the settings away, and with them the piece played for the ear: the probe has to say
 * none within SOUND_WITHIN_MS, the music back up. What was wrong.
 */
async function previewStops(page) {
  const closed = await closeSettings(page);
  const probe = await menuSoundOnce(
    page,
    (heard) => heard.preview === null && heard.musicDuck > 0.99,
  );
  const level = (probe.musicDuck ?? 0).toFixed(2);
  console.log(
    `music preview      Esc: the settings ${closed ? 'closed' : '!! open'}, ` +
      (probe.preview === null ? 'the piece stopped' : `!! ${probe.preview} playing on`) +
      `, the music at ${level}`,
  );
  return wrongOf([
    [!closed, 'Esc left the settings open'],
    [probe.preview !== null, `${probe.preview} played on past the settings`],
    [!(probe.musicDuck > 0.99), `the music stayed at ${level}`],
  ]);
}

/**
 * The choice kept on the device: after a reload and a key the menu has to play the theme of
 * `picked` again. What was wrong.
 */
async function musicKept(page, picked) {
  await page.reload();
  await page.locator('.menu-item').first().waitFor({ timeout: 10_000 });
  const kept = await wakeMenuSound(page, (probe) => probe.pack === picked && probe.theme);
  const playing = kept.theme ? (kept.pack ?? 'nothing') : 'nothing';
  const mark = playing === picked ? '' : '!! ';
  console.log(`music kept         after a reload: ${mark}${playing} playing`);
  return wrongOf([[playing !== picked, `after a reload ${playing} played, not ${picked}`]]);
}

/**
 * „Zurücksetzen" in „Ton" has to light the score again and bring its theme back where the music's
 * manifest has it (`listed`); Esc closes the settings. What was wrong.
 */
async function musicReset(page, listed) {
  if (!(await settled(openSettings(page, 'ton')))) {
    return ['the gear opened no settings after the reload'];
  }
  await page.locator('.settings-reset').click();
  const back = await menuSoundOnce(page, (probe) => !listed || probe.pack === SCORE_PACK);
  const lit = litOf(await page.evaluate(packsListed));
  const closed = await closeSettings(page);
  const playing = back.pack ?? 'nothing';
  console.log(`music reset        „Zurücksetzen": ${lit || '!! none'} lit, ${playing} playing`);
  return wrongOf([
    [lit !== SCORE_PACK, `„Zurücksetzen" lit ${lit || 'none'}`],
    [listed && playing !== SCORE_PACK, `„Zurücksetzen" left ${playing} playing`],
    [!closed, 'Esc left the settings open'],
  ]);
}

/**
 * The music packs (client screens/MusicSettings.tsx, world/musicPacks.ts), a drill on a menu page
 * of its own, in a Systemcheck run — Blackout's skips it, for it needs no mission: a key wakes the
 * menu's sound, the score's theme sounding where the music's manifest lists it; the settings on
 * „Ton", scrolled to „Musik" (settings-music.png, `musicBlockShot`); another pack pressed sounds
 * at once (`packSwitch`); a ▶ in the Feinwahl plays its piece over the
 * music pulled down (`previewDucks`); on a phone held sideways the block fits (`musicOnPhone`); Esc
 * stops the piece with the settings (`previewStops`); the pack picked plays again after a reload
 * (`musicKept`), and „Zurücksetzen" brings the score back (`musicReset`). The run fails where any
 * of it is not so.
 */
async function captureMusicPacks() {
  if (MISSION.toLowerCase() === 'blackout') {
    const why = 'the music packs need no mission: their drill plays in a Systemcheck run';
    skip('settings-music.png', why);
    return;
  }
  const context = await browser.newContext({ viewport: SIZES[0] });
  try {
    const page = await openPage(context, 'music');
    page.on('pageerror', (e) => console.log('[music error]', e.message));
    await page.goto(traced(BASE));
    await page.locator('.menu-item').first().waitFor({ timeout: 10_000 });
    const list = await musicListOf(page);
    const listed = list['menu-theme'] !== undefined;
    const first = await wakeMenuSound(page, (probe) => !listed || probe.theme);
    const wrong = wrongOf([
      [listed && first.pack !== SCORE_PACK, `the menu began with ${first.pack ?? 'nothing'}`],
    ]);
    const shot = await musicBlockShot(page, list);
    wrong.push(...shot.wrong);
    const { picked, wrong: switched } = await packSwitch(page, shot.packs);
    wrong.push(...switched);
    if (picked !== null) {
      wrong.push(...(await previewDucks(page, picked, shot.packs.length)));
      wrong.push(...(await musicOnPhone(page)), ...(await previewStops(page)));
      wrong.push(...(await musicKept(page, picked)), ...(await musicReset(page, listed)));
    }
    if (wrong.length > 0) {
      fail(`music packs: ${wrong.join(', ')}`);
    }
  } catch (err) {
    console.log(`music packs        !! ${firstLine(err)}`);
    fail(`music packs: ${firstLine(err)}`);
  } finally {
    await context.close();
  }
}

/**
 * How large a QR code is on its page, read in the page (whole, as page.evaluate takes it); null
 * where `selector` shows no code.
 */
function qrShown(selector) {
  const around = document.querySelector(selector);
  const code = document.querySelector(`${selector} svg.qr`);
  if (around === null || code === null) {
    return null;
  }
  const doc = document.documentElement;
  const box = code.getBoundingClientRect();
  const fill = (part) => globalThis.getComputedStyle(code.querySelector(part)).fill;
  const low = (rect) => rect.bottom > doc.clientHeight + 1;
  const out = (rect) => rect.left < 0 || rect.top < 0 || rect.right > doc.clientWidth + 1;
  const line = document.querySelector(`${selector} .qr-address`);
  const modules = () => Number(code.getAttribute('viewBox')?.split(' ')[2] ?? 0);
  return {
    side: Math.round(Math.min(box.width, box.height)),
    square: Math.abs(box.width - box.height) < 1,
    inside: !out(box) && !low(box),
    modules: modules(),
    ground: fill('rect'),
    ink: fill('path'),
    address: line?.textContent ?? null,
    // The address under the code shows whole: nothing of the code's box scrolls away.
    cut:
      around.scrollHeight > around.clientHeight + 1 ||
      line === null ||
      low(line.getBoundingClientRect()),
  };
}

/**
 * `shot` of the QR code under `selector` on `page`, logged and judged: black on white, square,
 * whole in the window, `least` px a side at the least, `address` as text under it.
 */
async function qrShot(page, shot, selector, { least, address }) {
  await capture(page, shot);
  const shown = await page.evaluate(qrShown, selector);
  if (shown === null) {
    fail(`${shot}: no QR code under ${selector}`);
    return;
  }
  const module = shown.modules === 0 ? 0 : shown.side / shown.modules;
  console.log(
    `${shot.padEnd(19)}the code ${shown.side} px a side, ${shown.modules} modules with its quiet ` +
      `zone (${module.toFixed(1)} px each), ${shown.ink} on ${shown.ground}; „${shown.address}"`,
  );
  const wrong = wrongOf([
    [shown.side < least || !shown.square, `the code is ${shown.side} px a side`],
    [!shown.inside, 'the code runs out of the window'],
    [shown.cut, 'the code’s box scrolls, or the address under it is cut off'],
    [shown.ground !== 'rgb(255, 255, 255)' || shown.ink !== 'rgb(0, 0, 0)', 'not black on white'],
    [shown.address !== address, `the address reads „${shown.address}"`],
  ]);
  if (wrong.length > 0) {
    fail(`${shot}: ${wrong.join(', ')}`);
  }
}

/** The page's address as a line under a code reads it: without its scheme. */
const addressOf = (url) => url.replace(/^https?:\/\//, '');

/**
 * menu-qr.png: „QR-Code" in the menu opens its panel — the site's own address as a code large
 * enough to read off the screen from a step or two away, the address as text under it — and
 * „Zurück" shuts it.
 */
async function captureMenuQr(page) {
  await openMenuPanel(page, 'QR-Code');
  const address = addressOf(new URL(BASE).origin);
  await qrShot(page, 'menu-qr.png', '.menu-panel--qr', { least: 400, address });
  await closeMenuPanel(page);
}

/**
 * lobby-qr.png: the chip „QR" beside the lobby's code opens the invite as a code — the link that
 * leads into the join step, the room's code in it — and a click on the sheet shuts it.
 */
async function captureLobbyQr(page, code) {
  await page.locator('.invite-qr-chip').click();
  const sheet = page.locator('.invite-qr-sheet');
  await sheet.waitFor({ timeout: 5000 });
  const address = `${addressOf(new URL(BASE).origin)}/?room=${code}`;
  await qrShot(page, 'lobby-qr.png', '.invite-qr-sheet', { least: 260, address });
  await sheet.click();
  if ((await sheet.count()) > 0) {
    fail('lobby-qr.png: a click on the sheet left it open');
  }
}

// ── the demo drill: the room the server plays itself (server demo/host.ts) ──────────────────
//
// In a Systemcheck run, on pages of its own: a laptop's menu with „Demo" in the focus
// (menu-demo.png); the item pressed leads into the demo room's own screen with no name and no
// code. Once one of its crew works a console, demo-player.png is taken: that seat's own screen —
// the game as a player has it, read-only — over the line that names who is on air, the choice of
// picture and the way out, the demo's line and the site's QR code beside it. The page is then
// poked as a player would play — keys, a click into the picture — and sends nothing for it.
// „Übersicht" picks the whole lab (demo-overview.png), „HCW Master" the second seat, the cut held
// halfway through its fade (demo-switch.png); the music that plays under the first picture plays on
// under each. Then a phone that asks for less motion comes by the demo's link, /?demo=1:
// straight onto the demo's screen, the link gone from the address (demo-phone.png), turned
// sideways (demo-phone-932.png) — the whole window the demo's, no top bar — and the way out leads
// back to the menu. Last, where the run owns its server, the server is killed and started again
// under the laptop's page: the page is back on the demo by itself, never loaded anew. The run
// fails where any of it is not so.

/** The demo's label, its line and what it says of the whole lab (client screens/Demo.tsx). */
const DEMO_LABEL = 'DEMO';
const DEMO_LINE = 'Vorführbetrieb: Die Anlage fährt diesen Einsatz selbst.';
const DEMO_OVERVIEW = 'Übersicht · die ganze Anlage';
/** The pictures a viewer may pin, as the buttons name them. */
const DEMO_PINS = ['HCW Bachelor', 'HCW Master', 'Übersicht', 'Regie'];
/** The demo crew's names (server demo/host.ts `DEMO_NAMES`). */
const DEMO_NAMES = ['HCW Bachelor', 'HCW Master'];

/** The smallest the demo's words may be, and the smallest a finger's target, CSS px. */
const DEMO_TEXT_PX = 14;
const DEMO_TARGET_PX = 44;
/** How long the demo's page may take to be back on the demo after the server's restart, ms. */
const DEMO_BACK_MS = 45_000;
/** What a page that only watches may send while it is poked: the clock's asks and answers. */
const DEMO_MAY_SEND = new Set(['clock', 'tock']);

/** The game's own controls, none of which a seat watched shows (client styles/demo.css). */
const DEMO_CONTROLS = [
  '.put-down',
  '.device-step-back',
  '.device-tabs',
  '.hud-info',
  '.book-nav button',
  '.world-pad',
  '.world-interact',
  '.world-sprint',
  '.world-chat-toggle',
  '.world-drop',
].join(', ');

/**
 * What the demo's screen shows, read in the page (whole, as page.evaluate takes it); `controls`
 * selects the game's own controls.
 */
function demoShown(controls) {
  const doc = document.documentElement;
  const view = globalThis;
  const boxOf = (element) => element?.getBoundingClientRect() ?? { width: 0, height: 0 };
  const said = (selector) => {
    const element = document.querySelector(selector);
    const box = boxOf(element);
    if (box.width * box.height === 0) {
      return { text: null, px: 0, inside: false };
    }
    return {
      text: element.innerText.trim(),
      px: Number.parseFloat(view.getComputedStyle(element).fontSize),
      inside: [box.left, box.top, doc.clientWidth + 1 - box.right].every((gap) => gap >= 0),
    };
  };
  const sizeOf = (element) => {
    const box = boxOf(element);
    return [Math.round(box.width), Math.round(box.height)];
  };
  const seen = (element) => element.getClientRects().length > 0;
  const picture = document.querySelector('.demo-picture');
  return {
    lab: document.querySelector('.demo--lab') !== null,
    label: said('.demo-third .demo-label'),
    onAir: said('.demo-onair'),
    line: said('.demo-line'),
    pins: [...document.querySelectorAll('.demo-pin')].map((pin) => ({
      text: pin.innerText.trim(),
      pressed: pin.getAttribute('aria-pressed') === 'true',
      size: sizeOf(pin),
      px: Number.parseFloat(view.getComputedStyle(pin).fontSize),
    })),
    leave: sizeOf(document.querySelector('.demo-leave')),
    picture: sizeOf(picture),
    window: [doc.clientWidth, doc.clientHeight],
    topbar: seen(document.querySelector('.topbar')),
    // The seat's screen takes no finger, and shows none of the game's own controls: what a
    // console's panel shows of its keys is the console, and inert with the rest.
    inert: document.querySelector('.demo-seat .game')?.inert ?? null,
    controls: [...document.querySelectorAll(controls)].filter(seen).length,
    fade: Number(view.getComputedStyle(document.querySelector('.demo-fade')).opacity),
    sideways: doc.scrollWidth - doc.clientWidth,
    address: view.location.search,
    qr: Math.round(boxOf(document.querySelector('.demo-qr svg.qr')).width),
  };
}

/** What is wrong with the demo's line under the picture as `shown` has it, each with its words. */
function demoLineFaults(shown) {
  const { label, onAir, pins, leave } = shown;
  const small = pins.filter((pin) => Math.min(...pin.size) < DEMO_TARGET_PX);
  const pressed = pins.filter((pin) => pin.pressed);
  return [
    [label.text !== DEMO_LABEL, `the label reads „${label.text}"`],
    [label.px < DEMO_TEXT_PX || !label.inside, `the label at ${label.px} px, in: ${label.inside}`],
    [onAir.px < DEMO_TEXT_PX || !onAir.inside, `who is on air at ${onAir.px} px`],
    [pins.map((pin) => pin.text).join('|') !== DEMO_PINS.join('|'), 'the pictures to pin differ'],
    [small.length > 0, `pins ${small.map((pin) => pin.size.join('x')).join(', ')} px`],
    [pins.some((pin) => pin.px < DEMO_TEXT_PX), 'a pin’s word is under 14 px'],
    [pressed.length !== 1, `${pressed.length} pins pressed`],
    [Math.min(...leave) < DEMO_TARGET_PX, `the way out is ${leave.join('x')} px`],
  ];
}

/**
 * What is wrong with the demo's screen as `shown` has it (`demoShown`): the line under the
 * picture, the seat's screen inert and without a control, nothing running out sideways, the
 * address clean; on a phone the whole window is the demo's, a wide window reads its line and QR
 * code beside the picture.
 */
function demoFaults(shown, phone) {
  const tall = shown.picture[1] / shown.window[1];
  return wrongOf([
    ...demoLineFaults(shown),
    ...(phone ? demoPhoneFaults(shown, tall) : demoWideFaults(shown)),
    [shown.inert === false, 'the seat’s screen takes a finger'],
    [shown.controls > 0, `${shown.controls} controls show in the picture`],
    [shown.sideways > 1, `the page runs ${shown.sideways} px out sideways`],
    [shown.address.includes('demo'), `the address kept „${shown.address}"`],
  ]);
}

/** What may be wrong with the demo's screen on a phone alone, each with its words. */
function demoPhoneFaults(shown, tall) {
  return [
    [shown.topbar, 'the top bar stands over the demo on a phone'],
    [tall < 0.7, `the picture is ${shown.picture.join('x')} px of ${shown.window.join('x')}`],
    [shown.qr !== 0 || shown.line.text !== null, 'the line or the QR code crowd the phone'],
  ];
}

/** What may be wrong with it in a wide window alone, each with its words. */
function demoWideFaults({ line, qr }) {
  return [
    [line.text !== DEMO_LINE, `the line reads „${line.text}"`],
    [line.px < DEMO_TEXT_PX || !line.inside, `the line at ${line.px} px`],
    [qr < 120, `the site’s QR code is ${qr} px a side`],
  ];
}

/**
 * `shot` of the demo's screen on `page`, a phone's or not, logged and judged; `more(shown)` adds
 * what this picture has to show beside. Returns what is wrong, and what the page showed.
 */
async function demoShot(page, shot, { size, phone = false }, more = () => []) {
  await capture(page, shot);
  const read = await page.evaluate(demoShown, DEMO_CONTROLS);
  const shown = { ...read, streams: await demoMusic(page, 0) };
  const pressed = shown.pins.find((pin) => pin.pressed)?.text ?? 'none';
  console.log(
    `${shot.padEnd(19)}@ ${size}: ${shown.lab ? 'the whole lab' : 'a seat’s screen'}, ` +
      `„${shown.onAir.text}" at ${shown.onAir.px} px, „${pressed}" pressed; the picture ` +
      `${shown.picture.join('x')} px; pins ${shown.pins[0]?.size.join('x')} px, the way out ` +
      `${shown.leave.join('x')} px; QR ${shown.qr} px; music on ${shown.streams} streams`,
  );
  const wrong = [...demoFaults(shown, phone), ...wrongOf(more(shown))];
  return { shown, wrong: wrong.map((fault) => `${shot}: ${fault}`) };
}

/** Whether one of the demo crew is named on air in `shown`, by its place in the crew or any. */
const demoNames = (shown, seat = null) =>
  (seat === null ? DEMO_NAMES : [DEMO_NAMES[seat]]).some(
    (name) => shown.onAir.text?.startsWith(name) === true,
  );

/**
 * menu-demo.png and demo-player.png: „Demo" in the laptop's menu, a target of a finger's
 * height, pressed — no name typed, no code — leads onto the demo's screen, where within a minute
 * one of the crew works a console on its own screen. Returns the page, still watching, when each
 * view of the audience came to it, what it sent by kind, and what was wrong.
 */
async function demoFromMenu(context) {
  const page = await openPage(context, 'demo');
  page.on('pageerror', (e) => console.log('[demo error]', e.message));
  const views = [];
  const sent = [];
  page.on('websocket', (socket) => {
    socket.on('framereceived', ({ payload }) => {
      if (String(payload).startsWith('{"kind":"spectator-view"')) {
        views.push(Date.now());
      }
    });
    socket.on('framesent', ({ payload }) => sent.push(JSON.parse(String(payload)).kind));
  });
  await page.goto(traced(BASE));
  const item = page.locator('.menu-item', { hasText: 'Demo' });
  await item.waitFor({ timeout: 10_000 });
  await item.focus();
  await capture(page, 'menu-demo.png');
  const height = Math.round((await item.boundingBox())?.height ?? 0);
  console.log(`menu-demo.png      „Demo" in the focus, ${height} px tall`);
  await item.click();
  await page.locator('.demo').waitFor({ timeout: 10_000 });
  const working = () =>
    document.querySelector('.demo--seat .demo-onair')?.textContent?.includes('am Pult') === true;
  await page.waitForFunction(working, null, { timeout: 60_000 });
  await sleep(1500); // the cut's fade over, the panel up
  const { wrong } = await demoShot(page, 'demo-player.png', { size: '1440x820' }, (shown) => [
    [shown.lab || !demoNames(shown), `on air: „${shown.onAir.text}"`],
    [shown.inert !== true, 'no seat’s screen is up, or it is not inert'],
  ]);
  await overflow(page, 'demo @ 1440x820');
  wrong.push(...wrongOf([[height < DEMO_TARGET_PX, `„Demo" is ${height} px tall`]]));
  return { page, views, sent, wrong };
}

/**
 * The demo's page poked as a player would play: the game's keys, and a click into the picture.
 * It sends nothing for it (`sent`, the kinds of what the page sent so far), and nothing opens.
 */
async function demoTakesNothing(page, sent) {
  const before = sent.length;
  // The game's keys — not the arrows and the digits, which are the demo's own (its switcher's).
  for (const key of ['n', 'i', 'e', 'q', 'w', 'a', 's', 'd', 'Space', 'Enter', 'c', 'm']) {
    await page.keyboard.press(key);
  }
  const box = await page.locator('.demo-picture').boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await sleep(700);
  const said = sent.slice(before).filter((kind) => !DEMO_MAY_SEND.has(kind));
  const open = await page.locator('.notepad, .info-panel, .chat-wheel, .pause-menu').count();
  console.log(
    `demo               poked with the game's keys and a click: the page sent ` +
      `${said.length === 0 ? 'nothing' : `!! ${said.join(', ')}`}, ${open} things opened`,
  );
  return wrongOf([
    [said.length > 0, `the page sent ${said.join(', ')} for a key or a click`],
    [open > 0, 'a key opened something over the picture'],
  ]);
}

/** The pin named `label` pressed on `page`, and the picture it brings there. */
async function demoPin(page, label, lab) {
  await page.locator('.demo-pin', { hasText: label }).click();
  await page.locator(lab ? '.demo--lab' : '.demo--seat').waitFor({ timeout: 10_000 });
}

/** The music under the demo's page: on how many streams it plays, once it had `ms` to start. */
async function demoMusic(page, ms) {
  const playing = () => (globalThis.__escapelab?.audio?.music?.streams ?? 0) > 0;
  if (ms > 0) {
    await page.waitForFunction(playing, null, { timeout: ms }).catch(() => undefined);
  }
  return page.evaluate(() => globalThis.__escapelab?.audio?.music?.streams ?? 0);
}

/**
 * demo-overview.png and demo-switch.png: „Übersicht" pins the whole lab over the seat's screen;
 * „HCW Master" cuts to the second seat, the cut held halfway through its fade for the picture.
 * The music that played under the first picture plays on under both: no cut stops it. Back to
 * the director's cut after.
 */
async function demoPictures(page, sent) {
  const quiet = AUDIO_OFF.includes('music');
  const before = await demoMusic(page, quiet ? 0 : 20_000);
  await demoPin(page, 'Übersicht', true);
  await sleep(900); // the lab faded in
  const lab = await demoShot(page, 'demo-overview.png', { size: '1440x820' }, (shown) => [
    [!shown.lab || shown.onAir.text !== DEMO_OVERVIEW, `on air: „${shown.onAir.text}"`],
    [!shown.pins[2]?.pressed, '„Übersicht" is not the pin pressed'],
    [shown.streams < before, `the music fell from ${before} streams to ${shown.streams}`],
  ]);
  // The fade held in its middle: the lab's last picture half gone over the seat's screen.
  const hold = await page.addStyleTag({
    content:
      '.demo-fade--on { animation-play-state: paused !important; ' +
      'animation-delay: -200ms !important; }',
  });
  await demoPin(page, 'HCW Master', false);
  await page.locator('.demo-fade--on').waitFor({ state: 'attached', timeout: 5000 });
  await sleep(300);
  const cut = await demoShot(page, 'demo-switch.png', { size: '1440x820' }, (shown) => [
    [shown.lab || !demoNames(shown, 1), `on air: „${shown.onAir.text}"`],
    [!(shown.fade > 0.2 && shown.fade < 0.8), `the fading picture stands at ${shown.fade}`],
    [shown.streams < before, `the music fell from ${before} streams to ${shown.streams}`],
  ]);
  await hold.evaluate((style) => style.remove());
  // The keys step through the pictures as a spectator's do: ← from the second seat to the first.
  await page.keyboard.press('ArrowLeft');
  await sleep(400);
  const first = await page.locator('.demo-pin[aria-pressed="true"]').innerText();
  const pinned = sent.filter((kind) => kind === 'demo-pin').length;
  console.log(
    `demo               picked the lab, the second seat, and by ← „${first}": ${pinned} pins ` +
      `sent; the music on ${before} streams before, ${cut.shown.streams} after`,
  );
  return [
    ...lab.wrong,
    ...cut.wrong,
    ...wrongOf([
      [first !== DEMO_PINS[0], `← led to „${first}"`],
      [pinned !== 4, `${pinned} pins sent, not the first seat's and three more`],
      [!quiet && before === 0, 'no music played under the seat’s screen'],
    ]),
  ];
}

/**
 * demo-phone.png and demo-phone-932.png: a phone that asks for less motion comes by the demo's
 * link and stands on the demo's screen at once, upright and turned sideways; there the way out
 * leads back to the menu, „Demo" among the items a phone held sideways keeps.
 */
async function demoByLink(context) {
  const page = await openPage(context, 'demo phone');
  page.on('pageerror', (e) => console.log('[demo phone error]', e.message));
  const link = new URL(traced(BASE));
  link.searchParams.set('demo', '1');
  await page.goto(link.href);
  await page.locator('.demo .demo-label').waitFor({ timeout: 10_000 });
  // Whoever comes is shown the first seat's own screen.
  await page.locator('.demo--seat').waitFor({ timeout: 10_000 });
  await sleep(800);
  const upright = `${SIZES[2].width}x${SIZES[2].height}`;
  const seat = (shown) => [[shown.lab || !demoNames(shown, 0), `on air: „${shown.onAir.text}"`]];
  const { wrong } = await demoShot(page, 'demo-phone.png', { size: upright, phone: true }, seat);
  await page.setViewportSize({ width: 932, height: 430 });
  await sleep(600);
  const size = { size: '932x430', phone: true };
  const turned = await demoShot(page, 'demo-phone-932.png', size, seat);
  wrong.push(...turned.wrong);
  await page.locator('.demo-leave').tap();
  const back = page.locator('.menu-item', { hasText: 'Demo' });
  const menu = await back.waitFor({ timeout: 10_000 }).then(
    () => true,
    () => false,
  );
  const led = menu ? 'the menu, „Demo" in it' : '!! no menu';
  console.log(`demo               „Zuschauen beenden": ${led}`);
  return [...wrong, ...wrongOf([[!menu, '„Zuschauen beenden" led to no menu']])];
}

/**
 * The server killed under the demo's screen — no word of a restart, as a crash or a host's
 * restart takes it — and started again: `page`, which nobody touches, is back on the demo by
 * itself within DEMO_BACK_MS, a new view of it heard (`views`, when each came), the page never
 * loaded anew, its label there. Left out where the run does not own its server.
 */
async function demoRecovers(page, views) {
  if (owned === null) {
    console.log('demo               the restart left out: the run does not own its server');
    return [];
  }
  await page.evaluate(() => {
    globalThis.demoNeverReloaded = true;
  });
  await stopServer('SIGKILL');
  await sleep(3000);
  const down = (await page.locator('.line-lost').count()) > 0;
  await startServer();
  const from = Date.now();
  while (!views.some((at) => at > from) && Date.now() - from < DEMO_BACK_MS) {
    await sleep(200);
  }
  const back = views.find((at) => at > from);
  await sleep(1000);
  const kept = await page.evaluate(() => globalThis.demoNeverReloaded === true);
  const label = await page.locator('.demo .demo-label').first().isVisible();
  const card = (await page.locator('.line-lost').count()) > 0;
  const took = back === undefined ? '!! never' : `after ${seconds(back - from)}`;
  console.log(
    `demo               server killed and started again: the page ${down ? 'said its line ' +
      'was down' : 'said nothing'}, back on the demo ${took}, ` +
      `${kept ? 'never loaded anew' : '!! loaded anew'}`,
  );
  return wrongOf([
    [back === undefined, `the page was not back on the demo in ${seconds(DEMO_BACK_MS)}`],
    [!kept, 'the page was loaded anew'],
    [!label || card, 'back, the page shows no label, or still its line’s card'],
  ]);
}

/**
 * The demo drill (above), in a Systemcheck run — Blackout's skips it, for it needs no mission of
 * the walkthrough's: the server's own demo room plays for its two pages.
 */
async function captureDemo() {
  if (MISSION.toLowerCase() === 'blackout') {
    skip('demo', 'the demo room needs no mission: its drill plays in a Systemcheck run');
    return;
  }
  const from = Date.now();
  const laptop = await browser.newContext({ viewport: SIZES[0] });
  const phone = await browser.newContext({
    viewport: SIZES[2],
    hasTouch: true,
    reducedMotion: 'reduce',
  });
  try {
    const { page, views, sent, wrong } = await demoFromMenu(laptop);
    wrong.push(...(await demoTakesNothing(page, sent)), ...(await demoPictures(page, sent)));
    wrong.push(...(await demoByLink(phone)), ...(await demoRecovers(page, views)));
    console.log(`demo               the drill took ${seconds(Date.now() - from)}`);
    if (wrong.length > 0) {
      fail(`demo: ${wrong.join(', ')}`);
    }
  } catch (err) {
    console.log(`demo               !! ${firstLine(err)}`);
    fail(`demo: ${firstLine(err)}`);
  } finally {
    await laptop.close();
    await phone.close();
  }
}

// ── the three drill: Blackout for a crew of three (backlog M-1) ─────────────────────────────
//
// A room of its own after the restart drill, pinned to the plan's seed: Anna opens Blackout,
// Ben and Cleo join and say yes, all three skip the opening — Anna in the Archiv, Ben at the
// Flur's west end, Cleo at its east end. Notlicht: all three walk to the main switch and open
// its panel — three-lever.png, Anna's: a lamp lit over each of the three levers, the plate
// saying „NUR ZU DRITT" — and throw together. Anlaufsteuerung: Ben reads the Betriebsbuch in the
// Archiv first while Cleo stands on the plate HALTEN; Anna walks through the door it holds to
// console A, Ben to console B — three-plate.png, Cleo's screen: the hands line „Cleo: HALTEN ·
// Anna: Pult A · Ben: Pult B", the door held — and its stages are run up as the plan pins them.
// Paketfilter: Cleo walks to the Richtlinie, Anna to the Sperrpult, Ben to the Analysepult —
// three-hands.png, Anna's screen naming all three; three-reader.png, Cleo's screen with the
// policy open while A and B are manned; three-phone-932.png, Cleo's page as a large phone held
// sideways, her own job alone as the row's chip. Then Cleo and Ben give their seats
// up from the menu, the run is called off on Anna's page, and Anna leaves the room. Each hands
// shot has to say its words whole in the window, at the HUD's smallest size or more, the phone's
// row its rules too (`capturePhoneGame`); the lever and the reader are held to what lever.png
// and reading.png are. No frame window is sampled: three pages on one runner would make it lie.
// Any step that fails, fails the run; a run on another mission or seed skips the drill.

/** The smallest the HUD's words may be, CSS px (docs/foundation-audit.md, N-readability). */
const HUD_MIN_PX = 12;

/**
 * The drill's crew in Blackout's dark: Anna opens the room pinned to the plan's seed, Ben and
 * Cleo join and say yes, all three skip the opening. Anna and Ben have to start where the plan
 * puts the host and the guest — Cleo takes the third start.
 */
async function threeCrew() {
  const anna = await drillPlayer('Anna');
  const ben = await drillPlayer('Ben');
  const cleo = await drillPlayer('Cleo');
  const crew = [anna, ben, cleo];
  await drillRoom(anna, [ben, cleo], seeded(traced(BASE)));
  await drillStart(anna, [ben, cleo], crew);
  const { host, guest } = BLACKOUT_PLAN.spawns;
  const spot = (at) => `${at?.x},${at?.y}`;
  const drawn = [anna, ben].map((player) => spot(player.seen.view?.map?.yourSpawn)).join(' · ');
  if (drawn !== `${spot(host)} · ${spot(guest)}`) {
    differs('starts of Anna and Ben', drawn, `${spot(host)} · ${spot(guest)}`);
  }
  return { anna, ben, cleo, crew };
}

/**
 * three-lever.png: the main switch's panel on Anna's page with all three at it — a lamp lit
 * over every lever, the plate saying the switch takes three, Anna's own name under the first
 * lever — or the run fails.
 */
async function captureThreeLever(anna, crew) {
  const modal = anna.page.locator('.station-modal');
  const lit = () => modal.locator('.lever-unit--here').count();
  await untilAsync(async () => (await lit()) === crew, CATCH_UP_MS);
  const here = await lit();
  const plate = await textOf(modal.locator('.lever-plate'));
  const names = await modal.locator('.lever-name').allInnerTexts();
  await capture(anna.page, 'three-lever.png');
  const said = `"${plate}", ${here} of ${crew} lamps lit, names ${names.join(', ') || '!! none'}`;
  console.log(`three-lever.png    Anna: ${said}`);
  if (here !== crew || plate?.includes('NUR ZU DRITT') !== true || names[0] !== 'Anna') {
    fail(`three-lever.png: ${said}`);
  }
}

/**
 * Notlicht for three: all three at the main switch (`gatherAt`), its panel open on every page
 * (three-lever.png on Anna's), then all three throw at once, and it has to solve.
 */
async function threeAtTheLever({ anna, crew }) {
  const lever = armedAt(anna, null);
  await gatherAt(lever, crew);
  for (const player of crew) {
    await openPanel(player, null);
  }
  await captureThreeLever(anna, crew.length);
  const index = anna.seen.view.currentPuzzleIndex;
  await Promise.all(crew.map(({ page }) => page.locator('.station-modal .big-button').click()));
  if (!(await until(() => crew.every((player) => solvedPast(player, index)), 5000))) {
    throw new Error(`all three threw "${lever.title}" together, but it did not solve`);
  }
  console.log(`three              Anna, Ben and Cleo threw "${lever.title}" together: solved`);
  await panelsClosed(crew);
}

/** Every station panel of `crew`'s pages closed — a solved one closes itself — or throws. */
async function panelsClosed(crew) {
  await Promise.all(
    crew.map(({ page }) =>
      page.locator('.station-modal').waitFor({ state: 'hidden', timeout: CATCH_UP_MS }),
    ),
  );
}

/**
 * What `page` shows of the hands (`selector`: the line under the goal, or the row's chip): its
 * words, their size in CSS px, and whether they stand whole in the window — inside it, none of
 * them cut short. Null where the page shows none.
 */
function handsShown(page, selector) {
  return page.evaluate((hands) => {
    const el = document.querySelector(hands);
    if (el === null) {
      return null;
    }
    const box = el.getBoundingClientRect();
    const inside = box.width > 0 && box.left >= 0 && box.right <= globalThis.innerWidth + 0.5;
    return {
      text: el.textContent ?? '',
      px: Number.parseFloat(globalThis.getComputedStyle(el).fontSize),
      whole: inside && el.scrollWidth <= el.clientWidth + 1,
    };
  }, selector);
}

/**
 * `shot`, taken by `take` once `player`'s page says `words` in its hands (`selector`) — the
 * server's word of who stands where reaches the page a moment after the step — and held to what
 * the HUD's words are held to: whole in the window, HUD_MIN_PX or more. Fails the run where the
 * page never says them, or not so.
 */
async function handsShot(player, shot, selector, words, take) {
  const say = async () => (await handsShown(player.page, selector))?.text === words;
  await untilAsync(say, CATCH_UP_MS);
  await take();
  const { said, ok } = handsSaid(await handsShown(player.page, selector), words);
  console.log(`${shot.padEnd(18)} ${player.name}: ${said}`);
  if (!ok) {
    fail(`${shot}: the hands say ${said}, not „${words}" whole at ${HUD_MIN_PX} px or more`);
  }
}

/** What the log says of `shown` (`handsShown`), and whether it says `words` as it should. */
function handsSaid(shown, words) {
  if (shown === null) {
    return { said: '!! nothing', ok: false };
  }
  return {
    said: `„${shown.text}", ${shown.px} px${shown.whole ? '' : ', !! cut short'}`,
    ok: shown.text === words && shown.whole && shown.px >= HUD_MIN_PX,
  };
}

/** `reader` walks up to `source` and reads it: its pages open a while, then put down. */
async function readThrough(reader, source) {
  if (!(await walkNear(reader.page, reader.seen, source))) {
    throw new Error(`${reader.name} found no way to the ${source.label}`);
  }
  const overlay = reader.page.locator('.reading-modal');
  if (!(await interactUntil(reader, overlay, sourceTarget(source)))) {
    throw new Error(`${reader.name} stands at the ${source.label}, but no .reading-modal opened`);
  }
  await sleep(1500); // a look at the pages
  await escapeWorld(reader.page);
  await overlay.waitFor({ state: 'hidden', timeout: 3000 });
}

/** Each of `seats` — a player and the armed station's console they work — walks up to it. */
async function toConsoles(seats) {
  const there = await Promise.all(
    seats.map(([player, side]) => standOn(player, atConsole(player, side))),
  );
  const stuck = seats.filter((_, i) => !there[i]).map(([player, side]) => `${player.name} ${side}`);
  if (stuck.length > 0) {
    throw new Error(`no way to the armed station's consoles for ${stuck.join(' and ')}`);
  }
}

/**
 * The Anlaufsteuerung for three: Ben reads the Betriebsbuch first while Cleo stands on the plate
 * that holds the Maschinenraum's door; Anna walks through it to console A, Ben to console B —
 * three-plate.png on Cleo's page, the door held — and its stages are played as the plan pins
 * them (`playAnlauf`).
 */
async function threeAtTheAnlauf({ anna, ben, cleo, crew }) {
  await viewsCaughtUp(crew);
  const plate = mapOf(cleo).plates.find((p) => !p.freezesDrone);
  const door = BLACKOUT.map.doors.find((d) => d.opensBy.plateId === plate?.id);
  if (plate === undefined || door === undefined) {
    throw new Error('Blackout has no plate that holds a door');
  }
  await Promise.all([holdPlate(cleo, plate), readThrough(ben, pinnedSource('book'))]);
  await toConsoles([
    [anna, 'a'],
    [ben, 'b'],
  ]);
  const words = `Cleo: ${plate.label} · Anna: Pult A · Ben: Pult B`;
  await handsShot(cleo, 'three-plate.png', '.stage-hands', words, async () => {
    await capture(cleo.page, 'three-plate.png');
    await overflow(cleo.page, 'three-plate @ 1440x820');
  });
  if (mapOf(cleo).doors.find((d) => d.id === door.id)?.open !== true) {
    fail(`three-plate.png: Cleo holds "${plate.label}", but the door ${door.id} shows shut`);
  }
  await openPanel(anna, 'a');
  await openPanel(ben, 'b');
  await playAnlauf({ a: anna, b: ben });
  await panelsClosed(crew);
}

/**
 * three-reader.png: Cleo opens the policy's sheet while Anna and Ben stand at consoles A and
 * B — her view has to name them there — held to what reading.png is: no page running past its
 * sheet, the panel not running out sideways; then she puts it down.
 */
async function captureThreeReader({ anna, ben, cleo }, clipboard) {
  const overlay = cleo.page.locator('.reading-modal');
  if (!(await interactUntil(cleo, overlay, sourceTarget(clipboard)))) {
    throw new Error(`Cleo stands at the ${clipboard.label}, but no .reading-modal opened`);
  }
  await sleep(400); // past the page's fade-in
  const at = (player) =>
    cleo.seen.view.hands?.held.find((hand) => hand.playerId === player.seen.view.you.id)?.place;
  const manned = [anna, ben].map((player) => at(player)?.console ?? '!! none').join(' and ');
  await capture(cleo.page, 'three-reader.png');
  const over = await sideways(cleo.page, '.reading-modal .panel');
  const running = await pagesRunningOver(cleo.page);
  console.log(
    `three-reader.png   Cleo at the ${clipboard.label}, Anna and Ben at ${manned}: ` +
      `${running} page(s) run over, panel ${over > 0 ? `!! +${over}px sideways` : 'fits sideways'}`,
  );
  if (manned !== 'a and b' || over > 0 || running > 0) {
    fail(`three-reader.png: consoles ${manned}, ${running} page(s) over, ${over}px sideways`);
  }
  await escapeWorld(cleo.page);
  await overlay.waitFor({ state: 'hidden', timeout: 3000 });
}

/**
 * The Paketfilter for three: Cleo walks to the policy on the Flur's wall, Anna to the Sperrpult,
 * Ben to the Analysepult — three-hands.png on Anna's page, three-reader.png, three-phone-932.png
 * on Cleo's held as a phone. The station is left unplayed: the walkthrough's own run plays it.
 */
async function threeAtThePaketfilter(drill) {
  const { anna, ben, cleo, crew } = drill;
  await viewsCaughtUp(crew);
  const policy = pinnedSource('chart');
  const [atPolicy] = await Promise.all([
    standOn(cleo, workSpot(cleo, policy)),
    toConsoles([
      [anna, 'a'],
      [ben, 'b'],
    ]),
  ]);
  if (!atPolicy) {
    throw new Error(`Cleo found no way to the ${policy.label}`);
  }
  await foundWherePinned(cleo, policy);
  const job = 'Cleo: Richtlinie';
  const all = `Anna: Pult A · Ben: Pult B · ${job}`;
  await handsShot(anna, 'three-hands.png', '.stage-hands', all, () =>
    capture(anna.page, 'three-hands.png'),
  );
  // The reader's shot before the phone's: a page once held as a phone may keep its finger's
  // look (pointer: coarse, the joystick) in a window's capture after.
  await captureThreeReader(drill, policy);
  await asLargePhone(cleo.page, () =>
    handsShot(cleo, 'three-phone-932.png', '.hands-chip', job, () =>
      capturePhoneGame(cleo.page, 'three-phone-932.png', "Cleo's phone sideways"),
    ),
  );
}

/**
 * The room given up: Cleo and Ben give their seats up from the card of the run on the menu of a
 * new tab („Einsatz aufgeben", at a second press) — with one fewer than the smallest crew left,
 * the run is called off on Anna's page — and Anna leaves the room from its end. Throws where a
 * step never comes.
 */
async function threeGiveUp({ anna, ben, cleo }) {
  for (const player of [cleo, ben]) {
    // A new tab of the player's browser: the run's own tab would go straight back into it.
    const tab = await openPage(player.context, `drill ${player.name} tab`);
    await tab.goto(traced(BASE));
    const card = tab.locator('.bound--run');
    await card.waitFor({ state: 'visible', timeout: DRILL_STEP_MS });
    const giveUp = card.locator('button.give-up');
    await giveUp.click();
    await giveUp.click();
    await card.waitFor({ state: 'detached', timeout: DRILL_STEP_MS });
  }
  if (!(await until(() => anna.seen.view?.phase === 'lost', DRILL_STEP_MS))) {
    throw new Error(`Cleo and Ben gave up, but Anna's run goes on (${anna.seen.view?.phase})`);
  }
  const leave = anna.page.locator('button', { hasText: 'Raum verlassen' });
  await leave.waitFor({ state: 'visible', timeout: DRILL_STEP_MS });
  await leave.click();
  await anna.page.locator('.menu-item').first().waitFor({ timeout: DRILL_STEP_MS });
  console.log(
    `three              Cleo and Ben gave their seats up, the run was called off ` +
      `(„${anna.seen.view?.calledOff ?? '!! no word why'}"), Anna left the room`,
  );
}

/**
 * The three drill (see above): Blackout for three as far as the Paketfilter on the plan's seed,
 * the room given up after. Skipped for any other mission or seed; the contexts closed whatever
 * happened.
 */
async function captureThree() {
  if (MISSION.toLowerCase() !== 'blackout') {
    skip('three', `the three drill plays Blackout; this run plays ${MISSION}`);
    return;
  }
  if (SEED !== BLACKOUT_PLAN.seed) {
    skip('three', `the drill plays seed ${BLACKOUT_PLAN.seed}, which the plan pins, not ${SEED}`);
    return;
  }
  const from = Date.now();
  const contexts = [];
  try {
    const drill = await threeCrew();
    contexts.push(...drill.crew.map(({ context }) => context));
    await threeAtTheLever(drill);
    await threeAtTheAnlauf(drill);
    await threeAtThePaketfilter(drill);
    await threeGiveUp(drill);
  } catch (err) {
    console.log(`three              !! ${firstLine(err)}`);
    fail(`three: ${firstLine(err)}`);
  } finally {
    for (const context of contexts) {
      await context.close();
    }
    console.log(`three              the drill took ${seconds(Date.now() - from)}`);
  }
}

// ── the Wechselplatz's drill: a station slot the seed fills from a pool ──────────────────────
//
// Two rooms of the scratch mission tools/fixtures/rotation-probe.json („Wechselprobe"), in a
// Systemcheck run (a Blackout run leaves it to that one), on the two seeds
// tools/fixtures/rotation-plan.json pins: each draws another station for the probe's middle
// place. In each the first station is played, which arms the drawn one and lights the room; Ben
// walks past every console out of service and stands at one beside the live console
// (rotation-out-of-service-<drawn>.png), where E opens nothing; the second room is played to its
// won card (rotation-won.png). Any step that fails, fails the run.

const ROTATION_FILE = fileURLToPath(new URL('fixtures/rotation-probe.json', import.meta.url));
const ROTATION_MISSION = JSON.parse(readFileSync(ROTATION_FILE, 'utf8'));
const ROTATION_PLAN = JSON.parse(
  readFileSync(fileURLToPath(new URL('fixtures/rotation-plan.json', import.meta.url)), 'utf8'),
);
/** What the tag of a station out of service reads (client world/art.ts). */
const OUT_OF_SERVICE_TAG = 'AUSSER BETRIEB';

/**
 * Fails the drill where the probe deals other than its pinned plan holds: the probe, the draw or
 * one of its modules changed since the plan was written.
 */
function rotationDiffers(run, what, shown, pinned) {
  throw new Error(
    `Wechselprobe seed ${run.seed} no longer deals the pinned ${what}: ${shown} instead of ` +
      `${pinned} — write tools/fixtures/rotation-plan.json anew (core test/writeRotation.ts)`,
  );
}

/**
 * A room of the probe on `run`'s seed: Anna imports it through the editor and starts its test
 * run, Ben joins by the code on a traced page — the drill reads the names under things off it —
 * and the run starts, both past the briefing. Their contexts go into `contexts` as they open.
 */
async function rotationRoom(run, contexts) {
  const host = await probePlayer('rotation', 'Anna');
  contexts.push(host.context);
  const room = { drill: 'rotation', file: ROTATION_FILE, mission: ROTATION_MISSION };
  const code = await openProbeRoom(host, { ...room, seed: run.seed });
  const guest = await probePlayer('rotation', 'Ben');
  contexts.push(guest.context);
  await joinByCode(guest, code);
  await guest.page.locator('.lobby').waitFor({ timeout: 10_000 });
  await startRun(host, guest);
  // Past the briefing's countdown, as in the walkthrough.
  await sleep(Math.max(0, host.seen.view.startedAt + 4200 - Date.now()));
  return { host, guest };
}

/** The status of every spot of the station `puzzleId` on `view`'s map; 'unseen' for none told. */
const spotsSaid = (view, puzzleId) => {
  const spots = (view.map?.stations ?? []).filter((spot) => spot.puzzleId === puzzleId);
  return spots.length === 0 ? ['unseen'] : spots.map((spot) => spot.status ?? 'glimpsed');
};

/**
 * The host at the console of the probe's station `station`, its device open: the station has to
 * stand armed on the host's map, and the device to open on what the plan pins. Throws where not.
 */
async function openRotationDevice(host, run, station) {
  const spot = host.seen.view.map.stations.find((s) => s.puzzleId === station.id);
  if (spot?.status !== 'armed') {
    const said = spot?.status ?? 'unseen';
    throw new Error(`"${station.title}" is not armed for ${host.name}: ${said}`);
  }
  const target = consoleTarget({ ...spot, title: station.title });
  if (!(await walkNear(host.page, host.seen, tileOfTarget(target)))) {
    throw new Error(`no way for ${host.name} to ${targetSaid(target)}`);
  }
  await openDevice(host, target);
  const fields = Object.keys(station.opens);
  const shown = () => JSON.stringify(fields.map((key) => host.seen.view.puzzle?.[key] ?? null));
  const pinned = JSON.stringify(Object.values(station.opens));
  if (!(await until(() => shown() === pinned, HALL_MOVE_MS))) {
    rotationDiffers(run, `"${station.title}"`, shown(), pinned);
  }
}

/**
 * A station of the probe as the plan takes it, the host alone at its one console: the device
 * open on what the plan pins (`openRotationDevice`), the plan's moves made (`driverOf`), and the
 * station solved without an alarm; then both pages caught up and the device closed by itself.
 */
async function playRotationStation(crew, run, station) {
  const { host, guest } = crew;
  const index = host.seen.view.currentPuzzleIndex;
  const alarms = host.seen.view.penaltySeq;
  await openRotationDevice(host, run, station);
  const from = Date.now();
  const drive = driverOf(station.type);
  for (const move of station.moves) {
    await drive(crew, station, move);
    await sleep(120);
  }
  if (!(await until(() => host.seen.view.currentPuzzleIndex > index, 5000))) {
    throw new Error(`the plan's moves are made at "${station.title}", but it did not solve`);
  }
  const raised = host.seen.view.penaltySeq - alarms;
  console.log(
    `rotation           seed ${run.seed}: ${host.name} at "${station.title}", ` +
      `${station.moves.length} moves in ${seconds(Date.now() - from)}, solved, ` +
      (raised === 0 ? 'no alarm' : `!! ${raised} alarm(s)`),
  );
  if (raised > 0) {
    fail(`rotation: "${station.title}" solved with ${raised} alarm(s) on seed ${run.seed}`);
  }
  await viewsCaughtUp([host, guest]);
  await devicesClosed([host], station);
}

/** The spots of the stations out of service in `run`, from the probe's file, in map order. */
const outSpots = (run) =>
  ROTATION_MISSION.map.stations.filter((spot) => run.outOfService.includes(spot.puzzleId));

/**
 * `player` walks up to every console out of service in `run`, which finds each; then every one
 * of them has to stand out of service on the player's map and the drawn station armed — or the
 * drill fails, naming what the map says instead.
 */
async function findOutOfService(player, run) {
  for (const spot of outSpots(run)) {
    if (!(await walkNear(player.page, player.seen, spot))) {
      throw new Error(`no way for ${player.name} to the console at ${spot.x},${spot.y}`);
    }
  }
  const view = () => player.seen.view;
  const out = () => run.outOfService.every((id) => spotsSaid(view(), id).every((s) => s === 'out'));
  const live = () => spotsSaid(view(), run.drawn).every((status) => status === 'armed');
  const told = await until(() => out() && live(), CATCH_UP_MS);
  const said = [run.drawn, ...run.outOfService]
    .map((id) => `${id} ${spotsSaid(view(), id).join('/')}`)
    .join(', ');
  console.log(
    `rotation           seed ${run.seed} draws "${run.drawn}": ${player.name}'s map has ${said}; ` +
      `${view().currentPuzzleIndex} of ${view().puzzleCount} stations solved`,
  );
  if (!told || view().puzzleCount !== ROTATION_PLAN.played.stations.length) {
    fail(`rotation: seed ${run.seed} — ${said}, ${view().puzzleCount} stations counted`);
  }
}

/** The console out of service in `run` nearest the drawn station's, on the consoles' row. */
function outBesideLive(run) {
  const live = ROTATION_MISSION.map.stations.find((spot) => spot.puzzleId === run.drawn);
  return outSpots(run)
    .filter((spot) => spot.y === live.y)
    .sort((a, b) => Math.abs(a.x - live.x) - Math.abs(b.x - live.x))[0];
}

/** How many tags of a station out of service stand whole under their consoles on `page`. */
async function tagsOnScreen(page) {
  const names = (await page.evaluate(() => globalThis.__escapelab?.labels ?? null)) ?? [];
  const whole = (name) => name.text === OUT_OF_SERVICE_TAG && name.onScreen && name.alpha > 0.99;
  return names.filter(whole).length;
}

/** E where `player` stands, at a console out of service: whether it opened a device after all. */
async function pressOpensDevice({ page, seen }) {
  await page.keyboard.press('e');
  await sleep(400);
  return (await page.locator('.station-modal').isVisible()) || seen.view.puzzle !== null;
}

/**
 * `player` at the book of the station out of service `puzzleId`: what its view says of the book
 * — 'out of service, no page' as it has to, or what it says instead.
 */
async function bookOutOfService({ page, seen }, puzzleId) {
  const book = ROTATION_MISSION.map.manuals.find((m) => m.puzzleIds[0] === puzzleId);
  const here = () => seen.view.sourcesHere.find((source) => source.id === book.id);
  const there = await walkNear(page, seen, book.spots[0]);
  if (!there || !(await until(() => here() !== undefined, CATCH_UP_MS))) {
    return { label: book.label, said: 'not reached' };
  }
  const dead = here().outOfService === true && seen.view.manualsHere.length === 0;
  return { label: book.label, said: dead ? 'out of service, no page' : 'gives pages' };
}

/**
 * rotation-out-of-service-<drawn>.png: `player` stands at the console out of service beside the
 * live one — its tag's words have to stand under it on the page, E there has to open nothing —
 * and at the book of that station, which has to say so and give no page.
 */
async function captureOutOfService(player, run) {
  const { page, seen, name } = player;
  const spot = outBesideLive(run);
  if (!(await walkNear(page, seen, spot))) {
    throw new Error(`no way for ${name} to the console at ${spot.x},${spot.y}`);
  }
  await sleep(600); // the camera settles, the tag's words are up
  const tags = await tagsOnScreen(page);
  const opened = await pressOpensDevice(player);
  const shot = `rotation-out-of-service-${run.drawn}.png`;
  await capture(page, shot);
  const book = await bookOutOfService(player, spot.puzzleId);
  const sound = tags > 0 && !opened && book.said === 'out of service, no page';
  console.log(
    `${`${shot} `.padEnd(19)}${name} at the console of "${spot.puzzleId}": ` +
      `${tags} tag(s) „${OUT_OF_SERVICE_TAG}" on screen, E ` +
      `${opened ? '!! opened a device' : 'opens nothing'}; „${book.label}" ` +
      `${sound ? '' : '!! '}${book.said}`,
  );
  if (!sound) {
    fail(`${shot}: ${tags} tag(s), E opened ${opened ? 'a device' : 'nothing'}, ${book.said}`);
  }
}

/**
 * One room of the probe as far as its Wechselplatz: opened on `run`'s seed (`rotationRoom`), its
 * first station played, the consoles out of service found and held to the plan's draw
 * (`findOutOfService`), and the capture (`captureOutOfService`). Returns the crew.
 */
async function rotationAsDrawn(run, contexts) {
  const crew = await rotationRoom(run, contexts);
  const [first] = run.stations;
  await playRotationStation(crew, run, first);
  await findOutOfService(crew.guest, run);
  await captureOutOfService(crew.guest, run);
  return crew;
}

/**
 * rotation-won.png: the rest of the played room's stations by the plan — the drawn one has to
 * open the pool's door — and the last one wins the run, every station of the run counted and no
 * more; the host's won card. Throws where the run is not won.
 */
async function rotationToTheEnd(crew, run) {
  const { host } = crew;
  const [, drawn, ...rest] = run.stations;
  await playRotationStation(crew, run, drawn);
  const door = () => host.seen.view.map?.doors[0]?.open === true;
  if (!(await until(door, CATCH_UP_MS))) {
    throw new Error(`"${drawn.title}" is solved, but the door its pool opens stays shut`);
  }
  for (const station of rest) {
    await playRotationStation(crew, run, station);
  }
  if (!(await until(() => host.seen.view.phase === 'won', 5000))) {
    throw new Error('every station of the run is solved, but the run was not won');
  }
  if (!(await attached(host.page.locator('.end-title'), 6000))) {
    throw new Error('the Wechselprobe was won, but no title card came up');
  }
  await sleep(1700); // past the card's way out of the white
  await capture(host.page, 'rotation-won.png');
  const { currentPuzzleIndex, puzzleCount } = host.seen.view;
  const says = await textOf(host.page.locator('.end-title .end-title-word'));
  console.log(
    `rotation-won.png   seed ${run.seed}: "${says}", ${currentPuzzleIndex} of ${puzzleCount} ` +
      `stations counted, the door opened by "${drawn.id}" for its pool`,
  );
  if (says !== 'GESCHAFFT' || currentPuzzleIndex !== puzzleCount || puzzleCount !== 3) {
    fail(`rotation-won.png: "${says}", ${currentPuzzleIndex} of ${puzzleCount} stations`);
  }
}

/**
 * The Wechselplatz's drill (rotation): in a Systemcheck run, the probe's room on the plan's
 * other seed as far as its Wechselplatz, then the room on the played seed, which draws another
 * station, to its won card. A Blackout run leaves it to the Systemcheck's. Every page it opened
 * is closed again and the mission deleted, however it ends; the log says how long it took.
 */
async function captureRotation() {
  if (MISSION.toLowerCase() === 'blackout') {
    skip('rotation', 'Blackout plays its own Wechselplatz: the probe plays in a Systemcheck run');
    return;
  }
  const from = Date.now();
  const contexts = [];
  try {
    const { other, played } = ROTATION_PLAN;
    if (other.drawn === played.drawn) {
      throw new Error(`both seeds of the plan draw "${played.drawn}"`);
    }
    await rotationAsDrawn(other, contexts);
    await rotationToTheEnd(await rotationAsDrawn(played, contexts), played);
  } catch (err) {
    console.log(`rotation           !! ${firstLine(err)}`);
    fail(`rotation: ${firstLine(err)}`);
  } finally {
    for (const context of contexts) {
      await context.close();
    }
    const api = await request.newContext({ baseURL: BASE });
    const gone = await api.delete(`/missions/custom/${ROTATION_MISSION.id}`).catch(() => null);
    await api.dispose();
    console.log(
      `rotation           ${ROTATION_MISSION.id} deleted again: ${gone?.status() ?? 'none'}; ` +
        `the drill took ${seconds(Date.now() - from)}`,
    );
  }
}

/**
 * The drills before the walkthrough, each in a room of its own, by the group each belongs to:
 * the editor, the Serverraum's scratch mission (a Systemcheck run's), the art tour, the danger
 * sense, the reconnect drill, the restart drill, the Zugangskontrolle's, the Anlaufsteuerung's
 * and the Paketfilter's scratch missions (a Systemcheck run's), the three drill (a Blackout
 * run's), the Übungshalle (a Systemcheck run's), the Wechselplatz's scratch mission (a
 * Systemcheck run's), the music packs in the settings, on a menu of their own, and the demo room
 * the server plays itself, watched from the menu and by its link (a Systemcheck run's).
 */
const DRILLS = [
  ['editor', captureEditor],
  ['devices', captureServers],
  ['art', captureArtTour],
  ['drones', captureDangerSense],
  ['reconnect', captureReconnect],
  ['restart', captureRestart],
  ['access', captureAccess],
  ['startup', captureStartup],
  ['firewall', captureFirewall],
  ['three', captureThree],
  ['hall', captureHall],
  ['rotation', captureRotation],
  ['music', captureMusicPacks],
  ['demo', captureDemo],
];

/**
 * The run: the browser and what draws its pages, the drills of the groups on, and the
 * walkthrough as far as they reach (`walkthrough`).
 */
async function run() {
  mkdirSync(OUT, { recursive: true });
  if (CPU_SLOWDOWN > 1) {
    console.log(`cpu                every page slowed down ${CPU_SLOWDOWN}× (SHOTS_CPU_SLOWDOWN)`);
  }
  browser = await chromium.launch({
    headless: !HEADED,
    args: [...VOICE_FLAGS, ...(SOFTWARE_GL ? SOFTWARE_GL_FLAGS : [])],
  });
  await logRendering();
  for (const [group, drill] of DRILLS) {
    await inGroup(group, drill);
  }
  await walkthrough();
  await browser.close();
  console.log('screenshots in', OUT);
}

/**
 * The walkthrough, stage by stage as far as the groups on reach (tools/groups.mjs `reaches`):
 * the menu and the lobby to the started run (`lobbyStage`), the mission's opening
 * (`openingStage`), and the run to its end (`runStage`). A stage's own steps count to its
 * group — screens, intro, run — where that is on; where it is not, the stage only leads on to a
 * later one, and its time counts to none.
 */
async function walkthrough() {
  if (!reaches(PLAN.on, 'lobby')) {
    return;
  }
  const lobby = await asStage('screens', lobbyStage);
  if (!reaches(PLAN.on, 'opening')) {
    return;
  }
  const opened = await asStage('intro', () => openingStage(lobby));
  if (reaches(PLAN.on, 'run')) {
    await asStage('run', () => runStage(opened));
  }
}

/** Plays `stage`, its time counted to the group `name` where that is on, to none where not. */
function asStage(name, stage) {
  return inGroup(name, stage, stage);
}

/**
 * The menu and the lobby, as far as the run's start: the host opens the menu and a round of the
 * mission (`hostOpensRound`), the guest's phone joins by the code (`guestJoins`), the lobby's
 * captures with the crew in it, and the run started from it (`startTheRun`). Returns the room's
 * code and the crew in the run.
 */
async function lobbyStage() {
  const { host, hostSeen, code, lobbySound } = await hostOpensRound();
  const { guest, guestSeen } = await guestJoins(code);
  // crew, ready, start — nothing to pick: the start draws who begins where
  await host.locator('.seat .seat-name', { hasText: /^Ben$/ }).waitFor({ timeout: 10_000 });
  await sleep(300);
  await inGroup('screens', () => capture(host, 'lobby-filled.png'));
  await inGroup('screens', captureOpenRounds);
  await inGroup('graphics', () => captureLobbyIdle(host));
  await inGroup('screens', () => lobbyAtSizes(host, guest));
  await inGroup('screens', () => lobbySettings(host));
  await inGroup('screens', () => capturePauseMenuPhone(guest));
  const anna = { name: 'Anna', page: host, seen: hostSeen, traced: true };
  const ben = { name: 'Ben', page: guest, seen: guestSeen };
  const playing = await inGroup('screens', () => arcadeInLobby(ben).then(() => true));
  await startTheRun(anna, ben, lobbySound);
  if (playing === true) await inGroup('screens', () => arcadeClosedByStart(ben));
  return { code, anna, ben };
}

/**
 * The host's page: the menu over its scene, walked by the keys, its frames, at a laptop's sizes
 * (menu.png), the history (history.png), a round of the mission opened (`openMissionRound`),
 * the room's code and seed, and the lobby's own captures — its title, the first room's level —
 * with „Normal" picked as the walkthrough plays it, and the daily shift. Returns the host's page
 * and socket, the room's code, and the menu's sound as the lobby keeps it (screens').
 */
async function hostOpensRound() {
  const hostCtx = await browser.newContext({ viewport: SIZES[0] });
  const host = await openPage(hostCtx, 'host');
  const hostSeen = eavesdrop(host);
  host.on('console', (m) => {
    if (m.type() === 'error') console.log('[host console]', m.text());
  });
  host.on('pageerror', (e) => console.log('[host error]', e.message));
  // Only the host's page keeps a frame trace: every frame sample reads it.
  await host.goto(padded(seeded(traced(BASE))));
  // The game's title comes on as a phosphor screen does as the page loads (lobby-title.png).
  const titleCameOn = (await host.locator('.menu h1.phosphor-title').count()) === 1;
  await typeName(host, 'Anna');
  await host.locator('.menu-item').first().waitFor({ timeout: 10_000 });
  // The menu, its music as the music's manifest lists it (`captureMenu` returns the list).
  const musicList = await inGroup('screens', () => captureMenu(host));
  await inGroup('screens', () => captureMenuQr(host));
  await inGroup('screens', () => captureArcadeMenu(host));
  await inGroup('screens', () => captureHistory(host, 'history.png', heldClick));
  await inGroup('screens', () => captureArchive(host));
  await openMissionRound(host);
  // The lobby's music, its own piece where it is listed (checked as the run starts).
  const lobbySound = await inGroup('screens', () => lobbySoundOf(host, musicList));
  await host.locator('.room-code strong').waitFor({ timeout: 10_000 });
  const code = (await host.locator('.room-code strong').innerText()).trim();
  console.log('room code:', code, `(${MISSION})`);
  await seedBesideTheCode(host);
  await inGroup('screens', () => captureLobbyTitle(host, titleCameOn));
  await inGroup('screens', () => captureFirstRun(host, hostSeen));
  await pickNormal(host, hostSeen);
  await inGroup('screens', () => capture(host, 'lobby-host.png'));
  await inGroup('screens', () => captureLobbyQr(host, code));
  await inGroup('screens', () => captureDaily(host, hostSeen));
  return { host, hostSeen, code, lobbySound };
}

/** The lobby names the seed beside the code once the server has pinned the room to it. */
async function seedBesideTheCode(host) {
  if (SEED === null) {
    return;
  }
  const label = host.locator('.room-seed');
  await label.waitFor({ timeout: 3000 }).catch(() => undefined);
  const shown = await textOf(label);
  console.log(
    `seed               ${SEED}: ` +
      (shown === `Seed ${SEED}`
        ? 'the room is pinned to it'
        : `!! the room is not pinned (${shown ?? 'no seed beside the code'}): ` +
          'the server takes one only with ALLOW_SEED=1, so the draw is chance'),
  );
}

/**
 * The guest's phone — touch-capable on purpose: the on-screen D-pad is hidden for `pointer:
 * fine`, so a default context would never show it — opens the menu (`guestMenu`, screens') and
 * joins the room `code` by its code. Returns its page and socket.
 */
async function guestJoins(code) {
  const guestCtx = await browser.newContext({ viewport: SIZES[2], hasTouch: true });
  const guest = await openPage(guestCtx, 'guest');
  const guestSeen = eavesdrop(guest);
  // Traced for its voice links; its frames are never sampled.
  await guest.goto(traced(BASE));
  await typeName(guest, 'Ben');
  await guest.locator('.menu-item').first().waitFor({ timeout: 10_000 });
  await inGroup('screens', () => guestMenu(guest));
  await byCode(guest, code);
  await guest.locator('.lobby').waitFor({ timeout: 10_000 });
  return { guest, guestSeen };
}

/**
 * The break-room machine (arcade/), opened from the main menu's „Arcade" on the host's laptop: its
 * select with both games (arcade-select.png); Ferret vs Ducks, its own menu (menu-arcade.png) and
 * a game played on the keys a moment (arcade-play.png, the field as the page), left by Esc back to
 * the select; then Ferret Flush (`captureArcadeFlush`), and Esc out of the machine.
 */
async function captureArcadeMenu(page) {
  await page.locator('.menu-item[data-item="arcade"]').click();
  await page.locator('.arcade-select .arcade-game-card').nth(1).waitFor({ timeout: 10_000 });
  await sleep(800);
  await capture(page, 'arcade-select.png');
  await chooseGame(page, 1);
  await page.locator('.arcade .arcade-menu').waitFor({ timeout: 10_000 });
  await sleep(500);
  await capture(page, 'menu-arcade.png');
  await page.locator('.arcade .arcade-primary').click();
  await page.keyboard.down('ArrowLeft');
  await page.keyboard.down('Space');
  await sleep(1500);
  await page.keyboard.up('ArrowLeft');
  await page.keyboard.up('Space');
  const field = await page.locator('.arcade-field').boundingBox();
  const view = page.viewportSize();
  await capture(page, 'arcade-play.png');
  await toSelect(page, 'arcade-play.png');
  const share = field === null || view === null ? 0 : field.height / view.height;
  console.log(`arcade-play.png    the field ${Math.round(share * 100)} % of the window's height`);
  if (share < 0.9) fail(`arcade-play.png: the field takes ${Math.round(share * 100)} % of the height, not the page`);
  await captureArcadeFlush(page);
  await leaveMachine(page, 'arcade-flush.png');
}

/** On the machine's select, game `n` (1, 2) by its key and Enter. */
async function chooseGame(page, n) {
  await page.locator('.arcade-select').waitFor({ timeout: 10_000 });
  await page.keyboard.press(`Digit${n}`);
  await page.keyboard.press('Enter');
}

/** Ferret vs Ducks: Esc pauses its game, Esc again leads back to the select. */
async function toSelect(page, label) {
  await page.keyboard.press('Escape');
  await page.locator('.arcade-card').waitFor({ timeout: 3000 });
  await page.keyboard.press('Escape');
  if (!(await untilAsync(async () => (await page.locator('.arcade-select').count()) === 1, 3000))) {
    fail(`${label}: Esc did not lead back to the select`);
  }
}

/** On the select, Esc closes the machine; fails where it stays open. */
async function leaveMachine(page, label) {
  await page.locator('.arcade-select').waitFor({ timeout: 3000 });
  await page.keyboard.press('Escape');
  if (!(await untilAsync(async () => (await page.locator('.arcade').count()) === 0, 3000))) {
    fail(`${label}: the machine did not close on Esc`);
  }
}

/** Esc out of a game of Ferret vs Ducks and out of the machine. */
async function arcadeLeave(page, label) {
  await toSelect(page, label);
  await leaveMachine(page, label);
}

/**
 * Ferret Flush on the laptop: chosen on the select, „Eine Ente" by its key, the ferret's flush
 * waited for, a few clicks on the field and the sight over it (arcade-flush.png): the cursor the
 * game's own, the page neither scrolled nor selected; „Zurück" leads back to the select.
 */
async function captureArcadeFlush(page) {
  await chooseGame(page, 2);
  const field = page.locator('.flush .flush-field');
  await field.waitFor({ timeout: 10_000 });
  await page.keyboard.press('Digit1');
  await sleep(5500);
  const box = await field.boundingBox();
  if (box === null) throw new Error('arcade-flush.png: no field');
  for (const share of [0.3, 0.5, 0.7]) {
    await page.mouse.click(box.x + box.width * share, box.y + box.height * 0.35);
    await sleep(150);
  }
  await page.mouse.move(box.x + box.width * 0.55, box.y + box.height * 0.3);
  await sleep(300);
  const shown = await page.evaluate(() => ({
    cursor: globalThis.getComputedStyle(document.querySelector('.flush-field')).cursor,
    scrolled: document.scrollingElement.scrollTop,
    selected: String(globalThis.getSelection()).length,
  }));
  await capture(page, 'arcade-flush.png');
  console.log(`arcade-flush.png   cursor ${shown.cursor}, scrolled ${shown.scrolled}, ${shown.selected} characters selected`);
  if (shown.cursor !== 'none' || shown.scrolled !== 0 || shown.selected !== 0) {
    fail('arcade-flush.png: the sight is not the game\'s alone');
  }
  await page.locator('.flush-buttons button', { hasText: 'Zurück' }).click();
}

/**
 * The machine on the guest's phone held upright, by touch: opened from the menu, Ferret vs Ducks
 * on the touch buttons, the fire held a moment (arcade-phone.png), and closed again.
 */
async function captureArcadePhone(guest) {
  await guest.locator('.menu-item[data-item="arcade"]').click();
  await guest.locator('.arcade-select .arcade-game-card').first().click({ timeout: 10_000 });
  await guest.locator('.arcade .arcade-menu').waitFor({ timeout: 10_000 });
  await guest.locator('.arcade-segments button', { hasText: 'Touch' }).click();
  await guest.locator('.arcade .arcade-primary').click();
  const fire = guest.locator('.arcade-touch .arcade-fire');
  await fire.waitFor({ timeout: 3000 });
  const box = await fire.boundingBox();
  if (box !== null) {
    await guest.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await guest.mouse.down();
    await sleep(1200);
    await guest.mouse.up();
  }
  await capture(guest, 'arcade-phone.png');
  await arcadeLeave(guest, 'arcade-phone.png');
}

/**
 * Ben, ready in the lobby, plays the machine while the crew gathers: Ferret vs Ducks
 * (lobby-arcade.png), then back on the select Ferret Flush, his taps shooting on the field and
 * reaching nothing of the lobby — no line sent, still ready (arcade-flush-phone.png). The run
 * started by the host then closes it from inside Ferret Flush (`arcadeClosedByStart`).
 */
async function arcadeInLobby(ben) {
  if (ben.seen.view?.you?.ready !== true) {
    await clickText(ben.page, 'Ich bin bereit');
  }
  await ben.page.locator('.lobby-foot .arcade-open').click();
  await chooseGame(ben.page, 1);
  // His game from the menu waits paused: its card's first way plays on.
  await ben.page.locator('.arcade .arcade-primary').click({ timeout: 10_000 });
  await sleep(1500);
  await capture(ben.page, 'lobby-arcade.png');
  await toSelect(ben.page, 'lobby-arcade.png');
  await ben.page.locator('.arcade-select .arcade-game-card').nth(1).click();
  await ben.page.locator('.flush-games button').first().click({ timeout: 10_000 });
  await sleep(5500);
  await arcadeFlushTaps(ben);
}

/** Ben's taps on Ferret Flush's field shoot there and reach nothing of the lobby under it. */
async function arcadeFlushTaps(ben) {
  const sent = ben.seen.sent.length;
  const box = await ben.page.locator('.flush .flush-field').boundingBox();
  if (box === null) throw new Error('arcade-flush-phone.png: no field');
  for (const share of [0.25, 0.5, 0.75, 0.5]) {
    await ben.page.touchscreen.tap(box.x + box.width * share, box.y + box.height * 0.4);
    await sleep(200);
  }
  await capture(ben.page, 'arcade-flush-phone.png');
  const shots = await ben.page.evaluate(() => document.querySelector('.flush') !== null);
  const ready = ben.seen.view?.you?.ready === true;
  const lines = ben.seen.sent.length - sent;
  console.log(`arcade-flush-phone.png four taps on the field: ${lines} line(s) sent, Ben ${ready ? 'still ready' : 'not ready'}`);
  if (!shots || lines !== 0 || !ready) fail('arcade-flush-phone.png: a tap on the machine reached the lobby');
}

/** The run came up: the machine on Ben's page is closed, and the plant said why. */
async function arcadeClosedByStart(ben) {
  const open = await ben.page.locator('.arcade').count();
  const line = await textOf(ben.page.locator('.arcade-line'));
  console.log(`lobby-arcade.png   the run started: the machine ${open ? 'still open' : 'closed'}, „${line ?? ''}"`);
  if (open !== 0 || line !== 'Die Schicht beginnt.') {
    fail(`the run's start left the machine ${open ? 'open' : 'closed without its line'} on Ben's page`);
  }
}

/**
 * Anna waits for Ben, away: the machine from her bar over the run (wait-arcade.png), played on the
 * world's keys, which move nothing in the run — her avatar stays where it stood and her page sends
 * no line, no ping —; then closed for the way on.
 */
async function arcadeWhileAway(anna) {
  await anna.page.locator('.away-offer .arcade-open').click();
  await chooseGame(anna.page, 1);
  await anna.page.locator('.arcade .arcade-primary').click({ timeout: 10_000 });
  const at = { ...anna.seen.pos };
  const sent = anna.seen.sent.length;
  await anna.page.keyboard.down('ArrowRight');
  await anna.page.keyboard.down('Space');
  await sleep(1200);
  await anna.page.keyboard.up('ArrowRight');
  await anna.page.keyboard.up('Space');
  await capture(anna.page, 'wait-arcade.png');
  const moved = anna.seen.pos?.x !== at.x || anna.seen.pos?.y !== at.y;
  console.log(`wait-arcade.png    the world's keys on the machine: avatar ${moved ? 'moved' : 'stood'}, ${anna.seen.sent.length - sent} line(s) sent`);
  if (moved || anna.seen.sent.length !== sent) fail('wait-arcade.png: the machine reached the run');
  await arcadeLeave(anna.page, 'wait-arcade.png');
}

/**
 * The menu on the guest's phone: upright over its scene (menu-phone.png), turned sideways
 * (`checkMenuPhones`), and its history (history-phone.png).
 */
async function guestMenu(guest) {
  await sceneBaked(guest);
  await capture(guest, 'menu-phone.png');
  await checkMenuLines(guest, 'menu-phone.png');
  await checkMenuPhones(guest);
  await captureHistory(guest, 'history-phone.png');
  await captureArcadePhone(guest);
}

/**
 * How the chrome stands in `page`, read in the page (whole, as page.evaluate takes a function):
 * the faces of the bar's name and of the panel's heading, whether Michroma is loaded, the panel's
 * and the strip's ground, the chips' corners and what the audience's chip says.
 */
function chromeShown() {
  const css = (selector, property) => {
    const el = document.querySelector(selector);
    return el === null ? null : globalThis.getComputedStyle(el)[property];
  };
  return {
    logo: css('.logo', 'fontFamily'),
    heading: css('.lobby-head h1', 'fontFamily'),
    loaded: document.fonts.check('14px Michroma'),
    panel: css('.lobby-panel', 'backgroundColor'),
    strip: css('.hud', 'backgroundColor'),
    chip: css('.room-code', 'borderRadius'),
    watching: document.querySelector('.watching-chip')?.getAttribute('aria-label') ?? null,
  };
}

/** The menu's panel's ground, as a computed style reads it. */
const MENU_GROUND = 'rgba(9, 14, 19, 0.97)';

/** Whether the face `family` is Michroma's. */
const michroma = (family) => family?.startsWith('Michroma') === true;

/**
 * lobby-chrome.png: the host's lobby at the laptop's size in the main menu's look — the bar's
 * name and the panel's heading in Michroma, loaded, the panel on the menu's ground, the room's
 * code a round chip. The run fails where any of it is not so.
 */
async function captureLobbyChrome(host) {
  await capture(host, 'lobby-chrome.png');
  const shown = await host.evaluate(chromeShown);
  const wrong = wrongOf([
    [!michroma(shown.logo), `the bar's name in ${shown.logo}`],
    [!michroma(shown.heading), `the panel's heading in ${shown.heading}`],
    [!shown.loaded, 'Michroma not loaded'],
    [shown.panel !== MENU_GROUND, `the panel on ${shown.panel}`],
    [shown.chip !== '999px', `the code's chip with corners of ${shown.chip}`],
  ]);
  console.log(
    `lobby-chrome.png   the host's lobby @ 1440x820: ` +
      (wrong.length === 0 ? 'Michroma heads it, the panel on the menu’s ground, a code chip' : ''),
  );
  if (wrong.length > 0) {
    fail(`lobby-chrome.png: ${wrong.join(', ')}`);
  }
}

/**
 * The lobby at its sizes: on the guest's phone (lobby-phone.png) — a phone scrolls the lobby
 * down and the crew's row sideways, but nothing else may run out past the window's edge — in
 * the host's window at 1440×820 (lobby-chrome.png) and 1280×720 (lobby-1280.png) and on a phone
 * held sideways (lobby-landscape.png); the host's window at a laptop's size again after.
 */
async function lobbyAtSizes(host, guest) {
  await captureLobbyChrome(host);
  await capture(guest, 'lobby-phone.png');
  const phoneOver = await sideways(guest, '.content');
  console.log(
    `lobby-phone.png    Ben's lobby @ 420x760 ` +
      (phoneOver > 0 ? `!! +${phoneOver}px sideways` : 'fits sideways'),
  );
  await overflow(host, 'lobby @ 1440x820');
  await host.setViewportSize({ width: 1280, height: 720 });
  await sleep(400);
  await overflow(host, 'lobby @ 1280x720');
  await capture(host, 'lobby-1280.png');
  await captureLobbySideways(host);
  await host.setViewportSize(SIZES[0]);
  await sleep(300);
}

/**
 * Both microphones on (voice), the run started by the host once the guest says it is ready —
 * its opening card waited for from before the start (intro-card.png, intro's) — and the menu's
 * sound gone with the start (screens'). Throws where the sockets show no running view.
 */
async function startTheRun(anna, ben, lobbySound) {
  await inGroup('voice', () => micsOn([anna, ben]));
  // The card stands 1.5 s at most: it is waited for from before the start, and shot as it comes.
  const opening = whenOn('intro', () => captureIntroCard(anna));
  await startRun(anna, ben);
  await opening;
  await inGroup('screens', () => menuSoundAfterStart(anna.page, lobbySound));
  await sleep(500); // presence follows the start within a tick
  if (ben.seen.view?.map == null || anna.seen.view?.map == null) {
    throw new Error('no running view on the sockets — does the client still talk on /ws?');
  }
}

/**
 * The mission's opening: in a mission with an intro, the Leitstelle's first line listened for on
 * the guest's radio from its opening squelch on (audio), and the opening itself — taken by intro
 * (`introShots`), or skipped on both pages where the run leaves intro out (`skipTheOpening`).
 * Returns what the run goes on from: the code and the crew, whether the mission has an intro,
 * what is listened for, and the player at the sign the opening found, if any.
 */
async function openingStage({ code, anna, ben }) {
  const intro = anna.seen.view.lights.out === false;
  if (!intro) {
    return { code, anna, ben, intro, listening: null, signedEarly: undefined };
  }
  const listening = whenOn('audio', () => hearRadio(ben, 40_000, () => startLineOf(ben)));
  const take = () => introShots(anna, ben);
  const signedEarly = await inGroup('intro', take, () => skipTheOpening(anna, ben));
  return { code, anna, ben, intro, listening, signedEarly };
}

/**
 * The run to its end: Blackout past its opening and its lever (`afterTheLights`), the first
 * moments (`firstMoments`), the briefing over (`briefingOver`), the game at its sizes
 * (`inTheGame`), the audience (`audienceJoins`), the sources (`readTheSources`), the first
 * station (`stationStep`), the world on its own again (`afterTheStation`), the mission played
 * out (`playPinnedOut`), what the run left out (`runLeftOut`), and the views and the walking.
 */
async function runStage(opened) {
  const { code, anna, ben, intro } = opened;
  if (intro) {
    await afterTheLights(anna, ben, opened.listening);
  }
  const { operator, reader, atSign } = await firstMoments(anna, ben, opened);
  if (atSign !== undefined) {
    await inGroup('hud', () => infoAfterSign(atSign, ben));
  }
  await briefingOver(anna, ben);
  const steady = await inTheGame(anna, ben);
  const audience = await audienceJoins(anna, ben, code);
  await inGroup('hud', () => captureHudChrome(anna));
  await readTheSources({ anna, ben, operator, reader, atSign }, audience.seen);
  await stationStep(anna, ben, operator, reader);
  await afterTheStation(anna, ben, steady);
  await playPinnedOut(anna, ben, audience.page);
  await runLeftOut();
  reportViews({ Anna: anna.seen, Ben: ben.seen, 'the audience': audience.seen });
  reportWalking();
}

/**
 * The briefing's countdown over — server and browsers share this clock — then the start's sound
 * (audio): the bed of a room dark from the start dead, the radio's chain band-passed, and the
 * mission's opening line through it.
 */
async function briefingOver(anna, ben) {
  await sleep(Math.max(0, ben.seen.view.startedAt + 4200 - Date.now()));
  await inGroup('audio', () => soundOfTheStart(anna));
}

/** The bed of a room dark from the start dead; the radio's chain on noise and on a recording. */
async function soundOfTheStart(anna) {
  if (anna.seen.view.lights.outAt === anna.seen.view.startedAt) {
    await bedDead(anna, 'with the lights out from the start');
  }
  await checkRadioBand(anna.page);
  await checkRadioLine(anna.page, anna.seen.view.missionId);
}

/**
 * The game on the crew's screens, the briefing over: the zoom each page starts at (hud), the
 * voice between the two (voice), the game at the host's window sizes and on the guest's phone,
 * upright, sideways with its pad and on a large phone (hud), the camera's frame (graphics); then
 * at laptop size the light's way (graphics), the run's pacing window (perf), the HUD's panels
 * and controls (hud) and the walk cycle (graphics). Returns the zoom each page started at, held
 * against the end (`zoomHeld`).
 */
async function inTheGame(anna, ben) {
  // The world's zoom follows the canvas height: nothing the run brings up in
  // the HUD — the sign's chip, a long radio line, the notes — may change it.
  const steady = await inGroup('hud', () => layoutsNow([anna, ben]), () => []);
  await inGroup('voice', () => captureVoice(anna, ben));
  await inGroup('hud', () => gameAtSizes(anna.page, ben.page));
  // Ben turns the phone sideways: the landscape layout, pad and all. Its zoom has to hold
  // there too, so the end of the run turns the phone once more and compares.
  const turned = SIZES[3];
  await ben.page.setViewportSize({ width: turned.width, height: turned.height });
  await sleep(700);
  await inGroup('hud', () => phoneSideways(ben.page, steady));
  await inGroup('graphics', () => captureCamera(anna, ben));
  const upright = () => ben.page.setViewportSize(SIZES[2]);
  await inGroup('hud', () => captureLargePhone(ben.page, SIZES[2]), upright);
  await sleep(400);
  // info panel and spectator view at laptop size
  await anna.page.setViewportSize(SIZES[0]);
  await sleep(400);
  await inGroup('graphics', () => checkLight(anna));
  const pacing = () => pace(anna, SAMPLE_MS);
  await frameWindow(anna.page, 'pacing, after the game screenshots', pacing, { setsPace: true });
  await inGroup('hud', () => hudPanels(anna, ben));
  await inGroup('graphics', () => captureWalkCycle(anna));
  return steady;
}

/**
 * hud-chrome.png: the host's run at the laptop's size in the main menu's look, the audience
 * watching — the bar's name in Michroma, the code a round chip and beside it the audience's,
 * which has to count the audience's page, the strip on the menu's ground — the world's canvas
 * and the strip as tall as at the run's start (`layoutOf`), logged. The run fails where any of it
 * is not so.
 */
async function captureHudChrome(anna) {
  const page = anna.page;
  await page.locator('.watching-chip').waitFor({ timeout: 5000 }).catch(() => undefined);
  await capture(page, 'hud-chrome.png');
  const shown = await page.evaluate(chromeShown);
  const layout = await layoutOf(page);
  const wrong = wrongOf([
    [!michroma(shown.logo), `the bar's name in ${shown.logo}`],
    [shown.chip !== '999px', `the code's chip with corners of ${shown.chip}`],
    [!/^[1-9]\d* Zuschauer$/.test(shown.watching ?? ''), `the audience's chip „${shown.watching}"`],
    [shown.strip !== MENU_GROUND, `the strip on ${shown.strip}`],
  ]);
  console.log(
    `hud-chrome.png     Anna's run @ 1440x820: „${shown.watching}" beside the code; the world ` +
      `${layout.size}, the strip ${layout.hud}px` +
      (wrong.length === 0 ? '; Michroma names the bar, the strip on the menu’s ground' : ''),
  );
  if (wrong.length > 0) {
    fail(`hud-chrome.png: ${wrong.join(', ')}`);
  }
}

/** The world's canvas each of `players` shows now (`layoutOf`), by name. */
async function layoutsNow(players) {
  const now = [];
  for (const { name, page } of players) {
    now.push({ name, page, start: await layoutOf(page) });
  }
  return now;
}

/**
 * The game in the host's window at each size without touch (game-laptop-13.png …), and on the
 * guest's phone, phone-sized and touch-capable all along (game-phone-touch.png).
 */
async function gameAtSizes(host, guest) {
  for (const size of SIZES.filter((s) => !s.hasTouch)) {
    await host.setViewportSize({ width: size.width, height: size.height });
    await sleep(700);
    await capture(host, `game-${size.name}.png`);
    await overflow(host, `game @ ${size.width}x${size.height}`);
  }
  await capture(guest, 'game-phone-touch.png');
}

/**
 * The guest's phone held sideways: the game in its one row (game-phone-landscape.png) and its
 * pad (pad-left.png); the zoom it shows now is kept with `steady`, to hold at the end.
 */
async function phoneSideways(guest, steady) {
  const turned = SIZES[3];
  await capturePhoneGame(guest, `game-${turned.name}.png`, "Ben's phone sideways");
  await overflow(guest, `game @ ${turned.width}x${turned.height}, Ben's phone sideways`);
  await capturePadLeft(guest);
  steady.push({ name: 'Ben sideways', page: guest, start: await layoutOf(guest), turn: turned });
}

/**
 * The HUD's panels and controls in the host's window: the info panel (info-panel.png) and the
 * controller's Start over it (`padOverPanel`), the settings, the pause menu over the run, the
 * controller, the quick chat, the minimap's goal and the sprint.
 */
async function hudPanels(anna, ben) {
  await anna.page.keyboard.press('i');
  await sleep(400);
  await capture(anna.page, 'info-panel.png');
  await padOverPanel(anna.page);
  await anna.page.keyboard.press('Escape');
  await captureSettings(anna.page);
  await capturePauseMenu(anna, ben);
  await captureControls(anna, ben);
  await captureMinimapGoal(anna);
  await captureSprint(anna);
}

/**
 * The audience joins from the menu by the room's code `code` (menu-join.png) and watches
 * (spectate.png), listens in on the crew (voice), and a second audience page joins at density 2
 * (dpr2.png, graphics). Returns its page and socket — traced for its voice links; its frames are
 * never sampled.
 */
async function audienceJoins(anna, ben, code) {
  const watcherCtx = await browser.newContext({ viewport: SIZES[0] });
  const page = await openPage(watcherCtx, 'audience');
  const seen = eavesdrop(page);
  await page.goto(traced(BASE));
  await watchFromMenu(page, code);
  await page.locator('.spectate').waitFor({ timeout: 10_000 });
  await sleep(1200);
  await capture(page, 'spectate.png');
  await overflow(page, 'spectate @ 1440x820');
  // A crew's room is no demo: neither its label nor its QR code stands over this audience.
  const demoMarks = await page.locator('.demo-label, .demo-line, .demo-qr').count();
  if (demoMarks > 0) {
    fail(`spectate.png: ${demoMarks} of the demo room's marks over a crew's audience`);
  }
  await inGroup('voice', () => listenIn(page, [anna, ben]));
  await inGroup('graphics', () => captureDpr2(code));
  return { page, seen };
}

/**
 * The sources: the guest searches the nearest locker (`captureLocker`, its shot reading's), the
 * host's info panel is closed where it is still open, and reading's own steps follow
 * (`readingSteps`) — `audience`, the audience's socket, places every source before the crew has
 * come across it.
 */
async function readTheSources(crew, audience) {
  const { anna, ben } = crew;
  await captureLocker(ben.page, ben.seen, audience);
  // The host's info panel may still be open; close it the way a player would.
  const closeInfo = anna.page.locator('.info-card button', { hasText: 'Schließen' });
  if (await closeInfo.isVisible()) {
    await closeInfo.click();
  }
  await inGroup('reading', () => readingSteps(crew, audience));
}

/**
 * Reading, the sign, notes: whoever has a source in reach reads it (`readOrSkip`), the reader
 * walks to the sign where nobody started at it (`signWalk`), the guest's notepad takes the
 * Laborkennung and keeps it over a reload (notepad.png), both note a block from an open source
 * (reading-notepad*.png, highlight*.png) and the host's pad shows both (notepad-captured*.png);
 * then the voice comes back after the guest's reload (voice).
 */
async function readingSteps({ anna, ben, operator, reader, atSign }, audience) {
  await readOrSkip(operator, reader);
  if (atSign === undefined) {
    await signWalk(reader, ben);
  }
  await captureNotepad(ben.page, ben.seen);
  await captureNoting(anna, 'reading-notepad.png', 'highlight.png', audience);
  await captureNotepadCaptured();
  await captureNoting(ben, 'reading-notepad-phone.png', 'highlight-phone.png', audience);
  await inGroup('voice', () => voiceAfterReload(anna, ben));
}

/**
 * reading.png: whatever lies within the reader's reach is read; locked away from it, the
 * operator reads instead — skipped where neither has a source in reach.
 */
async function readOrSkip(operator, reader) {
  if (await captureReading(reader.page, reader.seen, reader.name)) {
    return;
  }
  console.log(
    `reading.png        ${reader.name}: no manual object in reach — ` +
      `${operator.name} reads instead`,
  );
  if (!(await captureReading(operator.page, operator.seen, operator.name))) {
    skip('reading.png', 'no manual object in reach of either player');
  }
}

/**
 * sign.png where nobody started at the Laborkennung: the reader walks to it and reads it, the
 * Info button checked in view after (hud) — skipped where the map has none or no way leads there.
 */
async function signWalk(reader, guest) {
  const sign = reader.seen.view.map.edgeworkSign;
  if (sign === null) {
    skip('sign.png', 'this map has no Laborkennung');
  } else if (await walkNear(reader.page, reader.seen, sign)) {
    await captureSign(reader.page, reader.name);
    await inGroup('hud', () => infoAfterSign(reader, guest));
  } else {
    skip(
      'sign.png',
      stepsTo(reader.seen, sign) === Infinity
        ? `the sign at ${sign.x},${sign.y} is out of ${reader.name}'s reach`
        : `${reader.name}'s walk to the sign at ${sign.x},${sign.y} broke off ` +
            '(stuck, or a door shut)',
    );
  }
}

/**
 * The first station: worked at two consoles (`bothConsolesFirst`) or at one
 * (`oneConsoleFirst`). The draw may leave both starts shut off from the first station until a
 * plate is held; then there is no station to capture this time — unless it is worked at two
 * consoles, where one holds the plate for the other.
 */
async function stationStep(anna, ben, operator, reader) {
  const firstSpots = operator.seen.view.map.stations.filter((s) => s.status === 'armed');
  const station = firstSpots[0];
  if (firstSpots.some((s) => s.console === 'b')) {
    await bothConsolesFirst([anna, ben]);
  } else if (station === undefined || stepsTo(operator.seen, station) === Infinity) {
    const why =
      station === undefined
        ? 'no station is armed'
        : 'no open way from either start to the armed station';
    await inGroup('devices', () => skip('station', why));
  } else {
    await oneConsoleFirst(operator, reader, station);
  }
}

/**
 * A first station worked at two consoles (`manBothConsoles`), then left: the last shift's
 * notes come only for an open station, so it is left open while one of the crew goes to read
 * (hint-*.png, reading).
 */
async function bothConsolesFirst(players) {
  const pair = await manBothConsoles(players);
  if (pair === null) {
    return;
  }
  for (const { page } of [pair.box, pair.meter]) {
    await page.keyboard.press('Escape');
    await page.locator('.station-modal').waitFor({ state: 'hidden', timeout: 3000 });
  }
  await inGroup('reading', () => askForNotes(pair.meter, pair.box));
}

/**
 * A first station worked at one console: the operator walks up and opens it (station.png,
 * devices), the reader joins at it — a sync station both press, which solves it
 * (`captureBothAtStation`) — and the operator steps back (`stepBack`). After a sync station the
 * crew works the next at its two consoles (`captureConsoles`); at any other the last shift's
 * notes are asked for at its source (reading).
 */
async function oneConsoleFirst(operator, reader, station) {
  if (!(await walkNear(operator.page, operator.seen, station))) {
    throw new Error(`${operator.name} got stuck on the way to "${station.puzzleId}"`);
  }
  const modal = operator.page.locator('.station-modal');
  if (!(await interactUntil(operator, modal, consoleTarget(station)))) {
    throw new Error(
      `${operator.name} stands at "${station.puzzleId}", but no .station-modal after ${TRIES}`,
    );
  }
  await sleep(300); // past its fade-in
  await inGroup('devices', () => shootStation(operator, station));
  // A sync station needs the whole crew's press: the walkthrough solves it.
  const sync = operator.seen.view.puzzle?.kind === 'button-sync';
  await captureBothAtStation(reader, operator, station, sync);
  // The last shift's notes come only for an open station: leave it open, go read.
  await stepBack(operator, modal);
  if (sync) {
    await inGroup('reading', syncLeavesNoNotes);
    // Where the next station has two consoles, the crew captures both; a Signalkette it works.
    // Both walk there by their own page's view, so both have to show the solve first.
    await viewsCaughtUp([operator, reader]);
    await captureConsoles(operator, reader);
  } else {
    await inGroup('reading', () => askForNotes(reader, operator));
  }
}

/** station.png: the operator's open panel, and whether it fits sideways. */
async function shootStation(operator, station) {
  const stationSideways = await sideways(operator.page, '.station-modal .panel');
  await capture(operator.page, 'station.png');
  console.log(
    `station.png        ${operator.name}: "${station.title}", panel ` +
      (stationSideways > 0 ? `!! +${stationSideways}px sideways` : 'fits sideways'),
  );
}

/** A solved sync station leaves no station open to ask the last shift's notes for. */
function syncLeavesNoNotes() {
  skip(
    'hint-*.png',
    'notes come for an open station only: the sync station is solved, ' +
      'and nobody has opened the next yet',
  );
}

/**
 * The world on its own again once the first station is done — whatever the host still has open
 * closes first: the run's pacing window after it (perf), mission control's nudge (audio), the
 * frame windows' word where no panel was sampled (perf), the room the station lit
 * (lit-room.png), and each page's zoom held since the briefing (`zoomHeld`, hud).
 */
async function afterTheStation(anna, ben, steady) {
  const onTop = anna.page.locator('.station-modal, .reading-modal').first();
  if (await onTop.isVisible()) {
    await escapeWorld(anna.page);
    await onTop.waitFor({ state: 'hidden', timeout: 3000 });
  }
  await frameWindow(anna.page, 'pacing, after the station step', () => pace(anna, SAMPLE_MS));
  await inGroup('audio', () => captureNudge([anna, ben]));
  await inGroup('perf', panelLeftOut);
  await captureLitRoom(ben.page, ben.seen);
  await inGroup('hud', () => zoomHeld(steady));
}

/** A run whose host page had no station panel open in a frame window says so. */
function panelLeftOut() {
  if (!panelSampled) {
    skip('frames', 'no station panel was open on the host page, so none was sampled with one');
  }
}

/**
 * The world's zoom held: each page of `steady` — turned to its window again where it was turned
 * — shows the canvas it started at after the briefing, whatever the HUD has brought up since.
 */
async function zoomHeld(steady) {
  for (const { name, page, start, turn } of steady) {
    if (turn !== undefined) {
      await page.setViewportSize({ width: turn.width, height: turn.height });
      await sleep(700);
    }
    const end = await layoutOf(page);
    const banners = end.banners.length === 0 ? '' : `, ${end.banners.join(' ')} up`;
    console.log(
      `canvas             ${name}: ${start.size} after the briefing, ${end.size} at the end` +
        (end.size === start.size
          ? ', the world zoom held'
          : ` — !! the world zoom moved (HUD ${start.hud} → ${end.hud}px${banners})`),
    );
  }
}

/**
 * What the run left out by its end, each said where its group is on: the figures' flinch, the
 * panel's fade and the crew celebrating (graphics), the partner never heard to one side (audio),
 * the solved device's shot that came late and a display that never lost its colour (devices).
 */
async function runLeftOut() {
  await inGroup('graphics', graphicsLeftOut);
  await inGroup('audio', sidesLeftOut);
  await inGroup('devices', solvedShotLeftOut);
  await inGroup('devices', greyLeftOut);
}

/** figure-flinch.png, panel-close.png and figure-celebrate.png, where the run took none. */
function graphicsLeftOut() {
  if (!flinchShot) {
    skip('figure-flinch.png', 'the walkthrough works no Signalkette in this mission');
  }
  if (!panelCloseShot) {
    skip('panel-close.png', 'no player stepped back from a station standing open');
  }
  if (!celebrateShot) {
    skip('figure-celebrate.png', 'the walkthrough does not play this mission to a won card');
  }
}

/** The partner's side told apart once a run at least, or the run fails. */
function sidesLeftOut() {
  if (sides.checked === 0) {
    fail("the partner's side was never told apart: the crew never stood apart sideways");
  }
}

/** device-solved.png late, and no sync station came after it to shoot again: skipped. */
function solvedShotLeftOut() {
  if (!solvedShot.taken && solvedShot.late.length === 1) {
    skipLateShot();
  }
}

/**
 * The views line: how many views each page took while a run was on, from its first such view to
 * its last, and how many a second. A step to a station, a find or a door sends every page one; a
 * change in what a player has in sight only that player's page.
 */
function reportViews(pages) {
  const said = Object.entries(pages).map(([name, seen]) => {
    const at = seen.viewsAt;
    const span = at.length < 2 ? 0 : (at.at(-1) - at[0]) / 1000;
    const rate = span > 0 ? (at.length / span).toFixed(2) : '–';
    return `${name} ${at.length} in ${span.toFixed(0)} s (${rate}/s)`;
  });
  console.log(`views              while a run is on: ${said.join(', ')}`);
}

// ── the graphics package's captures: figures, the air, the props, the density ──
//
// What the world's picture shows of them, the traced pages hand back (`?trace=1`,
// `window.__escapelab.graphics`, client world/render/graphicsProbe.ts): the walk cycle's phase
// and the light the figure's shadow follows, the motes lit in the light cones, the hatch
// grinding open, the canvas's backing store.
//
// walk-cycle-a.png, walk-cycle-b.png  the host walking out along the longest open stretch from
//   its tile, shot as its legs stand wide one way and then the other — the probe's phase in
//   each shot's window, half a cycle apart, the page's frames held from the one that brought the
//   walk into it through the shot — or the run fails
// shadow-blob.png  the host standing still again, the blob of shadow under it in the light it
//   stands in, the probe saying which
// dust.png  in Blackout two seconds into the dark, after blackout.png — in a mission without
//   an intro after the game screenshots — the host's lamp lighting motes in its cone (the
//   breaker's smoke rising in Blackout); skipped where fewer than four show within 4 s
// rack-leds.png  Blackout's Serverraum as the host comes to its terminal, the racks' LEDs
//   blinking round it; the Systemcheck has no server room and skips it
// hatch-dust.png  the audience's world round the hatch as it grinds open, dust falling off its
//   rim — the probe counting the grains — waited for from before the last station's presses
// dpr2.png  a second audience page at twice the density: the canvas's backing store has to be
//   its box's CSS pixels times two, rounded — or the run fails

/** How far round a figure a figure's shot reaches, tiles each way. */
const FIGURE_SHOT = 1.1;
/** The walk cycle's two windows the walk shots are taken in: legs wide one way, then the other. */
const STRIDE_WINDOWS = [
  ['walk-cycle-a.png', 0.18, 0.32],
  ['walk-cycle-b.png', 0.68, 0.82],
];
/** Whether dust.png was taken this run: a mission with an intro takes it at the blackout. */
let dustShot = false;

/** The graphics probe of a traced page; null where there is none. */
function graphicsOf(page) {
  return page.evaluate(() => globalThis.__escapelab?.graphics ?? null);
}

/** Waits up to `ms` for the graphics probe of `page` to satisfy `check`: the probe, or null. */
async function graphicsWhen(page, check, ms) {
  const until = Date.now() + ms;
  for (;;) {
    const probe = await graphicsOf(page);
    if (probe !== null && check(probe)) {
      return probe;
    }
    if (Date.now() >= until) {
      return null;
    }
    await sleep(30);
  }
}

/** Where the world point (x, y), in tiles, lies on `page`, CSS px, and a tile's size there. */
function onPage(page, x, y) {
  return page.evaluate(
    ([wx, wy]) => {
      const camera = globalThis.__escapelab?.camera;
      const canvas = document.querySelector('.world-canvas');
      if (camera === undefined || canvas === null) {
        return null;
      }
      const rect = canvas.getBoundingClientRect();
      const dpr = canvas.width / rect.width;
      return {
        x: rect.left + rect.width / 2 + ((wx - camera.x) * camera.scale) / dpr,
        y: rect.top + rect.height / 2 + ((wy - camera.y) * camera.scale) / dpr,
        tile: camera.scale / dpr,
      };
    },
    [x, y],
  );
}

/** A shot of `page` round the world point `at`, `tiles` tiles each way, as `name`; counted. */
async function shootAround(page, name, at, tiles) {
  const spot = await onPage(page, at.x, at.y);
  if (spot === null) {
    skip(name, 'the page shows no world to frame');
    return false;
  }
  const view = page.viewportSize();
  const half = spot.tile * tiles;
  const x = Math.max(0, Math.round(spot.x - half));
  const y = Math.max(0, Math.round(spot.y - half));
  const width = Math.min(view.width - x, Math.round(half * 2));
  const height = Math.min(view.height - y, Math.round(half * 2));
  await page.screenshot({ path: join(OUT, name), clip: { x, y, width, height } });
  taken(name);
  return true;
}

/** Where `page`'s own figure stands as it steers it, tiles; null without the probe. */
function selfOn(page) {
  return page.evaluate(() => globalThis.__escapelab?.self ?? null);
}

/**
 * dust.png: the motes `player`'s lamp lights in its cone, once four or more show within 4 s —
 * in Blackout with the breaker's smoke rising two seconds into the dark.
 */
async function captureDust({ name, page }) {
  const lit = await graphicsWhen(page, (probe) => probe.particles.litMotes >= 4, 4000);
  if (lit === null) {
    const now = await graphicsOf(page);
    skip('dust.png', `${name}'s lamp lit ${now?.particles.litMotes ?? 0} motes within 4 s`);
    return;
  }
  await capture(page, 'dust.png');
  dustShot = true;
  const { litMotes, dust = 0, smoke = 0 } = lit.particles;
  console.log(
    `dust.png           ${name}'s lamp lights ${litMotes} of ${dust} motes in its cone; ` +
      `${smoke} wisps of the breaker's smoke in the air`,
  );
}

/**
 * walk-cycle-a.png and walk-cycle-b.png: `player` walking out along the longest open stretch
 * from its tile, shot in each stride window — the run fails where either never comes — then
 * back; then shadow-blob.png as it stands, and in a mission without an intro dust.png.
 */
async function captureWalkCycle(player) {
  const { name, page, seen } = player;
  const map = seen.view?.map;
  const home = tileOf(seen);
  const avoid = (x, y) =>
    map.plates.some((p) => p.x === x && p.y === y) || (map.exit?.x === x && map.exit?.y === y);
  const run = map == null || home === null ? null : longestRun(map, home, avoid);
  if (run === null || run.tiles < 2) {
    skip('walk-cycle-a.png', `${name} has no 2 tiles of open floor in a line from its tile`);
    return;
  }
  await stepTo(page, seen, home.x + 0.5, home.y + 0.5);
  const phases = await walkTheStride(player, run);
  await stepTo(page, seen, home.x + 0.5, home.y + 0.5);
  if (phases.length < STRIDE_WINDOWS.length) {
    console.log(`walk-cycle         !! ${name}'s legs never stood wide both ways on the walk`);
    fail(`${name}'s walk cycle never reached both stride windows`);
  } else {
    const at = phases.map((p) => p.toFixed(2)).join(' and ');
    console.log(
      `walk-cycle         ${name} shot at walk phases ${at}: legs wide one way, then the other`,
    );
  }
  await captureShadow(player);
  if (!dustShot) {
    await captureDust(player);
  }
  if (MISSION.toLowerCase() !== 'blackout') {
    skip('rack-leds.png', `${MISSION} has no server room: Blackout's Serverraum takes it`);
  }
}

/**
 * Stride shot `shot` of `page`'s own figure on its walk, its phase in `stride` ({ from, to }): the
 * page holds its frames as the walk comes into the stretch (holdFrames), within `ms`, the figure
 * is shot round it and its walk read again — the same phase where the hold held it through the
 * shot — and the frames go on, however that went. The phase held, whether it still stood there
 * once shot, and how long the walk stood held, ms; null where the walk never came into the
 * stretch, or the page shows no figure of its own.
 */
async function strideShot(page, shot, stride, ms) {
  await page.evaluate(holdFrames, { gait: stride });
  try {
    if (!(await pageHolds(page, () => globalThis.__frameHold?.held != null, ms))) {
      return null;
    }
    const heldAt = Date.now();
    const held = await page.evaluate(() => globalThis.__frameHold.held);
    const self = await selfOn(page);
    if (self === null) {
      return null;
    }
    await shootAround(page, shot, { x: self.x, y: self.y - 0.15 }, FIGURE_SHOT);
    const after = (await graphicsOf(page))?.gait ?? null;
    const still = strideHeld(held, after, stride);
    return { phase: held.phase, still, heldMs: Date.now() - heldAt };
  } finally {
    await page.evaluate(releaseFrames);
  }
}

/**
 * Holds the key out along `run`, shooting each stride window as the walk comes into it
 * (strideShot); the walk stands still while a shot holds the page, so its end moves on by that
 * long, and its walking time leaves it out. The phases held through their shots.
 */
async function walkTheStride({ page }, run) {
  const out = WALK_KEYS.get(`${run.dx},${run.dy}`);
  const ms = ((run.tiles - 0.4) / SPEED) * 1000;
  const phases = [];
  let heldMs = 0;
  await page.keyboard.down(out);
  const start = Date.now();
  try {
    for (const [shot, from, to] of STRIDE_WINDOWS) {
      const left = Math.max(0, start + heldMs + ms - Date.now());
      const stride = await strideShot(page, shot, { from, to }, left);
      if (stride === null) {
        break;
      }
      heldMs += stride.heldMs;
      phases.push(...(stride.still ? [stride.phase] : []));
    }
  } finally {
    await page.keyboard.up(out);
    walking.ms.set(page, (walking.ms.get(page) ?? 0) + (Date.now() - start - heldMs));
  }
  await sleep(200);
  return phases;
}

/** shadow-blob.png: `player` standing still, the shadow under it in the light it stands in. */
async function captureShadow({ name, page }) {
  const standing = ({ gait, ground }) => !gait.moving && ground !== null;
  const still = await graphicsWhen(page, standing, 2000);
  const self = await selfOn(page);
  if (still === null || self === null) {
    skip('shadow-blob.png', `${name}'s figure never stood still in the probe's sight`);
    return;
  }
  await sleep(150);
  await shootAround(page, 'shadow-blob.png', { x: self.x, y: self.y }, FIGURE_SHOT);
  const light = { lit: 'under the ceiling lights', dark: 'in the dark' }[still.ground];
  console.log(`shadow-blob.png    ${name} standing ${light ?? 'unlit'}: its blob of shadow`);
}

/** rack-leds.png: Blackout's Serverraum round its terminal as `player` comes to it. */
async function captureRackLeds({ name, page }) {
  await sleep(400);
  const isTerminal = (s) => s.puzzleId === 'subsysteme' && s.console === 'a';
  const terminal = BLACKOUT.map.stations.find(isTerminal);
  const round = { x: terminal.x + 2.5, y: terminal.y + 0.5 };
  if (await shootAround(page, 'rack-leds.png', round, 2.3)) {
    console.log(`rack-leds.png      ${name} by the terminal: the racks' LEDs blinking round it`);
  }
}

/**
 * hatch-dust.png, watched for on the audience's page `watcher` from now on: as the hatch grinds
 * open there, dust falling off its rim — the probe counting the grains. Returns what stops the
 * watch once the run is played out (playPinnedOut, however the play ends), resolved when the
 * watch is over; it fails nothing, and never rejects: a shot that throws ends it with a skip
 * saying why, so that stopping it cannot stand in for the error a step threw.
 */
function watchHatchDust(watcher, seen) {
  let stopped = false;
  const watch = (async () => {
    while (!stopped) {
      const probe = await graphicsOf(watcher).catch(() => null);
      const exit = seen.view?.map?.exit;
      if (probe !== null && exit != null && probe.hatch > 0.12 && probe.hatch < 0.85) {
        const grains = probe.particles.debris ?? 0;
        await shootAround(watcher, 'hatch-dust.png', { x: exit.x + 0.5, y: exit.y + 0.5 }, 2.5);
        console.log(
          `hatch-dust.png     the audience: the hatch grinding open, ${grains} grains of dust falling`,
        );
        return;
      }
      await sleep(40);
    }
    skip('hatch-dust.png', 'the audience never saw the hatch grinding open');
  })().catch((err) => {
    skip('hatch-dust.png', `the watch broke off: ${String(err?.message ?? err).split('\n')[0]}`);
  });
  return () => {
    stopped = true;
    return watch;
  };
}

/** How long a page at twice the density has to size its canvas with its first frames, ms. */
const DPR2_MS = 8000;

/** Whether a canvas's backing store is its box's CSS pixels times `density`, rounded. */
const timesItsBox = (backing, density) =>
  backing.cssWidth > 0 &&
  backing.width === Math.round(backing.cssWidth * density) &&
  backing.height === Math.round(backing.cssHeight * density);

/**
 * dpr2.png: a second audience page at twice the density, joined to room `code`; its canvas's
 * backing store has to come to its box's CSS pixels times two within DPR2_MS — the world sizes
 * it as it draws, on a slowed page only after a while — or the run fails.
 */
async function captureDpr2(code) {
  const context = await browser.newContext({ viewport: SIZES[0], deviceScaleFactor: 2 });
  try {
    const page = await context.newPage();
    await page.goto(traced(BASE));
    await byCode(page, code, true);
    await page.locator('.spectate').waitFor({ timeout: 10_000 });
    const sized = await graphicsWhen(page, ({ backing }) => timesItsBox(backing, 2), DPR2_MS);
    const backing = (sized ?? (await graphicsOf(page)))?.backing ?? null;
    await sleep(800);
    await capture(page, 'dpr2.png');
    const crisp = sized !== null;
    const sizes =
      backing === null
        ? 'no canvas'
        : `canvas ${backing.width}×${backing.height} ` +
          `for a box of ${backing.cssWidth}×${backing.cssHeight}`;
    const verdict = crisp ? ', a device pixel each' : ' — !! not 2×';
    console.log(`dpr2.png           the audience at 2×: ${sizes}${verdict}`);
    if (!crisp) {
      fail(`the canvas at twice the density is not twice its box: ${sizes}`);
    }
  } finally {
    await context.close();
  }
}

// ── the camera package's captures: one frame in CSS pixels, at every density ──
//
// The world's frame is fixed in CSS pixels (client world/viewport.ts `tileCss`): 11.5 tiles of
// height on a canvas 600 px tall or more, 9 below, the band below the objective bar holding a
// drone's reach twice with keys and 1.5 times by touch, a tile 28 to 96 px. A player's page
// logs its frame — CSS px a tile, the tiles across and down, the band below the bar as it
// stands now — off its traced camera.
//
// camera-1440.png, camera-1280.png  the host's window at 1440×820 and at 1280×720
// camera-dpr2.png  the host's window at 1440×820 drawn at density 2, shot at its own pixels:
//   the run fails where its tiles across or down lie more than SAME_FRAME_TILES from density 1's
// camera-phone.png  the guest's phone held sideways
// cold-open-dpr2.png, panel-dpr2.png, escape-dpr2.png  in Blackout, its key scenes — the lab
//   lit before the blackout, the first station's open panel, the escape — on the host's page
//   drawn at density 2 as well, after their own window: a window of its frames there for
//   information alone, and its frame held against density 1's as camera-dpr2.png's is
//
// A page is drawn at density 2 through CDP for the look, its window's size kept, and set back to
// 1 the same way: Playwright fixes a context's density once it is made, and a player in a context
// of its own would change the crew the pinned draw is played by. Playwright's own screenshot
// stays at the context's density, so the shots at 2 come through CDP as well.

/** How far the frame at density 2 may lie from density 1's, tiles across or down. */
const SAME_FRAME_TILES = 0.2;
/** How long the world gets at a new density, its canvas backed anew, to bake its sprites, ms. */
const DENSITY_SETTLE_MS = 600;
/** Each page's CDP session that sets its density (`setDensity`), kept for the run. */
const densitySessions = new WeakMap();

/**
 * What the camera of `page`, a traced player's, frames now: the canvas's box, CSS pixels, the
 * density it is drawn at, CSS px a tile, the tiles across and down, and how many tiles of the
 * band below the objective bar show, with whether a line is on the air; null without a world.
 */
function cameraFrame(page) {
  return page.evaluate(() => {
    const canvas = document.querySelector('canvas.world-canvas');
    const camera = globalThis.__escapelab?.camera;
    const bar = document.querySelector('.stage-top');
    if (canvas === null || camera === undefined || canvas.clientWidth === 0) {
      return null;
    }
    const density = canvas.width / canvas.clientWidth;
    const css = camera.scale / density;
    const reach = bar === null ? 0 : bar.offsetHeight;
    return {
      box: `${canvas.clientWidth}×${canvas.clientHeight}`,
      density,
      css,
      across: canvas.width / camera.scale,
      down: canvas.height / camera.scale,
      band: (canvas.clientHeight - reach) / css,
      line: bar?.querySelector('.radio-banner') != null,
    };
  });
}

/** `frame` (`cameraFrame`) as the log gives it. */
function frameText(frame) {
  const air = frame.line ? ', a line on the air' : '';
  return (
    `${frame.css.toFixed(1)} CSS px a tile at density ${frame.density.toFixed(2)}, ` +
    `${frame.across.toFixed(1)} × ${frame.down.toFixed(1)} tiles, ` +
    `${frame.band.toFixed(1)} below the objective bar${air}`
  );
}

/** Logs the frame `page` shows under `shot`, `who` and its window named; the frame, or null. */
async function logFrame(page, who, shot) {
  const frame = await cameraFrame(page);
  if (frame === null) {
    console.log(`${shot.padEnd(18)} !! ${who}: no world on the page`);
    fail(`${shot}: ${who}'s page shows no world`);
    return null;
  }
  console.log(`${shot.padEnd(18)} ${who}, canvas ${frame.box}: ${frameText(frame)}`);
  return frame;
}

/**
 * Holds `dense`, the frame of `who`'s window at density 2, against `plain`, the same window's at
 * 1, as the line `camera`: the run fails where their tiles across or down lie more than
 * SAME_FRAME_TILES apart.
 */
function sameFrame(plain, dense, who) {
  const apart = Math.max(
    Math.abs(dense.across - plain.across),
    Math.abs(dense.down - plain.down),
  );
  const tiles = (frame) => `${frame.across.toFixed(1)} × ${frame.down.toFixed(1)}`;
  const same = apart <= SAME_FRAME_TILES;
  console.log(
    `camera             ${who}: ${tiles(dense)} tiles at density 2, ${tiles(plain)} at 1` +
      (same ? ', the same frame' : ` — !! ${apart.toFixed(2)} tiles apart`),
  );
  if (!same) {
    fail(`${who}: the frame at density 2 lies ${apart.toFixed(2)} tiles from density 1's`);
  }
}

/** Draws `page` at `density` through its CDP session (`densitySessions`); the session. */
async function setDensity(page, density) {
  let cdp = densitySessions.get(page);
  if (cdp === undefined) {
    cdp = await page.context().newCDPSession(page);
    densitySessions.set(page, cdp);
  }
  const { width, height } = page.viewportSize();
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: density,
    mobile: false,
    screenWidth: width,
    screenHeight: height,
  });
  return cdp;
}

/**
 * Runs `look` with `page` drawn at density 2, once its world has backed the canvas at twice its
 * box and baked anew, handing it the page's CDP session for shots at its own pixels; then draws
 * it at 1 again and waits for the canvas to follow. Fails where the canvas comes to neither
 * within DPR2_MS.
 */
async function atDensityTwo(page, look) {
  const cdp = await setDensity(page, 2);
  try {
    if ((await graphicsWhen(page, ({ backing }) => timesItsBox(backing, 2), DPR2_MS)) === null) {
      fail(`${named.get(page)}: the canvas did not come to twice its box at density 2`);
      return;
    }
    await sleep(DENSITY_SETTLE_MS);
    await look(cdp);
  } finally {
    await setDensity(page, 1);
    if ((await graphicsWhen(page, ({ backing }) => timesItsBox(backing, 1), DPR2_MS)) === null) {
      fail(`${named.get(page)}: the canvas did not come back to its box at density 1`);
    }
  }
}

/** Saves what the page of `cdp` shows, at its own device pixels, as `name`, and counts it. */
async function captureDense(cdp, name) {
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(OUT, name), Buffer.from(data, 'base64'));
  taken(name);
}

/**
 * camera-1440.png, camera-dpr2.png, camera-1280.png and camera-phone.png: the frame each screen
 * gets at one moment of the run, each logged — the host's window at 1440×820, the same drawn at
 * density 2 and held against it (`sameFrame`), the host's window at 1280×720, and the guest's
 * phone as it is held now, sideways. The host's window is left at 1440×820.
 */
async function captureCamera(host, guest) {
  await host.page.setViewportSize(SIZES[0]);
  await sleep(700);
  const laptop = `${host.name} @ ${SIZES[0].width}×${SIZES[0].height}`;
  await capture(host.page, 'camera-1440.png');
  const plain = await logFrame(host.page, laptop, 'camera-1440.png');
  await atDensityTwo(host.page, async (cdp) => {
    await captureDense(cdp, 'camera-dpr2.png');
    const dense = await logFrame(host.page, laptop, 'camera-dpr2.png');
    if (plain !== null && dense !== null) {
      sameFrame(plain, dense, laptop);
    }
  });
  await host.page.setViewportSize({ width: 1280, height: 720 });
  await sleep(700);
  await capture(host.page, 'camera-1280.png');
  await logFrame(host.page, `${host.name} @ 1280×720`, 'camera-1280.png');
  await host.page.setViewportSize(SIZES[0]);
  await capture(guest.page, 'camera-phone.png');
  const { width, height } = guest.page.viewportSize();
  await logFrame(guest.page, `${guest.name}'s phone @ ${width}×${height}`, 'camera-phone.png');
}

/**
 * One of Blackout's key scenes on `player`'s page at density 2 as well, right after its own
 * window (`when` naming it): its frame held against density 1's just before (`sameFrame`), a
 * window of its frames for information alone with `quiet` filling it, and `shot` at its own
 * pixels. Another mission looks at none of its scenes at 2.
 */
async function keySceneAtTwo(player, when, quiet, shot) {
  if (MISSION.toLowerCase() !== 'blackout') {
    return;
  }
  const plain = await cameraFrame(player.page);
  await atDensityTwo(player.page, async (cdp) => {
    const dense = await cameraFrame(player.page);
    if (plain === null || dense === null) {
      console.log(`${shot.padEnd(18)} !! ${player.name}: no world on the page ${when}`);
      fail(`${shot}: ${player.name}'s page shows no world ${when}`);
      return;
    }
    sameFrame(plain, dense, `${player.name} ${when}`);
    await frameWindow(player.page, `${when}, at density 2`, quiet, { gating: false });
    await captureDense(cdp, shot);
    console.log(`${shot.padEnd(18)} ${player.name} ${when}: ${frameText(dense)}`);
  });
}

/**
 * Says first which groups the run leaves out or pulls in (SHOTS_ONLY, SHOTS_SKIP), runs the
 * walkthrough, then prints the summary as the last line. A step that
 * throws ends the walkthrough there and counts as failed; the exit code is set
 * rather than forced, so a log piped through tee keeps its last lines.
 */
async function main() {
  for (const line of PLAN.lines) {
    console.log(line);
  }
  console.log(`load               ${LOAD_AT_START.toFixed(1)} as the run begins (1-minute average)`);
  try {
    if (SERVER_ENTRY !== null) {
      await startServer();
    }
    await run();
  } catch (err) {
    console.error(err);
    // Playwright appends its call log to the message: the first line names the step.
    fail(String(err instanceof Error ? err.message : err).split('\n')[0]);
  }
  // A step that threw leaves the browser running, and the process with it.
  if (browser?.isConnected()) {
    await browser.close();
  }
  await stopServer();
  summarize();
  process.exitCode = tally.failures.length === 0 ? 0 : 1;
}

await main();
