# Hosting und Go-live: vantra-studio.de

Entscheidung (13.12.2026):

| Baustein | Anbieter | Kosten |
|---|---|---|
| Website | Cloudflare Pages (kostenlos, auch gewerblich erlaubt) | 0 € |
| Domain und Postfach `hallo@vantra-studio.de` | IONOS | wenige Euro im Monat |
| Kontaktformular | Formspree (Free: 50 Anfragen im Monat) | 0 € |

Dieselbe Kombination eignet sich auch für Kundenseiten.

## Welche E-Mail für welches Konto?

- **IONOS** und **Cloudflare**: mit einer privaten Adresse anlegen (z. B. Gmail), **nicht** mit `hallo@vantra-studio.de`.
  Grund: Diese Konten verwalten Domain und DNS. Geht dort etwas kaputt, funktioniert auch das Postfach nicht mehr,
  und eine Passwort-Zurücksetzung an `hallo@vantra-studio.de` käme nie an.
- **Formspree**: mit `hallo@vantra-studio.de`, denn dorthin sollen die Anfragen gehen.
- Überall die Zwei-Faktor-Anmeldung einschalten.

## Reihenfolge

1. **IONOS**: Domain `vantra-studio.de` und ein E-Mail-Paket buchen, Postfach `hallo@vantra-studio.de` anlegen.
   Im Kundencenter den Vertrag zur Auftragsverarbeitung (AVV) abschließen.
2. **Cloudflare**: Konto anlegen → *Workers & Pages* → *Pages* → *Mit Git verbinden* → Repo `vantra` auswählen.
   - Framework: keins
   - Build-Befehl: leer lassen
   - Ausgabeverzeichnis: `vantra-website`
3. **Domain verbinden**: In Cloudflare die Domain hinzufügen und bei IONOS die Nameserver auf die von Cloudflare umstellen.
   Danach in Cloudflare bei *Pages → Custom domains* `vantra-studio.de` und `www.vantra-studio.de` eintragen.
   Wichtig: Die MX-Einträge von IONOS in Cloudflare übernehmen, sonst kommen keine E-Mails mehr an.
4. **Formspree**: Konto mit `hallo@vantra-studio.de` anlegen, neues Formular erstellen, die ID (z. B. `xabcdwxy`)
   in `vantra-website/index.html` statt `DEINE-ID` eintragen. AVV bzw. DPA von Formspree abschließen.
5. **Impressum und Datenschutz**: alle Angaben in [eckigen Klammern] ausfüllen, Hinweisboxen entfernen.
6. **Umsatzsteuer**: Als Kleinunternehmer „zzgl. MwSt.“ auf der Startseite durch den passenden Hinweis ersetzen.
7. **Test**: Formular abschicken, Mail muss ankommen. Seite auf Handy und Desktop öffnen.

Jeder Push auf `main` wird danach automatisch veröffentlicht.

## Technische Hinweise

- `vantra-website/_headers` setzt Sicherheits- und Cache-Header (nur auf Cloudflare Pages wirksam).
- `vantra-website/404.html` wird von Cloudflare Pages automatisch für nicht gefundene Seiten verwendet.
- Ändert sich der Hoster, der Formular-Dienst oder kommen Statistik, Karten oder Videos dazu,
  muss `datenschutz.html` angepasst werden.
