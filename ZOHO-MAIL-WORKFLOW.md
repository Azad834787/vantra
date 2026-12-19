# Workflow: Zoho Mail für hallo@vantra-studio.de

> **Veraltet seit 19.12.2026:** Zoho wird nicht mehr genutzt. E-Mail läuft über Cloudflare Email Routing → Gmail, Versand als hallo@ über Brevo (siehe HOSTING.md).

> **Erledigt am 17.12.2026:** Schritte 1–4 und die Datenschutzerklärung. Noch offen: Formspree-Empfänger (Schritt 6), Tests (Schritt 5), Zwei-Faktor-Anmeldung und AV-Vertrag in Zoho.

Ziel: ein echtes Postfach für `hallo@vantra-studio.de`, aus dem du auch **sendest**. Kunden sehen dann nie deine private Adresse.
Heute läuft es so: Mails an `hallo@` leitet Cloudflare an dein Gmail weiter, und das Kontaktformular schickt direkt an dein Gmail.

Dauer: ca. 30–45 Minuten. Am besten am Rechner, weil du zwischen Zoho und Cloudflare hin und her wechselst.
**Reihenfolge einhalten**, sonst gehen zwischendurch Mails verloren.

---

## Schritt 1: Zoho-Konto anlegen

- [ ] https://www.zoho.eu/mail/ öffnen. **Wichtig: `.eu`**, damit deine Mails im EU-Rechenzentrum liegen.
- [ ] Tarif wählen: **Forever Free**, falls angeboten (bis 5 Nutzer, 5 GB, Web und App). Sonst **Mail Lite** für ca. 1 € pro Monat.
- [ ] „Ich habe eine Domain“ wählen → `vantra-studio.de` eintragen.
- [ ] Als ersten Nutzer **`hallo`** anlegen. Das wird `hallo@vantra-studio.de`.
- [ ] Zwei-Faktor-Anmeldung einschalten.

## Schritt 2: Domain bei Zoho bestätigen

- [ ] Zoho zeigt einen **TXT-Eintrag** an (beginnt mit `zoho-verification=`).
- [ ] Cloudflare → `vantra-studio.de` → **DNS** → *Eintrag hinzufügen*:
      Typ `TXT`, Name `@`, Inhalt = der Wert von Zoho.
- [ ] Zurück zu Zoho → *Bestätigen*. Wenn das nicht sofort klappt, ein paar Minuten warten.

## Schritt 3: Absender-Einträge setzen, damit deine Mails nicht im Spam landen

Alle Einträge in Cloudflare → DNS. Die genauen Werte zeigt dir Zoho unter *Domains → vantra-studio.de → E-Mail-Konfiguration*.

- [ ] **SPF**: Es darf nur **einen** TXT-Eintrag mit `v=spf1` geben.
      Gibt es schon einen von Cloudflare (mit `_spf.mx.cloudflare.net`), ersetzt du seinen Inhalt durch:
      `v=spf1 include:zohomail.eu ~all`
- [ ] **DKIM**: In Zoho einen DKIM-Schlüssel erzeugen. Dann in Cloudflare einen TXT-Eintrag mit dem Namen, den Zoho zeigt (z. B. `zmail._domainkey`), und dem langen Wert anlegen. Danach in Zoho *Bestätigen*.
- [ ] **DMARC**, nur falls noch keiner existiert: TXT, Name `_dmarc`, Inhalt
      `v=DMARC1; p=none; rua=mailto:hallo@vantra-studio.de`

## Schritt 4: Mail-Empfang umstellen (der eigentliche Wechsel)

Mach die beiden Teile direkt nacheinander:

- [ ] Cloudflare → `vantra-studio.de` → **E-Mail → Email Routing** → *Einstellungen* → **Email Routing deaktivieren**.
      Cloudflare fragt, ob die Einträge entfernt werden sollen: **Ja**. Damit werden die alten MX-Einträge gelöscht.
- [ ] Sofort danach in Cloudflare → DNS drei **MX-Einträge** anlegen (Name `@`):

| Mailserver | Priorität |
|---|---|
| `mx.zoho.eu` | 10 |
| `mx2.zoho.eu` | 20 |
| `mx3.zoho.eu` | 50 |

- [ ] In Zoho die MX-Einträge *Bestätigen*.

## Schritt 5: Testen

- [ ] Von deinem privaten Gmail eine Mail an `hallo@vantra-studio.de` schicken. Kommt sie in Zoho an? Das kann bis zu 30 Minuten dauern.
- [ ] Aus Zoho darauf antworten. Kommt die Antwort in Gmail an, **nicht im Spam**, und steht als Absender `hallo@vantra-studio.de`?
- [ ] **Zoho Mail App** aufs Handy laden und anmelden.

## Schritt 6: Kontaktformular auf das neue Postfach umstellen

Formspree schickt Anfragen im Moment **direkt an dein privates Gmail**. Die Test-Anfrage vom 16.12. ist dort angekommen, das Formular funktioniert also.

- [ ] formspree.io → *Account* → *Emails* (oder *Linked Emails*) → **`hallo@vantra-studio.de` hinzufügen** → die Bestätigungsmail in Zoho öffnen und bestätigen.
- [ ] Formular **„Vantra Kontakt“** → *Settings* → **Target Email / Empfänger** auf `hallo@vantra-studio.de` stellen → speichern.
- [ ] Auf vantra-studio.de eine **Testanfrage** über das Formular schicken. Kommt sie in Zoho an? Falls nicht, im Spam-Ordner nachsehen und als „kein Spam“ markieren.

## Schritt 7: Claude Bescheid sagen

- [ ] Kurze Nachricht an Claude: „Zoho läuft.“ Claude ändert dann in der Datenschutzerklärung den Abschnitt „E-Mail-Weiterleitung und Postfach“ von Cloudflare und Gmail auf Zoho.
      Das ist die einzige nötige Änderung an der Website.

---

## Wenn etwas schiefgeht

| Problem | Lösung |
|---|---|
| Mails kommen nirgends an | In Cloudflare → DNS prüfen: Gibt es genau die drei Zoho-MX-Einträge und keine alten von Cloudflare mehr? |
| Mails landen beim Empfänger im Spam | SPF und DKIM aus Schritt 3 prüfen. In Zoho muss bei beiden ein grüner Haken stehen. |
| Zurück zum alten Zustand | Zoho-MX-Einträge löschen und in Cloudflare Email Routing wieder aktivieren. Dann läuft alles wieder über Gmail. |
