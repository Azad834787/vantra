# Optimierung: Belege und offene Punkte

Stand: 2026-12-05. Stützt sich auf die unten genannten Quellen. Kein Ergebnis hier ist eine Garantie für Mehr-Anfragen. Aussagekräftig wird es erst durch Messen auf der echten Seite.

## Belege und was daraus umgesetzt wurde

| Erkenntnis | Quelle | Umsetzung |
|---|---|---|
| Besucher bilden sich in ca. 50 ms ein Urteil über das Aussehen einer Seite (gemessen wurde Gefallen, nicht Kaufverhalten). | [Lindgaard et al., 2006](https://doi.org/10.1080/01449290500330448) | Heller, aufgeräumter Look, großes Hero-Bild, Quelle auf der Seite genannt |
| Mobil steigt die Absprungwahrscheinlichkeit um 32 %, wenn die Ladezeit von 1 auf 3 s wächst. | [Think with Google / SOASTA, 2017](https://www.thinkwithgoogle.com/data/page-load-time-statistics) | Große Bilder verkleinert (-430 KB), Schriften vorgeladen, Bildmaße gesetzt. Messung lokal: CLS 0, LCP ca. 1 s |
| Glaubwürdigkeit entsteht durch echte Organisation, leichten Kontakt, überprüfbare Aussagen, Fehlerfreiheit. | [Stanford Web Credibility Project](https://credibility.stanford.edu/guidelines) | Quellen auf der Seite verlinkt, E-Mail direkt im Kontaktbereich, Impressum bleibt im Footer |
| Nutzer scannen statt zu lesen, kurze Abschnitte und Zwischenüberschriften helfen. | [NN/G, F-Pattern](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content-discovered/) | Kurze Blöcke, Vertrauensleiste, zusätzlicher CTA nach dem Ablauf |
| Core Web Vitals "gut": LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1. | [web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds) | Bildmaße, Font-Preload, kein schweres JS |
| Weniger Formularfelder helfen oft, die Datenlage ist aber gemischt (Tests zeigen auch Rückgänge). | [Baymard](https://baymard.com/research-articles/checkout-flow-average-form-fields), [CXL](https://cxl.com/reduce-form-fields/) | Formular bleibt bei 3 Feldern (Name, E-Mail, optional Nachricht), nichts ergänzt |
| FAQ-Rich-Results zeigt Google nur noch für bekannte Behörden- und Gesundheitsseiten. | [Google Search Central, 2023](https://developers.google.com/search/blog/2023/08/howto-faq-changes) | Bewusst kein FAQ-Schema eingebaut. Stattdessen Preis-Angebote als strukturierte Daten |
| Kundenbewertungen steigern Kaufwahrscheinlichkeit, meist in den ersten 5-10 Bewertungen, überprüfte Käufer wirken stärker, Werte um 4,0-4,7 wirken glaubwürdiger als 5,0. Die Studie betrifft Online-Shops, nicht Dienstleister. | [Spiegel Research Center, 2017](https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales) | Noch nicht umgesetzt: es gibt keine echten Stimmen (siehe unten) |

## Das fehlt noch und kann nur der Inhaber liefern

1. **Kontaktformular funktioniert nicht.** In `index.html` steht `https://formspree.io/f/DEINE-ID`. Solange das so ist, gehen keine Anfragen ein. Das ist der größte Hebel von allen.
2. **Echte Kundenstimmen oder Referenzen** (mit schriftlicher Erlaubnis, am besten mit Name, Firma, Foto). Erfundene Stimmen schaden dem Vertrauen und sind rechtlich riskant.
3. **Gesicht und Geschichte:** Foto, Name und 2-3 Sätze, wer hinter Vantra steht (Stanford-Leitlinie "echte Organisation").
4. **Google-Unternehmensprofil** anlegen und mit der Website verknüpfen (Basis für lokale Sichtbarkeit).
5. **Messung:** datenschutzfreundliche Statistik (z. B. selbst gehostet) und Search Console einrichten, dann nach 4-8 Wochen gezielt testen.
6. Falls gewünscht: **Antwortzeit-Versprechen** ("Antwort innerhalb von 24 Stunden") nur, wenn es eingehalten wird.
