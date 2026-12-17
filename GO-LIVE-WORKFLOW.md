# Go-live-Workflow: vantra-studio.de

Stand: 15.12.2026. Abhaken mit `[x]`. Technische Details zu den Anbietern stehen in [HOSTING.md](HOSTING.md).

**Grundregel:** Die Website geht erst nach der Gewerbeanmeldung live (Impressum und Preisangaben hängen davon ab).
Bis dahin wird alles vorbereitet, aber nichts veröffentlicht.

> **Aktueller Stand (17.12.2026, nach Merge von PR #25):**
> Erledigt: Domain, Cloudflare, E-Mail-Weiterleitung `hallo@`, Formspree (ID eingetragen), Impressum, Datenschutz, AGB,
> Sicherheits-Header mit CSP, Hosting über **Cloudflare Workers** (`wrangler.jsonc`, nicht Pages), Kleinunternehmer-Preisangaben,
> Hero-Scroll-Animation, Favicons.
> Offen: eigenes Foto als `vantra-website/img/DEIN-FOTO.jpg` (bisher nur vorbereitet), Gewerbeanmeldung und Fragebogen,
> AV-Verträge Cloudflare/Formspree, Search Console und Unternehmensprofil, schriftliche Referenz-Freigabe Clean am Main.
> Die Häkchen unten spiegeln den älteren Stand und dienen als Checkliste zum Nachhaken.

---

## Phase 1: Vor der Gewerbeanmeldung (sofort möglich)

### Du

- [ ] **Domain** bei INWX registrieren: `vantra-studio.de` (https://www.inwx.de).
      Konto mit der **privaten** E-Mail, keine Zusatzprodukte, Zwei-Faktor-Anmeldung an.
- [ ] **Cloudflare-Konto** anlegen (https://dash.cloudflare.com/sign-up), ebenfalls mit der **privaten** E-Mail, Zwei-Faktor an.
- [ ] In Cloudflare **Domain hinzufügen** → `vantra-studio.de` → Free-Tarif.
      Die zwei angezeigten Nameserver bei INWX eintragen (Domain → Nameserver ändern).
      Warten, bis Cloudflare „Aktiv“ meldet (meist 1 Stunde, bis zu 24 Stunden).
- [ ] **E-Mail-Weiterleitung**: Cloudflare → *Email* → *Email Routing* aktivieren,
      Regel `hallo@vantra-studio.de` → private Adresse. Bestätigungs-Mail anklicken.
      Test: von einer anderen Adresse an `hallo@vantra-studio.de` schreiben.
- [ ] **Formspree-Konto** mit `hallo@vantra-studio.de` anlegen (https://formspree.io/register),
      Formular „Vantra Kontakt“ anlegen, die **Formular-ID** notieren (Teil nach `formspree.io/f/`).
- [ ] **Google Search Console** (https://search.google.com/search-console): Property-Typ *Domain* → `vantra-studio.de`.
      Bestätigung per DNS: Google bietet die automatische Einrichtung über Cloudflare an.
- [ ] **Noch nicht** Cloudflare Pages mit dem Repo verbinden. Das veröffentlicht die Seite sofort (auch unter `*.pages.dev`).
- [ ] **Foto** von dir: Tageslicht, ruhiger Hintergrund, freundlicher Blick, Hochformat.
- [ ] **Ein paar Sätze**: Warum Vantra? Was ist dir bei der Arbeit wichtig?
- [ ] **Google-Unternehmensprofil** vorbereiten (https://business.google.com): Servicegebiet Frankfurt am Main, Adresse ausblenden.

### Claude (auf dem Branch, nichts geht live)

- [ ] Scroll-Animation im Hero (PR #25, fertig, wartet auf Freigabe)
- [ ] Optional: Paketfinder, gestapelte Ablauf-Karten, Fallstudie Clean am Main, Seite „Webdesign Frankfurt“
- [ ] Umstellung auf Kleinunternehmer vorbereiten (Preisangaben ohne „netto“ und „zzgl. MwSt.“)

---

## Phase 2: Gewerbeanmeldung

- [ ] **Gewerbe anmelden** beim Gewerbeamt Frankfurt am Main (online über das Serviceportal der Stadt, ca. 20–30 €).
      Vorschlag Tätigkeitsbeschreibung: *„Gestaltung und Erstellung von Websites, Betreuung von Websites,
      Online-Marketing-Dienstleistungen“*.
      Falls du nebenbei angestellt bist oder studierst: als **Nebengewerbe** anmelden.
- [ ] **Fragebogen zur steuerlichen Erfassung** über ELSTER (https://www.elster.de) ausfüllen.
      Das Finanzamt erwartet ihn innerhalb eines Monats nach Beginn. Dort **Kleinunternehmer (§ 19 UStG)** ankreuzen.
- [ ] Post von **IHK** (Pflichtmitgliedschaft, bei kleinem Gewinn meist beitragsfrei) und Berufsgenossenschaft abwarten und ablegen.

---

## Phase 3: Nach der Gewerbeanmeldung (Livegang)

### Du schickst Claude

- [x] Postleitzahl der Anschrift
- [x] Okay, dass Wohnadresse und Handynummer ins Impressum dürfen (sonst: Adresse eines Impressum-Service)
- [x] Bestätigung Kleinunternehmer ja/nein
- [x] Anbieter deines privaten Postfachs (Gmail, GMX, Outlook …) für die Datenschutzerklärung
- [ ] Formspree-Formular-ID
- [ ] Welche vorbereiteten Erweiterungen mit live gehen

### Claude

- [x] Impressum ausfüllen, USt-ID-Zeile entfernen (falls keine vorhanden), Hinweisboxen entfernen
- [x] Datenschutzerklärung: Postfach-Anbieter eintragen, Platzhalter füllen, Hinweisboxen entfernen
- [x] Preise: Kleinunternehmer-Hinweis „Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.“
- [ ] Formspree-ID in `vantra-website/index.html` statt `DEINE-ID`
- [ ] Prüfung Desktop und Handy, Konsole, Links, Formular; danach PR und Merge in `main`

### Du (Veröffentlichung)

- [ ] Cloudflare → *Workers & Pages* → *Pages* → *Mit Git verbinden* → Repo `vantra`, Branch `main`.
      Framework: keins, Build-Befehl: leer, Ausgabeverzeichnis: `vantra-website`.
- [ ] *Custom domains*: `vantra-studio.de` und `www.vantra-studio.de` hinzufügen.
- [ ] **AV-Verträge**: Cloudflare (im Dashboard unter Konto → Compliance/DPA) und Formspree (DPA) abschließen.
- [ ] **Test**: Formular abschicken (kommt die Mail an?), Seite auf Handy und Desktop öffnen, Impressum und Datenschutz anklicken.
- [ ] **Search Console**: Sitemap `https://vantra-studio.de/sitemap.xml` einreichen, Startseite per *URL-Prüfung* → *Indexierung beantragen*.
- [ ] **Google-Unternehmensprofil**: Website eintragen, Profil bestätigen.

---

## Phase 4: Erste Woche nach dem Livegang

- [ ] Onkel um eine ehrliche Google-Bewertung für Vantra bitten (echtes Projekt Clean am Main)
- [ ] Foto und persönlicher Abschnitt einbauen (Claude)
- [ ] Search Console prüfen: Ist die Seite indexiert? Gibt es Fehler?
- [ ] Rechtstexte bei Gelegenheit prüfen lassen (z. B. IHK-Beratung oder Anwalt)

Jeder Merge in `main` wird ab Phase 3 automatisch veröffentlicht.
