# EscapeLab — Projektkonventionen

Kooperatives Multiplayer-Escape-Spiel (Studienprojekt, FH-Themengruppe Schefer-Wenzl/Miladinovic).

## Architektur-Invarianten (nicht aufweichen)

- `packages/core` bleibt pur: keine I/O, keine `Date.now()`/`Math.random()`-Aufrufe —
  Zeit kommt als `at`-Feld in Aktionen, Zufall (falls später nötig) als Seed im Zustand.
- Der Server ist autoritativ. Clients senden Intents, nie Zustand.
- Was ein Spieler sieht, folgt aus seiner **Anwesenheit**, nicht aus seiner Rolle: Der Server
  leitet aus den Positionen ab, wer am Pult, an einem Lese-Objekt oder am Kennungsschild steht
  (`set-presence`, wie bei den Druckplatten), und nur `core/src/view.ts` (`viewFor`) und die
  `view()`-Funktion des jeweiligen Rätselmoduls setzen das in Sichten um. Die Instanz einer
  Station erreicht nur Spieler am Pult, die Laborkennung nur Spieler, die das Schild gesehen
  haben — Tests prüfen das über `JSON.stringify`-Negativ-Assertions. Eine Station mit zwei
  Pulten (`stations[].console` „a“/„b“, Modul mit `consoles: 2`) ist eine Instanz, von der jedes
  Pult nur seinen Teil zeigt; die Validierung verlangt zwei verschiedene Spieler an den Pulten.
  Es gibt keine Rollen: Eine Mission nennt eine Spielerzahl (`players`) und Startplätze
  (`map.spawns`), der Start lost sie aus; die Validierung beweist Lösbarkeit für jede Crew-Größe
  und jede Startplatz-Auswahl. Regeln liegen an Quellen in der Welt (Buch, Terminal, Tafel,
  Klemmbrett, Spind, Schrank), teils mit Kandidatenplätzen, die der Seed wählt; nichts, was
  Regeln enthält, ist tragbar. Ausnahme: feste Topologie, die für jeden Seed gleich ist (der
  Netzplan des Serverraums, die BRAUCHT-Spalte), darf an den Pulten stehen; Regeln, die mit der
  Instanz variieren, bleiben an den Quellen.
- Missionen sind Daten (`missions/*.json`, zod-validiert). Eine Plattentür hält nur, solange
  jemand auf der Platte steht — nennt sie mit `untilSolved` ein Rätsel, bleibt sie nach dessen
  Lösung offen. Ein Teil, auf das eine Station wartet (`requiredFor`), muss jemand von seinem
  Platz zu seiner Ablage tragen können, sobald die Station dran ist; die Validierung beweist es.
  In freier Reihenfolge ist eine Station, die auf ein Teil wartet, die einzige, die nicht als
  erste gehen muss: Ihr Teil darf hinter einer Tür liegen, die eine andere Lösung öffnet (ein
  Ausgabefach, `missions/abriegelung.json`). Rätsel mit demselben `pool` teilen sich einen
  Wechselplatz: Der Start lost je Lauf aus dem Seed genau eines aus (`core/src/rotation.ts`),
  die anderen sind außer Betrieb — nie scharf, ohne Instanz in jeder Sicht —, Türen nennen den
  Pool statt eines Mitglieds, und die Validierung beweist jede mögliche Auslosung. Ein Rätseltyp
  ist ein Modul unter `core/src/puzzles/<typ>.ts` nach dem Vertrag in
  `core/src/puzzles/module.ts` (Schema,
  Zustand, Eingaben, Sicht nach Anwesenheit, gedrucktes Handbuch, `solve`) plus je ein Eintrag
  in `core/src/puzzles/index.ts` und `client/src/puzzles/index.ts` (Panel). Sonst ändert sich
  nichts: Das Protokoll kennt nur `puzzle-input`; der Reducer kennt daneben nur die Uhr der
  scharfen Station — `dueAt` mit `expire` oder `elapse` (Pakete, die fallen, solange beide Pulte
  besetzt sind), beides optional —, die der Raum zum fälligen Zeitpunkt weckt (`puzzle-tick`);
  im Notfall ruht die Station mit ihrem Stand und kommt über `resume` zurück.
- Das Handbuch eines Moduls (`manual()`) enthält Regeln, nie Antworten, und hängt weder vom Seed
  noch vom Zustand ab — es ist druckbar. Jedes Modul liefert `solve()` über die Sichten von Pult
  und Lese-Objekt; Eigenschaftstests beweisen damit, dass die Crew aus ihren Sichten jede
  Instanz lösen kann.

## Sprache

Code, Kommentare, Commits: Englisch. Alle spielerseitigen Texte (UI, Fehlermeldungen aus
`GameError`, Missionsinhalte): Deutsch.

## Befehle

`pnpm dev` (Server 3001 + Client 5173), `pnpm test`, `pnpm typecheck`, `pnpm lint`
(zero warnings). Vor jedem Commit: alle drei grün.
