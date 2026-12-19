# Vantra

Statische Marketing-Website von **Vantra Studio** (Webdesign für KMU und Startups), Sprache Deutsch.
Kein Framework, kein Build-Schritt. Einziger Server-Code: `worker/index.js` (Kontaktformular, Versand über Cloudflare Email Service).

## Ordnerstruktur

```
vantra-website/
  index.html, impressum.html, datenschutz.html, agb.html, 404.html
  .well-known/security.txt  Kontakt für Sicherheitsmeldungen (Expires jährlich erneuern)
  css/style.css        Gesamtes Styling (CSS-Variablen, Mobile-first)
  js/main.js           Interaktionen (Header beim Scrollen, Sticky-CTA, ...), eine IIFE mit "use strict"
  img/                 Bilder (jpg, svg), og-image.jpg ist 1200x630
  fonts/               Self-hosted Inter und Syne (woff2) + Lizenzdateien
  bildquellen.txt      Nachweis der Bildquellen (CC0)
  robots.txt, sitemap.xml
  _headers             HTTP-Header für Cloudflare (Hosting, siehe HOSTING.md)
worker/index.js        Cloudflare Worker nur für /api/* (Kontaktformular → E-Mail an hallo@)
wrangler.jsonc         Cloudflare-Workers-Konfiguration: statische Dateien aus vantra-website/ plus Worker
_archiv-*/             Nur lokal, per .gitignore ausgeschlossen. Nie committen.
```

## Befehle

Es gibt keine Installation, keinen Build, keine Tests und keinen Linter.

- Start (lokale Vorschau): `python -m http.server 8000 --directory vantra-website`, dann http://localhost:8000
- Alternativ `index.html` direkt im Browser öffnen.
- Prüfen vor Abschluss: Seite im Browser auf Desktop-Breite und ca. 375 px Breite ansehen, Konsole auf Fehler prüfen, interne Links testen.

## Konventionen

- Reines HTML, CSS, Vanilla-JS. Keine neuen Abhängigkeiten oder CDNs. Schriften bleiben self-hosted (DSGVO).
- Texte, Kommentare und Commit-Messages auf Deutsch. Dateien in UTF-8, `lang="de"`.
- Canonical-/OG-URLs zeigen auf `https://vantra-studio.de/`.
- Neue Bilder: Quelle und Lizenz in `bildquellen.txt` eintragen. Keine Bilder mit ungeklärter Lizenz.
- Bildraster immer symmetrisch: nie eine verwaiste Kachel (kein 2+1). Auf allen Breakpoints prüfen.
- Impressum und Datenschutz nicht inhaltlich ändern, ohne dass der Nutzer es ausdrücklich verlangt.
- Keine Secrets, `.env`-Dateien oder Zugangsdaten committen.

## Arbeitsregeln für autonome Sessions

1. Immer in einem eigenen Branch arbeiten (`feature/...` oder `fix/...`). Nie direkt auf `main` pushen.
2. Änderungen klein halten und in einer Pull Request gegen `main` bündeln.
3. Vor dem Abschluss prüfen: Seite lädt ohne Konsolenfehler, Layout auf Mobil und Desktop in Ordnung, keine kaputten Links oder Bildpfade.
4. Am Ende eine kurze Zusammenfassung der Änderungen schreiben (PR-Beschreibung und Antwort im Chat).
5. Nichts löschen oder überschreiben, was nicht zur Aufgabe gehört. Bei Unklarheit nachfragen.
6. Merge-Erlaubnis: Der Inhaber (Azad834787) hat dauerhaft erlaubt, dass Pull Requests, die Claude für dieses Repo öffnet, ohne weitere Rückfrage per Merge in `main` übernommen werden. Weiterhin gilt: nie direkt auf `main` pushen, immer erst Branch und PR. Das gilt nicht für das Löschen von Branches/Dateien oder für Änderungen an Impressum und Datenschutz ohne ausdrücklichen Auftrag.
