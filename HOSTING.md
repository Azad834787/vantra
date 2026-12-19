# Hosting und Go-live: vantra-studio.de

Schritt-für-Schritt-Checkliste mit Gewerbeanmeldung: [GO-LIVE-WORKFLOW.md](GO-LIVE-WORKFLOW.md)

Entscheidung (13.12.2026): fester Preis, kein Lockangebot, so wenig Kosten wie möglich.

| Baustein | Anbieter | Kosten |
|---|---|---|
| Domain `vantra-studio.de` | INWX | 5,97 € pro Jahr (Stand 13.12.2026, Dauerpreis) |
| Website | Cloudflare Workers, statische Assets (kostenlos, auch gewerblich erlaubt) | 0 € |
| E-Mail `hallo@vantra-studio.de` | Empfang: Cloudflare Email Routing → Gmail. Senden als hallo@: Gmail über Brevo-SMTP (Free, 300/Tag) | 0 € |
| Kontaktformular | Eigener Worker + Cloudflare Email Service (an bestätigte Adresse hallo@) | 0 € |

Am 13.12.2026 war `vantra-studio.de` laut DENIC noch frei (`vantra.de` ist vergeben).

Dieselbe Kombination eignet sich auch für Kundenseiten.

## Welche E-Mail für welches Konto?

- **INWX** und **Cloudflare**: mit deiner **privaten** Adresse anlegen, **nicht** mit `hallo@vantra-studio.de`.
  Grund: Diese Konten steuern Domain und DNS. Geht dort etwas kaputt, kommt auch keine Mail an `hallo@` mehr an,
  und eine Passwort-Zurücksetzung wäre unmöglich.
- Überall die Zwei-Faktor-Anmeldung einschalten.

## Reihenfolge

1. **INWX** (https://www.inwx.de): Konto anlegen, `vantra-studio.de` registrieren. Keine Zusatzprodukte nötig.
2. **Cloudflare** (https://dash.cloudflare.com/sign-up): Konto anlegen, *Domain hinzufügen* → `vantra-studio.de` (Free-Tarif).
   Cloudflare zeigt zwei Nameserver an. Diese bei INWX für die Domain eintragen (Nameserver ändern).
3. **Website** (angelegt am 16.12.2026): In Cloudflare *Workers & Pages* → *Erstellen* → *Mit Git verbinden* → Repo `vantra`,
   Worker-Name `vantra` (muss mit `name` in `wrangler.jsonc` übereinstimmen), Adresse https://vantra.azadd1622.workers.dev. Build-Befehl leer, Deploy-Befehl `npx wrangler deploy` (Voreinstellung).
   Welcher Ordner veröffentlicht wird, steht in `wrangler.jsonc` im Repo-Hauptordner (nur `vantra-website`).

   Danach im Worker unter *Einstellungen* → *Domains & Routen* `vantra-studio.de` und `www.vantra-studio.de` hinzufügen.
   Vorher die alten DNS-Einträge der INWX-Parkseite (A-Records auf 185.181.104.242) löschen.
4. **E-Mail** (umgestellt am 19.12.2026, vorher Zoho): Cloudflare Email Routing leitet `hallo@` an Gmail weiter
   (MX route1-3.mx.cloudflare.net, SPF `include:_spf.mx.cloudflare.net`, DKIM `cf2024-1`, von Cloudflare verwaltet).
   Versand als hallo@ aus Gmail („Senden als“) über Brevo-SMTP. DMARC unverändert (`p=quarantine`).
   - Brevo-Domain authentifiziert (19.12.2026) mit TXT `@` `brevo-code:…` und CNAME `brevo1._domainkey`/`brevo2._domainkey`
     → `b1`/`b2.vantra-studio-de.dkim.brevo.com` (nur DNS, nicht proxied). Absender „Vantra Studio“ <hallo@> in Brevo verifiziert.
   - Gmail → Einstellungen → Konten & Import → Senden als: SMTP `smtp-relay.brevo.com`, Port 587, TLS,
     Nutzername = Brevo-SMTP-Login (Brevo → SMTP & API), Passwort = SMTP-Schlüssel (nur dort, nie ins Repo).
     Antworten „von derselben Adresse, an die die Nachricht gesendet wurde“.
   - Wichtig: Brevo → Sicherheit → Zugelassene IPs → Sperre für **SMTP-Schlüssel deaktiviert** lassen.
     Gmail sendet von wechselnden IPs; mit Sperre kommt Fehler `525 Unauthorized IP address`.
   - Zoho Mail wurde am 19.12.2026 gekündigt bzw. die Domain dort gelöscht.
5. **Kontaktformular** (umgestellt am 19.12.2026): `worker/index.js` nimmt `/api/kontakt` an und schickt als `formular@vantra-studio.de` an Gmail (Secret `FORMULAR_ZIEL`). Formspree wird nicht mehr genutzt (Konto kann gelöscht werden).
   Cloudflare: Email Service → Sende-Domain `vantra-studio.de` (Einträge auf `cf-bounce`), Zieladresse Gmail bestätigt.
7. **Rechtstexte** (erledigt am 16.12.2026): Impressum, Datenschutz und AGB mit Widerrufsbelehrung sind online.
   W-IdNr. ins Impressum eintragen, sobald das Finanzamt sie vergibt (nie die Steuernummer).
8. **Umsatzsteuer** (erledigt): Preise als Endpreise mit Hinweis auf § 19 UStG.
9. **Test**: Formular abschicken, Mail an `hallo@` schicken, Seite auf Handy und Desktop öffnen.

Jeder Push auf `main` wird danach automatisch veröffentlicht.

## Sicherheit und Google

- **DNSSEC**: in Cloudflare aktiviert. Der DS-Eintrag muss noch bei INWX hinterlegt werden (Domain → DNSSEC), sonst wirkt es nicht.
- **Google Search Console**: Domain-Property `vantra-studio.de`, bestätigt per TXT-Eintrag in Cloudflare (nicht löschen). Sitemap eingereicht.
- **Nicht einschalten**, ohne die Datenschutzerklärung anzupassen: Bot Fight Mode, Web Analytics, Challenge-Seiten (setzen Cookies oder Skripte).
- `.well-known/security.txt`: Ablaufdatum (`Expires`) jedes Jahr erneuern.
- Zwei-Faktor-Anmeldung bei Cloudflare, INWX, GitHub, Brevo und Google einschalten.

## Später: eigenes Postfach

Mit der Weiterleitung kannst du Mails empfangen, aber nur von deiner privaten Adresse antworten.
Für professionelle Antworten von `hallo@vantra-studio.de` später ein Postfach buchen
(z. B. mailbox.org oder IONOS Mail) und die Datenschutzerklärung, Abschnitt 6, anpassen.

## Technische Hinweise

- `vantra-website/_headers` setzt Sicherheits- und Cache-Header (wirkt auf Cloudflare Workers und Pages).
- `vantra-website/404.html` wird für nicht gefundene Seiten verwendet (`not_found_handling` in `wrangler.jsonc`).
- Ändert sich der Hoster, der Formular-Dienst oder kommen Statistik, Karten oder Videos dazu,
  muss `datenschutz.html` angepasst werden.
