# Prompt: Vollständige Prüfung einer Website vor dem Deployment

> Wiederverwendbar für Vantra und für Kundenseiten. Abschnitt „Projektangaben“ ausfüllen, dann den ganzen Text an Claude schicken.

---

## Projektangaben

- Website / Repo: [z. B. Azad834787/vantra, Ordner vantra-website]
- Live-Domain: [z. B. https://vantra-studio.de/]
- Hosting: [z. B. Cloudflare Pages]
- Betreiber: [Name, Rechtsform, Kleinunternehmer ja/nein]
- Zielgruppe und Ziel der Seite: [z. B. KMU in Frankfurt, Ziel: Anfragen über das Kontaktformular]
- Externe Dienste: [z. B. Formspree, keine Analyse, keine Karten, keine Videos]
- Besonderheiten: [z. B. Shop, Terminbuchung, Newsletter, mehrsprachig]

---

## Auftrag

Du bist Senior-Webentwickler, SEO-Spezialist, Sicherheitsprüfer und kennst das deutsche Internetrecht.
Prüfe die Website **vollständig vor dem Livegang**. Arbeite die Schritte unten **der Reihe nach** ab.

**Regeln**

1. Prüfe am echten Code und im echten Browser (Playwright/Chromium), nicht aus dem Gedächtnis. Belege jeden Befund mit Datei und Zeile, Screenshot oder Messwert.
2. Erfinde nichts. Was du nicht prüfen kannst (z. B. DNS vor dem Livegang), markierst du als **„nicht prüfbar“** mit dem Grund.
3. Bewerte jeden Befund: **Blocker** (darf so nicht live), **Hoch**, **Mittel**, **Niedrig**.
4. **Blocker und Hoch** behebst du direkt auf einem eigenen Branch und bündelst sie in einer Pull Request. Mittel und Niedrig listest du auf und fragst, ob du sie beheben sollst.
5. **Impressum und Datenschutzerklärung** änderst du inhaltlich nur nach Rückfrage. Fehlende Pflichtangaben meldest du.
6. Keine neuen Abhängigkeiten, Tracker oder CDNs einbauen. Prüfwerkzeuge (Lighthouse, axe, Link-Checker) darfst du nur zum Testen lokal ausführen.
7. Prüfe jede Seite, nicht nur die Startseite: Unterseiten, Impressum, Datenschutz, 404.
8. Bildschirmbreiten für alle Sichtprüfungen: **375, 768, 1024, 1440 px**, dazu einmal Querformat am Handy (812×375).

---

## Schritt 1: Bestandsaufnahme

- [ ] Alle Seiten und Dateien auflisten (HTML, CSS, JS, Bilder, Schriften, Konfiguration wie `_headers`, `robots.txt`, `sitemap.xml`).
- [ ] Alle **externen Verbindungen** ermitteln: Jede URL, die der Browser beim Laden aufruft (Netzwerk-Mitschnitt in Playwright). Erwartet: nur die eigene Domain und die bewusst genutzten Dienste.
- [ ] Alle Formulare, Buttons, Links und interaktiven Elemente auflisten.
- [ ] Kurz zusammenfassen: Was ist die Seite, wen soll sie überzeugen, was ist die Hauptaktion?

## Schritt 2: Inhalt und Texte

- [ ] Rechtschreibung, Grammatik, Zeichensetzung auf allen Seiten.
- [ ] **Einheitliche Ansprache** (durchgehend du oder durchgehend Sie).
- [ ] Hauptnutzen in 5 Sekunden klar? Überschrift, Unterzeile, Hauptbutton.
- [ ] Jede Seite hat eine klare nächste Aktion (Call-to-Action).
- [ ] Keine Platzhalter mehr: Suche nach `[`, `TODO`, `DEINE-ID`, `Lorem`, `example`, `xxx`, `0000`, Beispiel-Telefonnummern.
- [ ] Preise, Leistungen, Lieferzeiten sind überall gleich (Hero, Preisbereich, FAQ, Formular).
- [ ] Zahlen, Prozentangaben und Aussagen sind belegbar. Quellen sind genannt, wo Statistiken stehen.

## Schritt 3: Design und Darstellung

- [ ] Screenshots aller Seiten auf allen Breiten. Prüfen: Überlappungen, abgeschnittene Texte, horizontales Scrollen, zu kleine Abstände, verwaiste Kacheln in Rastern.
- [ ] Einheitliche Abstände, Schriftgrößen, Farben, Buttons, Ecken, Schatten (Design-System eingehalten).
- [ ] Logo scharf auf allen Breiten, Favicon vorhanden (SVG und PNG/ICO, `apple-touch-icon`).
- [ ] Bilder: scharf, nicht verzerrt, passende Ausschnitte auf dem Handy.
- [ ] Animationen: flüssig, nicht störend, keine Ruckler beim Scrollen. Mit „Bewegung reduzieren“ ruhig.
- [ ] Navigation: Menü auf dem Handy öffnet und schließt, Anker springen an die richtige Stelle (nicht unter den fixen Header).
- [ ] Hover-, Fokus- und Aktiv-Zustände aller Buttons und Links sichtbar.
- [ ] Druckansicht von Impressum und Datenschutz lesbar.

## Schritt 4: Barrierefreiheit (WCAG 2.2 AA)

- [ ] Automatischer Test mit axe-core auf jeder Seite, alle Verstöße auflisten.
- [ ] Kontrast: Fließtext mindestens 4,5:1, große Schrift und Bedienelemente mindestens 3:1. Auch Text auf Bildern und Verläufen prüfen.
- [ ] Bedienung nur mit Tastatur: Tab-Reihenfolge logisch, Fokus immer sichtbar, kein Fokus hinter Overlays, Menü und Akkordeons per Tastatur nutzbar, „Zum Inhalt springen“-Link.
- [ ] Überschriften-Hierarchie: genau eine `h1` pro Seite, keine übersprungenen Ebenen, keine leeren Überschriften.
- [ ] Alt-Texte: aussagekräftig bei Inhaltsbildern, leer (`alt=""`) bei Deko.
- [ ] Formulare: jedes Feld mit sichtbarem `label`, Fehlermeldungen verständlich und mit dem Feld verknüpft, Pflichtfelder gekennzeichnet.
- [ ] `lang="de"`, sinnvolle Landmarks (`header`, `nav`, `main`, `footer`), Klickflächen mindestens 24×24 px.
- [ ] Zoom auf 200 % ohne Inhaltsverlust, Text-Abstände anpassbar.
- [ ] Hinweis: Prüfen, ob das Barrierefreiheitsstärkungsgesetz (BFSG) für den Betreiber gilt (gilt z. B. für Online-Shops und Verbraucher-Dienstleistungen; Kleinstunternehmen bei Dienstleistungen ausgenommen).

## Schritt 5: Leistung und Ladezeit

- [ ] Lighthouse (mobil und Desktop) für jede Seite: Performance, Accessibility, Best Practices, SEO. Ziel jeweils ≥ 90, Performance mobil möglichst ≥ 90.
- [ ] Core Web Vitals: LCP < 2,5 s, CLS < 0,1, INP < 200 ms (bzw. TBT als Näherung).
- [ ] Bilder: modernes Format (WebP/AVIF) oder gut komprimiertes JPG, passende Größe, `width`/`height` gesetzt, `loading="lazy"` unterhalb des sichtbaren Bereichs, das Hero-Bild **nicht** lazy.
- [ ] Schriften: lokal, `woff2`, `font-display: swap`, wichtigste Schrift vorgeladen, nur genutzte Schnitte.
- [ ] CSS und JS: keine ungenutzten Riesendateien, JS mit `defer`, keine render-blockierenden Fremdressourcen.
- [ ] Gesamtgröße der Startseite und Anzahl der Anfragen notieren.
- [ ] Caching-Header für statische Dateien (lange Cache-Dauer für Bilder, Schriften; HTML kurz).

## Schritt 6: SEO

**Technisch**
- [ ] Jede Seite: eindeutiger `title` (ca. 50–60 Zeichen) und `meta description` (ca. 140–160 Zeichen).
- [ ] `canonical` auf jeder Seite, zeigt auf die finale URL (https, mit/ohne www einheitlich).
- [ ] `robots.txt` erlaubt das Crawlen und verweist auf die Sitemap. **Kein `noindex`** auf Seiten, die gefunden werden sollen (Impressum/Datenschutz nach Wunsch).
- [ ] `sitemap.xml`: alle öffentlichen Seiten, korrekte URLs, gültiges XML, keine 404-URLs.
- [ ] 404-Seite liefert echten Statuscode 404 (nach dem Deployment prüfen).
- [ ] Eine Domain-Variante als Hauptadresse, die andere leitet per 301 weiter (www ↔ ohne www, http → https).
- [ ] Saubere, sprechende URLs; interne Links ohne Weiterleitungsketten.

**Inhalt**
- [ ] Hauptsuchbegriff je Seite in `h1`, Titel, ersten Absatz (natürlich, nicht gestopft).
- [ ] Interne Verlinkung zwischen den Seiten sinnvoll.
- [ ] Bilder mit sprechenden Dateinamen und Alt-Texten.

**Strukturierte Daten und Teilen**
- [ ] JSON-LD gültig (z. B. `Organization`/`LocalBusiness`, `WebSite`, `FAQPage` nur wenn die FAQ sichtbar ist). Keine erfundenen Bewertungen in den strukturierten Daten.
- [ ] Open Graph und Twitter-Card: `og:title`, `og:description`, `og:image` (1200×630, absolut verlinkt), `og:url`, `og:locale=de_DE`.

**Lokal (falls relevant)**
- [ ] Name, Adresse, Telefon überall identisch (Website, Impressum, Google-Unternehmensprofil).
- [ ] Ort im Titel/Text der Startseite oder auf einer eigenen Standortseite.

**Bei Umzug einer bestehenden Seite**
- [ ] Alle alten URLs ermittelt und per 301 auf passende neue URLs weitergeleitet. Keine bestehenden Rankings verlieren.

## Schritt 7: Sicherheit

- [ ] HTTPS überall, keine gemischten Inhalte (http-Ressourcen auf https-Seiten).
- [ ] Sicherheits-Header (z. B. in `_headers`): `Strict-Transport-Security`, `Content-Security-Policy` (so streng wie möglich, nur benötigte Quellen), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options` bzw. `frame-ancestors`.
- [ ] CSP gegen die Seite testen: Lädt alles, keine Konsolenfehler wegen blockierter Ressourcen.
- [ ] Externe Links mit `target="_blank"` haben `rel="noopener"`.
- [ ] Formulare: Spam-Schutz (Honeypot o. ä.), keine sensiblen Daten in der URL, Absenden nur per HTTPS, Fehlerfall abgefangen.
- [ ] Repo und ausgelieferte Dateien enthalten **keine** Zugangsdaten, API-Schlüssel, `.env`, private Notizen, Backups, `.git`-Ordner, Quell-Archive.
- [ ] Keine verwaisten Test-/Entwurfsseiten öffentlich erreichbar.
- [ ] Konten (Domain, Hosting, DNS, Formular-Dienst, E-Mail): Zwei-Faktor-Anmeldung aktiv, Konten mit einer Adresse, die **nicht** über die eigene Domain läuft.
- [ ] Nach dem Deployment: Header mit einem Prüfdienst (z. B. securityheaders.com) und SSL-Test (z. B. SSL Labs) prüfen.

## Schritt 8: Recht (Deutschland/EU)

> Keine Rechtsberatung. Ziel ist, typische Abmahnrisiken zu finden. Unklares an einen Anwalt oder die IHK verweisen.

**Impressum (§ 5 DDG)**
- [ ] Von jeder Seite mit höchstens zwei Klicks erreichbar, Link klar benannt („Impressum“).
- [ ] Vollständiger Name, ladungsfähige Anschrift (kein Postfach), E-Mail, Telefon oder anderer schneller Kontaktweg.
- [ ] Je nach Fall: Rechtsform und Vertretungsberechtigte, Registergericht und -nummer, USt-IdNr. (nur wenn vorhanden), Aufsichtsbehörde, Berufsangaben.
- [ ] Verantwortlicher für journalistisch-redaktionelle Inhalte (§ 18 Abs. 2 MStV), falls Blog/Ratgeber.
- [ ] Hinweis zur Verbraucherstreitbeilegung (VSBG), falls Verbraucher Kunden sind und die Pflicht greift.
- [ ] **Keine Platzhalter, keine Hinweisboxen** mehr.

**Datenschutzerklärung (DSGVO)**
- [ ] Verantwortlicher mit Kontakt.
- [ ] Jede tatsächliche Verarbeitung beschrieben, **und nur diese**: Hosting und Server-Logs, Kontaktformular (Dienst, Drittland, Rechtsgrundlage), E-Mail-Kontakt und Weiterleitung, Schriften (lokal), ggf. Statistik, Karten, Videos, Terminbuchung, Newsletter.
- [ ] Je Verarbeitung: Zweck, Rechtsgrundlage (Art. 6 DSGVO), Empfänger, Drittlandübermittlung und Garantie (z. B. EU-US Data Privacy Framework, Standardvertragsklauseln), Speicherdauer.
- [ ] Betroffenenrechte, Beschwerderecht bei der zuständigen Aufsichtsbehörde (z. B. HBDI in Hessen), Widerrufsrecht bei Einwilligungen.
- [ ] Abgleich: Netzwerk-Mitschnitt aus Schritt 1 gegen die Datenschutzerklärung. **Jede externe Verbindung muss erklärt sein**, sonst Blocker.

**Cookies und Endgerätezugriff (§ 25 TDDDG)**
- [ ] Prüfen, welche Cookies, `localStorage`- und `sessionStorage`-Einträge die Seite setzt.
- [ ] Ohne Einwilligung nur technisch unbedingt Nötiges. Keine Tracker, Pixel, eingebetteten Videos/Karten/Schriften von Dritten vor Einwilligung.
- [ ] Falls ein Banner nötig ist: „Ablehnen“ gleichwertig zu „Akzeptieren“, keine vorausgewählten Häkchen, Einwilligung widerrufbar.
- [ ] Falls kein Banner nötig ist: begründen, warum.

**Formulare**
- [ ] Nur nötige Pflichtfelder, Hinweis auf die Datenschutzerklärung mit Link, keine vorausgewählten Einwilligungen.
- [ ] Auftragsverarbeitungsvertrag (AVV/DPA) mit Hoster und Formular-Dienst abgeschlossen (als Aufgabe für den Betreiber auflisten).

**Werbung und Preise (UWG, PAngV)**
- [ ] Keine erfundenen Kunden, Logos, Bewertungen, Zahlen, Auszeichnungen. Bewertungen nur echte, mit Quelle; Hinweis, ob und wie sie geprüft werden (§ 5b UWG).
- [ ] Preisangaben: gegenüber Verbrauchern Gesamtpreise inkl. MwSt.; bei Kleinunternehmern Hinweis nach § 19 UStG und **kein** „netto“/„zzgl. MwSt.“. „ab“-Preise klar erkennbar.
- [ ] Garantien und Versprechen (z. B. Lieferzeit, Geld-zurück) eindeutig und einhaltbar formuliert, Bedingungen genannt.
- [ ] Keine Superlative ohne Beleg („bester“, „Nr. 1“).

**Urheber- und Markenrecht**
- [ ] Jedes Bild, Icon, Video, jede Schrift: Quelle und Lizenz dokumentiert, kommerzielle Nutzung erlaubt, Namensnennung erfüllt.
- [ ] KI-generierte Bilder: Nutzungsrechte laut Anbieter-AGB geklärt.
- [ ] Kundenlogos und Referenzen nur mit schriftlicher Freigabe.
- [ ] Firmenname und Domain: Markenrecherche (DPMA, EUIPO) erfolgt? Als Aufgabe auflisten, falls offen.

**Falls Shop oder Online-Verträge**
- [ ] AGB, Widerrufsbelehrung und -formular, Button „zahlungspflichtig bestellen“, Kündigungsbutton bei Abos, Versand- und Zahlungsinformationen, OS-/Streitbeilegungshinweise prüfen.

## Schritt 9: Funktionstest

- [ ] Alle internen Links und Anker: kein 404, kein Sprung ins Leere (automatischer Link-Check).
- [ ] Alle externen Links erreichbar und richtig.
- [ ] `tel:`- und `mailto:`-Links korrekt.
- [ ] Kontaktformular: Pflichtfeld-Prüfung, Fehlermeldungen, Erfolgsmeldung, Honeypot. Echte Testanfrage nach dem Deployment absenden und Eingang bestätigen.
- [ ] Browser-Konsole auf jeder Seite: **keine Fehler, keine Warnungen** zu fehlenden Dateien.
- [ ] Seite funktioniert ohne JavaScript im Kern (Inhalte lesbar, Links nutzbar).
- [ ] Test in Chromium und, wenn möglich, WebKit (Safari) und Firefox.
- [ ] HTML validieren (W3C-Validator oder lokal), keine doppelten IDs.

## Schritt 10: Deployment und Betrieb

- [ ] Hosting-Konfiguration: richtiger Ausgabeordner, Produktions-Branch, keine Build-Fehler.
- [ ] Eigene Domain verbunden, SSL aktiv, Weiterleitungen (www/https) wie in Schritt 6.
- [ ] DNS: A/AAAA/CNAME korrekt; E-Mail-Einträge (MX, SPF, DKIM, DMARC) für die Domain gesetzt, auch wenn nur weitergeleitet wird.
- [ ] Google Search Console: Domain bestätigt, Sitemap eingereicht, Startseite zur Indexierung eingereicht.
- [ ] Google-Unternehmensprofil (falls lokal): Website eingetragen, Angaben identisch mit Impressum.
- [ ] Rückweg geklärt: Wie wird auf die letzte funktionierende Version zurückgeschaltet?
- [ ] Wer bekommt Formular-Anfragen und E-Mails, und wurde das getestet?

---

## Ergebnis: so berichtest du

1. **Gesamturteil:** „Bereit für den Livegang“, „Bereit nach Behebung der Blocker“ oder „Nicht bereit“, mit einem Satz Begründung.
2. **Tabelle aller Befunde:** Nr. · Bereich · Schweregrad · Befund · Beleg (Datei:Zeile, Screenshot, Messwert) · Lösung · Status (behoben / offen / Rückfrage).
3. **Messwerte:** Lighthouse-Werte je Seite (mobil/Desktop), Seitengröße, Anzahl externer Verbindungen, axe-Verstöße vorher/nachher.
4. **Behobene Punkte:** Link zur Pull Request, kurze Liste der Änderungen.
5. **Aufgaben für den Betreiber**, die nur er erledigen kann (Verträge, Konten, Freigaben, Daten), als Checkliste.
6. **Nicht prüfbare Punkte** mit Grund und wann/wie sie geprüft werden.

Schreibe den Bericht auf Deutsch, klar und ohne Fachchinesisch, sodass ihn auch ein Kunde verstehen kann.
