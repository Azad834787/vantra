# Hosting und Go-live: vantra-studio.de

Entscheidung (13.12.2026): fester Preis, kein Lockangebot, so wenig Kosten wie möglich.

| Baustein | Anbieter | Kosten |
|---|---|---|
| Domain `vantra-studio.de` | INWX | 5,97 € pro Jahr (Stand 13.12.2026, Dauerpreis) |
| Website | Cloudflare Workers, statische Assets (kostenlos, auch gewerblich erlaubt) | 0 € |
| E-Mail `hallo@vantra-studio.de` | Cloudflare Email Routing (Weiterleitung an privates Postfach) | 0 € |
| Kontaktformular | Formspree (Free: 50 Anfragen im Monat) | 0 € |

Am 13.12.2026 war `vantra-studio.de` laut DENIC noch frei (`vantra.de` ist vergeben).

Dieselbe Kombination eignet sich auch für Kundenseiten.

## Welche E-Mail für welches Konto?

- **INWX** und **Cloudflare**: mit deiner **privaten** Adresse anlegen, **nicht** mit `hallo@vantra-studio.de`.
  Grund: Diese Konten steuern Domain und DNS. Geht dort etwas kaputt, kommt auch keine Mail an `hallo@` mehr an,
  und eine Passwort-Zurücksetzung wäre unmöglich.
- **Formspree**: mit `hallo@vantra-studio.de` (sobald die Weiterleitung läuft), dorthin gehen die Anfragen.
- Überall die Zwei-Faktor-Anmeldung einschalten.

## Reihenfolge

1. **INWX** (https://www.inwx.de): Konto anlegen, `vantra-studio.de` registrieren. Keine Zusatzprodukte nötig.
2. **Cloudflare** (https://dash.cloudflare.com/sign-up): Konto anlegen, *Domain hinzufügen* → `vantra-studio.de` (Free-Tarif).
   Cloudflare zeigt zwei Nameserver an. Diese bei INWX für die Domain eintragen (Nameserver ändern).
3. **Website** (angelegt am 16.12.2026): In Cloudflare *Workers & Pages* → *Erstellen* → *Mit Git verbinden* → Repo `vantra`,
   Worker-Name `vantraz` (muss mit `name` in `wrangler.jsonc` übereinstimmen), Adresse https://vantraz.azadd1622.workers.dev. Build-Befehl leer, Deploy-Befehl `npx wrangler deploy` (Voreinstellung).
   Welcher Ordner veröffentlicht wird, steht in `wrangler.jsonc` im Repo-Hauptordner (nur `vantra-website`).

   Danach im Worker unter *Einstellungen* → *Domains & Routen* `vantra-studio.de` und `www.vantra-studio.de` hinzufügen.
   Vorher die alten DNS-Einträge der INWX-Parkseite (A-Records auf 185.181.104.242) löschen.
4. **E-Mail**: In Cloudflare *Email* → *Email Routing* aktivieren, Regel `hallo@vantra-studio.de` → private Adresse.
   Die Bestätigungs-Mail im privaten Postfach anklicken.
5. **Formspree** (erledigt am 16.12.2026): Formular „Vantra Kontakt“, ID `xgayznwv`, ist in `index.html` eingetragen.
   Zieladresse vorerst die private Adresse, später in Formspree auf `hallo@vantra-studio.de` umstellen. DPA abschließen.
6. **Verträge zur Auftragsverarbeitung**: bei Cloudflare (im Dashboard) und Formspree abschließen.
7. **Impressum und Datenschutz**: alle Angaben in [eckigen Klammern] ausfüllen, Hinweisboxen entfernen.
   In der Datenschutzerklärung den Anbieter deines privaten Postfachs eintragen.
8. **Umsatzsteuer**: Als Kleinunternehmer „zzgl. MwSt.“ auf der Startseite durch den passenden Hinweis ersetzen.
9. **Test**: Formular abschicken, Mail an `hallo@` schicken, Seite auf Handy und Desktop öffnen.

Jeder Push auf `main` wird danach automatisch veröffentlicht.

## Später: eigenes Postfach

Mit der Weiterleitung kannst du Mails empfangen, aber nur von deiner privaten Adresse antworten.
Für professionelle Antworten von `hallo@vantra-studio.de` später ein Postfach buchen
(z. B. mailbox.org oder IONOS Mail) und die Datenschutzerklärung, Abschnitt 6, anpassen.

## Technische Hinweise

- `vantra-website/_headers` setzt Sicherheits- und Cache-Header (wirkt auf Cloudflare Workers und Pages).
- `vantra-website/404.html` wird für nicht gefundene Seiten verwendet (`not_found_handling` in `wrangler.jsonc`).
- Ändert sich der Hoster, der Formular-Dienst oder kommen Statistik, Karten oder Videos dazu,
  muss `datenschutz.html` angepasst werden.
