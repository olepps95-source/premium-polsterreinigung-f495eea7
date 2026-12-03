# Gebäudereinigung (/gebaeudereinigung) – Launch-Checkliste

Stand: **2026-12-03**. Status: **geschützter, unveröffentlichter Entwurf**. Diese Datei bei jeder Änderung am Entwurf aktualisieren. Veröffentlichung und Aufhebung der Sperren benötigen eine ausdrückliche Freigabe.

## 1. Abgeschlossene Implementierung

### Seite, Bilder und Bedienung
- [x] Vier auswählbare Leistungen: Wohnungs- & Hausreinigung, Grundreinigung, Umzugsreinigung, Büro- & Gewerbereinigung; jeweils eigenes dynamisches Detailpanel und Formularvorwahl.
- [x] Desktop hält ein Detailpanel geöffnet; Mobil kann die ausgewählte Karte auf- und zuklappen. Tablet-Titel und Beschreibungen sind ohne Abschneiden/Überlappen angepasst.
- [x] Echte ReinWerk-Hero-Fotos für Desktop und Mobil; sechs echte Vorher-Nachher-Galeriefotos. Die vier Leistungsbilder bleiben gekennzeichnete Beispielbilder.
- [x] Galerie mit Pfeilen, Wischen, Pagination und zugänglicher Lightbox; drei allgemeine Google-Bewertungen im bedienbaren Carousel. Mobil erscheinen Bewertungen einmalig unter dem Hero, Desktop neben „Warum ReinWerk?“.
- [x] Hero-Bildpriorität ohne React-18-Warnung; gültige unsichtbare Beschreibungen für Kontaktmodal und Galerie, ohne sichtbare Änderung.
- [x] Sachsen-Karte unverändert eingebunden; am 2026-12-03 tatsächlich geladen und visuell auf Desktop/Mobil geprüft. Der frühere lokale Ladefehler ist nicht mehr reproduzierbar; keine Bildquelle geändert.
- [x] Alle 15 eingebundenen Bilder (einschließlich Logos und beider Hero-Varianten) auf 1280×900, 768×1024 und 393×745 geladen: vollständige Bilder mit positiver natürlicher Breite, keine fehlgeschlagenen Bildantworten.
- [x] Keine horizontale Überbreite oder JavaScript-Laufzeitfehler in diesen Ansichten. Leistungsauswahl, Formularvorwahl und Galerie nach Sicherheitsupdates erneut geprüft.
- [x] Haupt-WhatsApp-Buttons verwenden wie die Startseite `https://wa.me/491636986317`; globaler Floating-WhatsApp behält seinen bestehenden API-Link. Telefonnummer bleibt +49 163 6986317. Positionierung und Gestaltung unverändert.

### Formular, Make.com und Telegram
- [x] Bestehender Make.com-Webhook in `GEBAEUDE_WEBHOOK_URL` angeschlossen; Preview sendet tatsächlich. Andere Formulare, Szenarien, Integrationen und Bots unverändert.
- [x] Expliziter Payload über `gebaeudeInquiryPayload.ts`: `source`, `page`, `kundentyp`, `leistung`, `postleitzahl`, `flaeche`, `name`, `firma`, `kontakt`, `kontaktart`, `nachricht`, `datenschutz`.
- [x] Pflichtangaben: Kundentyp, Leistung, Name, Telefon oder E-Mail und Kenntnisnahmebestätigung. Freiwillig: Postleitzahl, Fläche, Nachricht und Firmenname bei Gewerbekunden.
- [x] Telefonnummer oder E-Mail wird validiert; synchrone Sperre verhindert parallele Doppelsendungen. Erfolg nach `response.ok` mit Toast und Reset; Fehler mit Fehler-Toast.
- [x] Früherer tatsächlicher Browser-Test: Webhook HTTP 200, Antwort `Accepted`. **Telegram-Zustellung vom Betreiber manuell bestätigt** (Angabe des Betreibers am 2026-12-03); keine erneute Zustellprobe durch den Agenten erforderlich.
- [x] Nachprüfung am 2026-12-03: ungültiger Kontakt blockiert; gültige Anfrage über die Oberfläche mit lokal abgefangenem POST und simuliertem HTTP 200 geprüft, jeweils auf Desktop/Tablet/Mobil. Keine zusätzliche echte Anfrage versendet.

### Anfrage-Tracking
- [x] Isolierter Erfolgsadapter verwendet unveränderte Google-Ads-Standardconversion und Meta-`Lead`-Helfer; nur nach erfolgreicher Webhook-Antwort und einmal pro Absendevorgang.
- [x] `cookie-consent=all` beim Absenden und beim Abschluss erforderlich; GPC und Widerruf sperren Events. Keine verspätete Wiedergabe nach späterer Zustimmung.
- [x] Neue Anfrage-Conversions in DEV, Preview und auf unbekannten Hosts standardmäßig gesperrt. Produktions-Allowlist: `reinwerk-service.de`, `www.reinwerk-service.de`, `polster-frische-glanz.lovable.app`.
- [x] Bestehendes globales Tracking und Kontakt-/WhatsApp-Pfade anderer Seiten nicht verändert. Kein neues Kunden-Matching, Server-Tracking oder zusätzliches Kontakt-Conversion-Ziel eingerichtet.

### SEO, Navigation und Datenschutz
- [x] Draft-spezifische Title/Description, OG-/Twitter-Texte, selbstreferenzierender Canonical `https://polster-frische-glanz.lovable.app/gebaeudereinigung` und überprüfte Überschriften/Alt-Texte vorbereitet.
- [x] LocalBusiness-Projektion der bestehenden ReinWerk-Identität, Service und BreadcrumbList; ausschließlich bestätigte Chemnitzer Adresse. Dresden und Leipzig nur Einsatzgebiete, keine Niederlassungen; keine FAQ-/Bewertungsschemas.
- [x] Statische Head-Fallbacks nur während der Draftroute ausgeblendet und beim Verlassen wiederhergestellt; andere Seiten unverändert.
- [x] Vorschau-Navigation in Desktop-Leistungsmenü, mobilem Menü und Footer über gemeinsame Definition und `DRAFTS_ENABLED`; keine nicht existierenden Leistungs-Unterseiten verlinkt.
- [x] Datenschutzerklärung erläutert neue Pflicht-/freiwillige Daten, technische Zuordnung und unverbindliche Anfrage. Pflichtbestätigung ist Kenntnisnahme, keine Werbeeinwilligung; optionale Werbeauswahl bleibt im Cookie-Banner getrennt.

## 2. Aktive Einschränkungen – bewusst beibehalten
- [x] Route ausschließlich bei `DRAFTS_ENABLED`: DEV oder explizite Lovable-Preview-Host-Allowlist. Produktion und unbekannte Hosts bleiben ausgeschlossen; lazy-Einbindung bleibt geschützt.
- [x] `noindex, nofollow` weiterhin auf der Entwurfsseite; Canonical ist nur vorbereitet und hebt die Sperre nicht auf.
- [x] Kein `/gebaeudereinigung`-Eintrag in `public/sitemap.xml`; keine produktiven Header-/Mobilmenü-/Footer-Links.
- [x] Entwurfshinweis und Hinweis auf echten Preview-Anfrageversand bleiben sichtbar; Button heißt bereits „Anfrage senden“ (kein veraltetes „(Test)“).
- [x] Aktuelle veröffentlichte Projekt-Adresse am 2026-12-03 geprüft: `/gebaeudereinigung` zeigt „Seite nicht gefunden“, keine Gebäudereinigung-Navigationslinks. Bestehender SPA-HTTP-200-Fallback unverändert.
- [x] Mobile-/Desktoplayouts einschließlich Floating-WhatsApp unverändert. Bekanntes positionsabhängiges Überlappen des mobilen Floating-WhatsApp bleibt auf ausdrücklichen Wunsch unberührt.

## 3. Technische Verifikation und Sicherheitsstand (2026-12-03)
- [x] 20 Vitest-Regressionstests plus 1 Telefonnummer-Schematest bestanden: Draft-Zugriff, Navigation, Kontaktvalidierung, Payload, Erfolgs-/Fehler-Tracking, Duplikate, Consent/GPC und SEO.
- [x] Automatischer Produktionsbuild laut Vorschau-Diagnostik erfolgreich; kein manueller zusätzlicher Build und keine Veröffentlichung ausgelöst.
- [x] Schneller Datenzugriffscheck, tiefer Sicherheitscheck und Produktionsabhängigkeitsprüfung ausgeführt. Der tiefe Check analysierte den vor den Updates gespeicherten Stand; Abhängigkeiten danach separat erneut geprüft.
- [x] Bestätigte Abhängigkeitslücken durch kompatible Updates reduziert: `ws` 8.23.1, `lodash` 4.18.1, `zod` 4.6.6, `react-router-dom`/`react-router` 6.30.6 und `@remix-run/router` 1.23.4. Text-Lockdateien synchronisiert; keine Integrations-/Trackingänderung.
- [ ] Sicherheitsfreigabe noch offen: Scanner meldet öffentlich lesbare inaktive Preise. Aktuelle öffentliche SELECT-Regel entspricht der bestehenden Projektvorgabe; Änderung wartet auf Betreiberentscheidung. Keine Preiswerte, Schreibrechte oder Regeln geändert.
- [ ] Vier verbleibende Router-Advisories im Abhängigkeitsscan: trailing-slash-ReDoS (hoch), SSR-Fehlerdeserialisierung, Backslash- und Tab-Weiterleitungen (mittel). Der Scanner nennt Fixes in Version 7.18.x, außerhalb der vorhandenen v6-Abhängigkeitsbereiche. Kein erzwungener Major-Wechsel/Override. SSR-Hydration und unkontrollierte Weiterleitungen werden im geprüften Client-Code nicht verwendet; das ist keine vollständige Entwarnung, insbesondere nicht für Pfadabgleich. Separate kompatible Abhilfe bzw. geprüfte Migration vor Sicherheitsfreigabe nötig.

## 4. Ausstehende Freigaben und Launch-Schritte

### Betreiberfreigaben
- [ ] Vier Leistungsbereiche, Detailtexte, Leistungsumfang, Zusatzarbeiten, Preisfaktoren und FAQ final bestätigen; keine unbelegten Preise/Garantien.
- [ ] Vier Beispiel-Leistungsbilder ausdrücklich freigeben oder durch echte Fotos ersetzen. Hero/Galerie sind bereits echte Fotos und brauchen keinen pauschalen Austausch.
- [ ] Gesamtbewertung 5,0 und die drei allgemeinen Bewertungen vor Launch mit dem Google-Profil abgleichen.
- [ ] Freigegebene Produktionsdomain bestätigen und Canonical, Sitemap sowie Tracking-Allowlist gemeinsam gegen diese Domain prüfen; kein ungeprüfter Domainwechsel.

### Offene rechtliche Prüfung – unverändert zur Verifikation
- [ ] Tatsächliche Hosting-/Empfängerkette und Anbieterrollen überprüfen; bestehende Vercel-, IONOS-, Lovable-, Make.com-, Telegram- und WhatsApp-Business-Angaben gegen den realen Betrieb abgleichen.
- [ ] Erforderliche Auftragsverarbeitungsverträge und sonstige Anbietervereinbarungen prüfen, insbesondere Make.com sowie Hosting/E-Mail; keine abgeschlossenen Verträge unterstellen.
- [ ] Telegram-/WhatsApp-/Google-/Meta-Drittlandübermittlungen, zulässige Grundlage und erforderliche Garantien nachweisen; keine fehlenden Schutzmaßnahmen erfinden.
- [ ] Tatsächliche Aufbewahrung/Löschung, Zugriffsschutz und Umgang mit Nachrichten/Fotos festlegen und dokumentieren; Telegram/WhatsApp derzeit ohne automatische oder regelmäßige Löschung. Keine neuen Löschfristen behaupten.
- [ ] Einwilligungsnachweis/Versionierung und Widerruf für Werbemessung prüfen; Meta Business Tools Terms und Dataset-Einschränkungen überprüfen.
- [ ] Wiederkehrende Verbraucheraufträge: Frequenz, Laufzeit, Kündigung und mögliche Verlängerung im konkreten Angebot vor Vertragsschluss festhalten; bestehende wiederkehrende AGB-Regel betrifft Gewerbekunden.
- [ ] Externe Anbieter-/Kontozuständigkeiten und tatsächliche Datenflüsse fachlich/rechtlich bestätigen. Keine pauschale Neufassung von Impressum oder Widerrufsbelehrung aus dem Servicewechsel erforderlich; keine rechtliche Zertifizierung erfolgt.

### Nur nach ausdrücklicher Launch-Freigabe
- [ ] Gebäudereinigungsroute und ihre Navigation gemeinsam produktiv freischalten; Host-Sperren anderer Entwürfe beibehalten. Verschieben der Datei ist keine Voraussetzung.
- [ ] Entwurfsbanner und Preview-Versandhinweis entfernen; kein umzubenennender „(Test)“-Button vorhanden.
- [ ] `noindex, nofollow` für diese freigegebene Seite aufheben; freigegebenen Canonical prüfen und öffentliche Sitemap ergänzen.
- [ ] Geeignete interne Links nur nach Inhaltsfreigabe ergänzen; keine zusätzlichen Leistungs-Unterseiten voraussetzen.
- [ ] Direktaufruf/Neuladen auf der tatsächlich freigegebenen Domain testen. Clientseitige Social-Metadaten liefern allein keine route-spezifischen serverseitigen Share-Previews.
- [ ] Produktiven Formularversand und Google-Ads-/Meta-Provider-Empfang/Attribution mit Freigabe prüfen; Aktion/Label und Dataset sind accountseitig bisher unbestätigt. Telegram-Zustellung ist bereits vom Betreiber bestätigt.
- [ ] Offene Sicherheits-/Rechtspunkte abschließen; finale Prüfung und ausdrücklicher Veröffentlichungsauftrag.

## Aktualisierung
2026-12-03: Historische, überholte Layout-/Galerie-/Testmodus-Einträge entfernt und durch diesen aktuellen Stand ersetzt. Telegram als vom Betreiber manuell verifiziert markiert. Karte/Bilder und Browserverhalten erneut geprüft; kompatible Sicherheitsupdates vorgenommen. Keine echte Testanfrage, keine Änderung von Layouts, Integrationen, Tracking, Entwurfssperren oder Rechtstexten und keine Veröffentlichung.

## Launch preparation (2026-12-03) – switch prepared, NOT activated

- Single launch switch `GEBAEUDE_LAUNCHED` in `src/lib/draftAccess.ts` (currently `false`). Setting it to `true` together opens: public route, desktop/mobile/footer links, `robots: index, follow`, and hides the three draft/preview notices. Preview behaviour unchanged while `false`.
- Canonical, Service `url`/`@id` and breadcrumb now use the production domain `https://reinwerk-service.de/gebaeudereinigung` (still `noindex, nofollow`).
- Form: same Make.com webhook in preview and production; no host gate on submission.
- Conversions: already allowlisted for `reinwerk-service.de` / `www.reinwerk-service.de`, consent `all`, no GPC, once per submission.

### Remaining blockers / launch-day steps
- [x] Explicit owner approval (2026-12-03); `GEBAEUDE_LAUNCHED = true`.
- [x] Sitemap entry `https://reinwerk-service.de/gebaeudereinigung` added; robots `index, follow`; draft notices hidden; nav links public.
- [ ] Deploy to the production host for reinwerk-service.de and publish; verify direct reload of `/gebaeudereinigung` (SPA fallback) there.
- [ ] `www.reinwerk-service.de` does not redirect to the root domain (earlier finding) – canonical covers it, redirect recommended.
- [ ] Provider receipt of Google Ads conversion and Meta `Lead` unverified; Meta connection missing.
- [ ] Open legal items (processor agreements, third-country transfers, actual deletion practice, ad-consent proof, consumer contract terms).
- [ ] Head tags are client-side only (no server-rendered social previews).

## Produktionsbilder – Fehler behoben und live geprüft (2026-12-03)
- [x] Ursache: Vercels SPA-Fallback lieferte für `/__l5e/assets-v1/…` HTML statt Bilddaten. Spezifischer Asset-Rewrite in der Root-`vercel.json` steht nun vor dem unveränderten SPA-Fallback und leitet zum bestehenden Lovable-Assetdienst weiter.
- [x] Exakte ursprüngliche Asset-IDs und Bilder erhalten; keine Ersatzbilder, Änderungen an Bildmaßen, Positionen, Design, Formularen oder Tracking.
- [x] Live auf `https://reinwerk-service.de/gebaeudereinigung` nach direktem Aufruf und Reload bei 1280×900 und 393×745 geprüft: alle 15 Bild-Elemente geladen (beide Hero-Bilder, vier Leistungen, sechs Galeriebilder, Karte und Logos).
- [x] Alle sechs Galerie-Slides und Lightbox-Bilder auf Desktop und Mobil erfolgreich dekodiert; keine Browserlaufzeitfehler. Verzögert geladene Bilder zusätzlich durch Scrollen und Galeriebedienung geprüft.
- [x] Automatische Vorschau-Builddiagnostik: build OK. Veröffentlichung angefordert; erfolgreicher Bildabruf auf der Vercel-Produktionsdomain anschließend bestätigt.
- Offene rechtliche Anforderungen bleiben unverändert dokumentiert.
