# Prüfbericht vor dem Livegang: vantra-studio.de

Stand: 17.12.2026 · Geprüft: Branch `main-qwrf1a` (Pull Request #25), Ordner `vantra-website`
Grundlage: [PRE-DEPLOY-PRUEFUNG.md](PRE-DEPLOY-PRUEFUNG.md)

## 1. Gesamturteil

**Bereit nach Behebung der Blocker.** (Nachtrag 17.12.2026: Alle drei Blocker behoben. Impressum und Datenschutz ausgefüllt, Formspree-ID eingetragen, CSP aktiv. Nach dem Merge mit `main` erneut geprüft: keine Konsolenfehler mit CSP, axe 0 Verstöße auf allen Seiten, kein horizontales Scrollen bei 375 und 1440 px.) Technik, Ladezeit, SEO und Barrierefreiheit sind sehr gut.
Es fehlen nur noch Angaben und Konten, die der Betreiber selbst liefern muss
(Impressum, Datenschutz, Formspree, Gewerbeanmeldung, Verträge).

## 2. Befunde

| Nr. | Bereich | Schwere | Befund | Beleg | Lösung | Status |
|---|---|---|---|---|---|---|
| 1 | Recht | Blocker | Impressum enthält Platzhalter (Name, Anschrift, Telefon, USt-IdNr.) und die Hinweisbox | `impressum.html:24–43` | Daten eintragen, USt-IdNr.-Zeile löschen (keine vorhanden), Hinweisbox entfernen | Rückfrage: PLZ, Freigabe Adresse/Telefon |
| 2 | Recht | Blocker | Datenschutzerklärung enthält Platzhalter (Verantwortlicher, Postfach-Anbieter) und Hinweisbox | `datenschutz.html:30–35, 68` | Daten und Anbieter des privaten Postfachs eintragen | Rückfrage: Postfach-Anbieter |
| 3 | Funktion | Blocker | Kontaktformular ohne Formspree-ID (`DEINE-ID`). Ersatzweise öffnet sich das E-Mail-Programm | `index.html:533`, `js/main.js:253` | ID eintragen | offen: Formspree-Konto nötig |
| 4 | Recht/Preise | Hoch | Preise mit „netto“/„zzgl. MwSt.“, Impressum sagt aber „Kleinunternehmer, keine USt.“ (widersprüchlich, irreführend) | `index.html:139, 394, 442`, `js/main.js:210–213` | Auf „Endpreise, gemäß § 19 UStG ohne Umsatzsteuer“ umgestellt | **behoben** |
| 5 | Barrierefreiheit | Hoch | Kontrast zu schwach: „Beispiel ab Eingang deiner Inhalte“ (3,56:1) und noch offene Schritte der Hero-Zeitleiste (ca. 3:1) | axe-core, `css/style.css` | Farben auf ≥ 4,5:1 abgedunkelt | **behoben** |
| 6 | Recht | Hoch | Referenz Clean am Main (Name, Screenshot, Link) ohne schriftliche Freigabe | `index.html` Abschnitt `#projekte` | Kurze schriftliche Freigabe des Inhabers einholen | offen: Betreiber |
| 7 | Sicherheit | Mittel | Keine Content-Security-Policy im `_headers` | `_headers` | CSP ergänzen (eigene Domain + Formspree, Hash für das eine Inline-Skript), vorher im Browser testen | Rückfrage |
| 8 | Design | Mittel | Kein `apple-touch-icon` und kein PNG-Favicon (nur SVG). iPhone-Startbildschirm und einige Dienste zeigen dann kein Logo | `index.html:66` | 180×180-PNG und 48×48-PNG aus dem Logo erzeugen und einbinden | Rückfrage |
| 9 | Recht/UWG | Mittel | „Zufriedenheits-Garantie“ ohne genannte Bedingungen | `index.html:384` | Satz ergänzen: „Die genauen Bedingungen stehen in deinem Angebot.“ und im Angebot regeln | Rückfrage |
| 10 | Recht | Niedrig | Impressum nennt „Verantwortlich nach § 18 Abs. 2 MStV“, ohne Blog/Ratgeber nicht nötig | `impressum.html:42–43` | Kann bleiben oder entfallen | Rückfrage |
| 11 | Recht | Niedrig | Datenschutz nennt keine konkrete Aufsichtsbehörde | `datenschutz.html` Abschnitt 10 | „Hessischer Beauftragter für Datenschutz und Informationsfreiheit (HBDI)“ ergänzen | Rückfrage |
| 12 | Inhalt | Niedrig | „Wir“-Form, obwohl Einzelunternehmer („Du sprichst immer mit derselben Person“) | z. B. `index.html` FAQ, Zitat | Üblich und zulässig. Optional auf „ich“ umstellen | Rückfrage |
| 13 | Technik | Niedrig | 11 ungenutzte Bilder (ca. 1,3 MB) werden mit ausgeliefert | `img/hero.jpg`, `img/verlust.jpg`, `img/leistung-*.jpg`, `img/case-*`, `img/bg-hero.svg`, `img/logo-mark.svg`, `img/referenz-clean-am-main.jpg` | Löschen oder in ein Archiv verschieben (Ladezeit unbeeinflusst, nur Ordnung) | Rückfrage |
| 14 | Technik | Niedrig | Menü-Button ohne `type="button"`; Inline-`style`-Attribute | `index.html:90, 103–121, 193–196` | `type` ergänzen; Inline-Styles nur relevant, falls CSP ohne `unsafe-inline` gewünscht | Rückfrage |
| 15 | Design | Niedrig | Druckansicht: Abschnitte, die noch nicht eingeblendet wurden, bleiben beim Drucken der Startseite unsichtbar | `css/style.css:376` | `@media print { .reveal { opacity: 1; transform: none } }` | Rückfrage |

**Ohne Befund:** Konsole fehlerfrei auf allen Seiten · keine externen Verbindungen beim Laden ·
keine Cookies, kein localStorage · kein horizontales Scrollen bei 375/768/1024/1440/812 px ·
keine doppelten IDs · alle internen Links und Anker erreichbar · `rel="noopener"` überall ·
Tastaturbedienung mit sichtbarem Fokus, Skip-Link, Menü schließt mit Esc ·
eine `h1` pro Seite · Titel, Beschreibung, Canonical, Open Graph, JSON-LD vorhanden ·
Impressum/Datenschutz/404 mit `noindex` (gewollt) · Schriften lokal · Quellen für Statistiken genannt ·
Bildquellen in `bildquellen.txt` dokumentiert · Formular mit Pflichtfeldern, nicht vorausgewähltem Datenschutz-Häkchen und Honeypot ·
kein Cookie-Banner nötig (keine Cookies, kein Tracking, keine Einbettungen).

## 3. Messwerte (lokal, Lighthouse 12)

| Seite | Gerät | Leistung | Barrierefreiheit | Best Practices | SEO | LCP | CLS | Größe |
|---|---|---|---|---|---|---|---|---|
| Startseite | Handy | 98 | 100 (vorher 96) | 100 | 100 | 2,3 s | 0 | 182 KiB, 9 Anfragen |
| Startseite | Desktop | 100 | 100 (vorher 96) | 100 | 100 | 0,5 s | 0 | 225 KiB, 10 Anfragen |
| Impressum | Handy/Desktop | 100 | 100 | 100 | 58* | 1,5 / 0,4 s | 0 | 102 KiB |
| Datenschutz | Handy/Desktop | 100 | 100 | 100 | 58* | 1,5 / 0,4 s | 0 | 107 KiB |

\* SEO-Wert niedrig, weil diese Seiten bewusst `noindex` haben. Kein Fehler.

axe-core (WCAG 2.2 AA): vorher 1 echter Verstoß (Kontrast), nachher **0**. Externe Verbindungen: **0**.

## 4. Behobene Punkte

Pull Request: https://github.com/Azad834787/vantra/pull/25 (Commit „Prüfung vor dem Livegang: Preisangaben auf Kleinunternehmer, Kontraste“)

- Preisangaben einheitlich als Kleinunternehmer: kein „netto“, kein „zzgl. MwSt.“, Hinweis auf § 19 UStG
- Strukturierte Daten ohne Umsatzsteuer-Angabe
- Zwei Kontrastfehler behoben

## 5. Aufgaben für den Betreiber

- [ ] Gewerbe anmelden (Voraussetzung für den Livegang)
- [ ] PLZ und Freigabe für Wohnadresse und Telefon im Impressum an Claude
- [ ] Anbieter des privaten Postfachs an Claude (für die Datenschutzerklärung)
- [ ] Domain bei INWX, Cloudflare, E-Mail-Weiterleitung `hallo@` einrichten
- [ ] Formspree-Konto mit `hallo@vantra-studio.de`, Formular-ID an Claude
- [ ] AV-Verträge mit Cloudflare und Formspree abschließen
- [ ] Schriftliche Referenz-Freigabe von Clean am Main
- [ ] Markenrecherche „Vantra“ bei DPMA und EUIPO (Name und Logo)
- [ ] Zwei-Faktor-Anmeldung bei INWX, Cloudflare, Formspree, GitHub
- [ ] Fragebogen zur steuerlichen Erfassung (Kleinunternehmer) nach Erhalt des ELSTER-Briefs

## 6. Nicht prüfbare Punkte

| Punkt | Grund | Wann prüfen |
|---|---|---|
| HTTP-Header (`_headers`), HSTS, echte 404-Antwort | Wirken nur auf Cloudflare Pages | Nach dem ersten Deployment, z. B. mit securityheaders.com |
| SSL, Weiterleitung www → ohne www, http → https | Domain noch nicht verbunden | Nach dem Verbinden der Domain |
| DNS, MX/SPF/DKIM/DMARC der E-Mail-Weiterleitung | Domain noch nicht registriert | Nach Einrichtung des Email Routing |
| Formular-Versand und Eingang der Mail | Formspree-ID fehlt | Nach Eintragen der ID: Testanfrage senden |
| Erreichbarkeit der externen Quellen-Links (thinkwithgoogle.com, doi.org, Cloudflare, Formspree) | In dieser Umgebung gesperrt | Einmal im Browser anklicken |
| Safari (WebKit) und Firefox | Nur Chromium installiert | Einmal am iPhone und in Firefox ansehen |
| Search Console, Google-Unternehmensprofil | Konten noch nicht angelegt | Nach dem Livegang |

## 7. Nachtrag 17.12.2026: Umsetzung nach Freigabe

Der Betreiber hat alle Punkte freigegeben. Umgesetzt:

| Nr. | Status |
|---|---|
| 1 Impressum | **behoben**: Name, Anschrift, Telefon eingetragen, USt-IdNr.-Zeile und § 18 MStV entfernt, Hinweisbox entfernt |
| 2 Datenschutz | **behoben**: Verantwortlicher eingetragen, Gmail (Google Ireland, DPF) als Empfänger der Weiterleitung beschrieben, Hinweisbox entfernt |
| 3 Formspree-ID | offen: Konto und ID nötig (bis dahin öffnet das Formular das E-Mail-Programm) |
| 6 Referenz Clean am Main | **erledigt**: Zustimmung des Inhabers liegt vor (in `bildquellen.txt` und Impressum vermerkt), schriftlich festhalten empfohlen |
| 7 CSP | **behoben**: Content-Security-Policy und Cross-Origin-Opener-Policy in `_headers`; im Browser mit allen Seiten und dem Formular-Versand getestet, keine Fehler |
| 8 Icons | **behoben**: `apple-touch-icon.png` (180), `favicon-48.png`, `favicon-192.png` auf allen Seiten |
| 9 Garantie | **behoben**: „Die genauen Bedingungen stehen in deinem Angebot.“ |
| 10 § 18 MStV | **behoben**: entfernt |
| 11 Aufsichtsbehörde | **behoben**: HBDI mit Anschrift ergänzt |
| 12 „Wir“-Form | bewusst beibehalten: „Vantra Studio“ als Marke, „Du sprichst immer mit derselben Person“ stellt klar, dass es einen Ansprechpartner gibt |
| 13 Ungenutzte Bilder | **behoben**: 12 Dateien gelöscht (in der Git-Historie weiter vorhanden) |
| 14 Button-Typ | **behoben**; Inline-Styles bleiben (CSP erlaubt sie gezielt) |
| 15 Druckansicht | **behoben**: `@media print` blendet alle Inhalte ein und Leisten aus |

Nach der Umsetzung erneut geprüft: axe-core 0 Verstöße (375 und 1440 px), HTML gültig, keine Konsolenfehler mit aktiver CSP.
Außerdem: veraltete Angabe `interest-cohort` aus `Permissions-Policy` entfernt (erzeugte eine Browser-Warnung), Sitemap-Datum aktualisiert.
