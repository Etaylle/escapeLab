# Backlog — ein Level, ein Fundament

Ziel: „Blackout im Labor" wird das Fundament, auf dem alles Weitere steht. Kein neuer Umfang,
sondern jede Kleinigkeit richtig: Bewegung, Kamera, Reichweiten, Rückmeldungen, Minispiele,
Handbücher, Ton. Profi-Spiele sind der Maßstab (`docs/art-bible.md`, `docs/sound.md`,
`docs/gameplay.md` nennen Werte und Quellen).

Regeln für die Nachtschicht (`.github/workflows/nachtschicht.yml`): ein Punkt pro Nacht, der
oberste mit Status `bereit`; Status wechselt zu `im PR` mit Branchnamen, nach dem Merge zu
`erledigt` mit Commit. Punkte mit `nur lokal` brauchen den Mac (ElevenLabs-Schlüssel,
Playtest); Punkte mit `wartet` sind noch nicht entschieden. Uros sortiert; die Reihenfolge ist
die Entscheidung.

## Bereit

### W-arcade-2 Bestenliste des Spielautomaten — Status: wartet · Größe: M
- Die Rekorde von „Ferret vs Ducks" liegen nur im Browser (`escapelab-arcade-best-*`). Eine
  Bestenliste auf dem Server je Schwierigkeit und Regelwerk, Klassisch und Modern getrennt, an
  das Konto gebunden; Punkte prüfbar machen (der Server spielt nicht mit, also nur plausibel).

### W-arcade-3 Ein zweites Spiel im Automaten — Status: erledigt (W-arcade2) · Größe: M
- „Ferret Flush" neben „Ferret vs Ducks": eine Spielauswahl mit zwei Karten, das zuletzt
  gespielte vorgewählt, jedes Spiel ein eigener Chunk (`client/src/arcade/Cabinet.tsx`,
  `arcade/flush/`).

### F-1 Fundament-Fehler der Rückmeldung — Status: erledigt (N-foundation, Merge 2026-11-01) · Größe: M
- Pause hält die Uhr nur auf dem Server an: HUD-Countdown, Pieptöne und der Schlag bei 0
  laufen weiter, verbrauchte Pieptöne fehlen danach (`screens/Game.tsx`, `world/sim.ts`,
  `core/src/actions.ts` pause/resume).
- Das Fehlerbanner (`.banner.error`, z 40) liegt unter jedem offenen Pult (z 55) und wird von
  jeder gesendeten Nachricht gelöscht, beim Gehen alle 80 ms (`ws.ts`, `stream.ts`): Abweisungen
  müssen sichtbar bleiben, bis der Spieler sie gelesen hat, auch über dem Pult.
- Das Zirpen bei E (`GameWorld.tsx`) bestätigt vor der Serverantwort, auch bei „Gesperrt …";
  derselbe Ton markiert das Ende eines Notfalls. Bestätigung erst mit der Antwort; eigener Ton
  für Notfall-Ende, keiner für einen verpassten.
- Gegen die Wand laufen klingt und sieht aus wie Laufen (`sim.ts` Schrittzähler ohne Bewegung).
- Senden auf einem noch verbindenden Socket wirft (`ws.ts`): Eingaben während des
  Wiederverbindens puffern oder verwerfen, nie werfen.
- Reichweiten Server/Client angleichen (`srv/room.ts` 1,6/2,0 gegen `interact.ts` 1,5; Items
  0,95 gegen 0,9) und E mit der aktuellen Position senden, damit „Zu weit weg" nicht entsteht,
  wenn der Prompt stand.
- Beweis: je ein Test, der ohne den Fix rot ist; Smoke; Walkthrough beider Missionen 0 Fehler.

### F-2 Handbuch- und Gerätetexte — Status: erledigt (N-readability, Merge 2026-11-02) · Größe: M
- Tabellen nie über einen Seitenwechsel brechen, wenn sie ganz auf die nächste Seite passen
  (`client/src/pages.ts`); die Morsetafel im Aktenschrank (13 Zeilen) steht auf einer Seite.
- Zeichnung und zugehörige Tabelle bleiben zusammen.
- „Textgröße" (0,9/1/1,15) gilt für Buchseiten ohne Scrollen (Seitenschätzung in `pages.ts`
  kennt die Skala) und für Gerätetexte; Canvas-Texte (Prompt, Raumnamen, Untertitel) folgen ihr.
- Beweis: Seitentest mit der echten Morsetafel; Captures des Aktenschranks bei allen drei
  Größen und 1280×720 ohne Scrollen.

### F-3 Kleinigkeiten der ersten Minute — Status: bereit · Größe: S
- Hebel-Partnernamen nach Person, nicht nach Anzahl (`LeverPanel.tsx`); bei drei Spielern sagt
  der Funk „zwei Leute", das Schild „NUR ZU DRITT": Funktext aus der Crewgröße bilden.
- Die Bestätigung „Laborkennung notiert" drängt sich am Archiv-Spawn vor den ersten Funkspruch
  (3,5 s später): Funk zuerst, Toast danach oder leiser.
- Tutorial-Story nennt feste Tasten („WASD … E … M"): aus der Tastenbelegung bilden.
- Beweis: Tests; Walkthrough.

### F-4 Harness beendet sich nach einem Fehler — Status: erledigt (L-polish 10bcce8) · Größe: S
- Ein werfender Schritt lässt `watchSightings` laufen; `tools/shots.mjs` endet nie, CI hängt
  bis zum Timeout.

## Aus dem Fundament-Audit (`docs/foundation-audit.md`, 2026-11-01)

### N-1 Netz und Körper — Status: erledigt (N-foundation, Merge 2026-11-01; Vorher/Nachher im Audit-Addendum) · Größe: L
- Positionen tragen keinen Zeitstempel; die Partnerfigur ruckelt (Schritt 0–7,2 px je Frame,
  153 ms hinterher). Zeitstempel in `pos`, Partner 150 ms in der Vergangenheit zeichnen
  (Valve/Fiedler), Variation von 0,44 auf ≤ 0,25.
- Plattentür, die sich auf einen Gehenden schließt, friert ihn ein (4 von 4 im LAN): die
  Start-Kachel-Regel des Servers in die Client-Kollision.
- Ein-Kachel-Öffnungen fangen den Körper (nur ±0,22 Kacheln passen): Ecken-Nudge bis 0,3
  Kacheln (Celeste: 4 px).
- Uhren folgen jedem Gerät statt dem Server (5 s Versatz; in der Pause zählt die Partneruhr
  weiter und springt zurück): Server-Zeitversatz schätzen, Uhr steht mit dem Lauf.
- Beweis: Messskripte des Audits wiederholen (`scratchpad`-Pfade stehen im Audit); Walkthrough.

### N-2 Kamera — Status: erledigt (N-camera, Merge 2026-11-04) · Größe: M
- Der Bildausschnitt hängt von der Pixeldichte ab: 1440×820 zeigt 22×10,5 Kacheln bei Dichte 1,
  die ganze 27er-Breite bei Dichte 2 (MacBook). Vorschlag: Rahmen in CSS-Pixeln festlegen
  (11–12 Kacheln hoch auf jedem Bildschirm, mindestens doppelte Drohnenreichweite quer), Harness
  auch bei Dichte 2. Offene Frage: fester Radius um den Spieler (Among Us) oder Überblick
  (Overcooked)?
- Umgesetzt: Rahmen in CSS-Pixeln (`world/viewport.ts` `tileCss`), 11,5 Kacheln hoch ab 600 px
  Canvas-Höhe, darunter 9, je Kachel 28–96 px; das Band unter der Zielleiste hält zwei
  Drohnenreichweiten (Touch 1,5), sonst gewinnt das Band. 1440×820 zeigt bei Dichte 1 und 2
  dieselben 24,3×11,5 Kacheln, 1280×720 25,7×11,6, das Handy quer 25,7×9. Harness auch bei
  Dichte 2 (`camera-*.png`, `*-dpr2.png`); Tabelle in `docs/art-bible.md` (Framing),
  Vorher/Nachher im Audit-Addendum.

### N-3 Stimme am Pult — Status: erledigt (N-intercom, Merge 2026-11-04; Signalkette A↔B −25,6 → 0 dB) · Größe: S
- Die Sprachlautstärke fällt zwischen den Pulten der Signalkette auf 5 % (−25,6 dB), genau wo
  geredet werden muss. Vorschlag: zwischen den Pulten und der Quelle der aktiven Station volle
  Lautstärke per Funk, überall sonst Abstand.

### N-4 Erster Sieg — Status: erledigt (N-firstwin, Merge 2026-11-04; Fenster 3,5 s, Countdown aus Server-Zeit, Crew-Tag „zieht/drückt") · Größe: S
- Menschen brauchten 70–164 s für den Hebel oder schafften ihn nie (Skript: 25 s); 0 von 7
  menschlichen Läufen gewonnen. Vorschlag: Fenster 3–4 s plus gemeinsamer Countdown wie in
  Portal 2 („beide sehen GO im selben Moment"), für Hebel und Reaktor.
- Umgesetzt: Fenster 3,5 s an Blackouts Hebel und Reaktor und am Hebel des Tutorials; ab dem
  ersten Zug zeigt jede Seite an der Station dieselbe Zählung nach Server-Zeit („Anna hat
  gezogen — 2", Ziffern 3 · 2 · 1 · 0, ein Tick je Sekunde), weg beim Verfall oder Sieg; der
  Crew-Streifen sagt „zieht" / „drückt", solange ein Zug wartet. Regeln in `docs/gameplay.md`.

### N-5 Lesbarkeit — Status: erledigt (N-readability, Merge 2026-11-02; Vorher/Nachher im Audit-Addendum) · Größe: M
- Gerätetexte Median 11–13 px (min 8), Tasten unter 44 px, Rack scrollt bei 1280×720, auf dem
  Handy scrollt jedes Gerät; Ziel: Fließtext ≥ 14 px, Anzeigen ≥ 18 px, Ziele ≥ 44 px, eine
  Station je Buchaufschlag mit ganzen Tabellen (enthält F-2); Canvas-Beschriftungen folgen der
  Textgröße; Raumname über hellem Boden bekommt eine Platte (FLUR 1,3:1).
- Touch: 8-Wege-Pad ≥ 48 px unter dem linken Daumen, Aktionen rechts.

### T-1 Terminal und Notizen — Status: erledigt (N-notes, Merge 2026-11-01) · Größe: M
- Prompt fokussiert beim Öffnen und nach jedem Befehl, jede Taste tippt, Tab vervollständigt,
  Fehler am Prompt; Funk am Terminal per Maus/Touch/Pad. Aufnahmeformat je Quelle (Legende,
  Dienste, Kennung, Morse, Frequenzen, Regeln) ≤ 12 Zeilen mit Herkunft; Notizblock in
  Handschrift auf liniertem Papier (OFL-Schrift lokal), Lesbarkeit ≥ 15 px, Kontrast ≥ 4,5:1.
- Umgesetzt: Prompt hält die Tastatur (`puzzles/prompt.ts`), FUNK-Taste am Terminal, L1 spricht
  direkt; Aufnahmen mit Kopfzeile „Quelle · Teil" (`noting.ts`), Notizblock getrennt in Schrift
  und Aufnahmen, „aktualisiert" beim zweiten Mal; „Notieren" auch am Zettel der letzten Schicht
  und an angehefteten Notizen; Kalam (OFL) in `public/fonts`. Regeln in `docs/gameplay.md`,
  Aussehen in `docs/art-bible.md`.

### T-2 Jedes Pult sagt, wozu die Maschine da ist — Status: erledigt (N-small, Merge 2026-11-04) · Größe: S
- Audit: beide Hälften einer Station sehen aus wie Geräte, keine sagt die Aufgabe. Ein
  Typenschild-Satz je Pult in Weltsprache (was die Maschine tut, nicht was der Spieler tun
  soll), z. B. Prüfpult „misst die Spannung des gewählten Kabels"; kein Hinweis auf die Lösung.
- Beweis: Texte durch die Handbuch-Stimmen-Tests; Capture je Pult.

### T-3 Schnellchat trägt Stationsdaten — Status: erledigt (N-small, Merge 2026-11-04; Blackout ohne „Bei mir ist fertig", 8 Plätze) · Größe: S
- Heute acht feste Phrasen ohne Daten; „Alle an die Ventile!" nennt Ventile, die Blackout nicht
  hat. Phrasen je Mission aus `mission.json`, davon zwei mit Platzhalter (Zahl/Farbe/Dienst),
  per Steuerkreuz/Taste wählbar. Beweis: Tests, Capture des Chat-Rads in Blackout.

### T-6 Entdeckung ist eine Handlung — Status: erledigt (N-discovery, Merge 2026-11-04); Lampenkegel nachgeschärft im PR (N-fix1) · Größe: M
- Uros: „Nach den ersten Bewegungen im Raum ist schon alles aufgedeckt, der Sound klingelt paar
  Mal." Heute: 3,5 Kacheln + Sichtlinie. Neu: 2 Kacheln oder im Lampenkegel (600 ms, 3 Kacheln)
  mit Sichtlinie, ein Pult erst, wenn seine Station dran ist; Unentdecktes im Dunkeln nur, solange
  es in Sichtlinie liegt, und dann ohne Beschriftung, Regeln oder Schlüssel — bei Strom (Intro,
  Ausgang) steht das ganze Labor da wie bisher; das Schild leuchtet erst, wenn die Crew es
  gefunden hat; Hinweistext für Pult und Quelle der aktiven Station, Notiz, Teil, Schild, das
  Glöckchen dazu ≤ 1 je 1,5 s; nie zweimal je Objekt; Deko nie.
- Beweis: Captures beim Betreten des Archivs, Glöckchen-Zählung über die Audio-Probe.
- Nachgeschärft (N-fix1): Uros nach dem Spielen: „nach wenigen Schritten großer Radius". Der
  Kegel fand bis 7,5 Kacheln nach 250 ms und fegte einen 7 × 5-Raum in wenigen Schritten leer;
  jetzt findet die Lampe nur, worauf man sie aus der Nähe hält. Der Lichtkegel leuchtet weiter
  7,5 Kacheln weit, Fernes darin bleibt ohne Namen.

### T-7 Anwesenheit an Stationen nur ohne Wand — Status: erledigt (N-small, Merge 2026-11-04) · Größe: S
- Seit N-discovery zählen Quellen, Notizen und Schild nur Finder; an Stationen zählt Anwesenheit
  weiterhin nach Abstand allein (1,6 Kacheln, Wände ignoriert). Angleichen: Anwesenheit am Pult
  nur mit Sichtlinie oder nach eigenem Fund; Test wie der Säulen-Test der Quellen.

### H-2 Stationsschritte warten auf die Anwesenheit — Status: erledigt (N-h2, Merge 2026-11-05; echte Ursache: Solve nur in einer Sicht geprüft) · Größe: S
- CI auf f8a38a1 (Code identisch mit lokal grünen Läufen): „Ben stands at Signalkette, but no
  .station-modal after 3 tries". Der Harness drückt E, bevor der Server die Anwesenheit am Pult
  in die Sicht geschrieben hat (seit T-7 braucht sie Sichtlinie zur Pultmitte), und gibt nach
  drei schnellen Versuchen auf. Neu: vor E auf die Anwesenheit in der Sicht warten (Crew-Tag
  „am Pult"), bis 6 Versuche über 6 s, beim Scheitern den Serverstand (Position, Sicht,
  Anwesenheit) ins Protokoll; dasselbe für jeden Stations- und Quellenschritt.
- Umgesetzt: Der CI-Log zeigt die eigentliche Ursache. Der Harness sah die Lösung des
  Notstrom-Kastens nur in Annas Sicht; Bens Sicht zeigte noch den Kasten als aktive Station, und
  Ben lief zu dessen Pult A („on the way to 1,14") statt zur Signalkette. Jetzt wartet jeder
  Schritt nach einer Lösung, bis beide Sichten sie zeigen (Logzeile `catch-up`). Vor E an Pult,
  Quelle oder Notiz wartet der Harness bis 6 s auf die Anwesenheit, dann bis 6 Drücke über 6 s;
  scheitert es, nennt die Zeile `presence` Serverposition, Blickrichtung, Anwesenheitsfelder und
  je Pult Abstand, Sichtlinie und Fund (`tools/presence.mjs` mit Tests). Der Smoke hat das
  Rennen nicht: er wartet nach jedem Gang auf das Echo seiner Position, und der Server schickt
  die Sicht mit der Anwesenheit davor.

### H-1 Flucht-Budget relativ zum Runner — Status: erledigt (N-small, Merge 2026-11-04) · Größe: S
- CI auf c23afc5 (gleicher Code wie das grüne 65e3e1e): Systemcheck-Flucht p50 33,4 / p95 50,1
  zweimal — der ganze Runner lief mit halber Rate. Das Fenster misst seit M-ciwin einen Client,
  aber ein langsamer Runner kippt die Flucht (33 ms bei 4× Drossel) über die 40 ms.
- Neu: ein Fenster gilt, wenn p95 ≤ max(40 ms, 2 × p95 des ruhigen Lauffensters desselben Laufs);
  ein Rückschritt nur in der Flucht fällt weiter auf, ein langsamer Runner nicht. Protokollzeile
  nennt beide Werte. Tests in tools/framegate; Header-Kommentar und art-bible ergänzen.
- Langfristig: Flucht-Main-Thread billiger (Licht/Dunkel-Pässe, halbe Frame), siehe Audit-Addenda.

### H-3 Capture-Gruppen im Harness — Status: erledigt (H-quick, Merge 2026-11-14) · Größe: S
- `tools/groups.mjs` nennt 15 Gruppen; `SHOTS_ONLY=screens,intro` beweist ein Menü-Paket in
  48 s statt 12 min, `SHOTS_SKIP=run` lässt den Lauf aus; jeder Schritt läuft unter dem Gate
  seiner Gruppe, ein voller Lauf scheitert an einem falsch eingeordneten Capture. Ohne Variablen
  ist der Lauf identisch zu vorher (per Aufrufgraph geprüft). Gemessene Kosten je Gruppe in der
  README.

### H-4 Der gemessene Lauf unter Software-GL urteilt wieder — Status: erledigt (H-sgl, Merge 2026-11-14, c0ec09a; zwei Review-Runden; Cloud-CI grün auf 79586af; Beweisläufe 3+3 unter Software-GL plus drei mit dem Finale-Fix, Lead-Lauf 177/9/0 und 131/17/0 allein auf der Maschine; der Finale-Hook aus diesen Läufen ging als F-finale-timer voraus; Spec `spec-H-sgl.md`) · Größe: M
- Befund 2026-11-14: Der Lauf mit `SHOTS_SOFTWARE_GL=1` scheitert auf main selbst — Systemcheck am
  Panel-Ausblend-Check in 5 von 6 Läufen und am letzten Sync-Check, Blackout an meter-swing,
  panel-close und einem 43-px-Ziel am Handy, der Notstrom-Kasten seit Tagen. Jeder dieser Checks
  liest die Latenz des Screenshots, als wäre sie die Zeit der Animation; so entscheidet die Last,
  nicht der Code, und das Tor für Pakete mit Zeichenarbeit je Frame (S-hero) steht offen.
- Gemessen auf main 997275c, je zwei Läufe unter Software-GL bei der Last, die da war (1-Minuten-Last
  alle 20 s; Tabelle in der Art-Bible, Cost, „What the timing checks read"):
  - panel-close.png, die Blende wie gespielt: gescheitert in 3 von 4 Läufen (Last im Mittel 45, 26
    und 15). Die Seite zeichnete das erste Bild der Blende und das nächste 117, 817 und 583 ms
    auseinander, das Gerät war nach ihrer eigenen Uhr dazwischen weg, 152 bis 167 ms nach Beginn;
    main las die Lücke als Blende („gone in 124 / 815 / 571 ms", kein Bild in der Mitte). Bestanden
    nur bei Last 7, mit einem Bild bei 0,95 als einzigem in der Mitte. Der angehaltene Schuss war
    jedes Mal mittig.
  - meter-swing.png: bestand zweimal, einmal fälschlich — 186 ms nach der Probe bei −52,4° gelesen,
    der Screenshot erst 763 ms nach der Probe fertig, die Nadel darauf in Ruhe bei −10,8°.
  - device-phone-signalkette-a.png: gescheitert einmal, „Zurücktreten" und „Notizen" 43,38 px hoch
    bei 44 px Layout — das Öffnen des Geräts (`panel-up` ab 0,98, `device-open` ab 0,94, je 150 ms)
    beim Messen erst 50 ms weit. Das Layout ist echt 44 px; die Prüfung lag falsch.
  - Die letzte Gleichzeit-Station (Systemcheck, Läufe des Signal-Bauers): auf dem quer gehaltenen
    Handy nimmt das Funkband die Stelle der LED-Leiste ein; kam die Prüfung spät, war die Leiste
    weg, und der unbehandelte Funk-Lauscher beendete den Prozess vor der Zusammenfassung. In diesen
    vier Läufen bewegte sich die Leiste rechtzeitig.
  - device-solved.png: zweimal übersprungen (Schuss 570 und 2912 ms nach „gelöst", das Gerät zu
    nach 572 und 2931 ms), wie bisher mit den Zeiten. lever-countdown las beide Seiten 1301 bis
    1303 ms nach dem Zug, beide „2". Die übrigen Skips sind die der Missionen (Systemcheck 16,
    Blackout 4), wie in der CI auf main.
- Umgesetzt: Jede Zeitprüfung liest, was die Seite auf ihrer eigenen Uhr festhielt
  (`tools/panelfade.mjs`, `tools/pageclock.mjs`). Die Blende: ein MutationObserver hält Beginn und
  Ende fest, jedes Bild bis zum Ende Deckkraft und Stand der Blende; mindestens ein Bild muss das
  Gerät halb zeigen, wie auf main. Zeigt keines es so, scheitert die Prüfung an einem Bild zwischen
  halber und neun Zehntel Blende; gab es dort keines, wird übersprungen (`panel-close (fade)`) mit
  den Zeiten der gezeichneten Bilder. Die Nadel hält die Seite 60 ms in ihren Ausschlag an, sobald
  sich ihre Drehung nach dem Druck ändert (MutationObserver; `transitionrun` kommt erst mit dem
  nächsten Bild, unter Last nach dem Ausschlag), bis die Aufnahme sitzt. Die Ziele auf dem Handy
  werden gemessen, wenn die Animationen des Geräts auf der Uhr der Seite zu Ende sind (höchstens
  3 s, sonst übersprungen mit der Wartezeit). Die LED-Leiste merkt sich jede Seite vor den Drücken.
  Die Beweisläufe fanden sechs weitere Stellen derselben Art: Die Nadel hielt den späten Ausschlag
  der vorigen Probe fest (jetzt wartet der Rundgang, bis die Nadel auf der letzten Ablesung steht);
  figure-celebrate.png fand die Figur nach vier Aufnahmen gelandet (Last 42–57), und walk-cycle
  verfehlte auch auf main ohne Software-GL beide Schrittfenster (Last 24–38) — für die Aufnahmen der
  Figuren und des Schritts hält die Seite ihre Bilder an, bis die Aufnahme sitzt; eine Blende,
  während der die Seite gar kein Bild zeichnete, galt als Blende ohne Animation (jetzt
  übersprungen); und das Tempo des Menüs unter Software-GL (16,8 ms) entschied auch in Beweisläufen
  mit angehobenem Budget (Last 158) — es gilt jetzt, wo der Lauf das Budget des Gates hat, sonst
  steht es im Log; nudge.png wartete auf eine dritte Meldung, wo der langsame Lauf beide der Station
  schon unterwegs verbraucht hatte — jetzt übersprungen, mit den Zeiten der beiden. Jedes
  Frame-Fenster nennt die 1-Minuten-Last, unter der es lief, die Zusammenfassung die zu Beginn und
  am Ende; kein Budget geändert.

### H-5 Die Flucht des Rundgangs streift die Laborwache — Status: erledigt (B-blackout2, 43c8aad) · Größe: S

- Beobachtet 2026-11-18 in Läufen ohne Capture-Gruppen (`SHOTS_ONLY=run`): In 2 von 11 Läufen
  erfasste die Laborwache Anna auf der Flucht bei (21,8|16,6), als die Drohne bei (18,15) stand.
- Ursache: `server/src/drones.ts` las den Blick nach dem Schritt ab; der Schritt, der auf dem
  Wegpunkt landet, ließ keinen Weg übrig (atan2(0, 0)), und die Drohne sah zwei Ticks lang nach
  Osten, woher sie auch kam — auf wen sie eben vorbeigeflogen war. Das traf auch echte Crews:
  15 s und einer von fünf Alarmen. Jetzt behält sie den Blick, mit dem sie ankam
  (`server/test/drones.test.ts`); `tools/patrol.mjs` rechnet ebenso.
- Beleg: danach je Seed sechs Läufe ohne Capture-Gruppen bei Last 3–5, 18 von 18 ohne Sichtung.

### H-7 Jede Capture eines Laufs genommen oder mit Grund ausgelassen — Status: offen · Größe: M

- Mit sieben Paketen verlor Seed 93 filter-headers.png ohne Zeile und ohne Fehler (Review
  B-blackout3, 2026-11-19). Seither scheitert ein Lauf, in dem eine Aufnahme des Paketfilters
  am Ende noch scharf steht (`unshot`), aber nur dort. Allgemein hieße das: jeder Name, den
  `tools/groups.mjs` für eine laufende Gruppe führt, steht am Ende als genommen oder als
  ausgelassen mit Namen da. Dafür müssten die Gruppen je Mission sagen, was sie dort nehmen —
  heute führen sie Blackouts und den Systemcheck zusammen, und ein Blackout-Lauf lässt die
  Übungshalle mit einer Zeile `hall` aus, nicht mit jeder ihrer Aufnahmen; dazu Platzhalter wie
  `console-*.png`. Mehr als eine Stunde; nach dem Playtest.

### H-6 Die Flucht des Rundgangs wartet zwölf Sekunden zu viel — Status: erledigt (B-blackout3, 2026-11-19) · Größe: S

- Der Rundgang verlangt an jeder Strecke erst eine Lücke für eine um 1 s verspätete Figur und
  steigt nach je 12 s auf 0,7 s und 0,4 s ab (`tools/patrol.mjs` `LATE_STEPS`). Die 14 Felder
  der Flucht durch den Süd-Flur haben mit 1 s nie eine Lücke: Dort wartet er die 12 s jedes Mal
  umsonst (ohne Capture-Gruppen 17 bis 28 s je Lauf). Zu tun: je Strecke vorab rechnen, welche
  Stufe die Bahnen überhaupt hergeben, und mit ihr beginnen.
- Umgesetzt: Findet ein Gang keine Lücke, rechnet er einmal über die vorhergesagten Flüge der
  nächsten 12 s, ob eine Lücke für 1 s überhaupt kommt (`gapWithin`). Kommt keine, verlangt er
  0,7 s vom Start an, und zwar so lange, wie main sie verlangt hätte: bis Sekunde 24, dann
  0,4 s (`allowanceAt`). Kein Gang wird damit enger als auf main; `tools/patrol.test.mjs` hält
  das über die Phasen der Drohnen für die Flucht durch den Süd-Flur, den Weg zurück zum Reaktor
  und den Flur in beiden Richtungen fest, ebenso dass die Flucht in keiner Phase eine Lücke für
  1 s hat und dort im Mittel weniger als halb so lange wartet. Eine erste Fassung begann gleich
  bei der Stufe, die die nächsten 12 s brachten, und fiel danach nach 12 s auf 0,4 s: Sie ging
  manche Strecke enger als main (Review 2026-11-19), und unter Last sah eine Drohne Seed 12.
  So, drei Läufe Seed 12 ohne Capture-Gruppen neben einer Suite in Schleife (Last 6 bis 34),
  abwechselnd mit main: keine Sichtung, der knappste Gang mit 0,7 s Spielraum wie auf main, die
  Flucht 43,5–44,0 s gegen 51,5–56,3 s, der Sieg nach 304–305 s gegen 310–314 s.

### T-9 Tests an der Wanduhr — Status: erledigt (2026-11-13) · Größe: S
- Zwei Tests lasen die echte Uhr und wurden unter Last rot: `certificate.test.ts` (openssl liest
  seine Uhr zweimal, ein Lauf über eine Sekundengrenze machte aus 825 Tagen 825,00001; jetzt
  gerundet) und `coldOpen.test.tsx` (Zielleiste und Briefing rendern nach `Date.now()`, bei Last
  über 15 wurde aus „10:59" „10:58"; jetzt eingefrorene Uhr). Regel: Tests fälschen die Zeit.

### T-8 Signalkette: das Muster zählt — Status: erledigt (T-signal-grey, Merge 2026-11-14; zwei Review-Runden; Cloud-CI grün auf e26424b: Blackout 157 Captures; Blackout farblos ab Stufe 4) · Größe: S
- Uros beim Spielen: „Ist das Muster ganz ohne Nutzen?" Mit Legende ja: Die Pulte zeichnen je
  Farbe ein Muster und die Legende nennt es, aber die Lösung braucht nur die Farbe; die Spalte
  ist Dekoration, die wie eine Regel aussieht.
- Neu: In der letzten Stufe verliert die Anzeige ihre Farbe, die Zeichen erscheinen grau nur mit
  ihrem Muster; die Muster-Spalte der Legende ist dann der einzige Weg zur Farbe. Feld
  `greyFrom` (Standard letzte Stufe), Sichten ohne Farbwort in diesen Stufen, Löser über die
  Legende, Frühschicht-Hinweis, Panel mit kontrastreichem Muster, Plan neu erzeugt.
- Umgesetzt: `greyFrom` (leer = letzte Stufe mit Legende, 0 = nie, ohne Legende abgelehnt; im
  Editor „Farblos ab Stufe"). Ab dieser Stufe trägt jede Sicht ein Zeichen nur als Form und
  Muster, kein Farbwort (Negativ-Assertions über jede Sicht, im Smoke über den Draht); der Löser
  liest die Farbe über die Muster der Legende. Betrieb nennt die Stufe und dass die Legende
  jedem Muster seine Farbe gibt, die Werkstatt die Stufe, ab der die Anzeige farblos ist; dafür
  ist Betrieb gestrafft, jede Regel bleibt, und Blackouts Seite hält mit 168 Wörtern Fließtext
  die Grenze von 170 (zuvor 169, mit der grauen Stufe ungestrafft 194). Das Panel zeichnet die
  Zeichen grau mit 64 px, das Muster fett (jede Musterzelle ≥ 18 px, Tinte 9,4:1), dazu
  ANZEIGE · FARBLOS. Der Notizblock nimmt die Legende mit beiden Muster-Spalten, eine
  Leerstelle auseinander (37 Zeichen, Grenze 38): Jedes Pult findet seine Zeile direkt über das
  Muster. Der Editor sagt im Hilfetext, dass eine neue Kette auf 0 steht und erst ein leeres
  Feld die letzte Stufe gibt.
  Blackout: `greyFrom` 4, dritte Frühschicht-Notiz (mit Uros' zweitem Satz 132 Zeichen, Grenze
  120: „Die Farbe dazu steht in der Legende."), Plan mit vier grauen Ringen in Stufe 4. Der
  Walkthrough spielt die Stufe nach Plan (signal-grey.png, signal-grey-phone-932.png); Sieg
  548,8 s nach dem Lichtausfall, main 553,9 s (je ein Lauf unter Last 8–11).

### T-4 Leerlauf zu zweit — Status: wartet (Entscheidung Uros) · Größe: M
- Audit: Ben wartet 7,7 s am Reaktor auf die Sicherung, Anna 5 s vor der Notstrom-Tür. Optionen:
  Wartende lesen die nächste Quelle vor, oder eine kleine Nebenaufgabe (Ventil halten). Erst
  nach dem zweiten Playtest entscheiden.
- Studie G-2, Rang 1 (Keep Talking, Lovers): das Nadelventil — solange eine Station offen ist,
  wacht daneben alle 40–60 s eine Anzeige auf, die eine Hand braucht; verpasst, ein Alarm.

### T-5 Größere Räume — Status: erledigt (N-xxl, Merge 2026-11-05; Karte 36×22, Kamera reist 11,7 Kacheln, Sieg des Skripts 462 s) · Größe: L
- Räume ~9×7 (Serverraum 11×7), Flure 4 breit, Zwei-Kachel-Türen auf den Hauptwegen, Karte
  ~36×22, Laufwege ≤ 12 s, Decor ≥ 8 je Raum und Flur-Props alle 4 Kacheln, Drohnenrouten neu,
  Zeit per Messung, Kamera-Reisen vorher/nachher, Fixture/Harness/Smoke aus der Mission.
- Umgesetzt: Blackout 36×22 statt 27×17, dieselbe Schleife und Stationskette; Räume 9×7, der
  Serverraum 11×7 mit zwei Pfeilern, Flure 4 breit, die Hauptwege zwei Felder breit, nur die
  Türen, die Geräte sind, ein Feld (Ein-Feld-Öffnungen 15 → 6); je Raum 10–12 Möbel seiner Art,
  Wandschmuck in jedem Flur mindestens alle 4 Felder (Pfeiler im Ost- und Süd-Flur). Der
  längste Weg des Plans 11,7 s statt 9,2 s (ein Kerntest hält jeden unter 12 s), Seed 5 lost wie
  vorher. Flurwache auf dem langen Flur, Laborwache im Süd-Flur und Labor. Der Plan gewinnt mit
  42–43 % Restzeit (vorher 46–47 %), die 900 s bleiben. Die Kamera steht seitlich nur noch
  auf 63–69 % der Felder fest (88–97 %). Bakes bis 4096² Pixel und 8192 je Seite: die Flucht bei
  Dichte 2 wieder pixelgenau. Plan, Wege und Zahlen in `docs/art-bible.md`, `docs/gameplay.md`
  und im Audit-Addendum.

### P-1 Handy quer — Status: erledigt (N-phone, Merge 2026-11-05) · Größe: M
- Ein quer gehaltenes Handy zeigt das Labor, nicht das HUD: Zielleiste und Crew-Leiste falten
  sich bei 500 px Höhe oder weniger in eine Zeile von 44 px, das Weltband hält ≥ 65 % der Höhe,
  die Knöpfe rechts 2×2 und durchscheinend, Steuerung ≤ 30 % des Bands; Geräte und Blätter quer
  nachgeprüft; der Harness auch auf 932×430.
- Umgesetzt: eine Zeile über der Welt — LEDs über dem Ziel in einer Zeile, ein Funkspruch an
  seiner Stelle (höchstens zwei Zeilen), die Crew als Farbpunkte mit ihrem Tag 3 s nach jeder
  Änderung, der Wert der Laborkennung, Uhr mit Alarmmarken, Mikro, Notizen und Info als
  Symbolknöpfe; die Crew-Leiste unter der Welt entfällt dort. Bei 844×390 wächst die Leinwand
  von 289 auf 345 px, das Band unter der Leiste von 251 auf 302 px (64 → 77 % der Fensterhöhe),
  mit Funkspruch von 222 auf 302 px (57 → 77 %); bei 932×430 von 291 auf 342 px (68 → 80 %).
  Knöpfe rechts 2×2 zu 52 px, 8 px Abstand, 12 px vom Rand, 60 % Deckkraft bis zur Berührung,
  dann 2 s ganz; Steuerkreuz und Knöpfe decken 13,6 % des Bands (vorher 16,3 %, mit Funkspruch
  18,4 %), bei 932×430 10,8 %. Schnellchat neben den Knöpfen, Notizblock zwischen Steuerkreuz
  und Knöpfen, beide unter der Zeile. Alle sechs Geräte und die Relais-Konsole stehen auf
  844×390 und 932×430 ganz, ohne Scrollen, jedes Bedienelement ≥ 44 px, wie auf main. Harness:
  `game-phone-932.png`, `device-phone-932-<Station>.png`, `intro-phone-932.png`,
  `reading-notepad-landscape.png`. Zahlen in `docs/art-bible.md` („A phone held sideways").
- Das Buch quer: Bei 500 px Höhe oder weniger liegt es eine Seite auf einmal offen, nie als
  Doppelseite; der Bogen behält 30 em Breite in der Grundschrift (14 px, die Textgröße darauf)
  und nimmt die Höhe, die der Rahmen lässt; der Text scrollt im Bogen zwischen Kolumnentitel und
  Fußzeile, der Außenrand mit ihm. Die Seitenumbrüche bleiben, Seitenzahlen und Lesezeichen
  meinen dasselbe, das Blatt wendet sich wie bisher. Kopf, Laborkennung, Blättern und Zuklappen
  stehen in einer Spalte neben dem Bogen, wo der Rahmen 700 px breit ist; der Zettel der letzten
  Schicht links daneben, wo Platz ist. Vorher 4,6 px (844×390) und 5,6 px als Doppelseite
  (932×430), jetzt 14 px; Harness: `book-phone-landscape.png`.

### P-2 Buch auf dem Handy hochkant mit Notizblock — Status: erledigt (N-bookup, Merge 2026-11-05; 5,7 → 14 px) · Größe: S
- Hochkant (420×760) mit geöffneter Notizblock-Schublade fällt der Buchtext auf 5,7 px (wie vor
  P-1). Dieselbe Regel wie quer: eine Seite in Grundschrift ≥ 14 px, die im Bogen scrollt,
  Umbrüche gleich; Capture `book-phone-notepad.png`.
- Umgesetzt: Hochkant bis 560 px Breite gilt die Regel von quer, Schublade zu oder offen. Bis
  480 px Breite gibt der Bogen Papier statt Schrift her: die Spalte bleibt 25,2 em, der Bundsteg
  0,7 em, der Außenrand 2,7 em (das „Notieren" passt auch bei „Groß"), die Daumenregister treten
  zurück. Bei 420×760 vorher 12,3 px (Schublade zu) und 5,7 px (offen), jetzt 14 px; 1440×820,
  1280×720 und 844×390 unverändert.

### G-1 Grafik 2 — Status: erledigt (N-graphics2, Merge 2026-11-07; Kostentabelle in der Art-Bible) · Größe: L
- Maßstab sind Profi-Spiele (Alien: Isolation, Darkwood, Among Us, Enter the Gungeon, Hotline
  Miami, Dead Cells, Half-Life; was jedes tut, steht in `docs/art-bible.md`). Jede Wirkung
  höchstens 0,5 ms je Frame auf dem Canvas-Pfad (Hauptthread 4× gebremst, Software-Canvas) und
  0,3 ms Hauptthread auf dem GL-Pfad, verschränkt gegen den Stand davor gemessen; was darüber lag,
  wurde gekürzt oder ausgelassen.
- 1 Notlampen werden nach dem Blackout zu Rundumleuchten: zwei Keulen, eine Umdrehung in 3 s
  (reduzierte Bewegung 6 s, ohne Flackern), Bloom an der Linse; +0,36 ms zeichnen, +0,22 ms
  Sicht. Ausgelassen: die Keulen zusätzlich aus der Dunkelheit schneiden (+1,3 ms).
- 2 Tiefe: Wer hinter Regal, Rack, Spind, Aktenschrank oder Pfeiler steht, zeigt nur den
  oberen Teil; Namen und Drohnen darüber, Schatten darunter; +0,11 bis +0,30 ms.
- 3 Farbabstimmung je Phase (mit Strom warm, Blackout blaugrau, Flucht unverändert, Sieg hell),
  Übergang 1,5 s; +0,24 bis +0,33 ms. Gekürzt: eine Wäsche statt Multiplizieren (2,2 ms).
- 4 Lampenkegel mit weichem Rand und hellem, warmem Kern, Glanzpunkt an der Linse, Streifen auf
  Lino und Stahl, Staub dichter im Kern; der Kegel des Partners ist überall zu sehen, auch ohne
  seine Figur; +0,51 bis +0,93 ms, jede Wirkung ≤ 0,45. Gekürzt: Partnerkegel 5 statt
  7,5 Kacheln, sein Schein 1,6 statt 2,8 (ganzer Kegel 0,9 ms); warmer Kern nur der eigene.
- 5 Drohnen: Positionslichter rot und grün, 1 Hz versetzt, Rotorring, Lichtfleck vor ihnen am
  Boden (rot bei Alarm), weicher Schatten; +0,11 bis +0,25 ms.
- 6 Figuren: Armschwung, Drehung in drei Schritten, Hände am Pult, Lesen mit Blatt und gesenktem
  Kopf, beim Lösen 60 ms Halt von Figuren und Kamera mit weißem Blitz; reduzierte Bewegung
  behält nur die Haltungen; +0,05 bis +0,27 ms.
- 7 Bodenspuren je Raumart (Kaffeeringe, Blätter, Pfützen, Reifenspuren, Kabelbinder, Ruß am
  Sicherungskasten und am Reaktor), Fahrspur und Pfeile zum Ausgang in den Fluren; eine Schicht
  der Ausstattung des Clients, die Mission und Validierung nie sehen; gebacken, ±0,1 ms.
- Beweis: Tests je Punkt; Captures `beacon-sweep-a/b`, `depth-behind-shelf`, `grade-blackout`,
  `beam-core`, `drone-close`, `pose-console`, `pose-reading`, `decals-lab`; Harness: Blackout
  140 Captures, Systemcheck 89, je 0 Fehler mit und ohne `SHOTS_SOFTWARE_GL`, jedes Fenster
  16,7–16,8 ms p95 wie auf main (offene Panels unter Software-GL 33,4 wie dort). Die Flucht
  liegt auf der 4×-Bank an der Kante (16,6 von 16,7 ms Arbeit, p95 33,2 ≤ 33,4); Zahlen in
  `docs/art-bible.md` (Cost, Open).

### N-6 Pacing und Stationsfolge — Status: wartet (Daten) · Größe: ?
- Erst nach N-4 und dem zweiten Playtest messen (`runs.jsonl`): Ziel, dass eine Erstspieler-
  Crew Station 2 in 5 Minuten schafft. Offene Fragen aus dem Audit: Zeitlimit beim ersten Lauf,
  Notstrom als zweite Station, dritter Spawn, Größe der Schleife.
- Datenpunkt 2026-11-05, Karte 36×22: Die Skript-Crew gewinnt 462–502 s nach dem Blackout
  (40–43 % von 900 s übrig, davon bis 35 s Warten auf Drohnenlücken); der Harness warnt ab unter
  40 %. Vorschlag: Normal 1000 s (Entspannt/Hart skalieren mit), Entscheidung nach dem Playtest.
- Datenpunkt 2026-11-18, neue Stationsfolge (B-blackout2: Anlaufsteuerung, Paketfilter,
  Wechselplatz), je Auslosung ein Lauf der Skript-Crew, lokal bei Last 3–5: Signalkette 542 s,
  Funkpult 577 s, Notstromkasten 578 s nach dem Blackout — 36 s auseinander, keine Station
  angepasst. Auf der Uhr des Reducers (reines Spiel, `core`): Anlaufsteuerung 14 s,
  Paketfilter 48–52 s (eine Welle, neun Pakete, `fallSec` 14; zwei Wellen zu fünf wären
  57–67 s, drei zu sieben 77–83 s), Serverraum 4–6 s, Wechselplatz 1–8 s. Im Rundgang kostet
  die zweite Station 279–293 s, davon 13 s Spiel: der Rest sind die Captures des Harness
  (Menüs, Lesen, Notiz, Stupser) — und 12 s nach dem Serverraum sind der Stehbeweis.
  `timeLimitSec` 960. Die Regel (Entscheidung 2026-11-18): Die Skript-Crew behält im
  langsamsten Lauf mindestens 40 % der Uhr, gemessen ohne Capture-Gruppen (`SHOTS_ONLY=run`:
  nur die 15 Aufnahmen des Laufs selbst, die meisten nach dem Sieg). So gemessen gewinnt sie
  nach 334–336 s (Signalkette), 290–300 s (Funkpult) und 337–339 s (Notstromkasten) und behält
  63 bis 70 % von 960 s; main mit der alten Folge, gleich gemessen: 242 s, 73 % von 900 s — die
  neue Folge ist für das Skript also 48 bis 97 s länger. Seit 2026-11-19 wartet der Rundgang
  auf Lücken, die auch eine um 1 s verspätete Figur noch durchlassen (auf der Flucht durch den
  Süd-Flur 0,7 s: mehr lässt die Laborwache nie): Damit gewinnt das Skript nach 350 s (Seed 12),
  310 s (56) und 365 s (93) statt 333, 290 und 337 s, das Mehr fast ganz auf der Flucht; es
  behält 62 bis 68 %, die Regel hält. Der Capture-Lauf lässt 38–39 % übrig
  und taugt nicht als Maß: Mit ihm lag schon main mit der alten Folge bei 34 % von 900 s
  (Cloud-CI auf 32ba492, Sieg nach 554 s), seit die Capture-Blöcke gewachsen sind.
- Wo die 48 bis 97 s liegen (ohne Capture-Gruppen, 2026-11-19; Sekunden vom Öffnen der Station
  bis zu ihrer Lösung, der Weg dorthin eingerechnet; je Seed sechs Läufe, auf 1 s gleich):

  | Platz | main (alte Folge) | Seed 12 | Seed 56 | Seed 93 |
  | --- | --- | --- | --- | --- |
  | 1 | Notlicht 17 | Notlicht 17 | Notlicht 17 | Notlicht 17 |
  | 2 | Notstromkasten 50 | Anlaufsteuerung 61 | Anlaufsteuerung 61 | Anlaufsteuerung 61 |
  | 3 | Signalkette 21 | Paketfilter 68 | Paketfilter 69 | Paketfilter 72 |
  | 4 | Serverraum 39 | Serverraum 18 | Serverraum 18 | Serverraum 17 |
  | 5 | Funkpult 35 | Signalkette 93 | Funkpult 45 | Notstromkasten 88 |
  | 6 | Reaktor 41 | Reaktor 38 | Reaktor 44 | Reaktor 43 |
  | Sieg (mit Flucht) | 242 | 334 | 289 | 337 |

  Zwei Gründe, beide ablesbar. Erstens laufen Paketfilter und Anlaufsteuerung auf einer Uhr
  (48–52 s und 14 s auf der Uhr des Reducers, für das Skript wie für Menschen), während die
  Stationen, an deren Platz sie stehen, das Skript fast nichts kosten und Menschen Minuten des
  Lesens: Die Zeit des Skripts überzeichnet das Wachstum für eine echte Crew. Zweitens wird der
  Wechselplatz jetzt mit beiden Drohnen gespielt, nach dem ersten Notfall, und sein Abschnitt
  trägt die 12 s des Stehbeweises im Serverraum: Signalkette 93 s statt 21 s (ihr Pult A am
  Ostende des Flurs, das Klemmbrett am Westende, die Flurwache dazwischen), Notstromkasten 88 s
  statt 50 s. Der Serverraum ist dafür 21 s kürzer: Vor ihm fliegt keine Drohne mehr.
- Datenpunkt 2026-11-19 (B-blackout3), ehrlich gemessen: Vor jedem Schritt, den er mit Captures
  auf 25 bis 75 s schätzt, stand der Rundgang auch ohne Capture-Gruppen bis zum Notfall bei 250 s
  still (Seed 12: 51 bis 56 s Leerlauf, dann vier Stufen der Signalkette in 5 s; Seed 93: 33 s).
  Seit dem Paket fragt ein Lauf ohne Capture-Gruppe die nackte Länge des Schritts, gut dreimal
  die längste gemessene (`clearOfEmergencies`); kein Notfall schneidet dabei eine Station. Das
  Paket: Pult A der Signalkette im Archiv statt am Ostende des Flurs, das Wartungsbuch an der
  Westwand des Labors, der Paketfilter mit sieben statt neun Paketen, die Flucht ohne die 12 s
  aus H-6. Je Seed drei Läufe; Zelle: Sekunden, darin E (Leerlauf vor dem Notfall) und G (Warten
  auf Drohnenlücken), wo nicht null:

  | Platz | alte Folge (28bc1cd, Seed 5) | main 12 | main 56 | main 93 | Paket 12 | Paket 56 | Paket 93 |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | 1 | Notlicht 17 | 17 | 17 | 17 | 17–18 | 17 | 17 |
  | 2 | Notstromkasten 50 | Anlauf 60–62 | 60–61 | 61 | 61–65 | 60–61 | 60 |
  | 3 | Signalkette 21 | Paketfilter 68 | 69 | 72–73 | 62 | 64 | 62–63 |
  | 4 | Serverraum 38–39 (G 13) | 18 | 18 | 17–18 | 18–19 | 18 | 18 |
  | 5 | Funkpult 35 (G 6–7) | Signalkette 40–41 (G 4) | Funkpult 51–52 (G 9–10) | Notstromkasten 54 (G 8) | Signalkette 43 (G 5) | Funkpult 48–49 (G 4) | Notstromkasten 49 (G 5–6) |
  | 6 | Reaktor 40–41 (G 9–10) | 41–50 (E 0–8, G 5–7) | 48–49 (G 15) | 44–45 (G 15–16) | 55–56 (G 18) | 50 (G 17–18) | 34–35 (G 7) |
  | Flucht | 40–42 (G 3–4) | 56–57 (G 19) | 56–58 (G 19–21) | 59 (G 22) | 46–47 (G 10) | 47–48 (G 10) | 42 (G 5–6) |
  | Sieg | 243 (G 33) | 299–309 (G 28–30) | 321–322 (G 44–45) | 324–325 (G 45–46) | 304–308 (G 32–33) | 304–306 (G 31–32) | 282–302 (G 17; im Review einmal E 6) |

  Der Rundgang der alten Folge lässt keiner verspäteten Figur Spielraum; ohne G gerechnet liegt
  sie bei 210 s, das Paket bei 265 bis 273 s. Der Rest sind die Uhren von Paketfilter (41 bis
  43 s) und Anlaufsteuerung (13 bis 15 s), die die Stationen der alten Folge nicht hatten. Am
  Reaktor kann der Rundgang noch auf den Notfall bei 250 s warten (im Review auf Seed 93 6,2 s:
  299 s statt 282). Die abwechselnde Reihe des Reviews (2026-11-19) gab dem Paket 299 bis 307 s,
  main 310 bis 326 s. Die drei Auslosungen liegen 282 bis 308 s, 26 s auseinander (Ziel 30 s);
  300 s hält Seed 93 meist (282 bis 302 s), 12 und 56 liegen 4 bis 8 s darüber, fast
  ganz im Weg zum Reaktor, in den der Notfall bei 250 s fällt — auf Seed 12 auch der längere Weg
  vom Archiv dorthin, den das gerechte Pult A kostet. Die Anlaufsteuerung bleibt (Entscheidung
  2026-11-19: ihre Plätze nennen Texte, die auf das Rendern warten). Die sieben Pakete bleiben:
  Jede Auslosung läge auch mit sieben mehr als 30 s über der alten Folge, neun kosten nach der
  Zeile des Paketfilters 6 bis 9 s mehr. Verworfen, weil das Skript stockte oder die Maschine
  überlastet war (Lauf außerhalb des Tempos um 1,4 bis 12,2 s, Last 15 bis 131): Paket 12 einmal
  (324 s, dabei eine Sichtung am Schott nach 12 s Stillstand), Paket 93 einmal (328 s), main 56
  einmal (439 s), main 93 einmal (339 s), alte Folge einmal (288 s).
- Studie G-2, Rang 4 (Escape Academy, Escape Simulator): ein Lehrgang ohne Uhr — der erste Lauf
  einer Crew ohne Uhr, dann Übungshalle, Tutorial und Blackout, je Schritt eine neue Idee; die
  Missionen ohne Uhr aus G-2 sind das Werkzeug dafür.
- Plätze je Station (M-three, `core/test/hands.test.ts`), gegen die größte Crew der Mission:
  Blackout hat zu dritt überall genug (Notlicht 3, Anlaufsteuerung 4, Paketfilter 3,
  Serverraum 3, am Wechselplatz Signalkette 3, Funkpult 3, Notstromkasten 3, Reaktorstart 4). Die Kettenreaktion (Crew von drei) gibt fünf von sechs Stationen
  nur zwei Plätze, Pult und Handbuch: Lastverteilung, Kühlkreislauf, Freigabecode,
  Resonanz-Dämpfung und Leitungsnetz je 2, Synchron-Abschaltung 4; ihre drei Plattentüren halten
  ohne `untilSolved` und zählen nicht. Die Doppelschicht (Crew von vier): Notstrom-Brücken,
  Freigabecode, Kühlkreislauf, Funkfeuer und Druckausgleich je 2, Leitungsnetz 3, Not-Aus beider
  Flügel 4. Das Labor `doppelpult-drei` (Crew von drei) bleibt, wie es ist: sein Kabelkasten
  nach der Signalkette hat zwei Plätze, Pult und Buch; acht Testdateien bauen auf ihm. Nicht
  gepatcht: nach dem Playtest entscheiden, ob die Prototypen eine Hand mehr bekommen (Platte bis
  zur Lösung, Teil, zweite Quelle) oder ihre Crew kleiner wird.

### N-7 Ein Notfall wirft den Fortschritt der offenen Station weg — Status: im PR (N-resume) · Größe: M

- Entscheidung Uros 2026-11-19: Die Crew behält, was sie sich erarbeitet hat. Die offene Station
  ruht im Notfall (`GameState.resting`), nimmt nichts an, ihre Uhr steht; danach ist sie ohne
  zweites Einschalten wieder da. Was erledigt war, bleibt; was auf einer Uhr unterwegs war,
  verfällt ohne Alarm (Vertragspunkt `resume(def, state, at)`; Tabelle je Modul in
  `docs/gameplay.md`, „An emergency and the open station"). Anders als unten skizziert verschiebt
  kein Modul Zeiten um die Notfalldauer: Unterwegs-Zustände werden abgesagt, nicht eingefroren.
- Bewusst so: Ein zu sperrendes Paket, das zwischen dem letzten Tick des Raums und dem Beginn
  des Notfalls den Kern erreicht, verfällt mit seiner Welle ohne Alarm. Die Zugangskontrolle
  läuft auf der Wanduhr weiter: Tokenperioden rücken vor, abgelaufene Sperren sind danach gelöst.
- Vorher (Analyse, bleibt als Begründung stehen):
- Absicht, kein Versehen: `startSabotage` (core `actions.ts`) setzt `puzzleState` auf `null`,
  seit es Notfälle gibt (aa184f7). `puzzleState` ist zugleich „die Station ist an": Ohne ihn
  zeigt keine Sicht ein Panel, die Uhr der Station (`dueAt`) ruht, die Drohnen-Deckung
  (`headsDown`) entfällt. Nach dem Notfall schaltet E die Station neu ein — mit neuer Instanz.
- Seit B-blackout2 trifft das den Wechselplatz: Die Signalkette verliert bis zu vier Stufen,
  die Anlaufsteuerung eine, der Paketfilter seine Welle (Notfälle beginnen nach drei Stationen).
- Fortschritt behalten kostet mehr als eine Zeile: ein zweites Feld im Zustand (ruhende
  Instanz) samt Snapshot-Schema und Default für alte Snapshots; jedes Modul mit absoluten
  Zeiten im Zustand muss sie um die Notfalldauer verschieben können (Paketfilter-Welle,
  Impuls der Anlaufsteuerung, Token der Zugangskontrolle, flüchtige Zeichen der Signalkette,
  Fenster des Hebels) — ein neuer optionaler Vertragspunkt `resume(def, state, pausedMs)` mit
  Eigenschaftstests je Modul; dazu Sichten, Bericht (Stationszeiten) und der Smoke. Kleiner
  Schnitt, falls gewünscht: nur die Stufe behalten (`stage`-Feld der Module mit Stufen), die
  Instanz der Stufe neu auslosen — braucht denselben Vertragspunkt, aber keine Zeitverschiebung.
- Vorbild: Among Us wirft Aufgaben bei Sabotage nicht zurück; Keep Talking kennt keine Pause.

## Betrieb und Verbindung (2026-11-12)

Anlass: Uros flog am 10.11. im Zug aus einer laufenden Partie. Der Server läuft auf Render
(Free-Plan); jeder Deploy, jeder Spin-down nach 15 min Stille und jeder Neustart löscht alle
Räume, die nur im Speicher liegen. Der Push `099bbcb` um 17:39 ist der wahrscheinlichste
Auslöser. Vorbild für das Verhalten: Dota 2 (das laufende Spiel bindet dich, Rückkehr jederzeit,
Verlassen nur ausdrücklich), Jackbox (Code plus Name setzt dich auf jedem Gerät wieder auf
deinen Platz), Overcooked 2 (die Crew wählt zwischen Warten und Weiterspielen).

### R-1 Deploy nur, wenn niemand spielt — Status: entfällt (Entscheidung Uros 2026-11-12) · Größe: –
- Auto-Deploy bleibt an; Uros bestimmt, wann auf main gepusht wird, und damit den Deploy-
  Zeitpunkt. Claude pusht nur auf Ansage. Vor einem Push zeigt `/health` (R-5), ob eine Partie
  läuft. Ein Deploy-Gate per Workflow war gebaut und wurde wieder verworfen.
- Offen bei Render: Abschaltfrist auf 120 s (`maxShutdownDelaySeconds`), sobald R-2 die Frist
  für die Schnappschüsse braucht.

### R-2 Spielstand überlebt den Neustart — Status: erledigt (R-snapshot, Merge 2026-11-13; drei Review-Runden; Harness-Übung: SIGTERM 0,1 s, alle Seiten 0,6 s nach dem Hochfahren zurück, Schnappschuss 7,9 kB) · Größe: L
- SIGTERM: Räume einfrieren (Wartungspause), jedem Client einen mit `ROOM_SECRET` (AES-GCM)
  verschlüsselten Schnappschuss schicken, geordnet schließen; dazu 2 s nach jeder Tat und alle 10 s,
  solange die Uhr läuft, ein Schnappschuss, wenn sich etwas geändert hat. `resume` trägt den
  Schnappschuss mit; kennt der neue Server den Raum nicht, stellt er ihn daraus her, bleibt in der
  Pause, bis die Crew zurück ist, nimmt in den ersten 10 s den neuesten Stand. Raumcode bleibt,
  Einladungslinks gelten weiter.
- Beweis: Smoke tötet den Server mitten im Lauf (SIGTERM), startet ihn neu, die Partie geht ohne
  Zeitverlust weiter; Harness `restart-recovered.png`; Fehlen von `ROOM_SECRET` steht im Log.
- Umgesetzt: Schnappschuss 2 s nach jeder Tat, alle 10 s, solange die Uhr läuft, nie für bloße Wege,
  gepackt (Deflate) und nur, wo sich etwas geändert hat — Blackout mitten im Lauf 7,9 kB statt 25,6
  kB, beim Laufen 44 kB je Platz und Minute statt rund 690 kB, 0,14 ms je Versiegeln; SIGTERM friert
  ein (`wartung`), schickt `restart`, schließt mit 1012, Exit 0 in 0,1 s; Wiederherstellung beim
  `resume`, 10-s-Fenster bis zur ersten Tat der Crew; Startseite zeigt die Karte aus dem
  gespeicherten Schnappschuss; Zuschauer fragen 30 s nach; Drohnen stehen in jeder Pause still,
  statt neu anzufangen. Smoke: SIGTERM (Frist um genau die Ausfallzeit verschoben) und SIGKILL
  (höchstens 10 s der Wege verloren). Harness `restart-maintenance.png`, `restart-recovered.png`, wo
  er den Server selbst startet (`SHOTS_SERVER`, CI jetzt auch).
- Die Minute dazwischen (Render hält die alte Instanz 60 s nach dem Umschalten): Jeder Schnappschuss
  nennt seine Instanz, der beim SIGTERM ist `final`. Mit einem fremden, nicht letzten wartet der
  Raum bis zu 90 s ab dem ersten, der so wiederkommt, wie lange die Instanz auch läuft („EINSATZ
  WIRD WIEDERHERGESTELLT"), bis der letzte kommt; ein letzter wartet nie, ein zu später steht mit
  beiden Nummern im Log. Smoke: zwei Server nebeneinander, Finn wartet auf dem neuen, bis Eva und
  Gus nach dem SIGTERM des alten kommen; nach SIGKILL ist der Raum 90 s nach dem ersten
  Wiederkommen zurück.
- Schnappschüsse überdauern Deploys: Unbekannte Schlüssel gehen durch, Modulzustände werden nur nach
  ihrem Typ geprüft, und neue Felder im Spielzustand brauchen einen Vorgabewert — der Test zu
  `test/fixtures/blackout-snapshot.json` (Schnappschuss des Builds davor) wacht darüber.
- Offen bei Render: `ROOM_SECRET` setzen, `maxShutdownDelaySeconds` auf 120.

### R-3 Der Einsatz bindet die Crew — Status: erledigt (R-reconnect, Merge 2026-11-12; drei Review-Runden, Harness Blackout 147 Captures mit Abbruch-Übung) · Größe: L
- Dienstausweis je Browser (localStorage) statt Token im Tab; Startseite zeigt bei laufendem
  Einsatz die Karte „Zurück zum Einsatz / Einsatz aufgeben" und sperrt andere Räume; Pause bei
  Abbruch mit Zähler, nach 60 s (später 20 s) „Ohne <Name> weiter", die Person bleibt gebunden
  und kann jederzeit zurück; „Einsatz aufgeben" gibt den Platz frei, unter `players.min` endet
  der Lauf „EINSATZ ABGEBROCHEN"; Platz übernehmen per Code und Namen von einem anderen Gerät;
  der Getrennte sieht eine eigene Karte mit Zähler und Versuch; Leitung gilt nach 5 s ohne
  Uhrantwort oder 20 s Stille als tot, Wiederverbinden sofort bei Netz- und Tab-Rückkehr.
- Fehler aus dem Audit: ein Abbruch konnte eine pausierte Partie durch die Flucht beenden.
- Beweis: Core-, Server-, Client-Tests; Smoke mit 70-s-Abbruch, Aufgeben, Übernahme; Harness
  `pause-waiting`, `continue-without`, `reconnect-overlay`, `rejoin-card`, `takeover`.
- Die Pause bei Abbruch ist am 2026-11-14 auf Wunsch von Uros ersetzt worden (R-6): Der Lauf geht
  weiter, „Ohne X weiter" steht seither in der Leiste über der Welt statt auf einer Karte, und die
  Wartung eines Neustarts wartet nur auf die, die dabei in der Leitung waren.

### R-4 Funk zwischen Mobilnetzen — Status: teils erledigt (C-talk, 2026-11-15) · Größe: M
- Ohne TURN-Server verbinden sich zwei Handys in verschiedenen Mobilnetzen meist nicht. Seit
  C-talk ist STUN standardmäßig an (`?stun=1` ist weg); die ICE-Server nennt der Server
  (`ICE_SERVERS`), ein TURN-Dienst kommt per Render-Dashboard dazu, ohne Code. Offen: welcher
  TURN-Dienst (Entscheidung Uros).

### C-talk Sprechverbindung übers Internet, getippter Chat — Status: im Branch C-talk (2026-11-15) · Größe: M
- Uros meldet am 2026-11-15 „voice funktioniert nicht" auf escapelab.onrender.com. Ursache im
  Code: ohne `?stun=1` keine ICE-Server, also nur Host-Kandidaten — zwischen zwei Netzen kommt
  keine Verbindung zustande. Jetzt nennt der Server die ICE-Server (`ICE_SERVERS`, sonst
  öffentliches STUN); eine Verbindung, die scheitert, nicht kommt oder 6 s abgerissen bleibt,
  wird nach 3/6/12/24/30 s neu aufgebaut, und Lobby und Welt sagen „Keine Sprechverbindung zu
  Ben". Opus mit FEC, DTX, mono, 32 kbit/s.
- Getippter Chat in Lobby und Lauf: `T` oder ✎, 120 Zeichen, drei auf einmal und eine je 2 s,
  Sprechblase, HUD-Zeile und die letzten acht Zeilen im Log (`docs/gameplay.md` „Typed chat").
- Offen: NAT-Durchgang ist lokal nicht beweisbar (localhost); ein Test über zwei Netze, und ob
  ein TURN-Dienst nötig wird (R-4).

### R-alone Keine zweite Person mehr nötig — Status: im Branch R-alone (2026-11-15) · Größe: M
- Entscheidung Uros am 2026-11-15 auf die Frage mit den Alternativen: „Regel ganz weg". Die
  Architektur-Invariante „Niemand bedient eine Station allein" entfällt: Eine Eingabe zählt, wer
  sonst auch wo steht. `backupsOf`, die Abweisung „Eingabe gesperrt: … steht niemand" und der
  Beweis der Validierung, dass zwei Verschiedene zugleich an Station und Quelle stehen können,
  sind weg; die rote LED „KEIN PARTNER" auch.
- Bleibt: Stationen mit zwei Pulten bleiben eine Instanz mit zwei Hälften, ihre Module verlangen
  weiter die zweite Person, wo ihre Eingaben es tun („Am sendenden Pult steht niemand.", „Am Rack
  steht niemand.", „Am Prüfpult steht niemand."), und die Validierung zwei Verschiedene an den
  Pulten; die PARTNER-LED nennt dort, wer am anderen Pult steht (`atOtherConsole`, „· Funk"
  mit der Stationssprechanlage). Stationen der ganzen Crew, Plattentüren, Schlüssel, Sicherung
  und die Sicht nach Anwesenheit bleiben, wie sie sind; die Sprechanlage (`intercomOf`) auch.
- Offen für Uros: An einer Station mit einem Pult kann jetzt eine Person allein zwischen Pult und
  Quelle pendeln, während die andere nichts tut; ob Blackout dafür neue Gründe zum Teilen
  braucht, zeigt der Playtest (T-4, N-6).

### R-5 Sichtbarkeit — Status: erledigt (R-reconnect, Merge 2026-11-12) · Größe: S
- Server loggt Beitritt, Wiederverbinden, Abbruch, Abweisung, Weiter-ohne, Aufgeben, Übernahme,
  Laufende je eine Zeile; `/health` zählt Räume, laufende Partien, Spieler, Zuschauer, nennt
  Laufzeit und Commit (`RENDER_GIT_COMMIT`).

### R-6 Kein Stillstand, wenn eine Leitung abreißt — Status: erledigt (R-nopause, Merge 2026-11-14, 5020329; zwei Review-Runden und zwei Deltas; Cloud-CI grün auf 4b272b7, Check und Walkthrough; Neustart wartet nur auf Plätze, die beim Versiegeln online waren; leere Leitung hält als Wartung) · Größe: M
- Uros 2026-11-14 mit Screenshot der Karte „MISSION PAUSIERT · Warten auf uros": „Sollte man das
  Spiel im Hintergrund nicht stoppen, wenn jemand weg ist? Alles sollte gleich bleiben und danach
  fortführen." Kehrt die Dota-Pause aus R-3 um: Uhr, Patrouillen und Notfälle laufen weiter, der
  Platz bleibt gebunden, wer zurückkommt, spielt sofort weiter; die Pausenkarte bleibt nur für die
  Wartung (R-2). Der Ausgefallene steht still, hält, was er hielt, und wird von Patrouillen nicht
  gesehen; Notfälle würfeln ohne seine Konsole; „Ohne X weiter" nach 60 s (später 20 s) bleibt in
  Crew-Leiste und HUD, weil Stationen zu zweit bedient werden. Vorbilder: Overcooked 2, Among Us,
  Deep Rock Galactic (die Mission läuft, der Platz bleibt offen).
- Umgesetzt: `paused` gibt es nur noch für die Wartung; ein Abbruch hält den Avatar samt Platten und
  Luke, Drohnen übersehen ihn, Konsolen und Ventile brauchen Hände in der Leitung, das Relais
  würfelt für die Crew in der Leitung neu, sobald eine Leitung 5 s weg ist (ein Neuladen würfelt
  nichts). Die Leitstelle sagt „Bens Leitung ist weg." einmal an, die Crew-Leiste graut Ben mit
  „getrennt · 0:12", die Leiste über der Welt bietet nach 60 s (später 20 s) „Ohne Ben weiter" oder
  allein „Einsatz abbrechen"; die Karte des Hauptmenüs zählt die Uhr herunter. Die Wartung eines
  Neustarts wartet nur auf die Plätze, die beim SIGTERM (oder im letzten Schnappschuss) in der
  Leitung waren; wer vorher weg war, bleibt weg wie zuvor, mit der Wartezeit seines Abbruchs — ein
  Abbruch wird nie über einen Deploy zur Pause (Entscheidung 2026-11-14). Ist niemand der Crew mehr
  in der Leitung, hält der Lauf ab dem letzten Abbruch als Wartung, bis der Erste zurück ist
  („WARTUNG · NIEMAND AUF DER LEITUNG"); der Raum schließt nach 10 Minuten leer wie bisher
  (Entscheidung 2026-11-14).
- Beweis: Core-, Server-, Client-Tests (auch: eine Crew von zwei, beide weg, einer zurück); Smoke;
  Harness `away-badge` (Uhr gegen die Wanduhr), `continue-without`, `rejoin-card`; der
  Neustart-Drill mit Cem, der vor dem SIGTERM weg ist: der Einsatz läuft weiter, sobald Anna und
  Ben zurück sind.

## Geplant (2026-11-12, Vorbilder je Punkt)

### V-1 Zwei Stimmen und eine Leitstelle, die reagiert — Status: erledigt (V-voices, Merge 2026-11-14; vier Review-Runden; Cloud-CI grün auf f5e2785; Render der 48 Zeilen durch Uros offen; kleiner Rest: der Guard der Notfall-Zeilen lässt „ohne Alarm"/„ohne Strafe" noch durch) · Größe: M
- Vorbilder: Payday 2 (Bain koordiniert, reagiert auf Alarme, warnt vor der Zeit, viele
  Varianten je Ansage), Hitman (Diana: ruhig, kommentiert, bewertet am Ende), Portal 2
  (Anlagen-Durchsage und Person sind zwei Stimmen), Alien: Isolation (Durchsagen folgen dem
  Zustand der Station), Left 4 Dead (Varianten, damit sich nichts wiederholt).
- Zweite Stimme für die Durchsage der Anlage im Intro, Helmut bleibt Operator am Funk. Der
  Operator reagiert auf den ersten Alarm, auf 5, 2 und 1 Minute Restzeit, auf den Notfall, und
  spricht ein Debriefing für Sieg und Niederlage; zwei bis drei Varianten je Hinweis und Lösung,
  pro Lauf per Seed gewählt; Funkprobe in der Lobby, wenn alle bereit sind. Grob 8 000 Credits.
- Beweis: Manifest-Tests je Zeile, Varianten-Wahl deterministisch je Seed, Harness hört die
  neuen Momente (Audio-Probe), `docs/sound.md` aktualisiert (nennt heute noch 47 Zeilen und
  Thorsten).

### V-2 Musik mit einem Thema, im Geist von Expedition 33 — Status: erledigt (M-music, Merge 2026-11-14; zwei Review-Runden; Cloud-CI auf ac29d77 grün; Render der Partitur offen, Befehle unten) · Größe: L
- Uros 2026-11-14: „Die Musik im Hauptmenü ist ein einfacher Ton mit Störung" und „Musik will
  ich wie Expedition 33." Gemessen: Das Titelthema ist, wie sein Prompt es verlangte, ein dunkles
  Pad über einem Drone (RMS −14,5 dBFS, Crest 14,5 dB, gleichförmig); die drei Takes des
  Anlagenbrummens kamen fast stumm (−50 dBFS mit einem Klick), +31 dB machten den Klick im Menü
  zum Knacken.
- Vorbild: Clair Obscur: Expedition 33 (Lorien Testard): ein Motiv, das bleibt, Klavier und
  Streicher, eine Stimme ohne Worte, ein Bogen der Dynamik, elektronische Farbe gegen akustische
  Wärme, französisch-romantische Melancholie; hier die Nachtschicht einer Forschungsanlage der
  1980er, die Elektronik ein Analogsynthesizer. Nichts kopiert: ein eigenes Motiv, kein Name im
  Plan.
- Umgesetzt: die ganze Musik als eine Partitur (`score` in `audio/catalog.json`), ein
  Kompositionsplan für Eleven Music (`music_v2_5`) mit acht Abschnitten in einer Generation —
  Titelthema 93,3 s, Lobby 61,3 s, Titel der Eröffnung 40 s, drei Stems je 72 s, zwei Endthemen
  je 40 s, zusammen 490,7 s —, A-Moll, 90 bpm, das Motiv in jedem Abschnitt, die Dämmerung in
  C-Dur. Takes warten immer aufs Ohr: `/sounds` zeigt je Take eine Zeile mit jedem Stück in der
  Reihenfolge des Plans und den einen Befehl, der ihn ganz behält; `--keep score=<n>` schneidet ihn
  an den Taktgrenzen des Plans, als AAC mit 160 kbit/s, jedes Stück auf −19 LUFS (BS.1770). Im
  Spiel loopen Stems und Titelthema auf den Takten aus dem Manifest, die Lobby blendet auf dem
  nächsten Takt in ihr eigenes Stück über, die Endthemen enden wirklich, der Titel ersetzt den
  alten Cue (auf dem Pegel der Stems statt 6 dB darüber); ein Bett, das mehr als +12 dB bräuchte,
  lehnt das Skript in einer Zeile ab, und das Spiel spielt es nicht.
- Offen, nur lokal (Uros): drei Takes in zwei Läufen, je Take etwa 8.833 Credits zum Satz des
  Skripts (18 je Sekunde), zusammen etwa 26.500 (zum Listenpreis von 900 je Minute 22.080) — mehr
  als die geschätzten 19.000, weil die Partitur 8,2 statt 7 Minuten dauert; die Musik darf je Lauf
  18.000 ausgeben, also erst zwei Takes, dann einer. In `packages/client` des Haupt-Checkouts:
  `node --env-file=/Users/uros/Documents/Req.Eng./escapelab/.env.local scripts/sfx.ts
  --candidates 2 --only score`, dann dasselbe nur mit `--only score`; anhören unter `/sounds`
  (`pnpm dev`), behalten mit `node scripts/sfx.ts --keep score=<n>`; danach verliert
  `AWAITING_RENDER` die acht Stücke, und der alte Cue samt `scripts/introCue.ts` kann gehen. Das
  Brummen neu: `--candidates 5 --only bed-facility`, etwa 200 Credits.
- Beweis: Skript mit Mocks (Plan auf ganzen Takten, Schnitt mit 10-ms-Kanten, Läufe unter der
  Obergrenze, Behalten der Partitur und jede Ablehnung, ein Bett über +12 dB abgelehnt) und
  Client (Loop-Punkte aus dem Manifest, Lobby-Stück, Brummen optional, Endthemen enden, Titel
  statt Cue, `/sounds` mit den Takes der Partitur), jeder neue Test einmal mutiert; Typecheck,
  Lint, Client 3.391 Tests grün, Smoke grün; Walkthroughs der Cloud auf e40e812 grün (Blackout
  155/4/0, Systemcheck 96/15/0, Captures und Skips wie auf main, Audio-Zensus im Lauf
  unverändert; das Menü hält drei Gain-Knoten ohne Quelle mehr).
- Offen aus der zweiten Review (klein): die AAC-Prüfung (`canPlayType`) läuft nur in der
  Capture-Gruppe `screens`; ein Lauf mit `SHOTS_ONLY=audio` spielt eine behaltene Partitur
  ungeprüft, weil der Musik-Zensus im Lauf nur protokolliert.
- Nachtrag Uros 2026-11-14 08:00: das generierte Menüthema ist ihm „nichts Besonderes"; das
  Menüthema wird durch ein freies, von Menschen komponiertes Stück ersetzt (CC0/CC BY/Pixabay,
  Nennung unter „Lizenz"), der Rest der Partitur bleibt (zwei Takes gerendert, je 6.747 Credits).
  Vorschlagsliste mit Hörlinks sucht ein Agent; Einbau (Schleifennaht auf dem Takt, −19 LUFS)
  als kleines Paket M-2, sobald Uros gewählt hat.

### M-2 Musikpakete, wählbar in den Einstellungen — Status: erledigt (M-packs, Merge 2026-11-15, 62e12fb; Review mergebar auf b8869ba; Cloud-CI grün auf 62e12fb; fünf Pakete, weitere offen; Spec `spec-M-packs.md`) · Größe: L
- Uros 2026-11-14 09:35: „Builde mir von allen Kombinationen Musikpakete, die ich im Spielmenü
  aussuchen kann: Paket 1, 2, 3 …, und je Platz einstellbar." Drei Suchagenten fanden am Morgen
  Kandidaten für alle acht Plätze (OpenGameArt, Free Music Archive, FreePD-Archiv, incompetech,
  itch.io; Pixabay nur außerhalb des Repos); die Liste liegt als private Seite bei Uros.
- Ein Paket ist Daten (`audio/packs/<id>/pack.json`: je Platz Datei, Lizenz, Nennung, Länge,
  Schleife als Takte oder Crossfade); Stücke als AAC in `public/music/packs/`, 60–120 s Schleifen,
  30–45 s Enden, −19 LUFS; `scripts/packs.ts` holt die Quellen einmal, schneidet, misst, schreibt
  das Manifest und den Nennungsblock. Pakete zum Start: nachtschicht (die eigene Partitur),
  yalciner, cheremisinov (+ Krux für die Stems), macleod, panchout/Hitctrl, zhelanov; nur CC0 und
  CC BY. In Einstellungen → Ton: Paketwahl, Feinwahl je Platz aus allen Paketen, Vorhören,
  „Nennungen"; Wahl je Gerät in `settings.ts`.
- Gebaut: fünf Pakete — die Hauspartitur `nachtschicht` und vier mit Musik von Menschen unter
  CC BY oder CC0 (`yalciner`, `cheremisinov`, `macleod`, `zhelanov`, je 7,7 bis 8,5 MB) —,
  gewählt unter Einstellungen → Ton → „Musik", je Platz in der „Feinwahl", jedes Stück dort
  vorzuhören, darunter die „Nennungen"; `/sounds` listet jedes Paket mit allen Nennungen. Das
  Skript `scripts/packs.ts` baut ein Paket aus `audio/packs.plan.json` (Naht der Schleife gesucht,
  −19 LUFS, AAC 128 kbit/s, höchstens 9 MiB); die Probe `music` im Rundgang hört ein anderes Paket,
  das Vorhören und das Behalten nach dem Neuladen.
- Offen: `panchout` wartet auf den Download von itch.io von Hand, „Unrecord" statt „Space Horror
  Boss" für die letzte Minute (Befehle in `docs/sound.md`, „Musikpakete"); weitere Pakete bis zu den
  zehn gewünschten (FreePD-CC0, ein Paket der besten Stücke je Platz), je etwa 8 MB im Repo; Pixabay
  und Pakete mit eigener Lizenz nur lokal.

### V-3 Stimmenbesetzung: Stimmen, die sich abwechseln — Status: erledigt (V-cast, Merge 2026-11-14, 1ebaf24; zwei Review-Runden und zwei Deltas; Cloud-CI grün auf af1e84a, Check und Walkthrough; Render der Besetzung bleibt bei Uros: 21.592 Credits für 213 Zeilen, 25.575 mit --fresh; Spec `spec-V-cast.md`) · Größe: M
- Uros 2026-11-14 08:05: „Ich will alles hören, und vielleicht ist cool, wenn sich sogar alle
  Stimmen abwechseln oder kombinieren; nutze das Beste und Maximum aus ElevenLabs."
- Rollen statt Sprecher: `pa` (Anlage), `operator` (Leitstelle im Dienst, je Lauf per Seed aus
  zwei bis drei Personen gewählt), `lead` (Schichtleitung: 5/2/1 Minuten und die verlorene
  Nachbesprechung); v3-Regie-Tags in den Takes; `--design <rolle>`, `--keep <rolle>=<n>`,
  `--plan` (Zeilen, Zeichen, Credits je Person), `--fresh` rendert nur die gewählte Besetzung
  und nur fehlende Dateien; Seite `/voices` (nur `pnpm dev`) spielt alle Stimmproben und alle
  gerenderten Zeilen je Sprecher. Kosten: je weiterer Operator ≈ 10.000 Credits; der große
  Render wartet auf die fertige Besetzung.
- Im PR: Besetzung als Daten (`core/src/cast.json`: Anlage; Helmut, Laura, Ben; Mila — nach
  Uros' Bibliotheksstimmen aus der Sammlung „escapeLab"); je Raum ein `castSeed` (der gepinnte
  Seed oder gelost), Nacht n ist `castOf(castSeed + n)`, so spricht die Funkprobe in der Lobby
  schon, wer den nächsten Lauf hat; im Dienst ist nur, wer eine besetzte Stimme hat — Anlage und
  Leitstelle sonst ihre erste Person, die Schichtleitung niemand: ihre Zeilen spricht die
  Leitstelle im Dienst, das Banner nennt dann die Leitstelle; Modell je Person (Bibliotheks-
  stimmen `eleven_v4`, Voice-Design-Stimmen `eleven_v3`). Prompts und Bibliotheksliste in
  `client/scripts/casting.json`, nicht im Spiel. `--keep <slot>=<stimmen-id>` besetzt eine
  Bibliotheksstimme, `--previews` holt deren Hörproben kostenlos, `--replace` ist Pflicht über
  vorhandenen Aufnahmen; der Render ist standardmäßig der einfache Lauf (behält Helmuts 47 Takes),
  `--fresh` die Lizenzwahl für 3.983 Credits. `public/voice` fällt aus dem Precache des Service
  Workers. Fünf Regie-Tags in Blackout; Ordnergrenze der Aufnahmen 12 → 24 MB. Kosten: Laura,
  Ben und Mila mit ihren Bibliotheksstimmen und die Anlage besetzt → 21.592 Credits (213 Zeilen),
  mit `--fresh` 25.575. Offen: Wahl auf `/voices`, Keeps und Render durch Uros.
- 2026-11-15 (V-opening): Uros hat die Besetzung gerendert (8f1914c, 260 Aufnahmen). Blackouts
  Eröffnung ist jetzt eine Szene in drei Stimmen: Eine Zeile von `intro.pa` darf ihre Sprecherin
  nennen (`{ "text": …, "by": "mila" }`, eine Person des Rosters, jede Nacht dieselbe), sonst
  spricht die Anlage. Helmut eröffnet (sein Take vom 2026-10-25, unter seinem Namen abgelegt), die
  Anlage liest, Mila fragt, Helmut antwortet, die Anlage schließt; Spätschicht und Herr Haller
  sind gestrichen. Offen bei Uros: Milas Frage und Helmuts Antwort rendern (2 Zeilen,
  149 Credits), danach `intro.lightsSec` laut Stimmentest setzen und `AWAITING_RENDER` leeren.
- 2026-11-15 (P-morse-tone): Das Funkfeuer hat einen Ton. Jedes Blinken klingt als Sinus von
  650 Hz genau so lang wie es (5 ms Rampen, Pegel 0,025 in den Effekt-Bus), Lampe und Ton auf
  einem Fahrplan auf der Audio-Uhr (`puzzles/morseKey.ts`), gemessen höchstens 5,7 ms
  auseinander; vor jeder Wiederholung ein leises Trägerrauschen, Buchstabenlücke 5 statt
  3 Einheiten, Wortpause 10. Stumm, vor der Freigabe des Tons und gelöst: nur die Lampe. Offen:
  Uros hört es an (Pegel, Tonhöhe, ob die Lücke 5 trägt).

### M-1 Drei Spielende: Beweis und Sichtbarkeit — Status: erledigt (M-three, Merge 2026-11-14, a2ef8da; drei Review-Runden; Cloud-CI grün auf 347d444, Check und Walkthrough; CI-Budget um zwei Minuten angehoben) · Größe: M
- Befund: mechanisch trägt die dritte Person (Leserin mit Regeln, Notizen und Funk an Zwei-Pult-
  Stationen; Platten, Sicherung, Schlüssel, Kameraplatte sonst), aber Modultests spielen Blackout
  nur zu zweit, der Harness auch; die Validierung beweist nur Erreichbarkeit.
- Vorbilder: Keep Talking (Needy-Module, die alle 30–60 s eine Hand brauchen), Lovers in a
  Dangerous Spacetime (gleiche Stationen, mit mehr Leuten parallel besetzt), Spaceteam (Befehle
  an bestimmte Pulte), Overcooked (verkettete Aufgaben, niemand steht herum).
- Modultests über alle Crewgrößen min..max; Harness mit dritter Spielerin (Cleo) in Blackout mit
  Captures; Zielzeile nennt der dritten Person ihre Aufgabe („Cleo: Platte halten"). Eine echte
  Drei-Pulte-Station oder ein Needy-Objekt nur bei drei Spielenden erst nach Playtest-Daten.
- Studie G-2, Rang 1 und 8: das Nadelventil als dritte Hand (T-4); das Relais, an dem je Notfall
  ein Bedienelement ausfällt und seine Anweisung zum nächsten wandert (Spaceteam).
- Umgesetzt (M-three): Die Modultests spielen jede Mission für jede Crewgröße durch den Reducer,
  Blackout zu zweit und zu dritt, je 200 Seeds ohne Alarm; die dritte Hand liest an Zwei-Pult-
  Stationen und läuft sonst (Teile, Schlüssel, Spind, Platten bis zur Lösung), und an jeder
  Station arbeiten so viele, wie sie Plätze hat (`core/src/hands.ts`). Blackout hat zu dritt an
  jeder Station Platz für alle: 3, 4, 3, 3, 3, 4. Der Server meldet jetzt, wer auf welcher Platte
  steht; die Zielzeile nennt ab drei Spielenden jede Hand, die eigene zuerst („Cleo: Klemmbrett ·
  Anna: Pult A · Ben: Pult B", frei: „Cleo: frei — Handbuch, HALTEN"), das quer gehaltene Handy
  die eigene als Chip. Harness-Probe `three`: Anna, Ben und Cleo bis zur Signalkette, fünf
  Captures, 75 bis 100 s. Kettenreaktion und Doppelschicht: siehe N-6.

### I-1 Zugangskontrolle mit Zwei-Faktor — Status: erledigt (I-access, Merge 2026-11-14; drei Review-Runden; Cloud-CI grün auf 4136fa0; Modul mit Probe-Mission und Drill im Systemcheck-Lauf, Platz in Blackout nach dem Playtest, N-6) · Größe: L
- Pult A Login-Terminal, Pult B Token-Generator mit Code, der mit der Serveruhr alle 30 s
  wechselt (Restsekunden sichtbar), Quelle Benutzerliste mit Rollen. Vorbilder: Quadrilateral
  Cowboy (`door.open(3)`: das Terminal gibt die Tür drei Sekunden frei, jemand muss durch),
  Among Us (ID-Code ablesen und eintippen; Reaktor mit zwei Händen an zwei Panels).
- Dazu als eigenes Spielelement: eine Schleuse, die das Terminal fünf Sekunden öffnet, während
  die andere Person läuft (nutzt die vorhandene Bewegung).
- Studie G-2, Rang 3 und 5: Leitstand mit Türcodes (Lethal Company: wer läuft, liest den Code an
  der Tür, das Terminal öffnet sie für fünf Sekunden) und Kartenleser mit Gefühl (Among Us: Pult B
  nennt die Karte, sie geht in einem gedruckten Tempofenster durch den Leser).
- Umgesetzt als Modul `access` (`docs/gameplay.md`, „The Zugangskontrolle"): Das Terminal nennt
  die angeforderten Türen und nimmt `login`, den Token, `status` und `freigeben`; das
  Tokengerät ist je Periode an ein Konto gebunden und zeigt dessen Token mit ablaufendem
  Balken; welches Konto welche Rolle hat und welche Türen eine Rolle freigibt, steht nur auf der
  Benutzerliste des Laufs, jeden Lauf neu verteilt, und das Gerät beginnt nie mit dem Konto der
  ersten Tür. Falscher Token und Freigabe ohne Berechtigung sind Alarme, drei falsche Token
  sperren das Konto auf der Uhr der Station. Felder `doors`, `tokenSec`, `openSec`,
  `lockSec`. Die Tür offen zu halten, während jemand durchläuft, bleibt Fiktion, keine Regel.
- Steht in der Übungshalle (G-2) und in der Probemission `tools/fixtures/access-probe.json`, die
  der Rundgang im Systemcheck spielt (Gruppe `access`). Offen für N-6: ob und wo die Station in
  Blackout steht — mit zwei Spielenden muss die Liste vor den Pulten gelesen (oder notiert) werden.

### I-2 Firewall-Regelwerk — Status: im PR (I-firewall) · Größe: L
- Pult A zeigt laufende Pakete (Quelle, Ziel, Port), Pult B bearbeitet die Regelliste, erste
  passende Regel gewinnt, Quelle Sicherheitsrichtlinie. Vorbilder: Hacknet und Uplink (Trace-
  Zähler, sobald man drin ist), Exapunks (Regeln im gedruckten Heft).
- Dritter Entwurf in Reserve: Datensicherung (Plattenarray, Backup-Katalog, Rotationsplan).
- Studie G-2, Rang 9 (Operation: Tango): beide Hälften zugleich in Bewegung — Pakete fließen an
  Pult A, während Pult B die Regeln bearbeitet.
- Entschieden (Uros, 2026-11-17): eine zweite IT-Station mit dem Gefühl eines Automaten, die
  zwei braucht, und Pult B ruft die Pakete nicht aus, sondern **markiert sie**; die Markierung
  erscheint als Ring am Pult A. Umgesetzt als Modul `firewall`, „Paketfilter"
  (`docs/gameplay.md`, „The Paketfilter"): fünf Leitungen in den Kern, Pult A, das Sperrpult,
  sieht nur Punkte und sperrt mit einer Sperre das unterste Paket einer Leitung, Pult B, das
  Analysepult, sieht Quelle, Port und Protokoll und markiert; die gedruckte
  Sicherheitsrichtlinie entscheidet mit der ersten passenden ihrer sechs Regeln, eine liest die
  Laborkennung. Wellen zu 5–9 Paketen, zwei oder drei davon zu sperren, jede mit einem
  Lockvogel, den nur die Reihenfolge durchlässt; ein falsch gesperrtes und ein feindliches Paket
  im Kern sind ein Alarm; die neue Welle wartet wie die erste auf die Freigabe am Sperrpult — eine
  Crew, die stillsteht, verliert höchstens einen Alarm. Die Welle läuft
  nur, solange beide Pulte besetzt sind. Felder `waves`, `packets`, `fallSec`, `rules`; ein erster
  Lauf mit `rules` 4 trifft nur die Regeln 1, 2, 3 und 6, die Laborkennung erst ab 6. Dafür neu
  im Modulvertrag: `elapse`, eine Station auf der Uhr und der Anwesenheit an ihren Pulten.
- Steht in der Übungshalle (G-2) und in der Probemission `tools/fixtures/firewall-probe.json`,
  die der Rundgang im Systemcheck spielt (Gruppe `firewall`).
- In Blackout (B-blackout2, 2026-11-18): dritte Station, das Tor des Serverraums. Analysepult
  (21,9) und Sperrpult (26,9) im Flur östlich des Serverschotts, die RICHTLINIE an der Südwand
  westlich davon, eine Welle mit neun Paketen (48 bis 52 s auf der Uhr, Lesedruck wie der
  Modul-Standard: der Abstand der Pakete hängt nur an `fallSec`), seit B-blackout3
  (2026-11-19) mit sieben (41 bis 43 s); die Lösung öffnet das Schott.
  Beide Drohnen schlafen, bis der Serverraum gelöst ist: Am Paketfilter wird niemand erfasst.
- Hochkant auf dem Handy: erledigt mit F-firewall-upright (Merge 2026-11-19); in Blackouts
  Rundgang spielt der Gast das Analysepult hochkant (420 × 760).

### W-1 Warte-Spiel — Status: wartet · Größe: S
- Uros' eigenes kleines Canvas-Spiel (Frettchen und Ente) als etwas zum Spielen, während eine
  Crew wartet — auf eine Leitung, die zurückkommt, oder auf den Start. Später.

### I-3 Anlaufsteuerung — Status: im PR (I-startup) · Größe: L
- Uros 2026-11-17: mehr IT, das zwei Menschen braucht und in der Welt passiert — „ein Terminal,
  wo man Code sieht, der einen Hinweis hat und ausgeführt werden muss, dann läuft die Maschine an
  und gibt Licht, der andere im anderen Raum muss zur richtigen Zeit etwas Passendes tun".
  Vorbilder: die Lichtstrahl-Räume von Portal 2 (Koop) und We Were Here, Quadrilateral Cowboy.
- Umgesetzt als Modul `startup` (`docs/gameplay.md`, „The Anlaufsteuerung"): an beiden Pulten
  dasselbe Gerät, Terminal und Schaltfeld; die Stufen wechseln die Seiten. Das Skript nennt die
  Last und hat Lücken (`abgang`, ab Stufe 2 `sperre`), die Leuchten stehen am Schaltfeld der
  Gegenseite, das Leuchtbild jeder Last in Tabelle 2 des Betriebsbuchs. `start` schickt einen
  Impuls durch den Kabelkanal im Boden (`map.conduits`), der nach `travelSec` auf den markierten
  Stufen der Leiter steht; der genannte Leistungsschalter muss im Fenster (`windowSec`) schließen.
  Felder `stages`, `travelSec`, `windowSec`. Die Laborkennung bleibt draußen: eine Nachschlage-
  stelle je Stufe, weniger Lesestoff als die Signalkette.
- Steht in der Übungshalle und in der Probemission `tools/fixtures/startup-probe.json`, die der
  Rundgang im Systemcheck spielt (Gruppe `startup`). Der Editor behält Kanäle, zeichnet aber
  keine.
- In Blackout (B-blackout2, 2026-11-17): zweite Station, der Anlauf des Notstromaggregats. Pult A
  im Maschinenraum hinter der Plattentür, Pult B am Westende des Flurs, der Kanal gerade unter
  der Wand, das Betriebsbuch im Archiv (hin und zurück von Pult B 6,1 s bzw. 5,4 s). Wer an Pult
  A steht, ist bis zur Lösung eingeschlossen: Die Tabelle kennt, wer an Pult B steht.

### B-1 Wechselplatz — Status: im PR (B-rotation) · Größe: M
- Entscheidung Uros 2026-11-17: Blackout bekommt zwei feste IT-Stationen (Anlaufsteuerung,
  I-startup; Paketfilter, I-firewall). Damit der Einsatz nicht länger wird und der zweite Lauf
  nicht der erste ist, wechseln sich drei heutige Stationen an einem Platz ab: Signalkette,
  Funkfeuer und Notstromkasten. Ein Lauf hat eine davon, der Seed lost sie aus.
- Umgesetzt als Mechanismus, ohne eine ausgelieferte Mission zu ändern (`docs/gameplay.md`,
  „Stations that take turns"): Rätsel mit demselben `pool` sind Alternativen, der Start lost je
  Pool eines aus (`core/src/rotation.ts`), die anderen stehen außer Betrieb — dunkles Pult mit
  Schild „AUSSER BETRIEB", keine Instanz in keiner Sicht, Quellen ohne Seite, Teile nicht
  ausgelegt. Türen und Teile nennen den Pool; jede Zählung zählt ihn als eine Station; die
  Validierung beweist jede Auslosung und nennt die, die scheitert. Bericht mit `drawn`,
  Schnappschuss mit der Auslosung, Feld „Wechselplatz" im Editor.
- Beweis: Probemission `tools/fixtures/rotation-probe.json` („Wechselprobe"), Kern-, Server- und
  Client-Tests, und im Systemcheck-Rundgang die Gruppe `rotation`: zwei Seeds mit
  verschiedener Auslosung, je ein Bild am Pult außer Betrieb, ein Lauf bis zur Sieg-Karte
  (68 s lokal bei Last 4 bis 10).
- Offen, bewusst nicht in diesem Paket: Bestenlisten je Auslosung (eine Tafel mischt die
  Auslosungen); die Mitglieder eines Pools müssen in der Datei nicht nebeneinander stehen, weil
  der Schnappschuss die Mission eines Laufs wie eine Datei prüft.
- In Blackout (B-blackout2, 2026-11-17): der fünfte Platz ist der Pool `wechsel` aus
  Signalkette, Funkpult und Notstromkasten; er öffnet Reaktortür und Reaktorschott. Die
  Signalkette und das Funkpult stehen, wo sie standen; der Notstromkasten hängt gleich hinter
  der Maschinentür, sein Prüfpult im Labor, sein Wartungsbuch im Maschinenraum (seit
  B-blackout3 an der Westwand des Labors, Pult A der Signalkette im Archiv). Das Klemmbrett
  liegt jetzt am Westende des Flurs (4,12 oder 3,12), der Aktenschrank in der Nordwestecke des
  Labors (12,16 oder 11,15); die Bahn der Flurwache ist die von main: Wer im Umkreis einer
  Quelle der eben gelösten Station steht, wird von keiner Drohne erfasst. Drei Notizen der letzten Schicht erklären den Dienstplan. Seeds: 12
  Signalkette (Rundgang, Smoke), 56 Funkpult, 93 Notstromkasten.
- Bestenliste (B-blackout2): Auf einer Mission mit Wechselplatz zählt ein Lauf nur, wenn sein
  Bericht die Auslosung nennt; ältere Läufe bleiben gespeichert und in „Meine Einsätze".
- Frühere Anlage (S-archive, Entscheidung Uros 2026-11-19: die alte Bestzeit einer Crew darf
  nicht verschwinden): Läufe ohne Auslosung stehen auf einer eigenen Tafel „Frühere Anlage"
  unter der laufenden, nach denselben Regeln, auch je Tag der Tagesschicht; „Meine Einsätze"
  markiert sie so. Eine Regel (`boardOf`): laufende Tafel, Archiv oder keine. Nichts migriert
  oder gelöscht.
- Kettennummer (offen, mit dem nächsten Umbau einer ausgelieferten Kette; Lead 2026-11-19):
  `boardOf` trennt nur die Kette ohne Wechselplatz von der heutigen. Bei einem weiteren Umbau
  wird die Regel blind: Bleiben die Stationen des Pools, landen die Läufe der neuen Kette mit
  den heutigen auf der laufenden Tafel; ändern sie sich, stehen die heutigen Läufe auf keiner
  Tafel („Außer Wertung"). Kleinster Schritt: eine ganze Zahl `chain` in der Mission, in den
  Bericht übernommen; ein Lauf, dessen Kette nicht die der Mission ist, kommt aufs Archiv, je
  Kette eine Tafel. Ohne Migration: Ein fehlendes `chain` gilt als 1 (Blackout ohne Pool), die
  heutige Blackout-Datei sagt 2, und die Läufe mit Auslosung ohne Nummer sind die der Kette 2.
- Markierung in „Meine Einsätze" (offen, kosmetisch; Review S-archive 2026-11-19): Sie folgt der
  Rangregel von jetzt (`accounts.ts`, `stats.boardOf`), die Tafeln der beim Zählen. Wird eine
  eigene Mission zur Laufzeit mit Wechselplatz neu gespeichert, kann ein Lauf bis zum Neustart
  „Frühere Anlage" heißen und doch auf der laufenden Tafel stehen (oder umgekehrt).
- Nächstes Paket (Lead): Blackout mit dem Wechselplatz neu ketten — notlicht → Anlaufsteuerung
  → Paketfilter (öffnet das Serverschott) → Serverraum → Wechselplatz aus Signalkette, Funkfeuer
  und Notstromkasten (öffnet die Reaktortüren) → reaktorstart.

### S-1 Hauptmenü wie ein Spiel — Status: erledigt (S-menu, Merge 2026-11-13; zwei Review-Runden; Szene 1,07 ms je Frame, Menü-Fenster 16,7 ms p95; vier Musik-Einträge warten auf den Render) · Größe: L
- Uros 2026-11-12 mit Screenshot: „Das soll besser werden wie echte Spiele, Main Menu." Befund
  im Bild: eine Karte auf leerer Seite, Systemschrift, kein Ton, keine Figuren, ein nativer
  Tooltip über den Missionskarten, der Aufkleber „Erster Einsatz?" über dem Tutorial-Titel,
  Safaris Passwortmanager über dem Code-Feld.
- Neu: lebende Szene (beleuchtetes Labor, langsame Fahrt, 30 fps im Leerlauf) hinter Titel und
  senkrechtem Menü (Einsatz starten, Beitreten, Offene Runden, Handbuch, Bestenliste, Editor,
  Einstellungen), per Tastatur und Controller; Profil-Chip oben rechts mit Name, Farbe und
  eigener Figur (Platz für die Anmeldung aus K-1); gebundener Einsatz als erster Menüpunkt;
  Titelthema und Anlagenbrummen als Katalog-Einträge zum Rendern; Tür-Wischblende in die Lobby.
- Vorbilder: Half-Life 2 und Firewatch (Menü über einer lebenden Szene), Alien: Isolation
  (Titel mit Röhrenflimmern und Brummen), Among Us (Figuren sind von Anfang an da).
- Hinter der Karte zieht das beleuchtete Labor aus dem Intro langsam vorbei; Titelthema aus
  ElevenLabs Music (60 s Schleife) und Anlagenbrummen; eigene Displayschrift (OFL, lokal); Klänge
  für Klick, Bereit, Beitritt; die eigene Figur erscheint neben dem Namensfeld und winkt; offene
  Runden zeigen die Figuren der Crew statt Punkten; Übergang in die Lobby als aufgehende Tür.
- Beweis: Captures join/lobby an allen Größen, Pixelchecks der anderen Bildschirme, Frame-Fenster
  der Startseite ≤ 16,7 ms p95 bei Software-GL.
- Nachtrag Uros (Musik wie in Profispielen, kommerziell nutzbar): die Lobby behält das Titelthema
  6 dB leiser samt Brummen; die Endkarte spielt nach ihrem Stinger ein eigenes Thema
  (`end-won`, `end-lost`, je 32 s, einmal); immer nur ein Musikstück zugleich; `docs/sound.md`
  hat einen Abschnitt „Lizenz".
- Offen nach dem PR: Titelthema (`menu-theme`, 60 s), die zwei Endthemen und das Anlagenbrummen
  (`bed-facility`, 10 s wie jedes Raumbett) rendert Uros, etwa 2.352 Credits; die Befehle stehen
  in `docs/sound.md` unter „The end cards", bis dahin klingen nur die Bedienlaute und die
  Stinger. Die 47 Leitstellen-Zeilen vom 2026-10-25 sind vielleicht vor dem bezahlten Plan
  entstanden: neu aufnehmen (Befehl unter „Lizenz"), dann ist alles kommerziell nutzbar.

### S-audition Musik nach Gehör wählen — Status: erledigt (S-audition, 2026-11-13) · Größe: S
- `--candidates 3` macht von jedem Musikstück drei Takes nach `packages/client/takes/`, die
  Seite `/sounds` spielt sie unter ihrem Stück (nur mit `pnpm dev`), und
  `node scripts/sfx.ts --keep <id>=<n>` übernimmt den gewählten Take samt Manifest; Befehle und
  Kosten je Take stehen in `docs/sound.md` unter „Takes und Auswahl".

### S-2 Begehbarer Pausenraum — Status: wartet (nach S-1 und R-3) · Größe: XL
- Vorbilder: Phasmophobia (begehbarer Raum, Tafel mit Auftragswahl, Tür öffnet beim Start),
  Deep Rock Galactic (Countdown erst, wenn alle in der Kapsel stehen), Lethal Company (Hebel
  startet), Among Us (frei herumlaufen und reden).
- Lobby als kleiner Raum im echten Renderer: Spinde in Crewfarben, Tafel mit Briefing, an der
  der Host die Mission wählt, Kaffeemaschine, Tür zu Trakt C geht auf, wenn alle bereit davor
  stehen; Bewegung, Anwesenheit, Näheklang wie im Spiel.

### S-3 Hauptfigur im Menü — Status: erledigt (S-hero, Merge 2026-11-14; drei Review-Runden; Cloud-CI grün auf da61eca; Figur ab ≈ 1100 px Breite, +0,64 ms je Frame mit Strahl, Mikro-Schimmer +0,27 ms; der gemessene Software-GL-Lauf folgt nach H-4 über den ganzen main) · Größe: M
- Uros 2026-11-13 mit dem Titelbild von God of War III: „Eine coole Hauptfigur-Animation noch vor
  der Karte, die Karte kann bleiben." Nicht dasselbe, aber das Prinzip: die Figur groß und
  lebendig im Vordergrund rechts, die Welt dahinter, das Menü links.
- Die eigene Figur in der eigenen Farbe, etwa 5 Kacheln hoch, mit Atmen, Umschauen,
  Visier-Schimmer bei Mikro, Winken bei Namenswechsel; die Handlampe wirft ihren Kegel mit
  Staub auf das ziehende Labor und hält kurz auf dem Menüpunkt unter der Maus; Auftritt beim
  ersten Menü: Hereinlaufen von rechts, Klick, Lampe an; Kopf dreht sich zum Menüpunkt, Figur
  tritt beiseite, wenn ein Panel aufgeht; ab etwa 1100 px Breite, wo sie neben dem breitesten
  Panel mindestens 3,5 Kacheln hoch stehen kann (1080 px bei 720 px Höhe, 1115 px bei 820),
  darunter und am Handy bleibt der Chip. Kosten ≤ 1 ms je Frame zusammen.
- Im PR: Figur und Kegel zusammen 0,64 ms je Frame (Figur 0,30, Kegel 0,34; Bench 4× gedrosselt,
  Canvas-Pfad), Menü-Fenster 16,7–16,8 ms p95 bei Software-GL. Ein sendendes Mikro kostet mit dem
  Visier-Schimmer +0,27 ms je Frame (vorher +1,88, als er die ganze obere Ebene der Figur je Frame
  neu zeichnen ließ; im exklusiven Bench-Fenster bestätigt, +0,24 gegen +2,32); Figur und Kegel
  kamen dabei bei Last 4–17 auf 0,90 ms ohne und 1,17 ms mit Mikro. Abweichend von der Spec: der
  Kegel ist ein einmal gebackenes, je Grad gedrehtes Bild statt eines Verlaufs je Frame (der kostete
  1,3 ms und mehr); bei 1024 px Breite gäbe der Platz neben dem breitesten Panel nur 2,6 Kacheln her
  (3,1 bei 640 px Höhe), dort steht nur der Chip; der Chip behält seine kleine Figur.

### S-4 Konto in die Leiste, Hero mit Geschichte, Tür vor jedem Menüwechsel — Status: erledigt (S-hero2, Merge 2026-11-14, PR #21 und #23; danach S-menu-lab, PR #24: das Menü bleibt im Labor mit Plätzen; S-outfits, PR #25: Lichtkegel beleuchtet das Labor, Arbeitskleidung, Begleiter; Cloud-CI grün auf 25e39b8) · Größe: M
- Uros 2026-11-14 09:45 mit Screenshot des Menüs: Der Konto-Chip sitzt „auf dem Premium-Platz"
  über der Bühne und gehört in die obere Leiste (Avatar, den der Nutzer setzt, oder nichts); der
  Hero soll „cooler" werden wie das God-of-War-Titelbild (kein Gesicht, etwas Eigenes), sich bei
  Klick auf einen Menüpunkt bewegen; die Tür-Animation vor Menüwechseln zurück; das Design besser.
- Plan: Konto-Element in der Leiste (Kopf der eigenen Figur als Avatar, Name, Klick öffnet den
  Konto-Reiter; hochgeladene Bilder nicht in diesem Paket); Bühne hinter dem Hero dunkler, der
  Kegel als Hauptlicht mit Staub und Kantenlicht, Dreiviertel-Pose, Atmen, Umschauen, Lampenflackern;
  Klick: halber Schritt, Lampe flackert auf, dann die Tür (voll zu Lobby/Editor/Lauf, kurze Blende
  vor Panels); reduzierte Bewegung: Schnitte; Design-Durchgang (Titel, Menüpunkte, Panelrahmen,
  Abstände, Handy); Budget ≤ 1 ms je Frame bleibt, Stills zuerst zur Auswahl.
- Nachtrag Uros 09:58: je Menüpunkt ein eigener Ort im Labor statt derselben driftenden Stelle –
  die Kamera fährt beim Hover langsam hin (Einsatz starten → Reaktor und Notausgang, Beitreten →
  Pforte im Flur, Offene Runden → Leitstand, Handbuch → Archiv, Bestenliste → Tafel, Meine
  Einsätze → Spinde, Editor → Werkstatt, Einstellungen → Maschinenraum), die Lampe leuchtet den
  Raum aus; mit reduzierter Bewegung Schnitte; Orte mit Koordinaten in der Art-Bible.

### U-1 Pausenmenü, Verlassen wie Dota 2, Einstellungen und Chrome — Status: erledigt (U-pause, Merge 2026-11-14; drei Review-Runden mit Playwright-Repros; Cloud-CI grün auf fe6222c; Rest: nach „Zum Hauptmenü" bleibt ein toter Zurück-Schritt je Tab) · Größe: L
- Uros 2026-11-14: „Spielabbruch richtig: Der Spieler kann das Spiel nicht verlassen, wann er
  will, und ins Hauptmenü zurück. Wie Dota 2: joinen, nach Disconnect reconnecten, verlassen."
  Und: „Einstellungen im Spiel haben kein gutes UI; alles, was nicht direkt Spiel ist, Leisten,
  Menüs, soll besser werden wie echte Spiele." Heute führt aus `Game.tsx` kein Weg ins Menü.
- Pausenmenü per Esc, Zahnrad, Controller-Start (Weiter, Einstellungen, Handbuch, Zum Hauptmenü,
  Einsatz aufgeben, Raum verlassen, Zuschauen beenden), ohne die Uhr der Crew anzuhalten; „Zum
  Hauptmenü" schließt die Leitung sauber und lässt den Platz gebunden (Menükarte „Zurück zum
  Einsatz"); Host-Übergabe in der Lobby; Zurück-Taste des Browsers öffnet das Menü; Einstellungen
  in Reitern Ton, Bild, Steuerung, Zugang, Konto mit Live-Vorschau und Zurücksetzen je Reiter;
  Leisten und Panels im Stil des Hauptmenüs. Vorbilder: Dota 2, Hades, Celeste, Deep Rock,
  Helldivers 2, Overcooked 2.

### G-2 Vorbilder-Studie und Übungshalle — Status: erledigt (G-testground, Merge 2026-11-14, 0deec7d; drei Review-Runden; Cloud-CI grün auf 244bcac, Check und Walkthrough; Hallen-Drill 189 s auf dem Runner) · Größe: L
- Uros 2026-11-14: „Minispiele und Gameplay-Elemente von wo abschauen; im Tutorial ein Testground,
  wo alle Minispiele testbar und spielbar sind; Gameplay-Verbesserung ist ein anderes Ticket."
- `docs/gameplay-models.md`: je Vorbild (Keep Talking, Among Us, Spaceteam, We Were Here,
  Operation: Tango, Portal 2 Co-op, Escape Simulator/Academy, Overcooked 2, Lovers in a Dangerous
  Spacetime, Phasmophobia, Lethal Company) zwei bis drei entlehnbare Mechaniken, gemappt auf
  unsere Invarianten, mit einer Rangliste von 8–10 Übernahmen als Backlog-Zeilen. Dazu Missionen
  mit freier Stationsreihenfolge und ohne Uhr, und die Mission „Übungshalle": jede Station einmal,
  Regeln daneben, aus der Modulliste erzeugt, im Harness bis zum Ende gespielt.
- Umgesetzt: die Studie mit zehn gereihten Übernahmen und dem, was wir bewusst nicht übernehmen;
  neu daraus G-3 bis G-6, die übrigen hängen an T-4, M-1, I-1, I-2 und N-6. Missionen mit
  `order: 'free'`: jede Station offen, die Crew wählt, jeweils eine läuft, die Zielzeile zählt
  die übrigen; mit `timeLimitSec: 0` ohne Uhr: die Leiste zählt hoch, weder Alarm noch Notiz
  kostet Zeit, keine Anstöße der Leitstelle (`docs/gameplay.md`). Die Übungshalle: 40 × 33
  Felder, dreizehn Stationen mit siebzehn Pulten (jeder Typ außer dem Relais, das nur als Notfall
  läuft), je Station Buch und Schild in einer eigenen Nische, Licht von Anfang an, ohne Uhr,
  Drohnen, Notfälle und Luke (die letzte Station gewinnt den Lauf), 2–3 Spielende; aus der
  Modulliste erzeugt, im Menü mit „Jede Station zum Üben"; jeder Systemcheck-Rundgang spielt sie
  vorab als eigene Probe (Gruppe `hall`) bis zum Sieg.

### G-3 Teile aus einer Lösung — Status: im Branch A-abriegelung (als Ausgabefach, 2026-11-28) · Größe: M
- Studie Rang 2 (Overcooked 2, Among Us): Eine gelöste Station gibt ein Teil aus, das eine andere
  braucht, etwa eine Sicherung oder eine Lochkarte. In freier Reihenfolge teilt sich eine Crew zu
  dritt dann in ein Paar an der nächsten Station und eine Person, die das Teil trägt. Die Teile,
  ihr Tragen und ihre Ablage gibt es schon (`items`, `requiredFor`), neu ist ein Teil, das erst
  mit einer Lösung erscheint, und die Validierung, dass es seine Station erreicht. Antwortet auf
  T-4 und M-1, ohne eine Regel an einer Station zu ändern.
- Umgesetzt mit A-1 (Abriegelung) ohne neues Kartenelement: Das Teil liegt von Anfang an in
  einem ummauerten Ausgabefach, dessen Tür die Lösung öffnet; die Validierung beweist, dass es
  danach seine Station erreicht. Offen bleibt nur, ob ein Teil auch sichtbar „erscheinen" soll.

### G-4 Lagetafel — Status: wartet (Entscheidung Uros) · Größe: M
- Studie Rang 6 (Phasmophobia, das Journal als Gedächtnis der Crew): eine Tafel in der Welt, an
  die der Notizblock Mitschriften heftet („Anheften"); wer davor steht, sieht alle Zettel der
  Runde, sonst niemand — die Sicht folgt der Anwesenheit. Angeheftet wird nur, was jemand selbst
  mitgeschrieben hat, so wie der Notizblock die eigene Abschrift ist. Braucht ein Kartenelement
  `board`, eine Liste der Zettel je Runde im Server und die Sicht der Tafel.

### G-5 Rollentausch in einer Station — Status: wartet (Entscheidung Uros) · Größe: S
- Studie Rang 7 (We Were Here Together): Die zweite Stufe einer Station nimmt Eingaben nur von
  der Person, die in der ersten gelesen hat; das Gerät sagt es auf seinem Schild („Stufe 2:
  Freigabe nur von der Prüfseite"). Ein Wächter im `apply` des Moduls als Schalter je Modul, die
  Sichten bleiben, wie sie sind; wer liest und wer drückt, tauscht mitten im Gerät.

### G-6 Anhang Laborkennung — Status: wartet (Entscheidung Uros) · Größe: S
- Studie Rang 10 (Keep Talking, die Anhänge des Handbuchs): eine gedruckte Seite „Anhang:
  Laborkennung", die Kennung, Kontrollleuchten und Notstromzellen einmal erklärt; jede Regel, die
  sie liest, verweist darauf, statt sie in eigenen Worten neu zu erklären. Liegt bei jeder Quelle,
  die eine Station mit Laborkennung abdeckt; die Handbuch-Stimmtests prüfen den Wortlaut.

### K-1 Konto wie bei Dota — Status: K-1a erledigt (K-accounts, Merge 2026-11-14; vier Review-Runden, Cloud-CI grün mit Postgres-Dienst); K-1c erledigt (K-login); K-1b zuletzt (Entscheidung Uros 2026-11-12: eigene Konten, Google zuletzt) · Größe: L
- Reihenfolge: **K-1a** Datenbank (Neon-Postgres, Prisma) mit Konto je Dienstausweis (Kennung,
  Anzeigename, Farbe, Erfolge), Läufe und Bestenliste in der Datenbank statt der Datei, die
  Render bei jedem Deploy löscht, „Meine Einsätze"; ohne `DATABASE_URL` weiter Datei und Gast
  (Entwicklung, CI). **K-1b** Anmeldung mit Google (Identity Services, `jose`), die ein Konto
  geräteunabhängig macht; Übernahme und Bestätigung entfallen für Angemeldete.
- K-1a im PR (K-accounts): Prisma 6 (Prisma 7 verlangt einen Treiber-Adapter samt `pg`),
  Tabellen accounts, identities, runs, run_members, achievements; Speicher hinter einer
  Schnittstelle (Datei oder Postgres, eine Zeile im Start-Log), Konto je Dienstausweis mit Name
  und Farbe, „Konto löschen" in den Einstellungen, Läufe je Sitz nach Konto in einer Transaktion,
  Erfolge je Konto, „Meine Einsätze" neben der Bestenliste; CI mit Postgres-16-Dienst, Smoke mit
  `TEST_DATABASE_URL`, `docs/accounts.md`. Offen bei Render: `DATABASE_URL` (Neon) setzen.
- Uros 2026-11-12: „Wieso nicht wie Dota Accounts?" Heute bindet ein Dienstausweis je Browser
  (R-3); ein anderes Gerät kommt nur per Übernahme mit Bestätigung der Crew hinein. Ein Konto
  macht die Identität geräteunabhängig: anmelden, und der laufende Einsatz holt einen zurück,
  Übernahme und Bestätigung entfallen für Angemeldete, Bestenliste und „Meine Einsätze" hängen
  am Konto.
- Vorschlag ohne eigene Nutzerdatenbank (Render Free hat keine Platte): Anmeldung über einen
  Identitätsanbieter (Google, dazu GitHub für Studierende), der Server prüft das ID-Token und
  leitet daraus den Ausweis ab (`HMAC(sub)`); Gastmodus bleibt wie heute. Braucht: OAuth-Client
  beim Anbieter (Uros), `GOOGLE_CLIENT_ID` in Render, eine Bibliothek zur Token-Prüfung (`jose`,
  begründet), später eine kleine Datenbank (Neon oder Turso, kostenlos) für Verlauf und
  Erfolge je Konto.
- Alternative mit eigenen Konten (Name und Passwort, `crypto.scrypt`, Neon-Postgres,
  Wiederherstellungscodes statt E-Mail): mehr Code, mehr Angriffsfläche, kein Dritter.
- **K-1c** An- und Abmelden, Konto wechseln — Status: erledigt (K-login, Merge 2026-11-14,
  3267fed; zwei Review-Runden mit Sonden-Koffer und ein Delta; Cloud-CI grün auf 84116c5, Check
  und Walkthrough; Server-Suite auf Postgres 17 ohne Skips; Spec `spec-K-login.md`) · Größe: M. Uros 2026-11-14: „Bei Konten sollte man sich an- und abmelden
  oder wechseln können." Ausweisnummer vom Server geprägt (`EL-7K3M-9Q2D`, ohne 0/O/1/I),
  Kennwort vom Spieler gesetzt (`crypto.scrypt` N 2^15, r 8, p 1, Salz je Kennwort, Vergleich in
  konstanter Zeit, 8–128 Zeichen, kein E-Mail, noch keine Wiederherstellung — der Reiter sagt es),
  „Anmelden" in „Konto" zeigt den Dienstausweis des Geräts auf das Konto um (leeres Gastkonto
  gelöscht), „Abmelden" prägt einen neuen Ausweis (Gast), „Konto wechseln" beides in einem
  Schritt, ein neues Kennwort meldet alle anderen Geräte ab; der Platz im Einsatz folgt dem Konto
  (Wiedereintritt von jedem angemeldeten Gerät ohne Übernahme, auch nach einem Neustart aus dem
  Snapshot); Limits im Speicher, jeder Versuch vor dem scrypt gezählt: 60 Versuche je Adresse und
  Minute (richtige zählen nicht), jedes 5. falsche Kennwort sperrt die Ausweisnummer, 60 s und
  dann je doppelt so lang bis 3600 s, bis ein richtiges oder eine ruhige Stunde; 4 Kennwörter
  zugleich auf dem Server, 32 warten, eine Adresse hält höchstens die Hälfte der Plätze
  (`docs/accounts.md`, „Sign in"). Google (K-1b) bleibt zuletzt.

### D-1 Demo: die Anlage spielt Blackout selbst — Status: im PR (D-demo) · Größe: L
- Anlass (Uros, 2026-11-19): Stand am Tag der offenen Tür mit zwei Laptops und QR-Codes; wer
  nicht spielen will, soll sehen, wie das Spiel aussieht und gespielt wird, ohne dass auf den
  Laptops etwas gestartet wird.
- „Demo" im Hauptmenü (nach „Offene Runden") und der Link `/?demo=1` führen ohne Namen, Konto und
  Code ins Publikum des Vorführraums (Code `DEMO`), den der Server selbst spielt
  (`server/src/demo/`): „HCW Bachelor" und „HCW Master" an eigenen Leitungen, die nur sagen, was
  eine Seite sagt
  (`pos`, `interact`, `puzzle-input` …), und nur wissen, was ihre zwei Sichten und die
  Missionsdatei hergeben; jede Station löst `solve()` des Moduls über diese Sichten. Gehen im
  Spielertempo, Quelle erst lesen, Eingaben im Abstand von 3 bis 5,2 s, an den Drohnen vorbei von
  Zuflucht zu Zuflucht wie die Crew des Rundgangs, der Notfall am Relais beantwortet.
- Schleife: 20 s Auswertung, dann der nächste Seed aus einer Liste von 93 (Seeds 0–99, reihum
  Signalkette, Funkpult, Notstromkasten). Schaut eine Minute niemand zu, wird der Raum
  geschlossen und wartet ohne Timer in der Lobby; nach einem Deploy ist er einfach wieder da.
- Getrennt: kein Raum des Managers (keine Liste, kein Beitritt, kein Wiedereintritt), Läufe in
  keinem Speicher (weder Laufprotokoll noch Postgres, also weder Bestenliste noch „Meine
  Einsätze" noch Erfolge noch Tagesschicht); `/health` nennt ihn für sich (`demo`),
  `rooms.running` bleibt davon unberührt. Höchstens 150 Zuschauende.
- Beweis: 100 Seeds auf falschen Timern gewonnen ohne Alarm (5,3 bis 7,6 min auf der Uhr), die
  drei Seeds der Auslosungen in Echtzeit auf 3 s gleich; Rundgang-Probe `demo` (vier Aufnahmen,
  23 s); Smoke prüft Raum, Sicht und `/health`; `docs/gameplay.md`, „Die Demo".
- Zusatz (Uros, 2026-11-19): Im Kopf des Publikums steht das Schild „Demo"; die offene Seite
  fragt alle 4 min `/health` ab (hält Render Free wach) und ist nach Neustart oder Abbruch ohne
  Neuladen wieder im Publikum (Probe: Server unter der Seite getötet, 3,4 s nach dem Start zurück).
  Serverprozess auf dem M4: 0 Zuschauende 45 MB und 0,05 % eines Kerns, 3: 58 MB und 0,8 %,
  60: 89 MB und 3,0 %, 654 kB/s hinaus.
- QR-Codes (Uros, 2026-11-19): Menüpunkt „QR-Code" (Adresse der Seite, 480 px), „QR" neben dem
  Raumcode der Lobby (Einladungslink, 286 px), klein neben der Demo (132 px, „Zum Mitnehmen");
  eigener Encoder ohne Abhängigkeit (`client/src/qr.ts`: Bytes, Stufe M, Versionen 1–6), im Test
  von einem eigenen Leser zurückgelesen, die drei Aufnahmen von macOS Vision dekodiert.
- Auf dem quer gehaltenen Handy stehen sieben Punkte (390 px Höhe): „Demo" bleibt, „Editor",
  „QR-Code" und „Einstellungen" fehlen dort. Unter dem Titel steht „Hochschule Campus Wien ·
  Master Software Design and Engineering"; der Absatz unter dem Menü ist entfallen.
- Aus dem Review: Ein abgewiesener Start, Rematch oder Rückweg in die Lobby ändert nichts mehr am
  Raum (vorher leerte er die Positionen, die Crew stand still); das Publikum wird an der Tür für
  alles außer Zuschauen und Mithören abgewiesen; ein Seed wird nur für einen echten Start gezogen.
- Die Demo fügt keinen Sprechtext hinzu; die 23 Texte der neuen Kette hat Uros am 2026-11-19
  gerendert (V-takes).

### D-2 Demo zeigt das Spiel aus Spielersicht, geschnitten von einer Regie — Status: im PR (D-demo) · Größe: L
- Anlass (Uros, 2026-11-19): Am Stand soll die Demo aussehen, wie das Spiel gespielt wird, nicht
  wie eine Karte von oben; die Übersicht war auf dem Handy schwach.
- Der Vorführraum schickt seinem Publikum zusätzlich, was im Bild ist (`demo-shot`), und die
  eigene Sicht des Platzes im Bild oder des festgestellten Platzes (`demo-view`, `demo-pin`) —
  nur er: seine Crew sind Maschinen des Servers, kein Mensch spielt nach ihrer Sicht; ein Test
  findet auf der Leitung des Publikums eines Crew-Raums keine Sicht eines Platzes.
- Regie auf dem Server (`server/src/demo/director.ts`), für alle Fenster gleich, reine Funktion
  als Regeltabelle, im Umschalter als „Regie" wählbar: Lobby von oben; Eröffnung und Auswertung auf Platz 1; Fluchtweg und 5 s nach
  einer gelösten Station von oben; wer liest oder ein Pult bedient, ist im Bild (an zwei Pulten,
  wer zuletzt geschaltet hat); Wege unter Drohnen von oben; sonst Platz 1. Ein Platz bleibt
  mindestens 6 s, die Übersicht 5 s. Gemessen (Seeds 12/56/93): 34/27/38 Schnitte, Übersicht
  21/25/21 % des Laufs, jede Station mit Quelle mindestens 15 s gelesen und 29 s bedient im Bild.
- Client (`screens/Demo.tsx`): der Spielbildschirm des Platzes, nur zum Ansehen (`GameScreen`
  `watch`, `GameWorld` `watched`: Figur folgt den Positionen des Raums, keine Taste, kein
  Finger, kein Controller, nichts wird gesendet, keine Bedienelemente); darunter eine Zeile mit
  „Demo", wessen Sicht es ist und was er tut, dem Umschalter „HCW Bachelor" · „HCW Master" ·
  „Übersicht" · „Regie" (je 44 px; ←/→ und 1–4 auf dem Laptop; für die Sitzung gemerkt, Vorgabe
  Platz 1, wie der Zuschauermodus eines Shooters) und „Zuschauen beenden". Wechsel als
  Überblendung von 400 ms, bei reduzierter Bewegung hart.
- Untertitel: Wer die Regeln einer Station gelesen hat, gibt einen Satz ihres Handbuchs
  wörtlich weiter (erste Notiz „Aus der Werkstatt", sonst die erste Regel), neun Sekunden lang;
  an Notlicht und Reaktorstart (keine Quelle) nichts. Was der Löser mit einer Regel getan hat,
  wird nicht gesagt: `solve()` liefert Züge ohne Gründe.
- Ton wie der Spieler im Bild ihn hört; unter der Übersicht weiter vom zuletzt gezeigten Platz
  aus (`DemoShot.ear`): Die Welt des Platzes bleibt stehen, die Übersicht liegt stumm darüber,
  kein Schnitt startet die Musik neu.
- Handy: die Demo hat das ganze Fenster (keine Kopfzeile), hochkant 630 px Bild von 760, quer
  352 von 430.
- Kosten: je Zuschauendem 16 bis 18 kB/s (vorher etwa 10): Serverprozess auf dem M4 bei 60
  Zuschauenden 96 MB, 3,2 % eines Kerns, 1,0 MB/s hinaus; bei 150 83 MB, 6,4 %, 2,7 MB/s.
- Beweis: Regeltabelle und drei ganze Läufe auf falschen Timern, Mutationen der Regie, der
  Einspeisung und des Nur-Ansehens; Rundgang-Probe `demo` (sechs Aufnahmen, 39 s: die Seite mit
  den Tasten des Spiels bedrängt, sendet nichts; Musik läuft durch jeden Schnitt); Smoke prüft die
  Sicht des festgestellten Platzes und die Ablehnung im Crew-Raum.
- Aus dem Review von D-1 mitgenommen: das QR-Blatt der Lobby passt quer aufs Handy (Code höchstens
  `100vh − 140px`), `?room=` nimmt höchstens zehn Zeichen, je ein Test für den Chip nur in der
  Lobby und für das QR-Panel des Menüs.

### M-tension Musik, die mit dem Geschehen wächst; ein Reaktor, der nicht dröhnt — Status: im PR (M-tension) · Größe: M
- Anlass (Uros, 2026-11-19): die Musik soll „mehr" werden, wenn es heiß wird, wie in einem
  Actionspiel; der Klang des Reaktors nervt.
- Gemessen an den Läufen der Demo-Crew (Seeds 12/56/93, je Sitz): bisher 94–95 % ruhig, die
  Spannung nie, die Not nur in der Flucht. Jetzt drückt der eigene Blick des Spielers den Druck
  (`pressureSignals.ts`): Notfall +0,8, die Uhr einer Station am eigenen Pult +0,45 bis +0,65,
  eine wache Drohne in vier Feldern +0,35, die gelösten Stationen bis +0,25; ein Stoß hält 8 s
  und fällt dann 0,04/s, ein Stamm bleibt 8 s (außer der kritische kommt). Ergebnis: ruhig
  44–56 %, Spannung 32–43 %, Not 11–13 %, 10–13 Wechsel (Tabelle in sound.md „Music that
  breathes"); die Spur liegt in `client/test/tensionTraces.json`, ein Servertest prüft sie.
- Reaktorhalle: beide Betten neu angefragt (kein stehender Ton, keine Tonhöhe), das Bett mit
  Strom −4 dB. Offen bei Uros, im Hauptcheckout `packages/client`, rund 240 Credits:
  `node --env-file=/Users/uros/Documents/Req.Eng./escapelab/.env.local scripts/sfx.ts --candidates 3 --only bed-reactor,bed-reactor-idle`
  — bis dahin spielen die alten Aufnahmen (`AWAITING_RENDER`).
- Kein vierter Stamm: Uros will stattdessen (2026-11-20) Musik „mit auch Stimmen und etwas
  hörbarer". Hörbarer ist gebaut: die Stämme +5 dB (−57 → −52 dBFS RMS, über den Betten der
  einfachen Räume), unter der Leitstelle −12 statt −8 dB (sound.md „How loud the music sits").
- Die Partitur mit Stimmen steht im Katalog (sound.md „The voices"): Summen, „oh" und „ah" ohne
  Worte in den Stämmen, Lobby und Eröffnung ohne Stimme, deutsche Zeilen im Hauptthema und in der
  Morgendämmerung, ein verlöschendes Summen bei „Lights Out"; das Skript lässt Liedzeilen nur in
  `sung`-Abschnitten zu. Offen bei Uros: zwei Takes der Partitur (17.665 Credits), nach Gehör
  einen ganz behalten.

## Einsätze (2026-11-28)

### A-1 Abriegelung: ein Einsatz in freier Reihenfolge unter der Uhr — Status: im Branch A-abriegelung (2026-11-28, nicht committet) · Größe: L
- Auftrag Uros 2026-11-28: eine neue Karte oder Spielform, die das Gute wiederverwendet, ohne
  Vorgaben. Umgesetzt als zweiter Einsatz neben Blackout (`missions/abriegelung.json`,
  `docs/gameplay.md`, „Abriegelung"): 2–4 Spielende, 900 s, freie Reihenfolge, drei Flügel mit
  je einer Station (Zugangskontrolle fest; Sicherungskasten oder Kühlkreislauf; Signalkette oder
  Funkfeuer), jede Lösung gibt aus ihrem Ausgabefach eine Freigabekarte, alle drei gehören ans
  Freigabepult in der Hallenmitte, dann drückt die ganze Schicht und geht durch die Schleuse.
- Antwortet auf T-4 und M-1 (Leerlauf, dritte und vierte Hand) und setzt G-3 um, ohne neues
  Kartenelement: Ein Ausgabefach ist eine Tür, die nur die Lösung öffnet, vor einem ummauerten
  Feld. Am Kern geändert ist allein die Validierung: Sie beweist jetzt für jede Mission, dass
  ein Teil seine Ablage erreicht (`mission.ts` `checkParts`, `walkWaiting`).
- Beweise: Kern 2326 Tests (vorher 2256), darin der Einsatz für Crews von 2, 3 und 4 auf je
  200 Seeds in jeder Auslosung ohne Alarm; `core/test/abriegelung.test.ts` (Entwurf: Karten
  außer Reichweite, toter Winkel der Hallenwache auf jeder Stufe), `core/test/parts.test.ts`,
  `server/test/abriegelungRoom.test.ts` (vier Spielende, alle vier Auslosungen, echte Wege).
- Offen, Entscheidung Uros:
  - **Funk.** Der Ordner der Aufnahmen ist bei 21,8 von 24 MB. Der Einsatz sagt deshalb nur
    14 Texte (1079 Zeichen): Durchsage, Start, je Station ein Hinweis, je Flügel die Zeile zur
    Karte, Flucht. Sie stehen auf `AWAITING_RENDER` und warten auf den Render (ElevenLabs,
    nur lokal). Eine volle Fassung wie in Blackout (Uhr, Alarm, Notfall, Schlussworte, je zwei
    Takes, rund 16.000 Zeichen über alle Stimmen) bräuchte den Deckel bei etwa 36 MB.
  - **Playtest.** Kein Mensch hat den Einsatz gespielt. Erste Setzung: 900 s, Hallenwache
    1,6 Felder/s mit Reichweite 4 und 22°, Laborwache ab der zweiten Lösung, Notfälle ab der
    zweiten Lösung frühestens nach 150 s. Nach dem Playtest wie N-6 messen.
  - **Rundgang.** `tools/shots.mjs` spielt den Einsatz nicht; eine Gruppe `abriegelung` mit
    Plan (wie `hall`, `rotation`) fehlt, ebenso Bilder der Karte im echten Renderer.
  - **Fluchtweg.** Vom Pult zur Luke sind es neun Schritte; die Spannung liegt im Karten-Tragen
    durch die Runde der Hallenwache, nicht in der Flucht. Länger nur nach dem Playtest.
- Nächster Schritt in dieselbe Richtung (Studie, „Lovers", Größe L): zwei Stationen zugleich
  offen für eine Crew von vier, je Paar eine Instanz — ein Zustand je offener Station statt
  einem. Bewusst nicht in diesem Paket.

## Nur lokal

### L-1 Aufnahmen rendern — Status: erledigt (2026-11-04, ec0ef9c + 031cb7a)
- Alle 14 Aufnahmen gerendert, `danger-tick` (Geigerzähler-Klick) ersetzt den Ping-Ton der
  Drohnenwarnung. Weitere Aufnahmen bei Bedarf über `/sounds` ankreuzen; der Befehl kommt von
  der Seite.

### L-2 Zweiter Playtest — Status: nur lokal
- Dieselbe Person wie beim ersten; Telemetrie `packages/server/data/runs.jsonl` auswerten
  (`pnpm --filter @escapelab/server runs`).

## Erledigt (zuletzt)
- Eröffnung mit Durchsage und Titel, Geräusche und Musik aus ElevenLabs, Pro-Mix mit Bussen,
  Figuren/Licht/Partikel, Controller und Tastenbelegung, Erfolge, Tagesschicht, Netzplan,
  Flucht-Spielraum (L-polish) — siehe `git log` bis 2026-11-01.
