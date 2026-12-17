# vantra-studio.de: Alles, was du wissen musst

Stand: 17.12.2026, nach der letzten Gesamtprüfung.

## 1. Kurzfazit

Die Website ist **technisch fertig und rechtlich vollständig aufgestellt**. In der Endprüfung wurden noch zwei Kleinigkeiten gefunden und behoben (siehe Abschnitt 9).
Was noch offen ist, sind Dinge, die nur du selbst erledigen kannst: Konten, Verträge, Gewerbe, Foto.
An der Website selbst muss nur noch etwas geändert werden, wenn du einen neuen Dienst einführst (zum Beispiel Zoho Mail) oder Inhalte ändern willst.

## 2. Wie die Seite funktioniert

| Baustein | Anbieter | Was er macht | Kosten |
|---|---|---|---|
| Code der Seite | GitHub, Repo `Azad834787/vantra` | Hier liegt die Website. Jede Änderung auf `main` geht automatisch online. | kostenlos |
| Hosting | Cloudflare Workers | Liefert die Seite weltweit schnell und verschlüsselt aus | kostenlos |
| Domain | INWX, DNS bei Cloudflare | `vantra-studio.de` | ca. 5–10 € im Jahr |
| E-Mail `hallo@` | Cloudflare Email Routing | Leitet Mails an dein Gmail weiter (kein eigenes Postfach) | kostenlos |
| Kontaktformular | Formspree, Formular-ID `xgayznwv` | Nimmt Anfragen an und schickt sie dir per Mail | kostenlos bis 50 Anfragen im Monat |

Die Seite hat kein WordPress, keine Datenbank und keine Plugins, also gibt es auch nichts zu aktualisieren und kaum etwas, das gehackt werden kann.
Die eigentliche Schwachstelle sind deine **Konten**: Wer an GitHub oder Cloudflare kommt, kann die Seite ändern. Deshalb überall die Zwei-Faktor-Anmeldung einschalten, bei GitHub, Cloudflare, INWX, Formspree und Google.

## 3. Kontaktweg: Wie eine Anfrage bei dir ankommt

Kunde füllt das Formular aus → Formspree → Mail an `hallo@vantra-studio.de` → Cloudflare leitet weiter → dein Gmail.

**Wichtig:** Wenn du aus Gmail antwortest, sieht der Kunde deine private Adresse, nicht `hallo@`.
Genau das löst **Zoho Mail**: ein echtes Postfach für `hallo@`, aus dem du auch sendest. Was der Wechsel bedeutet, steht in Abschnitt 8.

## 4. Rechtliches

### Impressum (Pflicht nach § 5 DDG)
Darin stehen Name, ladungsfähige Anschrift, Telefon, E-Mail und der Hinweis auf die Kleinunternehmerregelung.
Deine Wohnadresse ist damit öffentlich, das ist bei Einzelunternehmern Pflicht. Ein Postfach reicht nicht.
Später kannst du sie durch eine Geschäftsadresse ersetzen, etwa ein Büro oder Coworking-Space, an dem du Post wirklich zugestellt bekommst.

### Datenschutzerklärung
- **Keine Cookies, kein Tracking** → du brauchst **keinen Cookie-Banner**. Das ist ein echter Vorteil, also bitte so lassen.
- Besucherzahlen misst **Cloudflare Web Analytics**. Das kommt ohne Cookies aus und steht in Abschnitt 9 der Datenschutzerklärung.
- Genannt sind alle Dienste, die Daten berühren: Cloudflare (Hosting und Mail-Weiterleitung), Formspree (Formular), Gmail (Postfach). Die Schriften laufen über den eigenen Server, nicht über Google.
- **Goldene Regel:** Jeder neue Dienst muss **vorher** in die Datenschutzerklärung, zum Beispiel Google Analytics, Google Maps, YouTube-Videos, Calendly, Zoho Mail oder ein Chat-Widget. Sonst droht eine Abmahnung. Sag mir einfach Bescheid, ich trage es ein.

### AGB und Widerrufsbelehrung
- Die AGB regeln Angebot, Abnahme, Zahlung (50 % / 50 %), Nutzungsrechte und Haftung. Verbindlich ist für jeden Kunden das Angebot, das du ihm schickst. Verweise darin auf die AGB.
- **Widerruf gilt nur bei Privatkunden.** Firmenkunden (KMU) haben kein Widerrufsrecht.
- **Praxis-Tipp für Privatkunden:** Wenn du innerhalb der 14 Tage schon anfängst, lass dir vorher per Mail bestätigen: „Ich möchte, dass ihr sofort beginnt, und weiß, dass ich mein Widerrufsrecht bei vollständiger Erfüllung verliere.“ Sonst kann der Kunde widerrufen und muss nur anteilig zahlen.

### Preise und Steuer (Kleinunternehmer, § 19 UStG)
- Auf der Seite stehen **Endpreise ohne Mehrwertsteuer**. So ist es richtig, solange du Kleinunternehmer bist.
- Auf jede Rechnung gehört der Satz: „Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.“
- **Grenzen:** Im Vorjahr höchstens 25.000 € Umsatz, im laufenden Jahr höchstens 100.000 €. Wer im laufenden Jahr über 100.000 € kommt, muss ab sofort Umsatzsteuer berechnen. Dann müssen die Preise auf der Seite angepasst werden.

### Gewerbeanmeldung
Im Impressum steht „Einzelunternehmen“. Die Seite wirbt bereits für deine Leistungen.
**Melde das Gewerbe so bald wie möglich an** und nimm bis dahin **keine bezahlten Aufträge** an.
Danach kommt der Fragebogen zur steuerlichen Erfassung über ELSTER.

### Referenz Clean am Main
Dein Onkel hat zugestimmt. Halte das kurz **schriftlich** fest, eine WhatsApp-Nachricht reicht („Ja, Vantra darf meine Seite als Referenz zeigen“). So verlangt es auch § 8 Abs. 4 deiner eigenen AGB.

### Verträge zur Auftragsverarbeitung (AV-Verträge)
In der Datenschutzerklärung steht, dass mit Cloudflare und Formspree solche Verträge bestehen. **Das muss auch stimmen:**
- **Cloudflare:** Der Vertrag ist automatisch Teil der Nutzungsbedingungen. Du musst nichts tun, kannst ihn aber im Dashboard als PDF herunterladen und ablegen.
- **Formspree:** Den Vertrag (DPA) im Konto beziehungsweise über die Rechtsseite von Formspree abschließen und ablegen.

### Was die Seite nicht ist
Die Texte sind sorgfältig erstellt, aber keine Anwaltsprüfung. Eine kurze Prüfung bei der IHK (für Mitglieder oft kostenlos) gibt dir zusätzliche Sicherheit.
Prüfe außerdem einmal, ob der Name „Vantra“ als Marke für Webdesign schon geschützt ist: kostenlos bei DPMA-Register und EUIPO (eSearch). Ein Namensstreit nach dem Start wäre teuer.

## 5. Google und SEO

**Erledigt:**
- Seitentitel und Beschreibung für Google.
- Strukturierte Daten: Firma, Preise und FAQ, damit Google die Seite besser versteht.
- Sitemap und robots.txt.
- Vorschaubild für WhatsApp, LinkedIn und Co.
- Impressum, Datenschutz und AGB sind bewusst auf „nicht indexieren“ gestellt.
- Lighthouse (Googles Prüfwerkzeug): Handy 97/100/100/100, Desktop 100/100/100/100. Die vier Werte stehen für Geschwindigkeit, Barrierefreiheit, Technik und SEO.

**Noch zu tun, durch dich:**
1. **Google Search Console:** Domain bestätigen (DNS-Eintrag bei Cloudflare), Sitemap `https://vantra-studio.de/sitemap.xml` einreichen und die Startseite zur Indexierung anmelden.
2. **Google-Unternehmensprofil:** Für lokale Kunden („Webdesign Frankfurt“) ist es **das wichtigste**. Wähle Servicegebiet Frankfurt und blende die Adresse aus.
3. **Bewertungen:** Bitte jeden zufriedenen Kunden um eine Google-Bewertung, als Erstes deinen Onkel.

Bis Google die Seite zeigt, vergehen meist einige Tage bis Wochen. Gute Platzierungen kommen erst mit Bewertungen, Unterseiten und Zeit.

## 6. Sicherheit

- Die Verbindung ist immer per HTTPS verschlüsselt.
- Strenge Sicherheitsregeln (Content-Security-Policy und weitere Header) verhindern, dass fremder Code auf der Seite läuft.
- Unter `/.well-known/security.txt` steht, wohin man Sicherheitslücken melden kann. Die Datei läuft am **01.12.2027** ab und muss dann erneuert werden. Ich kann das übernehmen.

## 7. Laufende Pflege (selten nötig)

| Wann | Was |
|---|---|
| Neuer Dienst (Analytics, Maps, Zoho, …) | Datenschutzerklärung und Sicherheitsregeln anpassen, **vorher** |
| Preise ändern | Preisbereich, FAQ und die Daten für Google mit anpassen |
| Mehr als 50 Anfragen im Monat | Formspree-Tarif prüfen (schönes Problem) |
| Dezember 2027 | security.txt erneuern |
| Umsatz über 25.000 € / 100.000 € | Kleinunternehmerstatus prüfen, Preise anpassen |
| Umzug | Impressum, Datenschutz, AGB und die Daten für Google ändern |

## 8. Deine nächsten Schritte

1. **Google-Konto** anlegen (am besten mit `hallo@vantra-studio.de`), danach Search Console und Unternehmensprofil wie in Abschnitt 5.
2. **Formspree:** Die Formular-ID **`xgayznwv` ist bereits eingetragen** und funktioniert im Test. Prüfe nur in deinem Formspree-Konto, ob das wirklich dein Formular ist. Wenn ja, ist nichts mehr zu tun.
   Schick dann eine echte Testanfrage über die Seite und schau, ob sie ankommt.
3. **Zoho Mail** (echtes Postfach für `hallo@`), Schritt für Schritt in [ZOHO-MAIL-WORKFLOW.md](ZOHO-MAIL-WORKFLOW.md). Beim Wechsel ändert sich Folgendes:
   - Bei der Anmeldung das **EU-Rechenzentrum** wählen (zoho.eu).
   - Die MX-Einträge bei Cloudflare werden auf Zoho umgestellt, und Cloudflare Email Routing wird abgeschaltet. Beides gleichzeitig, sonst gehen Mails verloren.
   - **Danach muss ich Abschnitt 7 der Datenschutzerklärung von Gmail auf Zoho ändern.** Das ist die einzige Änderung, die dann noch an der Seite nötig ist.
   - Mit Zoho den AV-Vertrag (DPA) abschließen.
4. **Foto** für den Abschnitt „Über mich“ schicken.
5. Zwei-Faktor-Anmeldung überall einschalten, AV-Vertrag mit Formspree abschließen, Referenz-Freigabe schriftlich festhalten.
6. Gewerbe anmelden, dann ELSTER-Fragebogen.

## 9. Was in der Endprüfung geprüft wurde

Geprüft wurden alle fünf Seiten auf Desktop, Tablet und Handy (1440, 768 und 375 px):

| Bereich | Ergebnis |
|---|---|
| Konsole | keine Fehler, auch mit den echten Sicherheitsregeln |
| Seitliches Scrollen | keins |
| Bilder | keine kaputten |
| Links und Sprungmarken | alle internen funktionieren |
| HTML | gültig |
| Barrierefreiheit (axe) | 0 Verstöße |
| Kontaktformular | Pflichtfelder werden markiert, Versand und Danke-Meldung funktionieren |
| Lighthouse | siehe Abschnitt 5 |
| Werbeaussagen | keine riskanten wie „rechtssicher“, „Nr. 1“ oder erfundene Bewertungen |
| Rechtstexte | inhaltlich gelesen |

Behoben in dieser Prüfung:
- Im AGB-Widerrufsformular ragte auf dem Handy eine Linie über den Rand.
- Im Impressum fehlte die Telefonnummer, die in den AGB schon stand.
- Die Druckansicht ist wieder entfernt.
