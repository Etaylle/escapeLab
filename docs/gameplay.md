# EscapeLab — gameplay

How the crew steers, how it finds things, what a run leaves behind and how runs compare: the
controls on keys and on a controller, the quick chat, the station's intercom, finding things, the
walks of Blackout's lab, stations in any order, runs without a clock and the Übungshalle, the
Abriegelung (free order under the clock, a card out of every solve), the first win at the
stations the whole crew presses, a crew of three, the Erfolge, the Tagesschicht,
the picture of a run, the danger sense, the Serverraum's cabling diagram, typing at its terminal,
the Zugangskontrolle, the Anlaufsteuerung, the Paketfilter, an emergency and the open station,
what the notepad takes down, what happens when a line drops, the demo room the server plays
itself, the break-room machine for the wait (`client/src/arcade/`), and the QR codes that hand the
game on to another device. Code:
`packages/client/src/input/` (bindings, controller, prompts), `client/src/achievements.ts` and
`screens/{Plaques,ShareButton,ControlSettings}.tsx`,
`screens/shareCard.ts`, `world/{labelFade,finds,danger,ChatWheel}.ts(x)`,
`puzzles/RackDiagram.tsx`, `puzzles/{prompt.ts,ServersPanel.tsx}`,
`puzzles/{AccessPanel.tsx,accessPrompt.ts}`, `puzzles/{StartupPanel.tsx,startupPrompt.ts}`,
`world/{conduits,ductArt}.ts`, `puzzles/{FirewallPanel.tsx,firewallView.ts}`,
`puzzles/{SyncCount.tsx,syncPress.ts}`, `voice/{rules,intercom}.ts`, `noting.ts`, `notes.ts`,
`screens/{Notepad,NoteButton}.tsx`, `pass.ts`, `line.ts`, `ws.ts`, `screens/hands.ts`,
`screens/{Join,Pause,Line,GiveUp}.tsx`, `clock.ts`; in the core `chat.ts`, `discovery.ts`,
`achievements.ts`, `daily.ts`, `hands.ts`, `mission.ts` (`order`, `lit`), `map.ts` (`intercomOf`,
`stationUp`), `puzzles/servers.ts` (`serviceDiagram`), `puzzles/access.ts`,
`puzzles/startup.ts`, `conduits.ts`, `puzzles/firewall.ts`,
`puzzles/buttonSync.ts` and `actions.ts` (a line that drops, the maintenance, `takeUp`,
`hasClock`, `clocked`), the hall in `test/hall.ts`; in the server `room.ts`, `seats.ts`,
`heartbeat.ts`, `demo/` (the demo room and its crew).

## Controls

Every action has a key of the player's choosing (Einstellungen → Steuerung → Tastenbelegung); a
few keys keep their task whatever is bound. A standard-mapping controller works everything; its
four main actions sit on buttons of the player's choosing (Einstellungen → Steuerung →
Controller), the rest is fixed.

| Action | Keys (default) | Controller |
| --- | --- | --- |
| Laufen | W A S D, arrows (fixed) | left stick (dead zone 20 %, radial; 5–40 % in Steuerung) |
| Sprinten | Shift, held | R1, held |
| Benutzen: bedienen, lesen, durchsuchen, aufnehmen, einsetzen | E; Enter and Space (fixed) | A/✕ |
| Ablegen (hands full) | Q | B/○ |
| Weglegen / Zurücktreten / Fenster schließen | Esc (fixed); E or a step puts a sheet down | B/○ |
| Menü (Pausenmenü und Verlassen) | Esc with nothing open, ⚙ in the top bar, the strip's „Menü" | Start |
| Notizblock | N | X/□ |
| Minikarte | M | Y/△ |
| Ping für alle | a click on the world | D-pad ◀: the floor the lamp points at |
| Schnellchat | C, then 1–8 (fixed); a phrase with a slot, then 1–9 | D-pad ▶, then the D-pad to a phrase and A, and to a slot's value and A |
| Nachricht schreiben | T, then Enter to send, Esc to drop it | — (a controller types nothing) |
| Einsatzinfo | I | Select |
| Sprechen (push-to-talk) | V, held (at the terminal V types; its FUNK key talks) | L1, held |
| Blättern beim Lesen | ← → (fixed) | D-pad ◀ ▶ |
| In Pulten und Fenstern wählen und drücken | Tab, Enter | D-pad or a flick of the stick, then A |

**Rebinding.** „Ändern" waits for the next key: a key the game keeps (the arrows, Enter, Space,
Esc, Tab, 1–8, Backspace, Delete) is refused with its task, a key another action holds is refused
naming that action („Schon belegt: Notizblock (N)."), a key held with Strg, Alt or Cmd is no key to
hold alone; Esc stops waiting, and so does any controller button, which has no key to give. On the
controller the next button pressed takes the action — A, B, X, Y, L2 or R2 — and where another of
the four sat there, the two swap, which the panel says. „Zurücksetzen" in „Steuerung" brings both
back, with the symbols and the dead zone. The settings are kept on the device
(`escapelab.settings`, `keys` and `pad`); settings kept before the key map keep their talk key. A
bound key is the game's: the browser's own use of it stays off (F5 bound to the minimap reloads
nothing). A key held down — a step, the sprint, the talk key — is let go where it went down,
whatever Shift or a new binding made of its name meanwhile (`input/heldKeys.ts`).

**Prompts.** No screen names a key by itself: every prompt reads it from the binding map
(`input/glyphs.ts`) — „[E] Lesen" on keys, „[A] Lesen" (or „[✕] Lesen" on a PlayStation controller,
told by its id, or as „Controller-Symbole" in Steuerung choose) once a controller was pressed or
its stick leant, and back to keys at the next real key. The world's prompt, the carried part's
line, the HUD's buttons, the foot of a sheet and of a device, the notepad's and the book's buttons,
the intro's skip and the key list all follow, and the lever and the world's tips name the keys
bound. `client/test/bindings.test.tsx` reads every screen's strings and JSX text and fails on a key
written by hand — in brackets or worked in a sentence („E drücken") — and on a letter a handler
listens for itself (`useKeys(['e'], …)`).

**A controller.** Polled once a frame while one of the standard mapping is connected — another
one's buttons and axes would mean something else (`input/padRuntime.ts`). In the world the stick
walks as far as it leans — past the dead zone, 20 % unless „Stick-Totzone" in Steuerung sets it
from 5 to 40 %, scaled from there to the rim, as fast on a diagonal; the buttons press the keys
they stand for, A by Space, so that it also skips the opening. The D-pad walks nobody there: its ◀
pings for the whole crew where the lamp points — two tiles ahead along the way the avatar faces,
short of the first wall, shut door or piece of furniture (`world/padPing.ts`), as a click pings
where it lands — and its ▶ opens the quick chat by its key; the wheel then takes the controller as
a dialog does, its first phrase in the focus, the D-pad moving between them, A saying one — or
opening the second step of one with a slot, its first value in the focus — and B shutting it. ▲ and
▼ do nothing in the world. A text field in the focus lets go first, as a controller types nothing:
X closes the notepad it opened. Over a dialog (the device, the pages, the menu, the settings, the
info) the D-pad moves the focus to the nearest control that way — on the settings' tab bar each tab
opens as the focus comes to it —, A presses it — a control made to be held, as the button module's
face (`data-pad="hold"`), by Space for as long as A is held, every other one by a click — and B
steps back; in a book the D-pad turns the pages. A direction still held in the world as a dialog
comes up — the stick walking, the ▶ that opened the quick chat — moves nothing there until it is
let go. An Xbox controller says Xbox in its id („Xbox Wireless Controller"), a PlayStation one
Sony's vendor or its name. The settings show a live test: every button lights while held, the
stick's dot leans. The walkthrough's `?fakepad=1` puts a controller of its own on
`window.__escapelab.pad` (press, release, tap, lean).

## Quick chat

The wheel holds eight phrases in the crew's own words: the mission's (`chat.phrases`, validated
in core `chat.ts`) or, where it names none, the default list. A phrase may hold one slot, filled
as it is said: `{n}`, a number from 1 to 9, or `{name}`, one of the phrase's own `names` (two to
nine, eight characters each at most); a phrase stays within 24 characters, filled in. Blackout's
wheel has no valves: „Hier rüber!", „Warte kurz …", „Bereit!", „Brauche eine Ansage!", „Ich
halte die Platte", „Achtung, Drohne!", „Nummer {n}" — one number phrase for the
Anlaufsteuerung's Abgang, the Paketfilter's Leitung and the Notstromkasten's Kabel, so that the
wheel keeps its six plain phrases — and „Dienst {name}" with the Serverraum's
six services. The wheel shows a slot as „…" („Nummer …"); its digit, a click or A opens the
second step, every value as the phrase will say it („Nummer 1" … „Nummer 9", three abreast), where
1–9, a click or the D-pad and A say it. While that step is up the digits are its, whatever else
they are bound to; Esc or B shuts the wheel from either step. A client names a phrase by its
place and the slot's value; the server fills it in (`sayPhrase`) and refuses a place or a value
the mission does not have. The bubble over the speaker and the HUD's line show it as said:
„Anna: Nummer 3" (`world/ChatWheel.tsx`, `client/test/chatWheel.test.tsx`; chat-slot.png).

## Typed chat

A crew member can type a line to the crew, in the lobby and in a run (`screens/TypedChat.tsx`).
In the lobby the room's last eight lines and the field stand in the mission panel under the
microphone; T (as bound) puts the focus in the field, Esc takes it out. In a run the field opens
over the world's foot with T or the ✎ button beside the quick chat's — on a touch screen just
left of the cluster, outside its four, so that its reach stays as it is — and shuts the wheel;
it closes as the line goes out, with Esc (which then opens no menu) or once it loses the focus.
The T is kept from the field it opens. While the field has the focus every key types there: the
world, the run's keys and the talk key leave a text field alone, and a controller's button lets
go of it first. The client sends `say` with the text; the server tidies it — control characters
and direction marks out, each run of spaces one space, none at the ends (core `chat.ts`
`typedLine`) — refuses an empty line, one over 120 characters (as the player counts them), one
from anyone not in the crew, and a sender past three lines at once and one every 2 s after
(„Nicht so schnell — gleich noch einmal."), and passes it on as a `chat` line with its sender to
everyone a quick-chat phrase reaches, the audience included. Nothing keeps it: the page holds
the room's last eight lines, phrases and typed lines alike, until it is in another room
(`chatLog.ts`). It shows as a phrase does, over the speaker — a long line in up to three rows,
cut with „…" — and in the HUD's line, and in the log, each name in its crew colour.

## The station's intercom

Between the places of the armed station — its consoles and the open sources that cover it — the
crew hears each other in full however far apart, walls or not; everywhere else the voice fades
with distance and walls as before. At a station with two consoles the device's PARTNER LED then
reads „Ben · Pult B · Funk".

## Voice links over the internet

The voice goes from browser to browser (WebRTC, `voice/mesh.ts`); the game's server only passes
the signals on. Each socket is told first thing which ICE servers the links go by (`ice-servers`,
server `iceServers.ts`): the JSON list in `ICE_SERVERS`, or public STUN (Google's and
Cloudflare's) where it is unset; `[]` keeps the voice to one network. STUN tells a browser the
address the internet sees it under, which gets through most home routers; behind a symmetric NAT
— some mobile, campus and office networks — only a TURN server relaying the sound gets a link up,
named with its username and credential (`{"urls":"turn:turn.example.org:3478","username":"…",
"credential":"…"}`). A wrong list stops the server's start, saying what is wrong. A link that
fails, does not come up within 15 s or stays `disconnected` for 6 s is made anew by the lower id,
after 3 s, then twice as long each time in a row up to 30 s; until it is up, the lobby's panel
and the world say „Keine Sprechverbindung zu Ben — neuer Versuch läuft.", apart from the
microphone's own line. Each end sets the Opus parameters in the description from the other end
before it sets it — forward error correction, DTX, mono, 32 kbit/s — which is what its encoder
sends by (`voice/opus.ts`).

## Finding things

A player finds a source, note, part, the sign or an armed console within 2 tiles in sight, or
after 600 ms in their lamp's cone (0.5 rad, 3 tiles), lit room or not; a part within 0.9 always.
The beam shows 7.5 tiles: what lies beyond 3 shows as what it is, nameless, till one comes nearer.
The server decides, per player. The same sight says who stands where: at a source, a note or
the sign only a player who has found it counts, at a console only one who sees the middle of
its tile — walls and shut doors in between hide it — or has found it. Through a wall or round
a pillar there is no prompt, no „Bedienen" and no device (server `room.ts` `facesConsole`,
client `world/interact.ts`). While the power is on (the opening, the way out) every view shows
the whole lab; in the dark it holds a thing nobody has found only in sight: what and where. The
armed station is whole on every map. The sign stays on every map and the minimap as a landmark,
but glows through the dark only once the crew has found it.
Names fade in over 300 ms; a find that matters gets its caption, a chime at most once in 1.5 s.

## Walking Blackout's lab

**The chain.** A run of Blackout has six stations, in this order (`missions/blackout.json`):

| # | Station | Where it is worked | Its rules | Its solve |
| --- | --- | --- | --- | --- |
| 1 | Notlicht (lever, whole crew) | the Flur's middle (15,9) | none | lights Flur and Archiv |
| 2 | Anlaufsteuerung (`startup`, 2 stages) | console A in the Maschinenraum (1,15) behind the plate door, console B at the Flur's west end (2,9), the duct between them under the wall | the Betriebsbuch in the Archiv | the generator runs: lights the Maschinenraum, its door stays open |
| 3 | Paketfilter (`firewall`, 4 rules, one wave of 7 packets) | Analysepult (21,9) and Sperrpult (26,9) in the Flur east of the Serverschott | the RICHTLINIE on the Flur's south wall, west of the Schott | opens the Serverschott, lights the Serverraum |
| 4 | Serverraum (`servers`) | terminal and rack in the Serverraum | the Spind there | opens the Labortür, lights the Labor; both drones wake |
| 5 | the **Wechselplatz** (pool `wechsel`): one of three, by the seed | Signalkette: console A in the Archiv by its door (7,7), B in the Maschinenraum (9,20) · Funkpult in the Labor (11,20) · Notstromkasten: box inside the Maschinenraum's door (6,14), meter in the Labor (15,20) | Klemmbrett at the Flur's west end · Aktenschrank in the Labor, its key in the Serverraum · Wartungsbuch on the Labor's west wall | opens both doors of the reactor, lights it |
| 6 | Reaktor-Neustart (Kaltstart, whole crew) | the reactor's east wall | none; the spare fuse from the Archiv | the hatch opens |

The two stations of the Wechselplatz a run does not have stand dark with the tag „AUSSER
BETRIEB", and so do their sources (Stations that take turns, below): the box hangs right inside
the Maschinenraum's door, the Funkpult and the meter along the Labor's south wall, the
Wartungsbuch on its west wall by the door from the Maschinenraum, console A of the Signalkette
in the Archiv beside its door, where Anna starts — each on a way the crew walks anyway. Three notes of the
last shift say so in the lab's words: the duty roster beside the Sperrpult („Dienstplan
Wechselplatz: …"), Haller's hand-over in the Maschinenraum, and his note in the Labor that the
Aktenschrank's key hangs in the Serverraum over the rack — true in every draw, read before the
Funkpult's first nudge names it. The light travels room by room in every draw: Flur and Archiv,
Maschinenraum, Serverraum, Labor, Reaktor (`core/test/coldOpen.test.ts`). Both drones wake
once four stations are solved, with the Serverraum; the emergencies after three.

**Kaltstart.** Once the spare fuse is in, the crew meets at the east console.
The scout sees steam at one of three numbered valves. The meter operator selects the
number the scout calls and reads off the turn direction. With two people the scout
turns the wheel. With three the third person does. Either call can travel by voice
or the **Durchfunken** button. A wrong turn resets that selection without an alarm.
Roles rotate for the second leak. Both circuits must hold before the original
3.5-second synchronized restart. The server keeps both repairs through a relay
emergency. The cyan chevrons mark both ways home once the reactor starts.

**Rendezvous.** In Blackout, click or tap the floor or the minimap to mark a tile.
The most recent ping stays for ten seconds. Each badge gets its own route in the
sender's colour, recalculated when a door moves. A diamond without a trail can
mark an unreachable spot. The tick means another person is there. The route
accounts for walls and furniture, but the camera operator still watches for drones.

**Camera.** Once the patrols wake, holding the camera plate freezes the hallway
drone and expands the holder’s minimap. The orange sector shows the active eye,
and the dashed line estimates the next three seconds of flight. The holder can
call the crossing for the fuse carrier. Moving off the plate ends the feed.

**Nobody is caught for having solved a station.** After any solve, in every draw, a crew that
stays where it stood — anywhere within reach of one of that station's consoles, or of a source
that holds its rules, on every place a seed may lay that source — is seen by no drone, not in
the next ten seconds and not on any later round of the beats
(`server/test/blackoutParked.test.ts`, on the room's own patrol code). The level does it, not
the engine: both drones sleep until the Serverraum is solved, whose consoles and locker lie
inside the room and out of their sight; the Paketfilter's consoles in the Flur are worked
before any drone is out; and every console and source of the Wechselplatz stands where no beat
looks — console A of the Signalkette in the Archiv (7,7), behind the wall; the Klemmbrett at
the Flur's west end; the Aktenschrank and the Wartungsbuch in the Labor's west part, out of the
Laborwache's eye. Once the Flurwache flies, the camera plate at
the Schott (20,9) holds it still for whoever crosses the Flur. The walkthrough stands still in
the Serverraum twelve seconds after its solve, the moment the drones wake, as the proof in the
browser. The policy hangs west of the Schott, on the way from the Anlaufsteuerung: the crew
passes it before it reaches the consoles.

**The Anlaufsteuerung behind the plate door.** Whoever works console A is shut in the
Maschinenraum until the generator runs. The table of lamp pictures lies in the Archiv, and only
console B's player can walk to it: 6.1 s there and back to the book's farther place, 5.4 s to
the nearer (a test keeps it within 10 s). So console B's player is the one who knows the table —
read before, taken into the notepad, or walked to again — in both stages: in stage 1 they read
their own lamps and say the number for console A to type, in stage 2 console A reads its lamps
out and they type. `start` waits for both consoles („Am Schaltfeld der Gegenseite steht
niemand."). With three, the third reads the book or holds the plate.

**The Klemmbrett past the patrol's reach.** The Signalkette is worked with both patrols out,
so its clipboard lies at (4,12) or (3,12): on the Flur's south wall at its west end, where
nobody within its reach is in the Flurwache's cone — the beat is main's, turning at (10,10),
and its look ends at x = 6. So near the guest's start the lamp finds it in the first second;
the crew passes it on the way to the Maschinentür. Console A stands a short walk from it, in
the Archiv by its door (7,7), 1.8 s away and out of reach of it: its reader crosses the watched
Flur once on the way from the Serverraum, as the Funkpult's reader does, where until
19.11.2026 console A stood at the Flur's east end and the reader crossed the whole Flur twice
with both drones out. The Notstromkasten's Wartungsbuch lies at (11,18) or (11,19), on the
Labor's west wall, 1.2 s from the Prüfpult whose player needs it, where it lay in the
Maschinenraum's far corner before. The Aktenschrank lies at (12,16) or (11,15)
for the same reason: its places beside the Laborwache's beat, (18,14) and (18,20), put its
reader in that drone's eye four seconds after the solve (`tools/patrol.test.mjs`, the parked
test). A drone keeps the look it arrived with while it stands on a waypoint; until 18.11.2026
it looked east there for two ticks, whichever way it had come, and caught whoever it had just
passed (`server/test/drones.test.ts`).

**The seeds.** `core/test/blackoutPlan.ts` pins a seed for each draw — 12 the Signalkette, the
walkthrough's and the smoke's own; 56 the Funkpult; 93 the Notstromkasten — and all three deal
the same start: Anna in the Archiv, Ben at the Flur's west end, the Betriebsbuch at (8,1), the
Richtlinie at (17,12), the Spind at (16,2). `tools/fixtures/blackout-plan.json` carries a plan for
each, written anew by `node --import tsx ../core/test/writeBlackout.ts` from `packages/server`.

**The walks.** An avatar walks 4.2 tiles a second, 5.46 sprinting (core `map.ts`). Blackout's
lab (36 × 22 tiles, the plan in `docs/art-bible.md`) is laid out so that no walk of a plan takes
longer than 12 s, the run from the reactor to the hatch included; core's missionMaps test holds
every one of the three plans to that. Each walk below goes the eight ways a player steers, round
furniture and doors shut at the time, never cutting a corner, from a tile at the place to a tile
at the next; the host (Anna) takes console A of every station, the guest (Ben) reads and takes
console B:

| Station | Who | From → to | Tiles | Seconds |
| --- | --- | --- | --- | --- |
| Notlicht | Anna | the start in the Archiv → the lever | 16.8 | 4.0 |
| Notlicht | Ben | the start at the Flur's west end → the lever | 15.2 | 3.6 |
| Anlaufsteuerung | Ben | the lever → the Betriebsbuch | 20.4 | 4.9 |
| Anlaufsteuerung | Ben | the Betriebsbuch → the Laborkennung | 7.4 | 1.8 |
| Anlaufsteuerung | Ben | the Laborkennung → the plate | 11.7 | 2.8 |
| Anlaufsteuerung | Anna | the lever → console A, the plate held | 17.7 | 4.2 |
| Anlaufsteuerung | Ben | the plate → console B | 6.2 | 1.5 |
| Paketfilter | Ben | console B → the Richtlinie | 16.2 | 3.9 |
| Paketfilter | Ben | the Richtlinie → the Analysepult | 5.2 | 1.2 |
| Paketfilter | Anna | console A → the Sperrpult | 28.7 | 6.8 |
| Serverraum | Anna | the Sperrpult → the terminal | 18.8 | 4.5 |
| Serverraum | Ben | the Analysepult → the locker | 12.0 | 2.9 |
| Serverraum | Ben | the locker → the rack | 6.4 | 1.5 |
| Signalkette | Ben | the rack → the Klemmbrett | 23.2 | 5.5 |
| Signalkette | Ben | the Klemmbrett → console A | 7.4 | 1.8 |
| Signalkette | Anna | the terminal → console B | 36.7 | 8.7 |
| Signalkette | Anna | console B → the spare fuse | 18.7 | 4.4 |
| Signalkette | Ben | console A → the reactor | 41.1 | 9.8 |
| Funkpult | Ben | the rack → the key | 3.0 | 0.7 |
| Funkpult | Ben | the key → the cabinet | 36.5 | 8.7 |
| Funkpult | Anna | the terminal → the radio | 39.3 | 9.4 |
| Funkpult | Anna | the radio → the spare fuse | 21.2 | 5.1 |
| Funkpult | Ben | the cabinet → the reactor | 24.2 | 5.8 |
| Notstromkasten | Ben | the rack → the Wartungsbuch | 33.5 | 8.0 |
| Notstromkasten | Ben | the Wartungsbuch → the meter | 5.0 | 1.2 |
| Notstromkasten | Anna | the terminal → the box | 30.1 | 7.2 |
| Notstromkasten | Anna | the box → the spare fuse | 12.0 | 2.9 |
| Notstromkasten | Ben | the meter → the reactor | 22.1 | 5.3 |
| Reaktor | Anna | the fuse → its slot | 43.4 | 10.3 |
| Escape | both | the reactor → the hatch, by the Labor | 47.9 | 11.4 |
| Escape | both | the reactor → the hatch, by the Serverraum | 49.1 | 11.7 |

Each walks a plan in 50 to 56 s, the escape by the Labor included — Anna 54.3 s with the
Signalkette, 55.7 with the Funkpult, 51.3 with the Notstromkasten; Ben 52.6, 50.7 and 50.0 —
where the chain before the Wechselplatz took Anna 55.5 and Ben 53.9: the walk to the Paketfilter
came in, the Signalkette's long way to the Flur's east end went out of two draws in three, and
since 19.11.2026 out of the third. Both ways out are 52 steps on the grid, as the last shift's
note by the hatch says; counted the eight ways, the Labor's is a tile shorter. Every start lies
3.6 to 4 s from the lever.

## Free order, no clock, the Übungshalle

**Free order.** A mission's stations form a chain unless it says otherwise (`order: 'chain'`):
one is armed at a time, in the file's order. With `order: 'free'` every station stands open from
the start, and the crew takes them in any order. The first E at a station's console switches
that one on (core `actions.ts` `takeUp`), and while it runs no other comes on: one station runs
at a time, since two at once would need a state of their own each (`docs/gameplay-models.md`
weighs it). Solved, it closes, and every station still to solve stands open again. The goal line
names the station that runs, and while none does, how many are left: „Noch 7 Stationen" (client
`world/known.ts` `armedGoal`). The run is won once every station is solved and the whole crew
stands on the hatch; a mission in free order may have none, and then its last solve wins the
run, every station counted (`core/test/missionMaps.test.ts` holds every other mission to its
hatch). Each station's instance is drawn from the seed and the station's own id, so the order a
crew takes them in changes none of them.
The run report lists the stations in the order they were solved. The validation proves every
station workable with nothing solved yet, as any may come first: reached as in a chain — by the
whole crew together, by two players at once at two consoles, by one while another reads its
rules — every source reachable, a cabinet's with its key in hand; a door that only a solve opens
counts as shut (core `mission.ts` `walkFree`). The one station that need not work first is one
that waits for a part: it is proven after the others, once its parts can be carried in
(`walkWaiting`; „Abriegelung" below).

**No clock.** `timeLimitSec: 0` is a run without a clock. The HUD counts the time run since the
lights went out, pauses left out (`clockFrom`), and never turns red; the run report keeps the
limit as 0 and the time from the lights to the end as ever; the levels keep it at 0. Neither an
alarm nor a note of the last shift costs time (an alarm still counts), and mission control
sends no nudges, as nobody is hurried. The mission cards and the lobby say „ohne Uhr", the end
card „Zeit" instead of „Restzeit" — the time the HUD counted, its pauses left out, where the
report, „Meine Einsätze" and the Bestenliste keep the time from the lights to the end, pauses
and all, as for every run — and its top rank „keine Notiz gebraucht" instead of time to spare;
the operator's last word is the one for time to spare. Without a hatch (every view's
`noHatch`) the third rank says every station is done, not that all are out, and so do the
caption under the crew and its words for a screen reader („Jede Station abgenommen"). The
button's Einsatzuhr counts up as well, and its release reads the digits as shown, a second's
latency allowed the other way round (core `puzzles/button.ts` `releaseInTime`). An alarm limit
stays the mission's own (`maxAlarms`).

**The Übungshalle** (`missions/uebungshalle.json`, 40 × 33 tiles, 2–3 players) has one station
of every type the lab knows, fourteen with nineteen consoles — every module but the relay,
which runs only as an emergency. Each stands in a bay of its own, four abreast in four rows: the
station, its book on the floor five tiles beside it with a desk, and a sign naming the machine
and its type („SIGNALKETTE · SK-4"); a station with two consoles has both in its bay, five tiles
apart — the validation keeps one player from standing at both — and its book under them; the
Anlaufsteuerung's cable duct runs along the row under its consoles. The
crew starts at the entrance, beside the notice board („Übungshalle · Jede Station steht offen;
die Regeln liegen daneben") and the Laborkennung. Free order, no clock, no alarm limit, no
drones, no emergencies, no intro: its lights burn from the start (`lit: true` lights every room
the map names, and refuses an intro). No hatch either: the last station wins the run, as a
practice ends — no siren, no run back across the hall, whose lit floor the escape's red would
only wash out. The last shift's notes at each station say how its machine is learned, never an
instance's answer. Each station takes its module's defaults, but for the Zugangskontrolle's token
device, which turns every 15 s, the module's shortest period: a practice waits less for an
account; and the Paketfilter, two waves of packets 10 s on their way: a practice learns the
policy, it does not stand a shift. The menu's card, known by the hall's id, says „Jede Station
zum Üben" over its title.
The hall is made from the module registry (`core/test/hall.ts`): a module added there fails
`core/test/hall.test.ts` until the hall is written anew, with the walkthrough's plan, by
`node --import tsx ../core/test/writeHall.ts` from `packages/server`.
Every Systemcheck walkthrough plays it before its own run, a drill in a room of its own (group
`hall`, `tools/groups.mjs`), to the won card from that plan (`tools/fixtures/hall-plan.json`,
made by `core/test/hallPlan.ts`): the host's own world past the briefing (`hall-player.png`,
failing outside a mean luma of 70 to 180: the hall's fourteen room names once lit its one floor
fourteen times over, to a white sheet), the overview from the audience (`hall-overview.png`), every
station's device as it opens (`hall-<type>.png`) and the won card (`hall-won.png`). The
plan's host reads a two-console station's rules at its book as it comes on, then takes console a;
at the Zugangskontrolle the walkthrough types the token its device shows, not the plan's, which
hung on the plan's own clock, at the Anlaufsteuerung it closes each breaker once the ladder
shows the pulse on its marked steps, and at the Paketfilter it makes each mark and trip once its
pages allow it, then waits for the last packets to reach the Kern.

## Stations that take turns

A puzzle may name a **pool** (`pool: "wechselplatz"`, a short id; the editor's field
„Wechselplatz"). The puzzles of one pool are alternatives for one place: a run has exactly one
of them, the others are **out of service** for that run. So a mission can hold more stations
than a run is long, and a second run is not the first one again.

**The draw.** The start draws one member per pool from the run's seed and the pool's id alone
(core `rotation.ts` `drawPools`: `pickOf` over the members sorted by id), whatever order the file
or a run has them in and at any difficulty: the same seed has the same stations. On the
Tagesschicht every crew of the day therefore plays the same drawn station, as it plays the same
instance; a rematch draws anew from its new seed. The state
keeps the draw (`GameState.drawn`, by pool id), and the run's `mission.puzzles` stand in the
run's order: its own stations first — a pool standing where its first member stands in the
file, as the drawn one — and the stations out of service after them (`runOrder`), so that
`currentPuzzleIndex` stays the count of solved stations. In a chain the pool takes one place in
the order; in free order the drawn station stands open with the rest. The file need not keep a
pool's members next to each other: a snapshot checks a run's mission as a file, and a run's
order has to pass.

**What names a pool.** A door's `opensBy.puzzleId` and `untilSolved`, and a part's
`requiredFor`, may name a pool instead of a puzzle: „once this place is solved", „the station
the run has here waits for it". Everything that counts solved stations counts a pool as one:
the lobby's and the cards' station count, the dots on the objective bar, a drone's
`activeAfterSolved` (the validation holds it below the stations of a run), the emergencies'
`afterSolved`, the hatch, the report. A station's own things name the member: its consoles
(`map.stations`), its sources (`manuals.puzzleIds`), a part only it needs, its `lights`,
`hints`, `nudges` and `onSolved`. The validation refuses a door that waits for a single member —
it would stay shut in most runs — and names the pool to use; a pool needs two members at least
and an id no puzzle has, and may not be called `__proto__`, the one key a snapshot's records
drop. The draw is read by its own keys alone (`drawnIn`), so a puzzle or a pool called
`constructor` is what it says.

**Out of service.** A station out of service is never armed and never solved, takes no input
and has no instance: no view carries its rules, its notes or mission control's lines about it
(`core/test/rotation.test.ts` holds that with `JSON.stringify` on every view, wherever its
player stands). Its console stands dark, a tag hung across it and „AUSSER BETRIEB" under it
once this player has found it; in sight from afar it already wears the tag (`MapView.stations`:
status `'out'`, a glimpse's `out`). The E prompt there reads the same and opens nothing; the
server answers a forged E with „Außer Betrieb.". A source that prints only the rules of
stations out of service wears the same tag card once found, says „Zu einer Anlage außer
Betrieb." (core `SOURCE_OUT_OF_SERVICE`, the prompt's and the refusal's one text), gives no page
and cannot be searched or unlocked (`outOfService` on the source); nobody standing at it counts
as reading; one that also covers a station of the run
stays as it is and shows only that station's pages. A part only such a station waits for, and
the key of a cabinet that holds only such rules, are not put out. Neither the goal line, the
arrows nor the minimap ever show a station out of service or its source, and a player standing
at one counts at no station. The printable Handbuch prints every member, as it knows no seed,
and says on each of their pages which machines share the place: „Wechselplatz mit Signalkette,
Notstromkasten: Je Schicht ist eine dieser Anlagen in Betrieb, die anderen tragen das Schild
AUSSER BETRIEB." (`MissionManualStation.takesTurnsWith`).

**The validation** proves every run the mission can have: each proof — reach for every crew
size and choice of spawns, two different players at two consoles, sources and keys — runs once
per possible draw, on the stations that run has, a pool's door opening with the one drawn. An
issue ends with the draw it holds for: „— in a run with pool "wechselplatz" drawing
"notstrom"".

**The report** names the drawn station per pool (`drawn`, left out for a mission without pools;
the version stays 2, as for every field added since) and lists the stations of the run alone.
The Bestenliste keeps one board a mission and difficulty: runs of different
draws stand on it together, so a board mixes stations of unequal length — worth a board per
draw only once the spread shows (Blackout's three lay 26 s apart for the script crew). The clock
is set by that crew: it keeps at least 40 % of it in its slowest draw, measured without capture
groups (`SHOTS_ONLY=run`) — 282 to 308 s after the lights went out, 68 to 71 % of Blackout's
960 s left, its walks past the drones waiting for a gap an avatar a second late still passes,
and no step standing idle for an emergency it would be done before (backlog N-6); the capture
run is no measure, main's old chain stood at 34 % of 900 s by it. A snapshot keeps the draw; one from before
the pools has none and restores as before — a run in flight over the deploy that gave its
mission a pool plays its old chain to the end (`server/test/snapshotFixture.test.ts`).

**Which runs rank.** A mission that gets a Wechselplatz was another chain of stations before:
its older runs were shorter or longer than any run can be now. So one rule — server
`runStats.ts` `boardOf`, through `rankingOf` — puts every run on one of three boards: on a
mission without pools, live; on one with pools, live where its report names, for every pool,
a station the pool holds now; on the mission's archive, „Frühere Anlage", where it names no
draw at all (the chain before the pools, `drawn` left out); on none where it names a draw the
mission no longer holds (a chain neither of today nor of before). A mission nobody knows any
more counts live, as it always did. The live board is the one every reader of the stats
counts: the Bestenliste, „Platz x von n" on the end card, the best time and share won on the
lobby's and the join screen's cards. The archive is ranked by the same rules among the runs of
that chain alone and places nobody: `GET /stats` and `GET /stats/:mission` carry it as
`archive` beside a mission's `difficulties`, left out for a mission without such runs, and each
day of the Tagesschicht has one of its own (`GET /stats/daily`), so that a day from before the
pools stays listed with its runs. The Bestenliste page shows it under the live board, set off
by a double rule, „Frühere Anlage · Normal" over the line „Das Labor wurde umgebaut. Diese
Zeiten liefen noch auf der früheren Anlage." and its totals and fastest crews; at a difficulty
nobody ran on it, „Auf dieser Stufe ist auf der früheren Anlage niemand gelaufen." On the
Tagesschicht's tab it stands under its mission's board of the day, named with the mission and
the day, and alone on a day that has nothing else. A run is deleted nowhere: every one stays in
the store, in `GET /runs.jsonl` and in „Meine Einsätze", whose rows show a run's own grade and no
place, and mark a run of the archive „· Frühere Anlage" and one on no board „· Außer Wertung"
after its difficulty (`AccountRun.board`, the server's rule again). On the first day of a new
chain the live board is empty and reads so: the cards name no best time, the first crew to win
stands „Platz 1 von 1 Lauf", and a run of the older chain that ends after the deploy gets its
end card without a place. The start-up log says how many runs stand on an archive and how many
on none. The rule tells today's chain from the one before the pools, not a third from today's:
a rebuild that keeps the pool's stations would rank its runs on the live board with today's,
one that changes them would put today's on no board. That would take a chain number in the
mission and its report; there is none yet. The walkthrough's own server starts its run log
with four runs of Blackout's older chain (`ARCHIVE_RUNS`), and the host shoots the archive under
Blackout's board (history-archive.png), measured on a phone upright and sideways.

**In Blackout.** Its fifth place is the pool `wechsel` of the Signalkette, the Funkpult and
the Notstromkasten (Walking Blackout's lab, above): core wins every draw by the solvers for two
and three players over 200 seeds (`modules.test.ts`) and on the three pinned seeds
(`blackoutPlan.test.ts`), the server wins each in a room and one after a sealed restart
(`server/test/blackoutDraws.test.ts`), the smoke plays the pinned seed's draw over real sockets
(`SMOKE_SEED=56` or `93` the other two), and the Blackout walkthrough plays seed 12 to the won
card, a console out of service shot on the way (out-of-service.png).

**The probe.** `tools/fixtures/rotation-probe.json`
(„Wechselprobe") is a chain of three places whose middle one is a pool of the Funkfeuer (one
console), the Signalkette and the Notstromkasten (two each), with a door the pool opens. Every
Systemcheck walkthrough plays it on two seeds that draw different stations (group `rotation`,
`tools/fixtures/rotation-plan.json` from `core/test/rotationPlan.ts`, written anew by
`node --import tsx ../core/test/writeRotation.ts` from `packages/server`): in each room the
first station is solved, every console out of service found and held to the draw, and the page
shot at one beside the live console (`rotation-out-of-service-<drawn>.png`); the second room is
played to its won card (`rotation-won.png`).

## Abriegelung: free order under the clock, a card out of every solve

„Abriegelung" (`missions/abriegelung.json`, 39 × 23 tiles, 2–4 players, 900 s on Normal, a
Tagesschicht of its own) is the second mission beside Blackout and the first that plays free
order against a clock. It is data but for one rule of the validation (below), and it answers
what the study and the playtests left open (`docs/gameplay-models.md`, ranks 2 and 4; backlog
T-4, M-1, G-3): parallel strands that meet in one place, as an escape room's do, and a job for
every hand of a crew of four.

**The shape.** Trakt D has sealed itself over a faulty leak sensor. Nine rooms stand three by
three, the Schleusenhalle in the middle, where the whole shift starts beside the Laborkennung on the
Schleusentor. Three wings each hold one station, taken in any order:

| Wing | Station (a run has one a wing) | Its places | Its solve opens |
| --- | --- | --- | --- |
| West | Zugangskontrolle (`access`): terminal in the Leitstand, token device in the Wache, the Benutzerliste in the Archiv | 3 | the Westschott from the Archiv to the Technik, the Ausgabefach in the Wache |
| Technik | pool `technik`: Sicherungskasten (`circuit`, the box in the Schaltzelle, the Prüfpult and the Wartungsbuch in the Probenlager) or Kühlkreislauf (`switches`, the bank in the Schaltzelle, its papers in a locker in the Probenlager) | 4 or 3 | the Schaltzelle for good, the Ausgabefach in the Technik |
| Ost | pool `funk`: Signalkette (`signal`, Pult A in the Labor, Pult B in the Funkraum, the Klemmbrett in the Labor) or Funkfeuer (`morse`, the desk in the Funkraum, a cabinet in the Labor, its key in the Probenlager) | 3 | the Ostschott from the Probenlager to the Technik, the Ausgabefach in the Funkraum |

Two Wechselplätze make four draws. The Schaltzelle is a cell of three tiles whose door a plate
holds (`untilSolved: technik`): whoever works inside is let in by a second hand and stays until
the station is solved, as at Blackout's Anlaufsteuerung. The west wing is the Zugangskontrolle's
first place outside the Übungshalle and its probe; its token device turns every 20 s here.

**The cards.** Each wing's solve gives out a Freigabekarte (KARTE WEST, NORD, OST). A card lies
in its wing's **Ausgabefach**: one tile walled in on every side, behind a door that only that
wing's solve opens (`opensBy: puzzle`, the pool's id for the two Wechselplätze). No floor lies
within a hand's reach of it (the server's 0.95 tiles), so no card is taken before its station is
solved. The fourth station, the Freigabepult in the middle of the hall, waits for all three
(`requiredFor`): each has a slot of its own beside the desk, west, north and east of it. Until
they are in, E there answers „Der Station fehlt noch: KARTE WEST, KARTE NORD, KARTE OST." Then
the whole shift presses together (`button-sync`, 3.5 s), the Schleusentor opens, and everybody
leaves through the Schleuse to the hatch at its south end. So the order is the crew's but for
its end, and while two work the next station somebody carries the last one's card: 26 tiles
(6.2 s at `WALK_SPEED`) from the Wache or the Funkraum to its slot, 15 from the Technik.

**What the order decides.** Nothing patrols until the first solve. With it the Hallenwache
starts its round of the hall (32 tiles, 20 s a lap), and every card has to cross its loop to
reach the desk; with the second solve the Laborwache starts in the Labor and the emergencies
begin (relay, as in Blackout; three instructions a player). The Ostschott shortens the walks
of the Technik: its readers stand in the Probenlager, 36 to 42 tiles from inside the Schaltzelle
with the Ostschott shut and 14 to 18 with it open; the Westschott does the same between the
Archiv and the Technik. A crew that learns the lab takes the east wing before its patrol wakes.

**The Hallenwache's blind middle.** The loop runs along the hall's walls, three tiles and more
from the Freigabepult on every side, and the cone looks only ahead (range 4, half angle 22°): the desk
and its three slots are never in it, on any difficulty (`core/test/abriegelung.test.ts` walks
the loop in steps of 0.05 tiles against nine points of each tile, the range scaled as „Hart"
scales it). The three ways into the hall all cross the loop and are seen there, so a card goes
in behind the drone — or while somebody stands on KAMERA HALTEN in the Leitstand, which stops it
(`frozenByPlate`). Two notes of the last shift say both. The escape crosses the loop's south
leg once more, nine steps from the desk to the hatch.

**A part that reaches its station: the validation.** Until this mission nothing in
`checkMission` proved that a part can be carried where it belongs; a test did it for the
shipped missions only, so a mission from the editor could wait for a part behind a wall for
good. Now `mission.ts` proves it for every mission (`checkParts`): at the stage a station is
open, somebody reaches both the tile its part lies on and the drop-off, the others holding
plates as in every reach proof. In a chain that is the station's place in it. In free order a
station that waits for a part is the one kind that need not work first, so it is proven after the
others (`walkWaiting`): round after round every waiting station whose parts can be carried in
and which can be worked is taken as solved, which may open the way to the next one's parts,
until all are taken; whatever is left reports what holds it up. Every station that waits for
nothing still has to work with nothing solved, as before. `core/test/parts.test.ts` holds both
orders to it: a part behind the door an earlier solve opens passes, one behind a later door or
behind the door its own station opens is refused by name.

**The radio fits the folder.** The voice recordings may take 24 MB and took 21.8 MB before this
mission (`client/scripts/voice.ts` `MAX_FOLDER_BYTES`), which left some 2,900 characters. The
mission therefore says only what a crew needs to hear: three lines of the opening (Helmut and
the plant), the start, one nudge a station, one line on each wing's solve that says where the
card lies — the two stations of a Wechselplatz share theirs —, and the escape: 14 texts, 1,079
characters, all on `AWAITING_RENDER` in `client/test/voiceLines.test.ts` until they are
rendered. It has no clock calls, no word on an alarm or an emergency and no last word, as the
Systemcheck has none.

**Proofs.** `core/test/abriegelung.test.ts` holds the design: four stations a run, three places
at least at each, every card out of reach until its wing is solved and carried to its slot
after, the Schleuse shut until the Freigabe, each Schott with its wing, the cell with its plate,
the patrols' wake-up and the blind middle. The module tests win it through the reducer for crews
of two, three and four on 200 seeds each, every draw among them, without an alarm; for a crew of
four at a station of two consoles the harness's fourth hand holds the station's plates
(`missionsPlayed.ts` `Roles.holder`). `server/test/abriegelungRoom.test.ts` plays all four draws
in a real room for four — walking, E, each station by its solver on the views at its places, the
tokens on the room's timers — in an order that is not the file's (east, west, Technik), carries
each card from its Ausgabefach to its slot and leaves through the Schleuse. No walkthrough group
plays it yet, and no human crew has: its time limit and the patrols' numbers are a first setting.

## Kerntransport

Select **Kerntransport** for an untimed four-player drill. Each player opens the
console ahead of them. The fourth connection starts the carrier automatically.

1. At the first gate, copy the three digits on your own console. Type them or tap
   the number keys. The third digit sends the code. Wrong codes can be retried.
2. At the second gate, pass your code to the next console by voice or **Funken**
   (A → B → C → D → A). Enter the code from the previous console.
3. At the reactor, press **Andocken** together within five seconds of the first
   press. A missed window resets just this step. Leave through the south exit.

The server clock drives the approach and passage through each gate. Four approvals
release the carrier. If anyone closes a panel, walks away or disconnects, travel
pauses until four different crew members have their consoles open again.

## The first win

Both missions open on a main switch the whole crew throws together, and Blackout ends on a
reactor restart the whole crew presses together: its first win and its last. Each gives the crew
one window, 3.5 s (`windowMs` 3500 at Blackout's Notlicht and Reaktor-Neustart and at the
tutorial's Initialisierung; its Synchronkalibrierung keeps 3 s). A press lives that long from the
moment the server takes it, and the station closes once every press of the crew is live at the
same moment (core `puzzles/buttonSync.ts`). A press that runs out is dropped on the room's
clock, its owner's device says „Zug verfallen — nur zu zweit zugleich" („Druck verfallen — …" at
a button), and nothing is charged. The plate says the window („NOTLICHT · HAUPTSCHALTER · NUR ZU
ZWEIT · 3,5 S"), and so do the printed rules and the coach line, all read from the mission: no
module writes a window of its own (`core/test/firstWin.test.ts` greps them).

**The count both see.** After Portal 2's co-op countdown, a way for the crew to keep in step:
from the first press of the window, every page at the station — and the partner's, when they
open it later — shows the same count, from the server's clock (`clock.ts`), not the page's own.
Beside the levers or the button, in a dark window, it names who opened the window („Anna hat
gezogen —", „Ben hat gedrückt —") and shows in large digits the whole seconds left as each
begins: 3, 2 and 1 a second each, then 0 for the last half second. The control never moves for
it: where the stage is too narrow for a column beside it (a phone held upright, under 560 px)
the count sits under the control on one line. Each whole second ticks once
at the station (the countdown's beep, on the effects' bus), at the same moment on every page
within the clock's offset; a page that comes to a second more than 250 ms late waits for the
next. When the last press lands in time the station solves as before, with no GO of its own;
when the window runs out the count goes, and the next press starts it afresh. The view lists
every live press, whose and when, for every viewer wherever they stand (`presses`); the panels
draw the count from it (`puzzles/SyncCount.tsx`, `syncPress.ts`). Under reduced motion the ring
round the own grip stands at what is left instead of draining; the digits change all the same.

**Telling the partner.** While a press waits, every crew strip tags its owner „zieht" at the
main switch or „drückt" at a button, in place of „am Pult" and wherever they stand: a partner
still on the way sees that the switch is waiting for them (`screens/Crew.tsx`). The audience's
footer says the same.

The walkthrough has one player pull alone at the main switch — the host in Blackout, the guest
on an upright phone in the tutorial — and shoots lever-countdown.png (the puller's page) and
lever-countdown-partner.png 1.3 s in: the digits no more than one apart, the partner's page
naming the puller and its strip saying „zieht"; once the window has shut, the count has to be
gone from both pages (`client/test/syncCount.test.tsx`, `crew.test.tsx`).

## Zu dritt

Blackout takes two or three (`players` 2..3), and a crew of three finds a place for every hand at
every station. A station's places are its consoles, the manual objects covering it, the plates of
the doors it keeps open until it is solved (`untilSolved`) and the parts it still needs carried
in, a cabinet's key at the first station the cabinet covers (core `hands.ts` `placesOf`); where
the whole crew works the panel, every hand stands at it. Core `test/hands.test.ts` counts them for
every shipped mission and lab:

| Station | Its places | Hands at work | With three |
| --- | --- | --- | --- |
| Notlicht | the main switch, for the whole crew | 3 | all three throw their lever together; the plate says „NUR ZU DRITT" |
| Anlaufsteuerung | Pult A (Maschinenraum), Pult B (Flur), the Betriebsbuch, the plate HALTEN | 4 | one reads the book first and works console B, one holds HALTEN, one works console A |
| Paketfilter | the Sperrpult (A), the Analysepult (B), the Richtlinie | 3 | two at the consoles, the third reads the policy off the wall and calls the rule |
| Serverraum | the terminal (A), the rack (B), the Spind | 3 | two at the consoles, the third searches the locker and reads; no drone is out yet |
| Wechselplatz: Signalkette | Pult A, Pult B, the Klemmbrett | 3 | two at the consoles, the third reads the legend at the clipboard |
| Wechselplatz: Funkpult | the radio desk, the Aktenschrank, its key | 3 | one at the radio, one reading the cabinet, the third fetching the key — and the fuse for the reactor |
| Wechselplatz: Notstromkasten | Pult A (the box), Pult B (the meter), the Wartungsbuch | 3 | one cuts at the box, one measures, the third reads the Wartungsbuch on the Labor's west wall |
| Reaktor-Neustart | the switch, for the whole crew; the SICHERUNG | 4 | the third carries the fuse in, then all three press |

The module tests play every mission for every crew size from `players.min` to `players.max`
through the reducer (`core/test/modules.test.ts`), 200 seeds each without an alarm; at a station
of one console the moves go in with the reader stepped off the rules, the operator alone at it.
With a third hand the roles follow the stations: at two consoles p1 works A, p2 works B and p3
reads; at one, p1 works, p2 reads and p3 runs the errands — the parts, a cabinet's key, a shut
source, the plates the station's doors need — so that the first two never leave their places; at
a whole-crew station everyone presses. As each station is switched on, exactly as many of the
crew are at work as it has places, up to the crew. Kettenreaktion (three) and the Doppelschicht
(four) give most of their stations two places only (backlog N-6).

**The hands line.** For a crew of three or more the goal line names, under its title, each hand's
job at the station in front of the crew, from the view's `hands` (core `handsOf`): where the server
counts each of the crew — at a console, at a manual object covering the station, on a plate that
still holds a door or a drone (presence `plates`, counted by the reach that keeps the plate
pressed), or with a part in hand — and the station's places nobody holds that the crew knows of. The
screen says them in the map's words, its own player first: „Cleo: Klemmbrett · Anna: Pult A · Ben:
Pult B". A console is Pult A or B, the main switch („Hauptschalter") or the station's title; a
source goes by its label as a name („Handbuch"), a plate by its own („HALTEN"), a part as „SICHERUNG
holen". The first hand without a place names the places nobody holds, the others say „frei": „Cleo:
frei — Handbuch, HALTEN · Anna: frei". Whoever is away has no hand free and is named only where
their avatar still holds a plate or a part („Cem: HALTEN"); the crew strip says the rest. A source
or a part nobody has found stays unnamed, and so does a key until its cabinet has been come across.
On a phone held sideways the row keeps the own job alone as a chip beside the goal („Cleo:
Klemmbrett"); while a device is open the line gives way to its Laborkennung row, keeping its place.
Nothing moves. For a crew of two nothing changes (`client/test/hands.test.tsx`).

**The drill.** The walkthrough's three drill (`SHOTS_ONLY=three`, 80 s on a laptop) plays
Blackout for Anna, Ben and Cleo in a room of its own on the plan's seed: all three throw the main
switch (three-lever.png); Ben reads the Betriebsbuch while Cleo holds HALTEN, Anna and Ben run
the Anlaufsteuerung up (three-plate.png, Cleo's screen); Cleo reads the Richtlinie while Anna and
Ben stand at the Paketfilter's consoles (three-hands.png, Anna's screen; three-reader.png;
three-phone-932.png, Cleo's phone) — the Paketfilter itself is the walkthrough's own run's.
Then Cleo and Ben give their seats up from the menu, the run is called off, and Anna leaves the
room. It samples no frame window: three pages on one runner would make it lie.

## Erfolge

Seven plaques a crew earns in a run it wins, read off the run's report alone
(`achievementsOf(report)` in the core) — none for a run lost:

| Plaque | Earned when |
| --- | --- |
| Ohne Alarm | not one alarm in the whole run, whatever set it off |
| Unter acht Minuten | from the lights going out to the escape in under 8:00; none without a hatch |
| Alle Notizen gelesen | every note of the last shift on the map read; none on a map without notes |
| Jede Station im ersten Versuch | no station reported a wrong move (a drone's alarm is none) |
| Ungesehen | no drone caught anybody, on a map where drones patrol |
| Stiller Serverraum | no command at the Serverraum failed (an alarm there); none without one |
| Erste Schicht | every run won at the hatch — that it is the first is the account's to tell |

A run its last solve won, in a mission without a hatch (the Übungshalle), earns neither of the
hatch's two: its report says so (`noHatch`).

The view of a finished run carries them (`PlayerView.achievements`). The account of each crew
member's pass keeps each with the end of the run that first earned it, unlocked as the run is
stored (docs/accounts.md); the browser keeps a cache of them (`escapelab.achievements`, by
mission), which the server fills with every account message. The won card shows them as brass
plates under its facts — title, line, the day first earned — the ones new to the account coming in
one after the other, 300 ms apart; under reduced motion they are simply there. The lobby counts
the mission's: „Erfolge 3/7". The plates praise nobody: they say what happened.

## Tagesschicht

One seed a day for a mission that offers it (`daily: true` in the mission; Blackout does): the
host's switch „Tagesschicht 31.10." beside the difficulty in the lobby, named by today (UTC; its
title says what it is), pins the room to the day's seed, so every crew that day plays the same
instance — spawns, sources, edgework, every station. The server decides the day: its clock at
each start, so a rematch after midnight UTC plays the next day's; it hands the reducer the day
and the day's seed with the start, and the core reads no clock.

The seed is an FNV-1a hash of a salt and the day, mixed through a finaliser
(`dailySeed(day, salt)`). The salt is the server's alone, so that nobody works a day's instance
out from its date: `DAILY_SALT` where it is set, else `packages/server/data/daily-salt`, made at
random on the first start, readable by the server alone and kept across restarts (git ignores
it). Two servers with different salts play different instances on the same day; a server
without one starts no run on the Tagesschicht. The start-up log says where the salt came from.

It needs no `ALLOW_SEED` (the server's own pinning stays dev-only) and passes over a tester's
pinned seed while it is on. A switch to a mission without one turns it off. The report says
`daily: true` and names the seed, for whoever holds the run log; the players never see it. The
Bestenliste ranks daily runs apart, by the UTC day they started on: `GET /stats/daily` (the last
14 days, the newest first), `GET /stats/:mission?run=…&daily=…` for a run's place among its
day's; `GET /stats` leaves them out. The Bestenliste page has a „Tagesschicht" tab with a chip
per day; the end screen of a daily run gives its place on its day.

## The picture of a run

„Bild speichern" under the won and the lost card draws the run on a 1200 × 630 canvas — the
size of a link's preview — and saves it as a PNG through the browser's download
(`escapelab-blackout-im-labor-2026-10-31.png`): the game's name and the day, the Tagesschicht
where it was one, the mission spaced out in capitals, what the run came to in large letters, the
time and the rank (for a run lost, the stations it got through), the crew by name behind a dot
of their colour, the Erfolge on brass, and the plant's name at the foot, all in the lab's type:
monospace, capitals spaced out.

## Danger sense

A drone in flight within five tiles that comes nearer — it flies at the player, or the player
walks into it, measured against the look 0.4 s before — ticks: the ping's recording, cut short
and pitched up, placed by the spatial API (`placeOf`: panned to its side, quieter with the
distance, muffled through a wall), 900 ms apart at five tiles and 220 ms right beside, higher the
nearer. The screen's edge glows red toward it through the marker system — a marker with a glow
instead of an arrow, on the screen's edge where the line toward the drone leaves it — as strong
as it is near. At every difficulty; a drone held still by its plate, or one flying off, is quiet.

## The Signalkette's last stage without colour

Every colour of the Signalkette carries a pattern — rot glatt, blau Punkte, grün Streifen, gelb
Ring — which the consoles draw over the sign and the legend's two „Muster" columns name beside the
colours. With the legend the pattern carries a rule as well: from stage `greyFrom` on (core
`puzzles/signal.ts`; left out, the last stage; 0, never; a positive stage only with the legend, as
the validation says) the display loses its colour. No view of the station names a colour then: the
sending console's and the audience's carry each sign as its form and its pattern alone, the
receiving console's, as in every stage, no sign at all. In a grey stage the legend's Muster columns
are the way back from a pattern to its colour, and so to the row to press: they, or Abb. 2, or the
textures the coloured stages showed over each colour, which tell the same; a player who cannot tell
the colours apart reads exactly what everyone else reads. With both Muster columns in the notepad
(Klemmbrett · Legende), either console finds its row by the pattern at once. The sending console
lights a third legend, ANZEIGE · FARBLOS, and draws the signs grey at 64 px, their patterns bold and
near black: every cell of a pattern 18 px or more, its ink 9.4:1 against the grey
(`SignalPanel.tsx`; the art bible's „Type and targets"). A fleeting stage stays fleeting, one grey
sign at a time; the receiving console's keys stay as they are. The printed Betrieb says from which
stage the display shows no colour and that the legend gives each pattern its colour, and the
workshop's note on the display's capacitor says from which stage it is colourless; Betrieb is kept
terse for it, every rule kept, so that the page stays within its 170 words. In Blackout
(`greyFrom` 4) the Frühschicht's third note in the margin says it too. The solver reads a grey
sign's colour back through the patterns the legend prints beside the colours, and the walkthrough
plays the last stage from the plan with grey signs and shoots it (signal-grey.png in the host's
window, signal-grey-phone-932.png on a large phone).

## The Funkfeuer's lamp and tone

At the Funkfeuer (`morse`) the operator's lamp spells the word in Morse on a loop, and each
blink sounds as a tone of its length, both on one schedule (docs/sound.md, The Funkfeuer's key):
a unit of 250 ms, short one, long three, one dark between the signals of a letter, five between
letters — wider than the standard three, so that the letters stand apart to the ear — and ten
before the repeat, with a short hiss of the carrier four units before the word's first signal.
The tone is a help, not the carrier of the word: the lamp keeps blinking with reduced motion,
with the sound off and before the browser lets the page sound, and the device's line names the
long pause and its hiss (`coach.ts`). The tone falls silent as the panel closes or the station
is solved. Nothing transcribes the dots and dashes on screen: reading them is the operator's
work, the word's frequency the partner's at the Frequenztabelle. The puzzle itself is the
core's, unchanged: the same sixteen words, the same pattern, the same penalty.

## The Serverraum's cabling diagram

The rack (console B) shows the Netzplan as a cabling diagram derived from `DEPENDS_ON`
(`serviceDiagram`): each service in the column of the longest chain of dependencies under it —
NETZ; DNS, DB; AUTH; MAIL, WEB — each column ordered so that no cable runs through a box, an
arrow from every dependency to the service that needs it, every box with its power LED as the
rack's unit shows it. Rules, not answers: the codes stay at the terminal. The Netzplan is the
plant's fixed topology, the same for every seed and every instance, so it may stand at a console;
the rules that vary with the instance stay with the sources. The printed page of the Serverraum
draws the same diagram, its LEDs dark.

## Typing at the Serverraum's terminal

The terminal (console A) is worked by typing, and its prompt holds the keyboard while it is up
(`puzzles/prompt.ts`, `ServersPanel.tsx`):

- **Focus.** The prompt takes the focus as the terminal opens and takes it back after every
  command and every key of the bezel — where keys and a mouse steer. Under a finger it waits to
  be touched, as the screen's own keyboard would cover the terminal; on a controller the D-pad
  moves the focus itself.
- **Stray keys.** While the terminal is up, every printable key typed on the keyboard goes to
  the prompt wherever the focus went — a click on the screen or a key of the bezel loses
  nothing — and no other listener hears it: not the world, not N for the notepad. Keys typed in
  the notepad stay there, a dialog over the terminal (settings, Einsatzinfo) keeps its own, a
  terminal stepped back from or solved takes none, and a controller's presses are no letters
  (`isTrusted`, as `input/device.ts` reads it).
- **Tab** completes the line's last word: the first to a command, the one after `start` or
  `restart` to a service, as far as every word it could still become agrees — `s` → `sta`,
  `star` → `start ` (a command that takes a service gets the blank), `start d` stays (DNS or DB),
  `start dn` → `start dns`. A line it cannot complete stays; Shift+Tab leaves the prompt.
- **Enter** sends, as ⏎ on the bezel does; **Esc** steps back as at every device.
- **Answers at the prompt.** A line the terminal cannot read gets „? Befehl unbekannt" under the
  prompt, which shakes; a command the server refuses gets its words there too („! Am Rack steht
  niemand."), besides the device's head.
- **Talking.** The talk key types at the prompt like any letter: while a prompt holds the keys
  the voice stands back (`hooks.ts` `claimKeys`, `voice/useVoice.ts` `talkKeyBusy`). The bezel's
  FUNK key talks while held by a mouse or a finger (with the microphone on), and L1 on a
  controller talks straight to the voice, sending no key (`input/padRuntime.ts` `onPadTalk`).
  The Einsatzinfo's controls say „Am Terminal: Funk per Maus/Pad".
- **The notepad.** N types at the prompt like any letter too. The bezel's „Notieren" brings the
  pad up beside the terminal with the table taken down fresh; a controller's X and the
  chassis' tab on a touch screen bring it up as at every device, and Esc, N and E again do it
  from the world.

`client/test/terminal.test.tsx` holds each of these; the walkthrough types Blackout's first
command as a player would — a click on the screen first, then letters and Tab — and shoots the
line half typed (terminal-typing.png).

## The Zugangskontrolle

A login with two factors under a running clock (`access`, backlog I-1), after Quadrilateral
Cowboy's terminal, Among Us's ID code read and typed, and Lethal Company's terminal as the second
player's instrument. It is the west wing of the Abriegelung (above) — its place in Blackout
follows the playtest (N-6) —; it ships with its probe mission, `tools/fixtures/access-probe.json` („Zugangsprobe": the terminal in
the Leitstand, the token device in the Wache, the list on a clipboard by the terminal).

- **Console A, the terminal**, is of the Serverraum's make — its screen, prompt, keys and FUNK
  key, typed as above. It names the doors it asks for (`doors`, 1–3) with their state — asked
  for, standing open with its seconds, released —, the open session, the accounts a lock holds
  and its log, and takes `login <konto>`, the token that login asks for (six digits, the blank
  the device groups them by allowed), `status` and `freigeben <tür>`. Tab completes a command
  and, after `freigeben`, a door it asks for — never an account: the terminal names none. While
  the prompt asks for a token it reads „TOKEN <konto> ›", a numeric pad takes the door keys'
  place on the bezel, and a phone's keyboard comes up numeric.
- **Console B, the token device**, is bound to one account of the run's list each period
  (`tokenSec`, 30 s), turning through the list's three accounts in an order of its own, and shows
  that account, its token in two groups of three and a bar that drains to the period's end on
  the server's clock — blinking, the seconds inverted and a tick each, in the last five. The
  token is a pure function of the run's seed, the account and the period (`tokenOf`, no TOTP
  library); the periods count from the moment the station came on, and the room ticks it at each
  period's end (`dueAt`), the module harness as well.
- **The source** holds the whole lookup, dealt anew every run: the list of three accounts, each
  with its role (one of the four roles stays unheld) and the two doors that role may release —
  no door to two —, shown under the rules once the station is on, as the maze's walls are, with
  „Notieren" beside it („Benutzerliste · Konten" on the probe's clipboard), so that a crew of two
  can carry it to the consoles. The printed page names no role's doors; which account a door
  needs is only decidable at the list. The device never opens on the account the terminal's
  first door needs, so a crew that logs in whatever it shows first, without the list, takes an
  alarm at that door in every run; it brings that account second or third at even odds, so a crew
  that waits for a later turn instead takes one in about half the runs.
- **The rules.** A login opens a session only with its account's token of the period it arrives
  in; the session stays open until the next login. A wrong token is a Fehlquittierung, an alarm;
  the third in a row for an account locks it for `lockSec` (45 s) on the station's clock, as the
  periods run — the alarms' time off the mission clock takes none off the lock —, the prompt
  closing. A token of the period just gone — typed as the bar ran out — is turned back without an
  alarm, the log saying the period changed. A session releases each door of its role once, the
  door standing open for `openSec` (5 s; whoever passes through is fiction, not a rule); a
  release the list does not give its role is an alarm as well, the terminal saying no more than
  „Keine Berechtigung für diese Tür". `status` names the session as typed and the doors still
  asked for, never what a session may release. Solved once every door the terminal asked for is
  released.
- **Alone at the terminal.** A command counts as at every station, whoever else stands where:
  one at the terminal alone types, though only the token device shows the tokens.

`core/test/access.test.ts` holds the token (pure and exact to the period), the instance, the views
by presence (the terminal's also with a session open and after a release), every rule, `status`,
the list's need (over 200 seeds a crew without it takes an alarm, the solver none; over 600 the
first door's account comes second and third about equally often), the lock, a command typed
alone and the room's tick through the reducer, the solver over 200 seeds in five variants, and the
probe with its pinned plan (`tools/fixtures/access-plan.json`, made by
`core/test/accessPlan.ts`); `client/test/access.test.tsx` the prompt, the keys, both devices,
the list, the sounds and the type and targets at both consoles on three screens. The
walkthrough drills the probe in a Systemcheck run, as it does the Serverraum's (group `access`;
`SHOTS_SKIP=access` leaves it out, and Blackout's run logs it as left out): the list
(access-list.png), both devices (access-terminal.png, access-token.png), the terminal on a large
phone held sideways (access-phone-932.png), then each door of the plan, the token read off the
device.

## The Anlaufsteuerung

A start script, a pulse through the floor and a breaker in time (`startup`, backlog I-3), after
the light-beam rooms of Portal 2's co-op and We Were Here — one side routes, the other sees where
it lands — and Quadrilateral Cowboy's typed line that makes the world move. Blackout
has it as its second station, the emergency generator's start (Walking Blackout's lab, above);
its probe mission is `tools/fixtures/startup-probe.json`
(„Anlaufprobe": a console in each of two rooms, the duct between them under the wall, the
Betriebsbuch in the west room), and its bay in the Übungshalle.

- **Both consoles are the same device**: a terminal of the Serverraum's make — its screen,
  prompt, keys and FUNK key, typed as above — beside a Schaltfeld of four feeders (Abgänge), each
  two control lamps over a breaker, and an LED ladder with a step a second (`travelSec` +
  `windowSec`), its top `windowSec` steps marked. The stages (`stages`, 2–3) alternate the sides:
  in the odd ones console A's terminal runs the script and console B's Schaltfeld takes the
  pulse, in the even ones the other way round. At a console the live part fills the device; the
  idle one is a plate's line over it that shows nothing of the instance and says where the stage
  runs („TERMINAL B · IN RUHE · SKRIPT AN PULT A", „SCHALTFELD A · IN RUHE · AUFGESCHALTET: B"),
  so that in stage 2 nobody waits at the wrong half; the live Schaltfeld's plate reads
  „SCHALTFELD B · AUFGESCHALTET" in amber, its breakers closed in earlier stages standing closed.
  A status strip over all, headed by the make (ANLAUFSTEUERUNG AS-86), says the stage and what
  the last pulse came to in the device's words. The ladder's marked steps carry a bracket and
  FENSTER over them, as the book draws them.
- **The guide.** Under the status strip one bright line says in plain words what this console
  does next (`guideOf`), since a first crew could not tell it from the script, the lamps and the
  ladder. At the terminal: where the open gap's number comes from and which keys take it
  („Betriebsbuch, Tabelle 2: Leuchtbild „Kühlkreis". Pult B fragen, welcher Abgang es zeigt —
  Nummer bei ABGANG wählen."), then „START drücken, dann Pult B ansagen: Schalter 2 umlegen,
  sobald die Leiter im FENSTER steht."; that the other console is unmanned; after a refused
  start, to have the lamps called out again, until a value changes. At the Schaltfeld: to call
  the lamps out, feeder by feeder, to wait while the pulse comes, and — the line whole in amber —
  „JETZT den Schalter umlegen, den Pult A genannt hat."; it never names the breaker, which the
  terminal alone knows. What the last pulse came to stands before the step („Zu früh geschaltet:
  Impuls verworfen."). It gives rules of use and no answer: which feeder shows which picture
  stays with the lamps and the book. The audience has none. On a phone held sideways it carries
  the stage and the status strip gives way to it.
- **The script** (`zeige` lists the stage and its open gaps in the log) names the load the stage
  starts — Netzeinspeisung, Notstromschiene, Kühlkreis, Lüftung, Beleuchtung, one of its own each
  stage — and has the gap `abgang`, from stage 2 on also `sperre`. Its comments are the hints:
  „Kühlkreis: Leuchtbild in Tabelle 2, Betriebsbuch", „gestört: rote Leuchte an Schaltfeld A",
  „Schalter im Fenster der Leiter". `setze <lücke> <wert>` (or the script's own `abgang = 2`) sets a
  gap — the value then stands bracketed and underlined, `abgang = [2]`, told from the script's own
  text —, `start` runs the script; Tab completes a command and, after `setze`, a gap of the script.
  The keys beside the glass do the same with one press each: a row of the feeders' numbers under
  each gap's name, the number a gap holds standing lit, and START, held back while a gap is open;
  all of them rest while a pulse is on its way. Every comment stands on a line of its own over the
  line it explains — a comment wraps, a command or a gap keeps its row —; the log shows its last
  three entries whole (a phone held sideways its newest; the prompt and its hint are left out there,
  the keys doing all of it), and a refused start stays in the status strip until the next `start`;
  the device stands whole at 1280 × 720 and on a phone held sideways. The script loads with a log
  line naming the three commands. `npm` and whatever follows it the terminal answers itself, without
  a fault: „? npm: unbekannter Befehl — AS-86, Baujahr 1986". Once `zeige` has answered last, the
  line under the prompt names the typed steps the stage still takes: „Eingabe: setze abgang <nr> ·
  start".
- **The facts and the rule lie apart.** The lamps burn only at the other console's Schaltfeld:
  three feeders show the pictures of three loads, the fourth red over dark, faulty. Which picture
  a load has stands only in the book's Tabelle 2 (grün over dunkel the Netzeinspeisung, gelb over
  dunkel the Notstromschiene, gelb over gelb the Kühlkreis, grün over gelb the Lüftung, dunkel
  over gelb the Beleuchtung, rot over dunkel gestört) — four of the five carry yellow, so one
  lamp never decides. One lookup a stage; a crew that sets the first feeder that is not red takes
  an alarm in most runs. Every lens has its colour's word engraved under it.
- **The pulse.** `start` needs every gap set and somebody else at the other console's Schaltfeld
  („Am Schaltfeld der Gegenseite steht niemand."); with a value that does not fit the Schaltfeld
  it is a Fehlquittierung, the values staying — the log says a value does not fit, never which —;
  the same refused values started again are turned away without another alarm („Werte
  unverändert: …"). Otherwise the pulse goes off: the terminal says
  „IMPULS UNTERWEGS" and counts nothing down; the other console's ladder fills a step a second,
  the pulse's hum rising with it, and after `travelSec` (6 s) it stands `windowSec` (3 s) on the
  marked steps, on the server's clock (`dueAt`: the arrival, then the end and its grace). The
  breaker of the feeder the script named has to close then: the stage runs up, the breaker
  latching home with the relay's clack. The ladder goes dark at the window's end on every screen,
  and the server still takes the right breaker for `PULSE_GRACE_MS` (500 ms) after it — half a
  round trip's slack for a press made while the window still showed. A moment early the ladder
  drops the pulse („Impuls verworfen"), late it dies („Impuls verfallen"), neither an alarm; any other breaker kills it with one. Either way the
  script has to be started again. Solved after the last stage.
- **The duct in the world** (`map.conduits[]`: `{ puzzleId, tiles: [[x, y], …] }`) runs from
  beside one console to beside the other, tile by orthogonal tile, under floor, walls and doors —
  the validation turns away another module's puzzle, a second duct for a station, a gap, a tile
  twice, a tile over the void and an end beside no console, and wants one at every
  Anlaufsteuerung — its messages say what to lay or move in the mission file, as the editor has
  no tool for ducts. It is baked with the floor, a dark
  channel with a steel grating. While a pulse runs, its light travels along it at the pulse's
  speed, a quarter tile at a step, toward the console taking it, then waits at the far end; every
  view of the map carries the pulse's times (`conduitsOnMap`) and the client works the spot out
  from them on the server's clock (`world/conduits.ts` `pulseSpot`), an amber light of the frame
  (`sourcesOf`) that shows where light falls on its tile now, or its room is lit, and never
  under a wall or a shut door: the pulse leaving one room is seen there, its arrival in the
  other. The times reach every player, as a door's state does: the light is the world's, the
  typing side started the pulse and could count the seconds anyway, and nothing of the instance
  is in them. The editor keeps the ducts a file brings and follows a
  rename; it has no tool to draw one yet.

`core/test/startup.test.ts` holds the deal, the script, the views by presence, every refusal, the
window to the millisecond (the breaker a millisecond early drops the pulse, the window's first
and last millisecond run the stage up, its end lets the pulse die), the needs-two rule, the
solver over 200 seeds in four variants, the crew without the book (an alarm in more than 60 % of
200 seeds) and the probe with its pinned plan (`tools/fixtures/startup-plan.json`, made by
`core/test/startupPlan.ts`); `core/test/conduits.test.ts` the ducts' validation and the pulse in
the map's views through the reducer; `client/test/startup.test.tsx` the prompt, the ladder, both
consoles, the status strip, the sounds and the type and targets on three screens;
`client/test/conduits.test.ts` the duct's tiles, its bake, the pulse's spot and its light. The
walkthrough drills the probe in a Systemcheck run (group `startup`; `SHOTS_SKIP=startup` leaves
it out, and Blackout's run logs it as left out): the terminal (startup-terminal.png), the
terminal on a large phone held sideways (startup-phone-932.png), the pulse in the duct from the
audience (startup-duct.png) and the Schaltfeld with the pulse on its marked steps
(startup-ladder.png), then both stages to the solve. Blackout's own walkthrough plays its
Anlaufsteuerung as `tools/fixtures/blackout-plan.json` pins it: the host's terminal with the
first value typed (anlauf-terminal.png), the pulse in the duct under the Flur's west end from
the audience (anlauf-duct.png), the guest's Schaltfeld with the pulse on its marked steps
(anlauf-ladder.png). A terminal worked by keys takes N as a letter, so the host's notepad
beside a device (device-notepad.png) is taken at the Sperrpult instead.

## The Paketfilter

Two halves in motion at once (`firewall`, backlog I-2, study rank 9): packets come down, one
person can drop them, only the other can tell which are hostile — and says so by marking them,
not by calling them out. After Operation: Tango's agent and hacker, Hacknet's and Uplink's
traces, and Among Us's short tactile tasks; a design of the lab's own — five lines and a gate,
plain points and header cards, no arcade formation, sprite or sound. Soft real time: slow
packets, whole lines, generous windows; the talk and the marks decide, not reflexes. Blackout has it as the Serverraum's gate, its third station, one wave of seven packets whose
solve opens the Serverschott (Walking Blackout's lab, above); its probe is `tools/fixtures/firewall-probe.json`
(„Filterprobe": the Sperrpult in the Leitstand, the Analysepult in the Wache, the policy in a
binder, the Laborkennung between them, a relay emergency 70 s after the start and every 60 s
after), and with its bay in the Übungshalle.

- **Console A, the Sperrpult**, a scope of five lines numbered from the left, running down into the
  Kern. The packets come down them as plain points — no header anywhere at this console —, a packet
  marked at console B wearing a ring and a tick (never the colour alone). A gate stands under one
  line: a tap on a line sets it there, ◀ ▶, ← → or the keys that walk left and right (A D unless
  rebound) step it; SPERREN trips it, and the server drops the lowest packet on that line at its own
  moment. FREIGABE starts a waiting wave — never while the Analysepult stands empty, nor in the
  second after a fault, when space may still be a late trip's —; space or enter press whichever of
  the two the wave stands for. The gate is the console's own; only the trip goes to the server, with
  its line. The lines' numbers stand over the lines, where no packet covers them.
- **Console B, the Analysepult**, the same scope with the same packets at the same places, each as a
  card of its header in two lines — the Quelle over port and protocol, „67/UDP", 14 px at least, two
  lines of its type high, 44 px at least, at every text size the settings offer —, a marked card
  wearing a ring inside its edge and a tick after the protocol, so that the mark takes nothing of
  the header's room: the widest header a wave can deal (core `widestHeader`, a Quelle of ten
  figures, a port of four) stands whole on every card, marked or not, on every screen and at
  every text size. A tap on a card, or a cursor stepped with ← → and space or
  enter, sets or takes back its mark; the cursor's dashed outline lies inside the card. It drops
  nothing.
- **A phone held upright** (a window taller than wide, up to 720 px across; proven from 360 × 640 to
  430 × 932) keeps the five lines side by side, 58 px each at 360: a card breaks each of its two
  lines in two — the Quelle's network, the rest of it, the port, the protocol, „141.7" over „.9.98"
  over „3389" over „TCP", five figures a line at most and nothing left out —, wears its mark inside
  its own edge and its tick beside the protocol, and a line is never narrower than five figures of
  the card's type in the widest face its stack resolves to (SF Mono, 0.618 em a figure). The scope
  takes the height the window leaves, a notch and a home bar counted out — 194 px at 640, 340 at 844
  and above, never less than 8/3 of a card, so that two cards of a line stay clear at every text
  size —, the Sperrpult's 130 to 340 px over its keys in two rows under a thumb: ◀ SPERREN ▶, then
  FREIGABE, the lamp and the talk key. The status line keeps three rows, so that the scope stands
  where it stood whatever the device says, and the head leaves out the line that says what the
  console does; a window under 700 px high has a slimmer bezel besides, and stands whole at 360 ×
  640 with the largest text as well.
- **The audience's panel** is a narrow column on every screen — 380 px beside the world, a third of
  the window at least, 317 px on a large phone held sideways; under the world in a window up to 900
  px — and sets its cards in four lines everywhere: its device is a window there, hardly a bezel,
  reaching into the panel's sides, so that the five lines stand in their scope and the widest header
  whole at every text size. On a phone that strip of panels is 113 to 227 px high (68 px held
  sideways at 844 × 390) and scrolls: the scope, 262 to 304 px, never stands whole in it.
- **The source** is the module's printed page, the Sicherheitsrichtlinie: three networks (Labornetz
  10.4.x.x, Wartungsnetz 10.9.x.x, everything else Fremdnetz) and six numbered rules, the first that
  fits deciding — the Wartungsnetz passes, ports 23 and 3389 are dropped, the Labornetz over TCP
  passes, a port ending on the Laborkennung's last digit is dropped, UDP to 53 or 67 passes, any
  other UDP is dropped — and the Grundregel: anything else passes. The same for every seed and
  state, printable; the headers stand only at console B, what they mean only in the policy. `rules`
  (3–6, default 4) says how many of the six an instance's packets are decided by, always in one
  order: the four simplest first — 1, 2, 3 and 6 —, then 5, the name service's exception, and last
  4, the Laborkennung's digit. A first run at the default reads the whole page but meets no packet
  that turns on the sign or on a port pair; that reading load, six rules first-match against packets
  falling for 14 s, is the lab's heaviest. Every wave carries a decoy — a packet a rule in play
  further down would drop, which only the order lets through: within rules 1, 2, 3 and 6 only a
  Wartungsnetz packet can be one, caught further down by rule 2 in one wave and rule 6 in the next
  (a Labornetz decoy would need rule 4). Every wave also carries a trap, one of four the simplest
  rules set, in an order the seed draws, so that one wave's differs from the next: the Labornetz
  over TCP on a port that looks like trouble (rule 3 passes it), the Labornetz over UDP (rule 6
  drops it, friendly as it looks), the Wartungsnetz on port 23 or 3389 (rule 1 passes it before rule
  2) and the Labornetz over TCP on 23 or 3389 (rule 2 drops it before rule 3); a crew that learned
  only „the Wartungsnetz passes, the rest of UDP drops" takes an alarm in most seeds. The default's
  three waves take about two minutes on the clock (118 s median over 200 seeds for the solver,
  98–126 s), the moves never shortening a wave.
- **A wave** is `packets` packets (5–9, default 7), two or three of them hostile, coming on one
  after another a quarter of a fall apart, each on a line nothing came onto for 0.6 of a fall —
  so that two cards of a line never overlap on the smallest scope, a phone's 130 px —, and each
  `fallSec` seconds (8–20, default 14) from the top into the Kern, the first 4 s after the wave
  starts. The first wave waits for the Freigabe („Bereit · Welle 1 starten"), so a crew reads the
  policy before anything falls; after a clean wave the next follows on its own. Positions are a
  pure function of the wave's start and the server's clock; the room ticks the station as a
  packet comes on and as a hostile one would reach the Kern. A wave is clean once every hostile
  packet was dropped and every other reached the Kern; `waves` (1–4, default 3) clean waves solve
  the station, the last on the clock as its last packet goes through.
- **Faults.** A packet dropped that the policy lets through, and a hostile one reaching the Kern,
  are a Fehlquittierung, an alarm — one reaching the Kern is charged to nobody, and the banner
  calls it „Angriff im Kern", not a Fehlversuch. A wave costs one alarm at most: the fault calls
  it off, and the fresh wave waits for the Freigabe, so a crew standing still loses one alarm at
  most, ever (a property test from any moment over ten minutes). A trip that hits nothing is no
  fault. A console draws the packets from its own reading of the server's clock, so a trip lands
  half a round trip after what was seen: for 300 ms after a marked packet reaches the Kern line a
  trip still takes it (`TRIP_GRACE_MS`), and only then is the Kern's fault judged. The grace is
  for a mark's honest late trip and nothing else: an unmarked packet is in the Kern once through,
  so a Sperrpult alone that trips in the grace learns nothing of the policy (a property test: in
  100 seeds × 3 waves not one packet dropped). A move the clock overtook — the station
  solved, or an alarm raised, by the move's moment — counts for nothing and is refused by none.
- **Needs two.** A wave runs only while both consoles are manned, and holds — the packets frozen
  where they stand, the Sperrpult's points dimmed, the Analysepult's cards as readable as ever
  (marks go on during a hold), HALT over the lines' numbers, never across a card — while one stands
  empty or the run stands still; the status line says „Analysepult unbesetzt · Pakete halten" (or
  the Sperrpult; „Pakete halten" alone while the run stands still, never that the viewer's own
  console is empty), and a trip refused then „Am Analysepult steht niemand.", as the other
  two-console modules word it. The partner LED names who stands at the other console. A crew of
  three has its third read the policy at the source while B marks; with two, B walks to the policy —
  the wave holds meanwhile, which is the intended way to read — and may take the rules into the
  notepad with the Notieren beside them.

The module is the first whose station runs on the clock and on its consoles' presence: its
`elapse` (core `puzzles/module.ts`) brings the station to the moment of every action — before a
move, so that a trip meets the packets where the server's clock has them, and after every
action, so that a change of presence, a pause for the server's maintenance or the switch-on holds
or frees the wave at once (`actions.ts` `clocked`) — only for the armed station, and for no
module without one. A crew that stands still is woken all the same: the module's `dueAt` names
the next packet coming on, the next attack reaching the Kern or the wave's clean end, and the
room arms one timer for it after every dispatch (`puzzle-tick`, as for a sync press running
out), none while paused and none once solved. An alarm the clock runs into is charged to
nobody, a solve on the clock advances the run. A snapshot holds a wave in flight at its
moment, as a pause does; after a restore it goes on from there once both consoles are manned
again (`server/test/firewallRoom.test.ts`). The solver reads the moment the crew looks
(`SolveAid.at`). Sounds (docs/sound.md): the gate's step, the trip's thunk, a pop for a packet
taken out, a blip as one reaches the Kern, a chime for a clean wave; the fault's klaxon and the
solve's chord are the kit's.

`core/test/firewall.test.ts` holds the policy's first-match rule, the waves (two or three hostile
by the policy, a decoy in each, the rules exercised, 0.6 of a fall apart on a line), the clock on a
fake clock with a second's slack at the boundaries, what a trip hits, the one-alarm-per-wave cap,
the hold while a console stands empty or the server is down, the views (no header at A, no
packet still to come and no hostility anywhere), the reducer's tick and the probe with its plan
(`tools/fixtures/firewall-plan.json`, made by `core/test/firewallPlan.ts`); `modules.test.ts` the
solver alarm-free over 200 seeds, and crews marking every packet, none, or every reason to drop in
no order each taking an alarm in all of them; `client/test/firewall.test.tsx` both devices, the
scope's clock and status line, reduced motion, the sounds, and the type and targets on phones
held sideways at 844 and 932 and upright at 360, 390 and 430, and that two cards of a line never
overlap there, five lines stand side by side in the window and a card breaks into four lines
upright only, the audience's everywhere, and that the widest header fits its card — marked and
unmarked, on the laptops, the phones sideways and upright, at every text size (a test that reads
the scope's width at each screen as the drill measures it);
`client/test/firewallWiring.test.tsx` presses every control through the components.
`server/test/firewallRoom.test.ts` lets an idle crew meet the Kern alarm on the room's own timer.
The walkthrough drills the probe in a Systemcheck run (group `firewall`; `SHOTS_SKIP=firewall`
leaves it out, Blackout's run logs it as left out), following the pages, never the plan's
seconds: FREIGABE where a wave waits, a mark on every packet the plan says the policy drops — in
any wave the run may deal, a called-off one included —, a trip under every ring
(firewall-policy.png, firewall-phone-932.png, firewall-headers.png, firewall-gate.png), and once
mid-wave the Sperrpult's player walks off: the held Analysepult, every card drawn whole
(firewall-held.png). Held so, the Analysepult and the page of a third who watches are turned
upright, 430 × 932 and 360 × 640 — the device whole, nothing scrolling, every key and card 44 px,
five lines in the window, no header cut, and a card of the fifth line tapped on the smallest takes
its mark (firewall-phone-upright-b.png, firewall-phone-upright-audience.png); then the
Analysepult's player walks off in turn and the Sperrpult stands upright the same way, the marked
point ringed and ticked on its line (firewall-phone-upright-a.png). The marked card is held to the
phones sideways and the laptop as well, no line of any card wider than its box
(firewall-marked-844.png, firewall-marked.png), and the audience's panel at laptop size.
Blackout's own walkthrough follows its Paketfilter the same way, the guest's phone held upright
at the Analysepult (filter-headers.png, filter-gate.png, filter-held.png), and shoots the
Serverschott as the solve opens it (schott-open.png).

## An emergency and the open station

An emergency (Notfall) interrupts whatever the crew does, but it no longer throws the open
station away: a crew keeps what it has earned there (backlog N-7; Among Us sets no task back for
a sabotage either). While the emergency runs the station **rests** (`GameState.resting`, core
`actions.ts` `startSabotage`): it is off every view — no panel, nothing of its instance for
anybody, the audience included —, takes no input („Gerade ist keine Station in Betrieb.") and no
switch-on („Gesperrt, bis der Notfall behoben ist."), and its clock stands still: the room arms
no tick for it (`puzzleDueAt`). The map says of its consoles that it rests (`resting` on the
station's spots): the prompt there reads „Ruht, bis der Notfall behoben ist" and E does nothing,
and the goal line names it — „Paketfilter ruht — Stand gehalten". The cover a working station
gives against the drones is off meanwhile, as it always was in an emergency.

As the emergency ends — cleared or run out — the station is back on its consoles at once, with
no second switch-on (E opens its panel), through its module's optional `resume(def, state, at)`
(`puzzles/module.ts`; left out, the state comes back as it was). What was done is done; what was
under way on a clock is called off without an alarm, a fault or a solve:

| Module | Kept | Called off |
| --- | --- | --- |
| Paketfilter | the clean waves | the wave in the air: a fresh one waits for FREIGABE, no report |
| Anlaufsteuerung | stages run up, the script's filled gaps | the pulse: „Impuls verfallen", the script starts again |
| Zugangskontrolle | doors released, the session, a login asked for, the misses | nothing — the token device stands at the period of the moment, a lock that ran out meanwhile is lifted |
| Synchrontaster, Hebel | every press where none runs out | presses in their window, nobody told „verfallen" |
| Knopf | its face and strip | a held button springs back |
| every other module | its whole state: stages, switches, wires, the dial, the maze's place | nothing: it holds no moment |

A module with a clock (`dueAt`, `elapse`) has to have a `resume`: `core/test/resume.test.ts`
walks the registry, plays every module to its solve through two rests on 100 seeds, and holds
each module to its row; `rest.test.ts` and the server's `restRoom.test.ts` play the Paketfilter
and the Anlaufsteuerung through an emergency in the reducer and in a room on its timers; the
smoke lets an emergency fall into the second wave of an open Paketfilter over real sockets, in a
scratch mission of its own (`smoke.ts` `restProbe`, „Ruheprobe", about a minute); the
walkthrough's Paketfilter drill in a Systemcheck run times the probe's emergency into its second
wave — where it would fall more than 12 s into it, the Sperrpult's player steps off, the wave
holds, and steps back on two seconds before it — and shoots the goal line resting (rest-goal.png)
and the Sperrpult back with its clean wave, waiting, no alarm counted (rest-kept.png): about 8 s
more for the drill (98 to 101 s in local runs, 90 to 101 s on main; 8 s against main's cloud
run).
Blackout's own emergencies come 86 to 100 s from its Signalkette, so the drill is where the
harness sets the schedule. A
snapshot taken in an emergency carries the resting station; one of a build before has none and
restores as it did. Pools, free order and the Tagesschicht need nothing of their own: the
resting station is the one up (`currentPuzzleIndex`) — the one drawn at a Wechselplatz, the one
picked in free order, whose pick stands through the emergency — and a seed changes nothing in it.
Two things the rule does not do: a hostile packet that reached the Kern between the room's last
tick and the emergency's start goes with its wave uncharged, and the Zugangskontrolle's locks
run on the wall clock through the emergency rather than standing still.

## Captures in the notepad

„Notieren" — at a source's rules list or table, on the slip with the last shift's notes at a
source, on the terminal's bezel, under a note of the last shift pinned up — and the notepad's
„Laborkennung übernehmen" take down a capture: a
one-line head naming the place and the part of it, and at most eleven lines under it, holding
the data a player needs there and nothing else (`noting.ts`). The place is the source by its
label („Klemmbrett", „Handbuch", „Spind", „Aktenschrank"), the terminal, the sign („Schild") or
the note's slip („Zettel"); the part is the section's heading — among several blocks in one
section a table by its first column, a list as „Regeln" — or what the place holds.

| Template | Set as | In Blackout (seed 5) |
| --- | --- | --- |
| Table | its columns aligned under their names, two blanks apart (one where two would run wider than the pad), never wrapped | Klemmbrett · Legende (Zeile · Pult A · Muster · Pult B · Muster: each console's pattern beside its colour, so that a grey sign's pattern gives either console its row at once), Spind · Netzplan, Terminal · Dienste (Dienst · Status · Strom · Braucht) |
| More pairs than lines | two pairs a line, the first half down the left | Aktenschrank · Frequenztabelle: 16 words in 8 lines |
| Morsetafel | only the letters the Frequenztabelle's words are told apart by (their first three) — 18 of 26 — two a line | Aktenschrank · Morsetafel: 9 lines |
| Long table of pairs of rows | a pair of rows a line, alike but for a yes-or-no column | the Kippschalterbank's Stellungstabelle (Stern nein · Stern ja) |
| Table wider than 38 characters (what the pad holds aligned on a phone) | a row a line, its cells parted by „ · ", wrapped | Spind · Code, Spind · Befehl am Terminal |
| Rules list | numbered as printed | Handbuch · Schnittfolge, Spind · Regeln |
| Laborkennung | one line: serial · control lamps · cells | Schild · Laborkennung: „UZKM9-8 · CAR aus, SIG an, NSA aus · 4 Notstromzellen" |
| Notes of the last shift | as written, one a line; a pinned note under the room it hangs in | Klemmbrett · Notizen der letzten Schicht, Zettel · Flur |

The notepad keeps the player's own writing at the top and the captures under it, newest at the
bottom (`notes.ts`), each one editable; one wiped is gone once the pen leaves it. A capture of
the same place and part replaces the first: it moves to the bottom with „aktualisiert" beside its
head, and the control says „Aktualisiert" instead of „Notiert". The pad is kept per room and
player (`escapelab-notes:<ROOM>:<player>`, JSON); a pad kept before captures were kept apart
reads as the player's writing. The walkthrough takes the last shift's note it asked for down
from the slip as well (hint-noted), word for word.
`client/test/captures.test.ts` runs every template on Blackout's real rules and on what seed 5
deals (`tools/fixtures/blackout-plan.json`), and holds every capture of every mission to twelve
lines with its head.

## Verbindung und Wiedereintritt

A run binds whoever plays it, as a match does in Dota 2: they can come back at any time and
leave it only by saying so. Every browser profile holds a crew pass, the Dienstausweis: an id and
a secret minted once and kept in `localStorage` (`escapelab-pass`) with the name last played
under. Every seat is bound to the pass that sat down on it — the server keeps the pass's id and a
SHA-256 of its secret, never the secret — and any socket that shows the pass has the seat back
(`resume {code, pass}`), from any tab or window of that browser. A tab keeps only the room's
code (`sessionStorage`) and whether it just watches, so a reload or a new socket is back in the
run, or back in its audience (`spectate`), at once.

**The seat follows the account.** Once the server has found the pass's account — as it sits down,
comes back or signs in — the seat is bound to the account as well, as in Dota 2: every device
signed into it (docs/accounts.md, „Sign in") sees the run's card on its join screen, and its
„Zurück zum Einsatz" takes the seat back without the crew's yes, its own pass bound to it from
then on. While the seat still plays on its line it is refused („Dieser Platz spielt gerade auf
einem anderen Gerät.") — the device that has it leaves first, „Zum Hauptmenü" say — and the pass
that held it hears, when it comes back, that the seat went to another device. A device signed
out of a run (Abmelden, a switch of accounts, or a new Kennwort set on another device of the
account) loses the seat's line as a drop: the seat waits for its account, the device starts as a
guest with no card. The room's sealed snapshot carries the binding, so a server that takes the
room up again hands the seat to the account's device too.

**Bound to the run.** While the pass sits in a run that is on, running or standing still for the
server's maintenance — or a seat of its account does, on another device — the join screen opens on
the run's card instead of the form (`whereami`, asked as the screen comes up): the mission, the
room's code, the crew and the clock as the server last showed it — counting down as the run goes
on, whoever is away; standing where it was while the maintenance stands the run still
(„WARTUNG"), or nobody of the crew is on the line („WARTUNG · NIEMAND AUF DER LEITUNG") — with
„Zurück zum Einsatz" and „Einsatz aufgeben" (a second press within 4 s confirms it). Opening or
joining another room is refused, naming the run. A seat in a lobby shows its card too, and „Raum
verlassen" leaves it as before; a finished run binds nobody.

**The line that drops.** A line that drops stops nothing: the clock, the patrols, the emergencies
and the escape run on, as in Overcooked 2 and Among Us, and as Deep Rock Galactic keeps its
mission running with the seat open. (Until 2026-11-14 a drop stood the run still for everybody, as
Dota 2 pauses a match; Uros asked for the run to go on.) The seat stays bound, and whoever comes
back plays on at once, in the run as it stands. Meanwhile their avatar stands where it stood and
holds what it held — a plate stays down under it, and on the open hatch it counts as out —, the
patrols do not see it, so the crew is not punished for a body that cannot move, and its console
counts as unmanned: a station with two consoles still takes two of the crew on the line, and an
emergency at the relay is rolled without the consoles of whoever is away — anew, once, at its
first tick after a line has been down 5 s while one runs, and again as they are back; a page
loaded anew is back sooner and rolls nothing, its console and every clock as they were. With
fewer than two of the crew on the line, where no console is worked anyway, it keeps one for each
of the crew the run counts; the server's maintenance stands it still as it is. Mission
control says it on the air once — „Bens Leitung ist weg.", for the main menu „Ben hat sich
abgemeldet." — and the crew strip greys Ben, his time away counting up („getrennt · 0:12", „im
Hauptmenü · 0:12"); no card stands over the world. The stations the whole crew presses, the hatch
and the escape count Ben as ever and wait for him as for somebody slow, until the crew goes on
without him: 60 s into the run's first drop, and 20 s into every later one, the bar over the world
offers everybody still on the line „Ohne Ben weiter" (Overcooked 2: the crew chooses between
waiting and going on). One press waives Ben: the stations the whole crew presses, the hatch and
the escape count the crew without him; a station with two consoles still takes two. With one
member left on the line the way on is never offered; after the same wait the bar offers „Einsatz
abbrechen" instead, which ends the run lost (`lost:abandoned`, „EINSATZ ABGEBROCHEN"). A waived
member who comes back counts again at once, and the others read „Ben ist zurück"; one not waived
simply plays on. A drop alone ends no run.

**The whole crew off the line.** With nobody of the crew on the line there is nobody to run the
run for: from the moment the last line drops it holds as for the server's maintenance (`wartung`)
— the clock, the patrols and the emergencies stand still — and goes on as soon as the first of
the crew is back, every deadline moved on by the hold; whoever is still away stays away as after
their drop. The run's card on the main menu says „WARTUNG · NIEMAND AUF DER LEITUNG", the
audience's banner „Wartung — niemand auf der Leitung"; nobody on the line sees a card, since the
first back finds the run going on. The room still closes once it has stood empty 10 minutes,
held or not, and a seat given up meanwhile leaves the hold as it is.

**Giving the run up.** „Einsatz aufgeben", on the run's card or on the card of a line lost, gives
the seat up for good: what they carried goes down where they stood (on their start where the
server never had them), a plate they held lets go, and the pass is free again. Below the
mission's least crew (`players.min`) the run ends lost for everyone, its end card naming who
left („Ben hat den Einsatz verlassen."), and the rematch works as ever — decided before an
emergency at the relay is rolled anew for whoever is left. Otherwise the run goes on — at once
where the server's maintenance stood it still for them alone; but with fewer than the least crew
left on the line it counts again whoever it went on without, their wait starting anew (20 s), and
the one left alone may call it off once that is over.

**Taking a seat over.** As in Jackbox, a new device joins a running room by its code and the exact
name of a seat whose line is down — but the crew lets it in, since the room list shows every running
room's crew to anybody. The ask waits up to 30 s while every member on the line reads „Ben meldet
sich von einem anderen Gerät" with „Zulassen" and „Ablehnen", on a card of its own at the top while
the run goes on, or on the maintenance card while it stands still for that; the first answer
decides. Let in, the device resumes the seat on its own pass, and the pass that held it is refused
from then on („Der Platz wurde auf einem anderen Gerät übernommen."); turned away or left
unanswered, the device is told „Die Crew hat die Übernahme nicht bestätigt.", and Ben's pass keeps
the seat — that device may ask for it again only a minute later, refused quietly meanwhile, with no
card for the crew. Ben back first ends the ask („Ben ist wieder verbunden."), and with nobody of the
crew on the line none is taken. The name of a seat still on the line is refused („Ben ist noch
verbunden."); any other name gets the refusal of a join into a run, which says that a seat whose
line is down can be taken over by its name. The ask is for guests and for devices of other
accounts: a device signed into the seat's account comes back by its card, without one.

**The line.** The page counts its line dead when an ask for the server's time stays unanswered
for 5 s, after 20 s without a word from the server, or when a socket is not open 8 s after it
was made: it closes it and makes a new one at once, the pause between tries back at 1 s
(doubling up to 10 s after a close). The network back, the page shown again or in focus try at
once. While the line is down in a run the player's own card stands over the world —
„VERBINDUNG VERLOREN", „Verbinde neu · Versuch 3 · in 4 s", „Jetzt versuchen", „Seite neu laden",
„Einsatz aufgeben" — and what is pressed meanwhile goes nowhere. The server cuts a socket that
left two pings unanswered or sent nothing for 20 s: a browser answers pings even for a page held
offline. Every 10 s the server beats on every socket — the join screen's, the lobby's, a run's,
the audience's — with a `tick`, which the page answers at once with a `tock` from its message
handler: a tab long hidden, whose timers the browser runs only once a minute, still answers,
so neither side's 20 s rule cuts a page that lives. The voice links come up again after a
return.

**The restart.** A deploy, or a restart of the server, ends no run. Two seconds after a deed of the
crew's, and every 10 s at the latest while a run's clock runs, where everybody stands with it, every
seat on the line is handed the room's snapshot, packed and sealed with the server's key
(`ROOM_SECRET`, Deflate and AES-256-GCM, the room's code bound in; under 12.5 kB for Blackout mid-way);
a room whose clock stands sends only what changed, and its browser keeps the newest in
`localStorage` (`escapelab-snapshot:<code>`) beside what the join screen's card shows of the room.
On SIGTERM the server stands every run still — the maintenance pause (`wartung`), every seat away —
hands every seat the room's last snapshot (`restart`), closes the sockets with 1012 and exits. The
player's own card says „WARTUNG · Der Server startet neu" with the usual retry counter, and the page
comes back as for a line dropped, the snapshot in its `resume`. A server that knows the room no more
takes it up again from it, under its code, still in the maintenance pause — the one thing that
stands a run still: its card over the world says „WARTUNG" over „Warten auf Ben", and the run goes
on, its deadline moved on by exactly the downtime, once whoever was on the line at SIGTERM is back,
or goes on without whoever of them is not: the card offers „Ohne Ben weiter" a minute after the
restore at the soonest, „Einsatz abbrechen" for one alone once that minute is over. Whoever's line
had dropped before stays away as before, its wait the one of the drop, and is not waited for: a drop
never turns into a pause by way of a deploy (decided 2026-11-14). A server killed outright takes the
same rule from the newest snapshot, which names whoever was on the line as it was taken; a snapshot
of a build before R-nopause names nobody, and its run goes on as the first of the crew is back. A
lobby's seats wait from the restore as well: one not back is freed 120 s after it, whatever the
lobby's last snapshot was. For 10 s after the restore, until the crew does anything, a newer
snapshot handed in replaces the one the room was taken up from; an older one changes nothing, and a
newer one that comes later only goes into the log, with both seqs. A seq orders the snapshots of one
history only: a room taken up again from an older snapshot counts on from it, a history of its own,
so a last snapshot of the history it left could in theory outrank its newer ones — accepted. Every
snapshot names the server instance that sealed it, one id per boot, and the one at SIGTERM is its
last (`final`): a new instance takes a room up from a snapshot of another one that is not its last
only once that last one comes, or 90 s after the first such snapshot came, however long the instance
has been up, from the newest handed in meanwhile — whoever dropped in the minute a deploy keeps the
old instance up comes back after the switch with an older snapshot than the crew still on it, whose
last ones come some 61 s after the switch at the latest; a last snapshot never waits. Meanwhile the
player's card says „EINSATZ WIRD WIEDERHERGESTELLT · Der letzte Stand trifft gleich ein", with only
the reload to press; the join screen's card, its way back pressed or the page loaded anew, says the
same with the seconds it has waited, only „Einsatz aufgeben" open — carried out once the room is
back — and the audience waits as well, while a join by its code is told „Der Raum wird gerade
wiederhergestellt, gleich noch einmal." A page loaded anew stands on the card of the newest snapshot
it keeps from the start, never on the plain form. A server killed outright, with no SIGTERM, loses
at most the last 2 s of a deed and 10 s of a walk, and its rooms are back 90 s after the first of
their crew came back to the next one. A snapshot over a day old, of a run that is over, of another
room or under another key is refused in one line, and so is one whose code another room holds
meanwhile. A room the server closed for standing empty 10 minutes leaves a tombstone for a day that
refuses its snapshots — „Dieser Einsatz ist beendet." where its run was over by then, else „Der Raum
stand 10 Minuten leer und wurde geschlossen." — and the page drops the snapshot and its card: a seat
that left mid-run brings back no ghost of the run. A room taken up again binds only whoever has come
back to it: the join screen of anybody else shows its own card, and nothing keeps them from another
room; a run given up by the only one of its crew who came back is not counted. Where the server does
not know the room yet, the join screen shows its card from the kept snapshot: „Zurück zum Einsatz"
takes the room up again, and „Raum verlassen" or „Einsatz aufgeben" there drops it. A tab that
watched the room asks for it again for 30 s after a restart, until the room is back. Patrols stand
still through the maintenance, where they are; an ask for a seat lapses with the restart. Without
`ROOM_SECRET` the key is one of the server's boot alone, and no room survives a restart.

**The lobby.** The host cannot start while a seat's line is down: the lobby says whose („Bens
Leitung ist unterbrochen"), as it says who has not confirmed yet. A seat whose line has been
down for 120 s in the lobby is freed, its pass bound no more and the log saying so — at once
where the room comes back to its lobby later than that — and the crew starts without it. A
tab closed for good, its socket closing cleanly (1000, 1001), frees its lobby seat after 10 s
unless its pass is back by then, as a reload is; in a run the seat stays bound either way.

**What the server says.** One log line per event, with the room and the name: a seat joining,
its line closing, its return with how long it was away, a socket the heartbeat cut and why, a
refusal at the door or of the way on, going on without somebody, a seat given up, a seat asked
for and let in or kept, every run's end with its outcome, the server going down for a restart
with each room's last snapshot, and a room taken up again: `restored room <code> from snapshot seq
<n> (<k> seats, <age> old)`, or why a snapshot was not taken. `GET /health` counts the rooms,
the runs on and those the maintenance stands still, the players and the audience on the line, and
says the uptime and the build (`RENDER_GIT_COMMIT`, else `dev`); it names nobody.

## Pausenmenü und Verlassen

In a room — a run, a lobby, the audience's view — Esc with nothing else open (a device or a page
still fading out takes the Esc meant for it), the gear in the top bar, a controller's Start or the
strip's „Menü" (the ≡ in a phone's row; under 820 px across the gear alone) opens the pause menu
over the room, as Hades and Celeste hold theirs: the mission's name in Michroma over one item under
the next, the door-dark dim behind it, nothing blurred. Off any room the gear opens the settings at
once. The list: „Weiter", „Einstellungen", „Handbuch" (the mission's booklet over the room), then
the room's ways out — „Zum Hauptmenü" and „Einsatz aufgeben" in a run, „Zum Hauptmenü" and „Raum
verlassen" in a lobby, „Zuschauen beenden" for the audience. The arrows or the D-pad step between
the items, round at the ends; Enter or A takes one; Esc, B or „Weiter" closes the menu, and the
control that had the focus before has it again — in a lobby or the audience; in a run the focus
stays with the world. While a menu stands open, nothing under it takes a key, a press or the
controller: the screens are `inert`, and what they listen for on the window hears nothing either —
the world's keys, the notepad's, the lever's, the arrows of a book, the opening's Space (App.tsx
`ScreenArea`, hooks.ts `useKeys`); the talk key alone talks on. Opening it pauses nothing: the
clock, the patrols and the emergencies run on — a run stands still only for the server's maintenance
and while nobody of the crew is on the line, as above —, the line under the list says so in a run,
and the crew's strip marks the player „im Menü" for as long as it stands open — a phone's row, which
shows a doing only for three seconds after it changed, for those (`pause-menu`, core `set-menu` and
`menus`; six marks at once and one more a second, as the voice's signals are allowed). Meanwhile the
avatar stands. Under reduced motion the menu cuts in.

**The ways out**, as Dota 2 has them:

- „Zum Hauptmenü" in a run closes the seat's line on purpose (`to-menu`): the seat stays bound,
  and the server logs `left to the main menu, the seat kept` where a drop logs a drop. The run goes
  on as after a drop: mission control says „Ben hat sich abgemeldet.", the crew strip „im
  Hauptmenü · 0:12" by his name, and the bar offers „Ohne Ben weiter" after the same wait as for
  a drop (60 s the first time, 20 s later). Only when nobody of the crew is left on the line does
  the run hold — whoever leaves last stalls nobody, and the room's 10-minute close caps it — until
  the first one is back. The page loads anew on the main menu, the run's card first and lit:
  „Zurück zum Einsatz" — the way back a drop takes — and „Einsatz aufgeben".
- „Einsatz aufgeben" asks once, as Overcooked 2 does: a card says what it means in the world's
  words — „Der Platz wird aufgegeben und lässt sich nicht zurückholen." and „Der Einsatz läuft
  mit 2 Plätzen weiter.", or below the mission's least crew „Mit 1 Platz liegt der Einsatz unter
  seiner Mindestbesetzung von 2 und endet damit für alle." — „Zurück" in the focus; its „Einsatz
  aufgeben" gives the seat up as the run's card does (`abandon`).
- „Zum Hauptmenü" in a lobby leaves the seat as a line down does: the lobby says „Ben ist im
  Hauptmenü" and the start waits, until Ben is back by the menu's card or the seat is freed 120 s
  later.
- „Raum verlassen" in a lobby leaves at once, the seat freed.
- „Zuschauen beenden" leaves the audience.
- Closing the tab stays a drop: a run keeps the seat and goes on, a lobby frees it after 10 s.

The end screen keeps its „Nochmal", its way back to the lobby and „Raum verlassen".

**The host's part.** Where the host leaves a lobby, or its seat is freed, the part passes to the
longest-seated member still on the line — the first in the crew's order whose line is up, else
the first (core `heirOf`) — and the lobby says so for 8 s: „Anna ist gegangen · Ben leitet jetzt
den Raum."

**The back button.** In a run the browser's back button opens the pause menu instead of leaving
the page: the run keeps a history entry of its own (`historyGuard.ts`), which a press of back
spends and the menu puts back.

## Die Demo: the room the server plays itself

„Demo" in the main menu, after „Offene Runden", and the link `/?demo=1` (the stand's QR code) lead
straight onto the demo's screen: no name, no account, no code. The link is read once as the page
comes up and taken off the address at once (`client/src/demoLink.ts`), so that no invite link
copies it and a reload after „Zuschauen beenden" finds the menu. A phone held sideways keeps the
item in its menu's column — seven fit 390 px, and there the editor, „QR-Code" and „Einstellungen"
go instead.

**What a visitor sees** (`client/src/screens/Demo.tsx`) is the game as one of the crew has it:
that seat's own screen — the world round its figure, the goal line, the clock, the station's panel
while it works a console, the book or the Richtlinie while it reads — and not the lab from above.
The opening plays as a player gets it, and the Auswertung after the run. Under the picture a line
names who is on air and what they are doing: „HCW Bachelor · liest: Betriebsbuch", „HCW Master · am
Pult B", „unterwegs", „wartet", „bringt ein Teil", „liest die Laborkennung", „hält die Tür offen",
„Schichtbeginn", „auf dem Weg zur Luke" — and „Übersicht · die ganze Anlage" for the lab from
above. The label „Demo" stands in that line on every window. A window wide enough (over 1100 px,
and 600 high) has a column beside the picture: „Vorführbetrieb: Die Anlage fährt diesen Einsatz
selbst." and the site's address as a QR code, „Zum Mitnehmen" (146 px a side). Whoever joins
mid-run sees the run as it stands.

**The director** (`server/src/demo/director.ts`) is what „Regie" follows: it decides what is on
air, on the server, the same for every window that chose it. It is a
pure function of how the run stands, what each seat is doing as its script says it
(`DemoCrew.doing`: idle, intro, walk, carry, sign, plate, read, operate, escape) and who made the
last move, and it holds the picture on air for a minimum: a seat 6 s, the whole lab 5 s. Its rules,
the first that holds: the lobby is the whole lab's; the opening and the Auswertung are the first
seat's, cut to at once; the way out and the 5 s after a station's solve are the whole lab's;
whoever reads at a source or works a console is on air — at two consoles whoever made the last
move, and where one reads beside the other's console the reader, until a move holds the console
for 9 s —; a walk while drones fly is the whole lab's; any other time is the first seat's. Over the
three draws' runs (seeds 12, 56, 93) that makes 34, 27 and 38 cuts, the whole lab on air 21, 25 and
21 % of the run, and every station that has a source is seen read for 15 s or more and worked for
29 s or more. Reading and working at once happens at the Funkpult alone — every other station of
Blackout has two consoles —, so there the cut goes from the pages to the console and stays.

**A seat's screen is read-only.** The demo's audience is the only one ever sent a seat's own view
(`demo-view`): its crew are the server's own machines, and no person plays by what they see. The
view is the host's to send, over the lines its own seats hold — `Room` has no way to send an
audience a seat's view, and a test of a crew's room finds none on its audience's line whatever it
asks. On the page the player's screens are used as they are, told that they watch
(`GameScreen` `watch`, `GameWorld` `watched`): the figure stands where the room has that seat, a
moment ago as every other figure is drawn (`sim.ts` `watchSelf`); the world listens for no key,
no finger and no controller and streams no position; the screen is `inert` and hands everything in
it a `send` that sends nothing; the notepad's and the put-down keys and the opening's skip ask
`keysDeaf()` (`input/deaf.ts`) and do nothing; and the game's own controls — the pad, E, the chat,
the ways to step back or put down, the strip's buttons, the book's arrows — are not shown. What a
console's panel shows of its keys is the console, as the seat has it. Esc opens the page's menu,
as over any audience's screen. Poked with the game's keys and a click, the page sends nothing (the
walkthrough's demo drill does it), and the door refuses an audience everything anyway.

**What the crew says.** The crew are machines and say nothing. Where a crew of people would call
across what the book says, the audience reads it as a subtitle at the picture's foot for nine
seconds: whoever has just read a station's rules passes on a sentence of the pages that lay open on
its own view, word for word — the first note under „Aus der Werkstatt", or the manual's first rule
where it has none (`server/src/demo/caption.ts`). In Blackout: „Das Terminal zählt nicht mit: Am
Skriptpult verrät nur das Licht im Bodenkanal, wie weit der Impuls ist." (Anlaufsteuerung), „Ist
eines der beiden Pulte unbesetzt, hält die Anlage die Welle an." (Paketfilter), „Vor allem anderen
den Dienst mit E50 vom Strom nehmen: Ein Start steckt einen zweiten Dienst an." (Rechnernetz), and
the Wechselplatz's: „Seit dem Umbau zeigt die Anzeige ab Stufe 3 die Zeichen nur einzeln und kurz,
ab Stufe 4 farblos (Kondensator, nie ersetzt): merken oder notieren.", „Passt kein Wort der
Tabelle, ist ein Zeichen verlesen: nach der nächsten langen Pause von vorn mitschreiben." or „Nach
jedem Schnitt löscht das Prüfpult seine Messungen: vor dem nächsten Schnitt alle ganzen Kabel neu
messen." A manual is rules, never an instance's answer, so the sentence is true of every run. The
two switches the whole crew throws (Notlicht, Reaktorstart) have no source, and nothing is said at
them. What a solver did with a rule is not said: `solve()` gives moves, not reasons.

**One perspective, and the viewer picks** — as a shooter's spectator mode does. Whoever comes sees
the first seat's own screen, from the opening to the Auswertung. A switcher in the line, always
there, offers four pictures, each button 44 px: „HCW Bachelor" · „HCW Master" (the seats, by the
names of who sits on them) · „Übersicht" · „Regie" (the director's cut between the three). On a
laptop ← and → step through them, round and round, and 1 to 4 pick one. The choice is this
window's alone, kept for the session (`sessionStorage`) — through the loop's next run and a line
lost — and told the server on every line that comes up (`demo-pin`), which sends a window the view
of the one seat it is shown, never both. A crew's room refuses the ask: „Die Bildregie gibt es nur
in der Vorführung." A socket that changes its picture more than thirty times a minute
is told „Nicht so schnell — gleich noch einmal."

**A change of picture** — the viewer's, or the director's — is a cross-fade of 400 ms: the picture
that goes is kept on a canvas over the one that comes and fades out; whoever asked for less motion
gets a plain swap. The seat's screen is never taken down for a cut: from seat to seat its view is
swapped under it — the camera stands on the other figure at once, and what that seat had found
before is no news on this screen —, and the whole lab is a picture laid over it (`GameWorld`
`silent`), under which the seat's world goes on without drawing (`covered`).

**Sound** is the sound of the seat on air, as its player would hear it: the beds of the rooms round
it, steps, doors, the radio's lines, alarms, the music. It follows a cut from seat to seat because
the world that makes it stays. Under the whole lab the lab is heard on from where the seat last on
air stands (`DemoShot.ear`, whose view keeps coming for that): no cut stops the music or starts it
anew, and no line of the radio is said twice — the lab's picture makes no sound of its own and
stops none as it goes. The first tap or key enables the sound, as everywhere.

**On a phone** the demo has the whole window, upright and sideways: the top bar goes, its sound
switch stands in the line, the way out is its icon, so that the seat's screen has what a player's
has — at 420×760 a picture 630 px high, at 932×430 one 352 px high. Upright the line is two rows:
who is on air, then the four pictures across the window.

**It keeps its server awake, and comes back by itself.** A page that only watches sends nothing
over HTTP — its socket carries everything — and a host that puts an instance to sleep counts
requests (Render's free plan: 15 minutes without one). So the demo's audience asks `/health` every
4 minutes for as long as it watches (`client/src/keepAwake.ts`), a request that fails left be.
Where the server restarts or the line drops, the page's line comes back as every page's does —
again after 1 s, 2 s, 4 s, at most 10 s apart (`line.ts`) — and asks for the demo room's audience
again, with no reload: killed and started again under a watching page, the server had the page back
on the demo 3.6 s after it was up (the walkthrough's demo drill does it in every Systemcheck run
that owns its server). Whoever comes — again, or for the first time — is told at once what is on
air and sent that seat's view; a pin kept for the session is told the new line again.

**The room** (`server/src/demo/host.ts`) has the code `DEMO` (core `DEMO_CODE`; no room a server
opens has an O in its code) and is none of the manager's rooms: no list shows it, nobody joins it
(„In der Vorführung spielt die Anlage selbst. Zuschauen geht über „Demo“ im Hauptmenü."), no pass
resumes into it, the sweep never closes it, and its runs go to no store — not the run log, not
Postgres, so not the Bestenliste, „Meine Einsätze", the Erfolge or the Tagesschicht, which it never
plays. `/health` counts it apart: `demo: { running, spectators, won, lost }`, and `rooms.running`
stays what the crews' rooms make it. It plays Blackout on normal. At most 150 watch at once; the
next is told „Die Vorführung ist voll besetzt. In ein paar Minuten ist wieder ein Platz frei." The
cap is one for everybody, not one an address: a lecture hall behind one address watches whole.

**It plays while somebody watches.** The first of the audience finds the room in its lobby; 2.5 s
later the run starts, the opening stands 12 s with the lights on, and the lights go out. After the
won card the Auswertung stands 20 s, then both say yes and the next run starts by itself. The runs
take their seeds from a list (`demoSeeds`): of the seeds 0 to 99, one for each station of the
Wechselplatz in turn — Signalkette, Funkpult, Notstromkasten — 93 runs before the list comes round.
Once nobody has watched for a minute the room is closed and a fresh one stands in its lobby with no
timer running; the next of the audience sees a run from its start. After a deploy or a restart the
demo is simply there again: nothing of it is kept.

**What keeps it going.** A run that is lost — by its clock, or by its alarms — is counted as lost
and the next follows after the Auswertung as after a win. A run that gets no further for five
minutes (no station solved, no hatch opened — a healthy crew's longest stretch is 157 s, 191 s
on hanging lines), or whose crew has started over thirty times since it last got on, is given up
by its host: lost as by its clock (`Room.runOut`), said once in the log, and the next seed
follows — without that a stuck crew would stand for the rest of the sixteen minutes. Nothing
the audience sends reaches the room: an audience connection may watch, listen in on a crew and
leave, and every other word of a seat's — a start, a rematch, the way back to the lobby, a move, a
ping, a quick chat — is refused at the door („Das Publikum schaut zu: Geschaltet wird nur von einem
Platz der Crew."), in every room. A start, a rematch or a way back the room refuses changes nothing
of it, and rolls no seed. A socket that asks for the audience it is in already goes on watching,
nobody told anything; one that joins audiences more than twelve times a minute is told „Nicht so
schnell — gleich noch einmal.", and the log says a refusal once a socket, twenty different ones
of a socket at the most. The demo offers no „Crew mithören": nobody speaks there.

**An audience's page on a phone** — every room's but the demo's — scrolls down when held upright:
the world in the lab's own shape (62 % of the window's width high), then the panels one under the
other, each as wide as the window, nothing scrolling sideways. Held sideways the head is one line,
the world takes the height under it and the panels stand beside it in a column of their own. A name
too wide for its figure on the end card breaks into lines and is never cut. What stays: the whole
lab on a window 360 px across is small, and its labels crowd the figures.

**The crew** (`demo/crew.ts`) is two seats on lines as a page's socket has one: all they do is say
what a page says — `pos`, `interact`, `puzzle-input`, `open-source`, `intro-done`, `set-ready`,
`start-mission` — and all they know came over their lines, beside the mission as its file has it:
where the consoles stand, on which spots a source may lie, where a part lies and goes, the patrols'
beats — what a crew that knows its lab knows. Where a source lies this run, which doors stand open,
every instance and every drone's place come from the two views alone; a station is worked by its
module's `solve` on what the two seats see, the moves it gives together made in a row. Nothing in
the crew's files names a room or the game (a test reads their imports), and a test plays a run over
lines that carry copies.

**It plays as people do.** It walks at a player's 4.2 tiles a second, from tile to tile, round the
consoles and the sources on its way, and stands before a console, never on it. Who is nearer reads
the rules at their source first — a locker searched, the Aktenschrank's key fetched and the cabinet
unlocked — for 14 to 20 s; the other carries in what the station waits for (the Ersatzsicherung,
when the Reaktor is up, as mission control says it then) and reads the Laborkennung off its sign
where nobody started at it. A door a plate holds is held by the one while the other walks through.
E comes 1 to 2 s after a figure has taken its place, 3 to 5.2 s lie between two inputs, the two
presses of a lever 0.25 to 0.6 s apart. An emergency's instruction is carried out 3 to 4.6 s after
it came up; the handgrip an emergency cuts into is dropped and taken up anew after it, the station
switched on again. The pauses are thrown from the same dice in every run, so that the run a seed
plays is the run the tests prove.

**Past the drones** (`demo/walks.ts`, `demo/patrol.ts`) it goes as the walkthrough's crew does
(`tools/patrol.mjs`): from haven to haven — the tiles no drone ever looks at —, each stretch
between taken in one go once no flight foretold from the stream would have a cone on it, with 0.4
tiles and 5° of margin on the room's rule and 0.35 s on its own pace. It never runs for it: a walk
waits for its gap, 2 to 53 s of a run in all. In an emergency the drones spot nobody, and see again
the moment it is over: a walk that stands on a haven then waits it out there.

**What a run comes to.** Over the seeds 0 to 99 on fake timers every run is won with no alarm and
no hint, one emergency or two weathered in each: the Funkpult's runs take 5.3 to 6.7 min on the
clock, the Signalkette's 6.5 to 7.1, the Notstromkasten's 6.3 to 7.6, of the mission's 16. In real
time the three seeds of the draws (12, 56, 93) came to 410, 343 and 380 s, on fake timers to 407,
343 and 379 s. A run is lost only by the clock or the alarm limit, which a crew that careful does
not come near; a server that hangs for seconds may cost it a sighting.

**What watching costs.** The server's process on an M4, measured over two and a half minutes each
(2026-11-19, with the seat's view on the feed): with three watching 79 MB and 1.4 % of a core, with
sixty 96 MB and 3.2 %, sending 1.0 MB a second in all, with a hundred and fifty — the cap — 83 MB
(115 at its peak) and 6.4 %, sending 2.7 MB a second. Before the seat's view sixty cost 89 MB,
3.0 % and 654 kB a second: the processor hardly notices, the line carries half as much again. One
of the audience is sent 16 to 18 kB a second: the audience's view (6 to 7 kB — some 0.5 views a
second of 12 kB), the view of one seat (6.6 to 7.5 kB; one in five of a seat's views shows nothing
new and is not sent), the positions (1.4 to 4.3 kB) and the word of what is on air (0.05 kB). A
small hosted instance's share of a slower core is a tenth of one: sixty watching are about what it
has, and a hundred and fifty take 2.7 MB a second out of its line — the line, not the processor,
is what an audience costs.

## The break-room machine

The plant has an arcade machine in its break room with two of Uros's own games, as he made them
and modernised them: „Ferret vs Ducks" and „Ferret Flush" (`client/src/arcade/`, each simulation
ported from his reference and replayed against the original's frozen rules). Waiting is where a
crew loses people; the machine is for the wait, and has no say in a room.

**The select.** The machine opens on „SPIELAUSWAHL": two large cards, each with the game's name,
one line and a picture its own code draws — „Ein Frettchen verteidigt seinen Bau gegen einen
Schwarm Enten." and „Ein Schießstand im Sumpf: drei Patronen, zehn Ziele je Runde." A click or a
tap takes a card; ← → (and ↑ ↓) or 1 · 2 light one, Enter takes it, Esc leaves the machine. The
game played last is lit when it opens (`escapelab-arcade-last`, guarded: a store that refuses
lights the first). „Zurück" — „Zur Spielauswahl" in Ferret vs Ducks, „← Zurück" in Ferret Flush —
leads from a game to the select, its game paused; from the select, „Zurück" leaves the machine
(`arcade/Cabinet.tsx`, `arcade/select.ts`). The select is a small chunk of its own; each game is
another, loaded the first time its card is taken (and its picture with the select).

**Where it opens.** „Arcade" in the main menu, after „Demo" (on a phone held sideways it goes from
the column with the editor, the QR code and the settings, under the menu's seven-item rule); in a
lobby, beside „Raum verlassen", for anybody — ready or not, the lobby goes on underneath: ready
states, the chat, the host's start; and in a run only while the player waits: on the own line's
card (the line down, the server's restart, the room being restored), on the maintenance card
(„WARTUNG · Warten auf Ben"), and in the bar from the first moment somebody of the crew is away
— the run goes on around the player then, and the machine stands over it as the pause menu does.
While a run is live and nothing is waited for it cannot be opened (`arcade/door.ts` `waitOf`).
While the run goes on around the player — somebody of the crew away, the own line down — the
machine's frame says so in the plant's voice, the run's clock beside it as its HUD shows it: „Die
Uhr des Einsatzes läuft weiter · 15:36" (`arcade/RunLine.tsx`); the run's radio and its alarms
are heard over the machine, which goes down under them (docs/sound.md).

**When it closes.** The moment what was waited for comes, the machine closes on its own, its game
paused for the next time, and one line in the plant's voice says why, over the screen for 3.5 s:
„Die Schicht beginnt." as the host starts the run from the lobby, „Die Leitung steht wieder." as
the own line is back, „Die Anlage läuft wieder." as the maintenance lets the run go on, „Der
Einsatz geht weiter." as the crew is whole again or goes on without whoever was away, „Der Einsatz
ist vorbei." where the run ends meanwhile. From one wait of a run to another it stays open. The
player closes it by „Zurück" or Esc with no game running; Esc pauses a game that runs.

**Nothing of it reaches the room.** It sends nothing — no move, no line, no menu mark — and touches
neither the clock, the alarms, the stats nor the Erfolge; while it stands open the screens under it
are inert and hear none of the keys, as under the pause menu (the world's keys move the machine's
ferret, never the avatar). Its bests stay in this browser (`escapelab-arcade-best-modern`,
`-classic`, guarded), Modern and Classic apart.

**What it is.** The machine's own menu (Schwierigkeit, Spieler, Steuerung, Regeln: Modern or
Klassisch), its field, its HUD, its cards and its Info (Spielanleitung, Feldführer, Ton & Touch,
Rekorde) as the reference has them, in German, in a frame of the plant's look; while a game runs
the field is the page — the HUD beside it on a wide window, over it on an upright one, the touch
buttons under it within reach. Klassisch plays exactly as the original (commit 49dc727 of Uros's
game); Modern plays its first wave so too and adds, from wave 2, a multiplier for hits in a row,
the visitor's pickups (Streuschuss, Schild, Zeitlupe), ducks that dive, helmet ducks, formations
and the Great Drake every fifth wave.

**Ferret Flush** (`arcade/flush/`) is a shooting range in the marsh: three games — „Eine Ente",
„Zwei Enten", „Tontauben" —, three shells and ten targets a round, a pass mark that climbs, the
ferret that flushes the birds and brings them back. Klassisch plays exactly as the original
(commit b22d4e4 of Uros's game, all three games replayed against its frozen rules); Modern plays
its first round so too and adds hits in a row (×2 from the fourth, ×3 from the eighth), a rare
golden duck worth ten times as much, a bonus for a round without a wasted shell, the decoy line
after rounds two, four and six, wind and flight patterns, and a touch aim that helps a finger.
Its HUD is a slim bar over the field (beside it on a phone held sideways, over its sky where the
page is short): the round and the game, the strip of ten targets, the score and the best, and
Pause, Info, Ton and „← Zurück". Keys: 1 · 2 · 3 a game, Enter or Space starts it (and the same
one again at the end), P pauses, Q while paused back to the three games, M the sound, I the Info
(Spielanleitung, Die Spiele, Punkte, Feldführer, Ton & Touch, Rekorde); Esc pauses a game, leads
from the end to the three games and from the three games to the select. Aiming is the mouse or a
finger inside the field: the sight is the game's own (no cursor over it), and a drag or a double
tap neither scrolls nor selects nor zooms; a press on the field stays the field's and never
reaches the lobby or the run under the machine. Its bests and settings stay in this browser
(`escapelab-flush-best-classic`, `-modern`, `escapelab-flush-settings`, `-muted`).

Both games follow the door's rules above: either closes the moment what was waited for comes,
paused for the next time, and neither sends anything.

## QR-Codes: onto another device

Three places hand the game on to a phone or a tablet by a QR code, each worked out in the page
(`client/src/qr.ts`, `screens/QrCode.tsx`): no service is asked and nothing is loaded, so the codes
show offline and the page's content policy stays as it is. „QR-Code" in the main menu, after
„Demo", opens the panel „Zutritt per QR-Code": the site's own address (`location.origin`) as a code
480 px a side on a laptop — as large as the window lets it be — with the address as text under it,
to be read off the screen from a step or two away. In a lobby the chip „QR" beside the room's code
opens a sheet under the bar with the invite link as a code, 286 px a side, „Einladung in Raum QX7R"
and the link under it: the link the chip „Link" copies, which leads into the join step with the
code filled in; the chip or a click on the sheet shuts it. And beside the demo room's report on a
wide window stands the site's address small, 132 px, under „Zum Mitnehmen". A phone held sideways
has neither the menu's item nor the demo's small code.

A code is black on white whatever the palette, with the four light modules a reader wants round it
inside its own white, its edges sharp at every size (an SVG, a module a unit). The encoder writes
bytes at error correction level M in versions 1 to 6 — 106 bytes at most, which an address and an
invite link stay far under; a longer text shows no code. Its tests read every code back with a
reader of their own (the format in both places, the mask, each block's Reed–Solomon check, the
bytes) and hold the Reed–Solomon codewords to the textbook's; the walkthrough's menu-qr.png,
lobby-qr.png and demo-audience.png were each read back by macOS's own detector (Vision) as the
address they carry.
