# Gebäudereinigung (/gebaeudereinigung) – Launch-Checkliste

Status: **unveröffentlichter Entwurf**. Diese Datei bei jeder Änderung an der Entwurfsseite aktualisieren.

Betroffene Dateien: `src/pages/drafts/Gebaeudereinigung.tsx`, `src/pages/drafts/gebaeudereinigung-cards.css`, `src/lib/gebaeudereinigung.ts`, `src/lib/draftAccess.ts`, `src/App.tsx`, `src/assets/gebaeudereinigung/`.

## 1. Aktuelle temporäre Einschränkungen (vor Launch aufheben)

| Einschränkung | Ort |
|---|---|
| Route nur bei `DRAFTS_ENABLED` (DEV oder Lovable-Preview-Host, sonst 404) | `src/App.tsx`, `src/lib/draftAccess.ts` |
| Erlaubte Vorschau-Hosts: `localhost`, `*.lovableproject.com`, `id-preview--*.lovable.app`, `id-preview-N--*.lovable.app` (Entwürfe), `preview--*.lovable.app`; alle anderen → 404 | `src/lib/draftAccess.ts` (+ Test `draftAccess.test.ts`) |
| Seite per `lazy()` geladen und nur unter Preview-Hosts eingebunden | `src/App.tsx` |
| `<meta name="robots" content="noindex, nofollow">` | Helmet in `Gebaeudereinigung.tsx` |
| Kein Canonical (nur Kommentar) | Helmet in `Gebaeudereinigung.tsx` |
| Banner „Entwurf – nur in der Vorschau sichtbar · Formular im Testmodus“ | oben in `Gebaeudereinigung.tsx` |
| Formular-Testmodus: kein Webhook, Telegram, Google Ads, Meta Pixel; nur `console.info` + Test-Toast | `onSubmit` in `Gebaeudereinigung.tsx` |
| Hinweis „Testmodus: Es werden keine Anfragen versendet.“ und Button „Anfrage senden (Test)“ | Formularbereich |
| Bewertungs-Carousel mit drei echten, allgemeinen ReinWerk-Google-Bewertungen (5,0 wie Startseite) | `src/components/GebaeudeReviews.tsx` |
| Hero-Foto ist ein echtes ReinWerk-Foto (drei Reinigungskräfte in einem hellen Wohnzimmer, hochgeladen 2026-12-02); Leistungs- und Galeriebilder sind weiterhin generierte Beispielbilder | `src/assets/gebaeudereinigung/hero_reinwerk_team.jpg.asset.json` |
| Drei auswählbare Leistungskarten steuern ein dynamisches Detailpanel auf derselben Seite; es existieren keine zusätzlichen Leistungs-Unterseiten | `src/pages/drafts/Gebaeudereinigung.tsx`, `src/lib/gebaeudereinigung.ts` |
| Nicht in Sitemap, Navigation, Header, Footer oder internen Links | – |
| Kein JSON-LD (Service/Breadcrumb/FAQ) | – |

## 2. Freigabe-Schritte

### Inhalte
- [ ] Drei Leistungsbereiche, Detailtexte, mögliche Leistungsumfänge, Zusatzarbeiten, Preisfaktoren und FAQ final vom Betreiber bestätigen (keine unbelegten Preise oder Garantien).
- [ ] Beispielbilder durch echte Fotos ersetzen (oder ausdrücklich freigeben); Alt-Texte prüfen.
- [ ] Bewertungs-Carousel: Gesamtbewertung 5,0 und drei Bewertungen vor Launch mit dem Google-Profil abgleichen.
- [ ] Entwurfsbanner, Testmodus-Hinweis und „(Test)“ im Button entfernen.

### Routing / Zugriff
- [ ] Route in `App.tsx` regulär (ohne `DRAFTS_ENABLED`) registrieren; Seite ggf. nach `src/pages/` verschieben.
- [ ] `DRAFTS_ENABLED`-Bedingung für diese Route entfernen (Host-Allowlist bleibt für andere Entwürfe).
- [ ] `GEBAEUDE_ENABLED`-Export entfernen, falls nicht mehr genutzt.
- [ ] Direktaufruf + Neuladen auf reinwerk-service.de prüfen (kein 404).

### Formular & Integrationen
- [ ] Ziel-Webhook festlegen (Make.com → Telegram) analog zu bestehenden Formularen; Payload-Felder (Kundentyp, ggf. Firma, Leistung, Postleitzahl, ungefähre Fläche, Name, Telefonnummer oder E-Mail, Nachricht, Quelle „gebaeudereinigung“) mit Make-Szenario abstimmen.
- [ ] Automatische Leistungsauswahl aus allen vier Angebotsboxen auch mit produktivem Versand prüfen.
- [ ] Pflichtfeld „Telefonnummer (oder E-Mail)“: Validierung (Telefon **oder** E-Mail) vor produktivem Versand beibehalten; Payload-Verarbeitung in Make für beide Varianten abstimmen.
- [ ] Erfolgs-/Fehler-Toasts wie auf bestehenden Seiten; Conversion nur bei Erfolg.
- [ ] Testanfrage end-to-end bis Telegram prüfen.
- [ ] WhatsApp-/Telefon-CTAs: bestehenden Link/Nummer unverändert verwenden.

### Tracking (nur nach Cookie-Einwilligung, über `src/lib/consent.ts` / `meta-pixel.ts`)
- [ ] Google-Ads-Conversion für erfolgreiche Anfrage, WhatsApp- und Anrufklicks.
- [ ] Meta-Pixel-Events (Lead/Contact) analog zu bestehenden Seiten.
- [ ] Prüfen, dass ohne Einwilligung nichts geladen wird.

### SEO
- [ ] `noindex, nofollow` entfernen.
- [ ] Canonical `https://reinwerk-service.de/gebaeudereinigung` setzen.
- [ ] Title/Description final; OG-Tags (title, description, url).
- [ ] JSON-LD: Service (Provider-@id `https://reinwerk-service.de/#organization`, areaServed bestätigt) + BreadcrumbList; FAQPage optional.
- [ ] In `public/sitemap.xml` aufnehmen.

### Navigation & interne Links
- [ ] Platzierung in Navigation/Mobilmenü/Footer mit Betreiber abstimmen und einfügen.
- [ ] Interne Links von passenden Seiten (z. B. Startseite, Gewerbe) ergänzen.
- [ ] Keine Links auf nicht existierende Leistungs-Unterseiten setzen.

### Rechtliches
- [ ] Datenschutzerklärung deckt Formular/Empfänger ab (Make.com, Telegram).

### Abschluss
- [ ] Mobil/Desktop prüfen, Build fehlerfrei, Security-Scan, dann ausdrücklich freigegebene Veröffentlichung.

## Änderungsprotokoll
- 2026-12-02: Hero-Inhalt nur auf Desktop nach unten verschoben: Inhaltspunkt wird im flex-1-Bereich unten ausgerichtet (`md:flex md:flex-col md:justify-end`), Desktop-CTA-Reihe erhält 30px Abstand zur Vorteilsreihe (`md:mb-[30px]`). Mobil unverändert (nur `md`-Klassen), Innere Abstände, Typografie, Buttongrößen, Hintergrundfoto und Vorteilsreihe gleich. Keine Veröffentlichung.
- Prüfung: Abstand Buttons → Vorteilsreihe exakt 30px bei 1022×745, 1280×800, 1440×900, 1920×1080 und 768×1024; H1-Oberkante bei 1280×800 nun 358px, bei 1022×745 303px (vorher oben im Hero-Bereich). Mobil 393×844 unverändert (H1-Oberkante 160px, Desktop-CTAs ausgeblendet). Build erfolgreich.
- 2026-12-02: Hero-Foto ersetzt durch das vom Betreiber hochgeladene echte ReinWerk-Foto (drei Reinigungskräfte in Uniform in einem hellen Wohnzimmer, 1920×1080) als neues CDN-Asset `src/assets/gebaeudereinigung/hero_reinwerk_team.jpg.asset.json`; Alt-Text angepasst. Mobil-Ausschnitt auf 62 % mittig gesetzt, Desktop zentriert wie zuvor. Das bisherige Hero-Asset `hero_reinwerk.jpg.asset.json` ist nicht mehr eingebunden, bleibt als CDN-Objekt und Pointer für eine Rückkehr erhalten. Sonstige Inhalte, Detailpanel, Formular-Testmodus, noindex/nofollow, Routing und Entwurfssperren unverändert. Keine Veröffentlichung.
- Prüfung: Desktop 1280px – Foto zentriert, reinigende Mitarbeiterin mit Händen, blauem Tuch und Tisch sichtbar, Überschrift links auf dunklem Verlauf lesbar; Mobil 393px – Mitarbeiterin vollständig im Bild (Kopf bis Tischkante), Headline lesbar, unterer Bildbereich liegt wie bisher unter Vorteilsraster und CTAs. Neues Asset lädt aus dem CDN (naturalWidth 1920, naturalHeight 1080). Build erfolgreich.
- 2026-11-29: Leistungsbereich nur optisch neu gefasst: eigener sehr heller hellblauer Hintergrund (#F3F9FD) über die volle Abschnittsbreite, kleinere Abstände vor der Überschrift (Desktop 40px, Mobil 24px) und zwischen Karten und Details (12/16px). Leistungsliste und Anfrageblock in einer weißen Panel-Fläche mit 16px Rundung und weichem Schatten vereint; Desktop links Dienstname plus Liste, rechts Preis-Erklärung mit „Angebot anfragen“, Mobil folgt der Anfrageblock direkt auf die Liste. Karten, Auswahllogik, Formularvorwahl, andere Abschnitte, noindex/nofollow und Testmodus unverändert. Keine Veröffentlichung.
- Prüfung: Desktop 1280px – Abschnittshintergrund rgb(243,249,253), weißes Panel (255,255,255) mit 16px Rundung und weichem Schatten, Liste links (x=112) und Preisblock rechts (x=735,6) innerhalb derselben Fläche, Karten unverändert 180px hoch mit 22px Rundung und blauer „Details ansehen →“-Plakette; Mobil 390px – Anfrageblock beginnt 20px nach Listenende, ergänzende Fußnote danach, kein horizontaler Überlauf. Klick auf „Grund- & Umzugsreinigung“ wählt korrekt um, „Angebot anfragen“ scrollt zum Testformular (Oberkante 80px) mit vorausgewählter Leistung; Testversand unverändert ohne POST. Build und Zugriffstests erfolgreich.
- 2026-11-29: Vollbreite Galerie auf fünf Beispielbilder erweitert (Oberflächenfoto wiederverwendet). Bestehende Bildmaße, 2px Abstände und eckige Ecken erhalten; Desktop zentriert drei vollständige Bilder zwischen zwei angeschnittenen Nachbarn, sichtbare Vor-/Zurück-Pfeile und manuelles Karussell ohne automatische Bewegung. Mobil weiterhin 88vw-Wischgalerie; Lightbox, Titel, Untertitel, andere Abschnitte, Testmodus und Entwurfssperren unverändert. Keine Veröffentlichung.
- Prüfung: Desktop 1280px und 1023px – drei vollständige Bilder plus zwei angeschnittene Nachbarn, bisherige Bildmaße unverändert (318,5×238,9px bzw. 254,25×190,7px), beide Pfeile bedienbar. Mobil 390px – 343,2px Bildbreite, echter Touch-Swipe erfolgreich. Lightbox inklusive Bildwechsel/Schließen auf allen drei Größen geprüft; kein Seitenüberlauf. Vorhandene Fotos für den lokalen Browser-Test unverändert aus der gehosteten Vorschau geladen. Zugriffstests bestanden, Build erfolgreich.
- 2026-11-29: Galerie „Einblicke in unsere Arbeit“ als manuelles Bildkarussell mit 6px Abstand, drei Bildern auf Desktop, 88vw-Bildern mobil und Touch-Wischen umgesetzt. Bestehende Bilder öffnen eine bildschirmfüllende Lightbox mit Vor/Zurück, Tastaturpfeilen und Schließen/Escape; keine automatische Wiedergabe. Bildquellen, Überschrift, andere Abschnitte und Entwurfssperren unverändert. Keine Veröffentlichung.
- Galerie geprüft bei 1280px, 1023px und 393px: Desktoppfeile, echtes Touch-Wischen, unveränderte Bildquellen, Vollbilddarstellung ohne Verzerrung, Vor/Zurück, Tastatur/Escape und Schließen erfolgreich; keine automatische Bewegung, keine POST-Anfragen. Lokale Bildprüfung mit unveränderten Fotos aus der gehosteten Vorschau; Zugriffstests und Build erfolgreich.
- 2026-11-29: Nur mobiler Hero umgeordnet: bestehende Vorteile im 2×2-Raster über beiden CTAs, Buttons gemeinsam am Hero-Ende mit 12px Abstand und 24px Abstand zum Raster/unteren Rand. H1 und Beschreibung unverändert positioniert; Desktop, Bild, Texte, Funktionen und Entwurfsschutz unverändert. Keine Veröffentlichung.
- 2026-11-29: Drei auswählbare Leistungskarten an die Bildkarten der Fensterreinigung angeglichen: 180px Höhe, 22px Rundung, vollflächige vorhandene Fotos, identischer dunkler Verlauf, helle Texte oben links und blaue „Details ansehen →“-Kennzeichnung unten links. Desktop drei Karten nebeneinander, mobil gestapelt; aktiver Auswahlrahmen, dynamisches Detailpanel, Formularvorwahl und alle Entwurfssperren unverändert. Keine Veröffentlichung.
- Prüfung dieser Kartenänderung: Desktop 1280px sowie Mobil 393px/320px; Auswahl per Klick/Tastatur, getrennte Umzugsreinigung, Formularvorwahl und Testversand ohne POST erfolgreich. Bestehende Fotos aus der gehosteten Vorschau abgerufen und ausschließlich im lokalen Browser-Test bereitgestellt, da der lokale Server die Asset-Pfade nicht bedient; Projekt-Bildquellen unverändert. Zugriffstests und Build erfolgreich.
- 2026-11-28: Checkliste angelegt. Zugriff über Host-Allowlist (`draftAccess.ts`) statt nur DEV, damit Preview zuverlässig funktioniert.
- 2026-11-28: Ursache der sporadischen 404 in der Vorschau: gebaute Vorschau hat DEV=false; Host-Allowlist ergänzt um Entwurfs-Vorschauen `id-preview-N--`. Schutz, noindex/nofollow und Testmodus unverändert.
- 2026-11-28: Allowlist um `preview--*.lovable.app` erweitert. Gehostete Vorschau erfordert Lovable-Login und konnte nicht automatisiert geprüft werden; lokale Reload-Tests OK.
- 2026-11-28: Hero-Bild durch das echte ReinWerk-Foto ersetzt (`src/assets/gebaeudereinigung/hero_reinwerk.jpg.asset.json`, CDN). Das generierte Hero-Asset `hero.webp.asset.json` ist nicht mehr eingebunden (CDN-Objekt bewusst nicht gelöscht). Mobile: Foto jetzt als Band in voller Breite unter dem Text (`h-60`), ab `md` wie bisher rechts im Zweispalter; Ausschnitt `md:object-[58%_center]`, ab `xl` `object-[46%_center]`. „Beispielbild"-Badge im Hero entfernt, Alt-Text angepasst. Sonstige Inhalte, Formular-Testmodus, noindex/nofollow und Routing unverändert.
- 2026-11-28: Hero im Stil der Startseite neu gestaltet: Vollbild-Foto mit dunklem Verlauf, transparenter Header, weiße H1 mit „für Privat & Gewerbe" in Markenblau, Buttons „Kostenloses Angebot erhalten" (scrollt zum Testformular) und „WhatsApp schreiben" (direkter wa.me-Link, **ohne Tracking** – beim Launch Kontakt-Tracking wie auf der Startseite ergänzen). Vier Vorteile direkt im Hero; separate hellblaue Vorteilsleiste entfernt. Entwurfshinweis als Badge im Hero. Schutz, noindex/nofollow und Testmodus unverändert.
- 2026-11-28: Header verhält sich auf `/gebaeudereinigung` wie auf der Startseite (transparent-dunkel über dem Hero, weiß nach Scroll/offenem Mobilmenü) – über `hasHomeStyleHero` in `Header.tsx`, andere Seiten unverändert.
- 2026-11-28: Hero-Layout verfeinert: Textbreite Desktop 680px, H1-Zeilenhöhe 1.15, Abstände H1/Text/Buttons 32–36px, breitere CTAs mit 20px Abstand. Schutz und Testmodus unverändert.
- 2026-11-29: Sechs Leistungskarten durch drei klickbare Kategorien ersetzt: Wohnungs- & Hausreinigung, Grund- & Umzugsreinigung, Büro- & Gewerbereinigung. Karten scrollen zu neuen Detailabschnitten; deren Buttons wählen die jeweilige Leistung im gemeinsamen Testformular aus. Hinweise zu Leistungsumfang, separat vereinbarten Zusatzarbeiten und Preisfaktoren ergänzt. Formular um getrennte Postleitzahl/Ort-Felder, Fläche, optionale Häufigkeit/Wunschtermin und strukturierte Kontaktdaten überarbeitet. Keine Preise oder Garantien hinzugefügt; Entwurfsschutz, noindex/nofollow und Testmodus unverändert.
- 2026-11-29: Abschnitte „Einblicke in unsere Arbeit" und „Unverbindliche Anfrage" getauscht: Galerie jetzt direkt nach der Leistungsauswahl, das gemeinsame Testformular unmittelbar vor dem FAQ. Scroll-Ziel `#anfrage` und automatische Leistungsauswahl unverändert; Testmodus, noindex/nofollow und Entwurfsschutz unverändert.
- 2026-11-29: Leistungsbereich auf eine Auswahl mit drei Karten und genau einem dynamischen Detailpanel umgestellt; Wohnungs- & Hausreinigung ist vorausgewählt, die aktive Karte erhält einen blauen Rahmen. Desktop zweispaltig, mobil erscheint das Panel direkt unter der aktiven Karte. Grund- und Umzugsreinigung sind separat auswählbar. Redundante Detail-, Preis- sowie Privat-/Gewerbe-Abschnitte entfernt. Gemeinsames Testformular direkt unter die Leistungsauswahl verschoben; Datums- und Intervallfelder passen sich der Leistung an. Entwurfsschutz, noindex/nofollow und Testmodus unverändert.
- 2026-11-29: Galerie „Einblicke in unsere Arbeit" auf genau 4 Fotos umgestellt (Unterhalts- und Fenster-Beispielbild entfernt) und vollflächig über die gesamte Browserbreite gezogen; eckige Ecken, 2px Abstand, alle Fotos gleiche Größe. Überschrift und Untertitel bleiben im Inhaltscontainer, Klick vergrößert weiterhin in die Vollbild-Lightbox. Mobil bleibt waagerechtes Wisch-Carousel mit ca. 88vw großem Bild und angeschnittenem nächsten Bild. Desktoppfeile werden nur noch bei mehr als 4 Bildern gerendert. Entwurfsschutz, noindex/nofollow und Testmodus unverändert. Keine Veröffentlichung.
- Prüfung dieser Galerieänderung: Desktop 1280px – 4 gleich große Bilder (je 318,5×238,9px) von x=0 bis x=1280, border-radius 0px, keine horizontale Überlappung, Lightbox per Klick geöffnet und mit Escape geschlossen; Mobil 390px – erstes Bild 343px breit, nächstes Bild angeschnitten sichtbar. Fotodateien wurden im lokalen Testbrowser nicht geladen (Asset-Pfade lokal nicht bedient), daher ist der Bildinhalt visuell ungeprüft. Build und Zugriffstests erfolgreich.
- 2026-12-02: Zeile „Eigene, hochwertige Reinigungsmittel" aus der Liste im Abschnitt „Warum ReinWerk?" entfernt; die übrigen sechs Punkte, Layout, Karten, Formular, Testmodus, noindex/nofollow und Entwurfsschutz unverändert. Keine Veröffentlichung.
- 2026-12-02: Bewertungs-Platzhalter durch Carousel (3 allgemeine Google-Bewertungen, Pfeile, Wischen, Google-Profil-Link) ersetzt.
- 2026-12-02: Bewertungskarten ~25 % niedriger, Google-Button kleiner und zentriert.
- 2026-12-02: „Alle Bewertungen auf Google ansehen" auf Mobil ausgeblendet (nur Desktop sichtbar); Carousel, Pfeile, Punkte, Bewertungen, Google-Logo und Gesamtbewertung unverändert. Keine Veröffentlichung.

- 2026-12-02: „Grund- & Umzugsreinigung“ in zwei eigenständige Leistungen (Grundreinigung, Umzugsreinigung) mit eigenen Texten, Bildern und Detailbereichen aufgeteilt; vier Karten nebeneinander auf Desktop. „Angebot anfragen“ wählt jede Leistung einzeln im Testformular vor. Grundreinigungs-Bild (Küche) ist ein Beispielbild – vor Launch durch authentisches Foto ersetzen.
- 2026-12-02: Leistungskarten breiter gemacht, indem die Abschnittsbreite von `max-w-6xl` auf `max-w-[1440px]` gehoben und der Desktop-Abstand von 16px auf 12px verringert wurde; Mobil-Abstände und -Einrückung (16px) unverändert. Bildhöhe (180px), Seitenverhältnis, `object-cover` mit Ausschnitt `80% 25%`, 22px Rundung, Verlauf, Typografie, „Details ansehen →“-Plakette, Auswahllogik und Formularvorwahl sind unverändert – sie waren durch die Aufteilung nie geändert worden, nur die Kartenbreite war durch vier Spalten geschrumpft. Keine Veröffentlichung.
- Prüfung: Desktop 1440px – vier Karten je 343×180px in einer Reihe (vorher 268×180px), 1280px – je 303×180px, Vorschau 1023px – je 238,8×180px (hier begrenzt das Fenster die Breite, die Reihe nutzte sie bereits vollständig), Mobil 390px – unverändert 358×180px gestapelt. Kein Text clipping, alle Plaketten sichtbar, kein horizontaler Überlauf. Build erfolgreich.
- 2026-12-02: Detailpanel wieder auf die Breite vor der letzten Änderung gebracht: eigener, zentrierter Container `max-w-[1120px]` (entspricht der bisherigen Inhaltsbreite 1152px minus 32px Einrückung) innerhalb des weiterhin `max-w-[1440px]` breiten Kartencontainers; Desktop-Abstand zwischen Karten und Panel wieder 32px (12px Rasterabstand + 20px). Kartenbreite, -höhe (180px), Rundung, Verlauf, Typografie, „Details ansehen →“-Plakette, Auswahllogik und Formularvorwahl unverändert. Keine Veröffentlichung.
- 2026-12-02: Nur den linken Textbereich des Detailpanels „Wohnungs- & Hausreinigung“ aktualisiert: Kurzbeschreibung „Standardreinigung für Ihr Zuhause – einmalig oder regelmäßig.“, vier Hakenpunkte (Wohnzimmer, Schlafzimmer, Küche, Bad), Hinweis zu Fenster-/Heizkörper-/Küchengerätereinigung und „Den genauen Leistungsumfang halten wir im Angebot fest.“ als eigener `closingNote`-Eintrag, damit die gemeinsame Schlusszeile der übrigen drei Leistungen unverändert bleibt. Rechte Spalte „Was kostet die Reinigung?“, „Angebot anfragen“-Verhalten, Karten, Bilder, Verlauf, Typografie, Abstände, zweispaltiges Layout, Formular, Testmodus, noindex/nofollow und Entwurfsschutz unverändert. Keine Veröffentlichung.
- 2026-12-02: Nur den linken Textbereich des Detailpanels „Grundreinigung“ aktualisiert: Kurzbeschreibung zu intensiver Reinigung bei stärkeren Verschmutzungen oder längerem Leerstand, vier Hakenpunkte (Wohnzimmer, Schlafzimmer, Küche, Bad), Hinweis zu Küchengeräten, Heizkörpern, Fenstern und Polstermöbeln sowie „Den genauen Leistungsumfang halten wir im Angebot fest.“ über den bestehenden `closingNote`-Eintrag. Rechte Spalte „Was kostet die Grundreinigung?“, „Angebot anfragen“-Verhalten, Karten, Bilder, Verlauf, Typografie, Abstände, zweispaltiges Layout, Formular, Testmodus, noindex/nofollow und Entwurfsschutz unverändert. Keine Veröffentlichung.
- 2026-12-02: Button im Detailpanel des Abschnitts „Unsere Reinigungsleistungen“ von „Angebot anfragen“ auf „Preis anfragen“ umbenannt (nur Beschriftung; `goToForm`-Aufruf, Leistungsvorwahl, Scrollverhalten, rechte Spalte, Karten, andere Abschnitte, Testmodus, noindex/nofollow und Entwurfsschutz unverändert). Der separate CTA-Button „Jetzt Angebot anfragen“ außerhalb dieses Abschnitts bleibt unverändert. Keine Veröffentlichung.
- Prüfung dieser Umbenennung: Desktop 1280px und Mobil 393px – im geöffneten Detailpanel ist als einzige Button-Beschriftung „Preis anfragen“ vorhanden, „Angebot anfragen“ im Panel nicht mehr; auf der gesamten Seite bleibt genau ein „Angebot anfragen“ (der CTA-Button unten). Build erfolgreich.
- 2026-12-02: Anfrageformular reduziert: die Felder „Ort“ und „E-Mail-Adresse“ sowie das Datumsfeld („Wunschtermin (optional)“ bzw. „Bevorzugter Reinigungs- oder Übergabetermin (optional)“) entfernt; „Telefonnummer *“ in „Telefonnummer (oder E-Mail) *“ umbenannt. Das Feld bleibt Pflicht und akzeptiert eine gültige Telefonnummer **oder** E-Mail-Adresse (Prüfung `isValidPhoneOrEmail` in `src/lib/gebaeudereinigung.ts`, Test `src/lib/gebaeudereinigung.test.ts`); bei ungültiger Eingabe erscheint ein Hinweis unter dem Feld und die Anfrage wird nicht abgeschickt. Kundentyp, Leistungsauswahl samt Vorwahl, Postleitzahl, Fläche, Reinigungshäufigkeit, Name, Firmenname (Gewerbe), Nachricht, Datenschutzerklärung-Checkbox, Formulardesign, Testmodus (kein Webhook/Tracking), noindex/nofollow und Entwurfsschutz unverändert. Keine Veröffentlichung.
- 2026-12-02: Leistungskarten auf Mobil mit Toggle-Verhalten: Klick auf eine Karte öffnet deren Detailpanel, Klick auf dieselbe Karte schließt es wieder; gleichzeitig ist immer nur ein Panel geöffnet. Auf Desktop bleibt das bisherige Verhalten unverändert (eine Leistung ist stets ausgewählt, Klick wählt um, Panel schließt nie). Auswahlrahmen und `aria-expanded`/`aria-pressed` folgen nun dem tatsächlich geöffneten Panel. Karten, Texte, Bilder, Detailpanel-Inhalte, Formularvorwahl, Testmodus, noindex/nofollow und Entwurfsschutz unverändert. Keine Veröffentlichung.
- Prüfung dieser Änderung: Mobil 393px – anfangs ist „Wohnungs- & Hausreinigung“ geöffnet; Klick auf diese Karte schließt das Panel (0 Panels, Rahmen entfernt), zweiter Klick öffnet es wieder; Klick auf „Grundreinigung“ öffnet nur dieses Panel (Rahmen wechselt), erneuter Klick schließt es; Klick auf „Büro- & Gewerbereinigung“ öffnet dieses. Desktop 1280px – Klick auf „Grundreinigung“ wählt um, erneuter Klick lässt das Panel geöffnet, Klick auf „Büro- & Gewerbereinigung“ wählt um; genau ein Panel sichtbar. Build erfolgreich.
