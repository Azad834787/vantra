# Cloud-Umgebung (claude.ai/code)

## Setup-Skript

Das Projekt ist eine statische Website ohne Abhängigkeiten. Für die Vorschau in der Cloud reicht Python, das meist schon vorhanden ist.

```bash
#!/bin/bash
python3 --version || true
```

Ein Installationsschritt ist nicht nötig.

## Umgebungsvariablen

Keine. Das Projekt braucht keine Umgebungsvariablen.

## Hinweise

- Netzwerkzugriff der Umgebung auf "Limited" lassen, es werden keine externen Pakete geladen.
- Vorschau in der Session: `python3 -m http.server 8000 --directory vantra-website`
