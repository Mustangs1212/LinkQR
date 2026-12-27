# LinkQR

LinkQR ist eine schlanke, responsive Web-App zum Erstellen und Auslesen von QR-Codes. Die Benutzeroberfläche ist auf Deutsch, Englisch, Türkisch und Spanisch verfügbar.

## Funktionen

- Erstellt einen QR-Code aus einer vollständigen HTTP- oder HTTPS-Adresse.
- Zeigt eine Vorschau und bietet den Download als PNG oder SVG an.
- Ermöglicht das Kopieren und Teilen des Links. Wenn natives Teilen nicht verfügbar ist, versucht die App, den Link in die Zwischenablage zu kopieren.
- Liest QR-Codes aus PNG-, JPG-, WebP-, GIF- und BMP-Bildern direkt im Browser aus. Unterstützt werden Bilder bis zu 30 Megapixeln.
- Zeigt erkannte Weblinks an und bietet getrennte Aktionen zum Kopieren und Öffnen. Erkannte Links werden nicht automatisch geöffnet; die Öffnen-Aktion ist auf HTTP und HTTPS beschränkt.
- Enthält eine vergrößerte QR-Ansicht, einen standardmäßig aktivierten Dark Mode und einen optionalen Light Mode.

## Lokal starten

Voraussetzung ist Node.js `20.19+` oder `22.12+` sowie npm.

```sh
npm install
npm run dev
```

Vite zeigt anschließend die lokale Entwicklungsadresse im Terminal an.

## Prüfen und bauen

```sh
npm test
npm run build
npm run preview
```

`npm test` führt die Tests aus. `npm run build` erstellt die Produktionsdateien im Verzeichnis `dist/`; `npm run preview` startet einen lokalen Server für diesen Build.

## Öffentlich bereitstellen

Ja. Nach dem Build kann LinkQR als statische Website unter einer öffentlichen HTTPS-Adresse geöffnet werden. Für einen statischen Hosting-Anbieter genügt in der Regel der Inhalt von `dist/`; die konkrete Adresse stellt der Anbieter bereit.

Für eine GitHub-Pages-Projektseite unter `https://<konto>.github.io/<repository-name>/` muss Vite den Repository-Pfad als Basis verwenden. Ersetze den Beispielnamen durch den tatsächlichen Repository-Namen:

```sh
npm run build -- --base=/repository-name/
```

Anschließend muss der erzeugte Inhalt aus `dist/` über einen GitHub-Pages-Deployment-Workflow veröffentlicht werden (in den Repository-Einstellungen unter **Settings → Pages** als Quelle **GitHub Actions** wählen). In diesem Projekt ist derzeit noch kein Deployment-Workflow eingerichtet. Für eine Website, die an der Domain-Wurzel liegt, etwa `https://<konto>.github.io/`, reicht der normale Build mit `npm run build`.

Der Build-Befehl allein veröffentlicht nichts: Erst nach dem Hochladen in ein eigenes GitHub-Repository und dem Einrichten der Pages-Bereitstellung erhält die Seite eine öffentliche URL. Dieses README erstellt oder veröffentlicht kein Repository.

## Technologie

- [Vite](https://vite.dev/) für Entwicklung und Produktions-Build
- JavaScript (ES-Module) und CSS
- [`qrcode`](https://www.npmjs.com/package/qrcode) für PNG- und SVG-Erzeugung
- [`jsqr`](https://www.npmjs.com/package/jsqr) für das lokale Auslesen von QR-Bildern

## Datenschutz

Die QR-Erzeugung und das Auslesen ausgewählter Bilder erfolgen mit den gebündelten Bibliotheken im Browser. Der geprüfte Anwendungscode sendet die eingegebene Adresse und ausgewählte QR-Bilder nicht an einen QR-Dienst und speichert sie nicht dauerhaft. Beim Teilen oder Kopieren können Browser, Betriebssystem, Zwischenablage und von dir ausgewählte Dienste die Daten nach ihren eigenen Regeln verarbeiten.

Diese Aussage bezieht sich auf die Anwendung, nicht auf den späteren Hosting-Anbieter: Beim Besuch der veröffentlichten Website können technische Seitenanfragen anfallen und in Serverprotokollen erfasst werden. Hosting- und Betreiberangaben müssen anhand der tatsächlichen Konfiguration ergänzt werden.

## Vor der Veröffentlichung

Die integrierten Datenschutz-, Nutzungsbedingungen- und Impressum-Seiten sind Entwürfe mit Platzhaltern. Ergänze und prüfe insbesondere Betreiber- und Kontaktdaten, Hosting- und Protokollinformationen sowie weitere für den tatsächlichen Betrieb erforderliche Angaben, bevor die Website live geht. Die Entwürfe sind keine Rechtsberatung.
