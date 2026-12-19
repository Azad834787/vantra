// Worker für vantra-studio.de
// Die Website selbst sind statische Dateien (Ordner vantra-website/), die Cloudflare direkt ausliefert.
// Dieser Worker läuft nur für /api/* (siehe "run_worker_first" in wrangler.jsonc) und nimmt das Kontaktformular an.
// Versand über Cloudflare Email Service: Absender formular@vantra-studio.de.
// Im kostenlosen Workers-Tarif geht das nur an in Cloudflare bestätigte Zieladressen. hallo@ ließ sich dort nicht
// bestätigen, deshalb geht die Mail an eine bestätigte private Adresse, die per Filter an hallo@ (Zoho) weiterleitet.
// Diese Adresse steht NICHT im Code, sondern als Secret "FORMULAR_ZIEL" in Cloudflare (Worker → Einstellungen → Variablen).
// Es wird nichts gespeichert: Die Anfrage geht nur als E-Mail raus.

const ABSENDER = { email: "formular@vantra-studio.de", name: "Vantra Studio" };
const ERLAUBTE_HERKUNFT = ["https://vantra-studio.de", "https://www.vantra-studio.de"];
const PAKETE = ["Start", "Business", "Premium", "Betreuung", "Noch offen"];
const MAX_BYTES = 20000;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/kontakt") return kontakt(request, env);
    return antwort({ ok: false, fehler: "Nicht gefunden" }, 404);
  },
};

async function kontakt(request, env) {
  if (request.method !== "POST") {
    return antwort({ ok: false, fehler: "Nur POST erlaubt" }, 405, { Allow: "POST" });
  }

  // Nur Anfragen von der eigenen Website annehmen (Browser schicken bei POST immer "Origin").
  const herkunft = request.headers.get("Origin");
  if (!ERLAUBTE_HERKUNFT.includes(herkunft)) {
    return antwort({ ok: false, fehler: "Herkunft nicht erlaubt" }, 403);
  }

  const laenge = Number(request.headers.get("Content-Length") || 0);
  if (laenge > MAX_BYTES) return antwort({ ok: false, fehler: "Anfrage zu groß" }, 413);

  let daten;
  try {
    daten = await request.formData();
  } catch {
    return antwort({ ok: false, fehler: "Ungültige Daten" }, 400);
  }

  // Spam-Falle: Dieses Feld ist für Menschen unsichtbar. Bots bekommen eine Erfolgsmeldung, es wird nichts verschickt.
  if (text(daten, "_gotcha")) return antwort({ ok: true });

  const name = einzeilig(text(daten, "name")).slice(0, 100);
  const email = einzeilig(text(daten, "email")).slice(0, 254);
  const nachricht = text(daten, "nachricht").slice(0, 5000);
  const paketWahl = text(daten, "paket");
  const paket = PAKETE.includes(paketWahl) ? paketWahl : "Noch offen";
  const zustimmung = daten.get("datenschutz") !== null;

  if (!name || !emailGueltig(email) || !zustimmung) {
    return antwort({ ok: false, fehler: "Bitte Name, E-Mail und Zustimmung angeben" }, 422);
  }

  const inhalt = [
    "Neue Anfrage über das Kontaktformular auf vantra-studio.de",
    "",
    "Name: " + name,
    "E-Mail: " + email,
    "Interesse: " + paket,
    "",
    "Nachricht:",
    nachricht || "(keine Nachricht)",
    "",
    "--",
    "Zum Antworten einfach auf diese E-Mail antworten. Die Antwort geht direkt an " + email + ".",
  ].join("\n");

  if (!env.FORMULAR_ZIEL) {
    console.error("Secret FORMULAR_ZIEL fehlt");
    return antwort({ ok: false, fehler: "Versand nicht eingerichtet" }, 500);
  }

  try {
    await env.EMAIL.send({
      from: ABSENDER,
      to: env.FORMULAR_ZIEL,
      replyTo: { email, name },
      subject: "Neue Anfrage über vantra-studio.de: " + name.slice(0, 80),
      text: inhalt,
    });
  } catch (err) {
    // Nur den Fehlercode protokollieren, keine Inhalte der Anfrage.
    console.error("Versand fehlgeschlagen:", err && (err.code || err.message));
    return antwort({ ok: false, fehler: "Versand fehlgeschlagen" }, 502);
  }

  return antwort({ ok: true });
}

function text(daten, feld) {
  const wert = daten.get(feld);
  return typeof wert === "string" ? wert.trim() : "";
}

function einzeilig(wert) {
  return wert.replace(/[\r\n\t]+/g, " ").trim();
}

function emailGueltig(wert) {
  return /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/.test(wert);
}

function antwort(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extra,
    },
  });
}
