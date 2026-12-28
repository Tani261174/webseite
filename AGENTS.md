# AGENTS.md – Übergabe für Codex und andere KI-Agenten

Diese Datei erklärt das Projekt so, dass ein KI-Agent (z. B. Codex) direkt weiterarbeiten kann.
Bitte vor jeder Änderung vollständig lesen.

## Projekt in einem Satz

Mehrsprachige Website (DE/ES/EN) für **NexusIA Digital**, die Dachmarke von NexusCreator AI,
NexusStock, NeuesIchMitTani und MundoResinaMagica, mit digitalem Shop, Kursbereich und
Vorbereitung für PayPal und Cloudflare.

- Code: `nexusia-digital-website/`
- Branch mit dem aktuellen Stand: `claude/nexusia-digital-website-673jac`
- Ausführliche technische Doku: `nexusia-digital-website/README.md`

## Starten und prüfen

```bash
cd nexusia-digital-website
npm install
npm run dev          # http://localhost:3000 → leitet auf /de, /es oder /en
npm run check        # TypeScript + Produktions-Build, muss fehlerfrei durchlaufen
npm run cf:preview   # Cloudflare-Build + lokale Vorschau (Port 8787)
```

Nach jeder Änderung `npm run check` ausführen. Der Build muss ohne Fehler durchlaufen.

## Technik

- Next.js 15 (App Router), React 19, TypeScript (strict), Tailwind CSS 4
- Eigenes Übersetzungssystem, keine i18n-Bibliothek
- Cloudflare Workers über `@opennextjs/cloudflare`. Seiten sind vorgerendert (SSG) und kommen aus
  dem Static-Assets-Cache (`open-next.config.ts`). Mit `wrangler dev` getestet.
- Schriften sind selbst gehostet (`@fontsource`). Bitte **kein** Google-Fonts-CDN einbauen (DSGVO).
- Validierung mit `zod` in `src/lib/validation.ts` (Browser und Server)

## Wichtige Dateien

| Was | Wo |
|---|---|
| Alle UI-Texte | `src/messages/de.ts` (Vorlage), `es.ts`, `en.ts` |
| Marken | `src/content/brands.ts` |
| Produkte und Kurse (DEMO-Daten) | `src/content/products.ts` |
| Rechtstexte (Vorlagen mit `{{Platzhaltern}}`) | `src/content/legal.ts` |
| Designsystem (Farben, Gold-Effekte, Buttons) | `src/app/globals.css` |
| Seiten | `src/app/[locale]/…` |
| API-Routen | `src/app/api/…` |
| Sprach-Routing und Admin-Schutz | `src/middleware.ts` |
| Sicherheits-Header | `next.config.ts` |
| SEO-Helfer (hreflang, OG) | `src/lib/site.ts`, `src/app/sitemap.ts`, `src/app/robots.ts` |

## Übersetzungen

1. Neuen Schlüssel immer zuerst in `src/messages/de.ts` anlegen.
2. Denselben Schlüssel in `es.ts` und `en.ts` ergänzen. TypeScript meldet fehlende Schlüssel.
3. Produkt- und Markentexte stehen direkt bei den Daten als `{ de, es, en }`.
4. Jede neue Seite braucht `generateMetadata` mit `pageMetadata(...)` (für hreflang) und einen
   Eintrag in `src/app/sitemap.ts`.

## Design-Regeln (verbindlich)

- Farben nur **Weiß, Schwarz und Metallic-Gold**. Keine Bordeaux-, Rosa- oder Lilatöne.
- Gold kommt aus den Utilities in `globals.css`: `text-gold`, `text-gold-shine`, `bg-gold`, `btn-gold`,
  `gold-frame`, `gold-hairline`. Keine neuen Goldtöne erfinden.
- Typografie: `display` (Cormorant Garamond) für Überschriften, Manrope für Text.
- Keine Herzen, keine Weihnachtsoptik. Markenzeichen von NeuesIchMitTani ist die Rose (`RoseMark`).
- Elegant, hochwertig, einheitlich. Mobil zuerst testen (390 px Breite, kein horizontales Scrollen).

## Inhaltliche Regeln (verbindlich)

- **Nichts erfinden:** keine echten Produkte, Preise, Kundenstimmen, Bewertungen, Firmendaten,
  Registernummern oder Rechtserklärungen. Fehlende Angaben bleiben sichtbar als Platzhalter oder Demo.
- Demo-Produkte haben `demo: true` und werden auf der Seite als „Demo“ gekennzeichnet.
- NexusCreator AI ist **in Entwicklung**. Nie so tun, als ob KI-Funktionen schon funktionieren.
- NeuesIchMitTani: keine Heil- oder Abnehmversprechen. Hinweis „ersetzt keine Beratung“ bleibt.
- Texte auf Deutsch: verständlich, ehrlich, motivierend, nicht zu förmlich, nicht nach KI klingend.

## Sicherheits-Regeln (verbindlich)

- API-Schlüssel und Passwörter nur als Umgebungsvariablen bzw. Cloudflare-Secrets, nie im Code und
  nie in `NEXT_PUBLIC_*`-Variablen. Vorlage: `nexusia-digital-website/.env.example`.
- Preise beim Checkout immer serverseitig aus dem Katalog berechnen (`src/app/api/checkout/paypal`).
- Demo-, kostenlose und „Demnächst“-Produkte dürfen nicht bezahlt werden. Die API lehnt sie ab.
- Downloads nur über signierte, zeitlich begrenzte Links (`src/lib/server/signed-url.ts`), Dateien
  nie in `public/`.
- `/admin` und `/api/admin/*` bleiben gesperrt (404), solange `ADMIN_USER`/`ADMIN_PASSWORD` fehlen.
- Keine Schein-Integrationen: Wenn ein Dienst nicht angebunden ist, ehrlich „nicht aktiviert“ melden
  (wie Kontakt- und Newsletter-Route heute).
- Kein Tracking ohne Einwilligung.

## Was fertig ist

- Startseite, Über uns, Markenübersicht, 4 Markenseiten (mit „Was dich erwartet“, Kennzahlen,
  Social-Media-Bereich), Shop mit Suche/Filter/Sortierung, Produktseiten, Kurse, Warenkorb,
  Kasse (deaktiviert), Kundenkonto (Platzhalter), Kontakt, FAQ, Impressum, Datenschutz, AGB,
  Widerruf, Cookie-Einstellungen, echte 404-Seiten
- Alles in DE, ES und EN, Sprachumschalter auf jeder Seite
- SEO: Metadaten, hreflang, Sitemap, robots.txt, Open-Graph-Bild, JSON-LD
- Formulare mit Validierung, Honeypot, Rate-Limit, Origin-Prüfung
- Produktbilder: Feld `image` in `products.ts` (Datei in `public/products/`). Ohne Bild erscheint die
  goldene Platzhalter-Grafik.

## Offene Aufgaben (Vorschlag für die Reihenfolge)

1. **Echte Inhalte:** echte Produkte, Preise, Bilder, Lizenzen und Social-Media-Links
   (`externalLinks` in `brands.ts`) von der Inhaberin eintragen. Danach `demo: false`.
2. **Rechtstexte:** alle `{{Platzhalter}}` in `src/content/legal.ts` mit echten Angaben füllen.
   Danach rechtlich prüfen lassen. Nicht selbst erfinden.
3. **Über-uns-Seite:** persönliche Vorstellung mit Foto (Text kommt von der Inhaberin).
4. **E-Mail:** Kontakt- und Newsletter-Route an einen Anbieter anbinden (z. B. Resend oder Brevo),
   Newsletter mit Double-Opt-in. Schlüssel als Secret.
5. **Datenbank:** Cloudflare D1 für Produkte, Bestellungen und Download-Rechte.
6. **PayPal:** Capture-Route, Webhook-Prüfung, Bestellung speichern, Download-Link erzeugen.
   Erst aktivieren (`PAYMENTS_ENABLED=true`), wenn AGB und Widerruf geprüft sind.
7. **Downloads:** privater R2-Bucket, Auslieferung in `src/app/api/download/[token]/route.ts`.
8. **Kundenkonto:** Anmeldung (z. B. Magic-Link), Sessions als HttpOnly-Cookies, Bestellhistorie.
9. **Admin-Dashboard:** hinter Cloudflare Access, Produkte und Bilder verwalten.
10. **Deployment:** Domain in `NEXT_PUBLIC_SITE_URL`, dann `npm run cf:deploy`. Erst nach Punkt 2.

## Arbeitsweise

- Kleine, nachvollziehbare Commits mit deutscher Beschreibung.
- Keine bestehenden Dateien löschen oder überschreiben, ohne zu fragen.
- Nichts im Internet veröffentlichen und keine echten Zahlungen aktivieren, ohne ausdrückliche
  Zustimmung der Inhaberin.
