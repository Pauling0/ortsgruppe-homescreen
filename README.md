# Ortsgruppen-Homescreen

Ein Generator, der für politische Ortsgruppen oder Vereine einen mobilen Homescreen erzeugt — eine kleine, statische Webseite mit Links zu Chats, Apps, Cloud, Kalender etc., plus ein integriertes Abrechnungsformular, das eine fertige Kostenerstattung als PDF + CSV erzeugt und an die hinterlegte Schatzmeister-Email schickt.

Komplett client-seitig, **kein Server, kein Backend, kein Tracking**.

## Features

**Homescreen**
- Branding nach gängigen Parteien (SPD, CDU, CSU, Grüne, FDP, Linke, ÖDP, Freie Wähler, Volt, Neutral) — Farben editierbar
- Optionaler Logo-Upload, sonst Initialen-Badge in Parteifarbe
- Konfigurierbare Link-Liste mit Icon-Picker (~35 Icons: Brand-Marken wie WhatsApp, Telegram, Signal, Bluesky, Mastodon, Discord … plus generische wie Mail, Kalender, Cloud, Megafon, Spende)
- Zwei Ansichten: „Beschriftet" (Buttons mit Label) oder „Icons" (App-Style-Grid) — Toggle wird im LocalStorage gespeichert
- Installierbar als PWA via `manifest.json` + Apple-Touch-Icon

**Abrechnungsformular** (optional)
- Felder im Format gängiger Vereins-Erstattungsformulare: Antragsteller, Anschrift, IBAN/BIC/Bank, Kostenpunkte mit Beleg-Foto-Upload, Ort/Datum, Touch-/Maus-Unterschrift
- IBAN-Validierung per Mod-97
- Erzeugt beim Submit:
  - **PDF** im klassischen „Abrechnung — Erstattung von verauslagten Kosten"-Layout, mit eingebetteten Belegfotos auf Folgeseiten
  - **CSV** (UTF-8 mit BOM, Semikolon-getrennt, deutsche Zahlen-Locale) — direkt in Excel/Buchhaltung importierbar
  - **HTML-Mail-Entwurf** als dritter Fallback
- Versand-Flow:
  1. Mobile mit Web Share (iOS/Android): nativer Share-Dialog mit PDF + CSV als Anhang
  2. Desktop: Auto-Download + Mailto-Entwurf an den Schatzmeister + sichtbare Buttons als Fallback
  3. Wenn nichts klappt: HTML-Mail-Entwurf herunterladen und im Browser öffnen — dort gibt's nochmal einen Mail-Button und den Inhalt zum Kopieren
- Optional: Hinweis im Formular „Originalbelege müssen postalisch eingereicht werden" + Adresse der Geschäftsstelle (erscheint im Formular und als Submit-Reminder)
- Optional: zwei zusätzliche Output-Anhänge (z. B. Foto vom Plakat, Flyer, Veranstaltung) mit konfigurierbarem Hinweistext

## Verwendung

1. `index.html` (oder `generator.html`) im Browser öffnen
2. Branding, Links, Schatzmeister-Email und Optionen konfigurieren — Live-Vorschau im Phone-Frame rechts
3. Klick auf „Homescreen als ZIP herunterladen"
4. ZIP entpacken, Inhalt auf einen Static-Hoster legen (Netlify, GitHub Pages, eigener Webspace) — alle Dateien gehören in denselben Ordner. **HTTPS ist Pflicht** für PWA-Features
5. Mitgliedern den Link zur Domain teilen — sie können ihn als App auf den Startbildschirm legen

Im erzeugten ZIP liegt eine ausführliche `ANLEITUNG.html` (Doppelklick → Browser) mit Hosting-Schritten für die häufigsten Anbieter und Anweisungen für die Mitglieder.

## Generator hosten

Drei Dateien aus diesem Repo reichen:

- `generator.html` (am besten als `index.html` umbenennen)
- `generator.js`
- `jspdf.umd.min.js`

Auf eine beliebige Subdomain hochladen, fertig. JSZip wird vom CDN nachgeladen (kein eigener Upload nötig).

## Tech-Stack

- Vanilla HTML/CSS/JS, keine Build-Tools
- [jsPDF 2.5.1](https://github.com/parallax/jsPDF) (MIT) — PDF-Erzeugung
- [JSZip 3.10.1](https://github.com/Stuk/jszip) (MIT/GPL-3.0) — ZIP-Bundling im Browser
- Icons aus Heroicons (MIT) und Simple-Icons-style Mono-Tiles

## Datenschutz

- Keine Server-Komponente. Eingaben verlassen das Gerät nur, wenn das Mitglied die Mail an den Schatzmeister selbst auslöst.
- Keine Cookies, keine Tracker, keine Drittdienste zur Laufzeit (jsPDF läuft lokal).
- JSZip wird einmalig vom CDN beim Generator-Aufruf geladen.

## Lizenz

[MIT](LICENSE) — frei nutzbar, auch kommerziell, mit Namensnennung.
