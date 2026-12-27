# Sensodom

Stiladaptivt digitalt bedömningsformulär (PWA) för öldomare, byggt i ren HTML, CSS och JavaScript utan externa beroenden.

## Innehåll

- `index.html` – Semantisk struktur för protokollhuvud, de 8 bedömningsområdena och summerat omdöme.
- `styles.css` – Mobil-först-layout med automatiskt ljust/mörkt tema (`prefers-color-scheme`) och direkt utskriftsvy (`@media print` för A5/A4).
- `app.js` – Formulärlogik, 7-stegs punktskala, dynamisk EBC-färgskala, specialiseringar, egna intryck, autospar (`localStorage`) och ångra-stöd.
- `styles-data.json` – Strukturerade typdefinitioner (inklusive `0. Fri provning`, `1A Helles`, `4A Engelsk best bitter`, `8C Imperial porter`, `8D Imperial stout`, `9D Ljus stark belgisk ale` och `10A Lambik`).
- `manifest.json`, `sw.js`, `icon.svg` – PWA-installation och offline-stöd (använder relativa sökvägar så det fungerar direkt på GitHub Pages).

## Köra lokalt på Linux

```bash
cd sensodom
python3 -m http.server 8080
```

Öppna sedan `http://localhost:8080` i webbläsaren. (Tack vare en inbäddad reservkopia av `styles-data.json` fungerar `index.html` även om du öppnar den direkt via `file://`, men en lokal webbserver eller GitHub Pages krävs för Service Worker / PWA-installation och för att läsa in ändringar du gör direkt i `styles-data.json`.)

## Publicera på GitHub Pages

1. Lägg filerna i roten på ditt GitHub-repo `sensodom`.
2. Gå till **Settings → Pages** och välj `Deploy from a branch` (`main` / `/ (root)`).
3. Öppna `https://<användarnamn>.github.io/sensodom/` i mobilen och välj **Installera app / Lägg till på hemskärmen**.

## Tangentbordsgenvägar på dator

- **Tab / Shift+Tab**: Navigera mellan kontroller.
- **Vänster/Höger piltangent**: Flytta mellan steg i en punktskala eller på EBC-färgskalan.
- **Mellanslag / Enter**: Välj eller avmarkera aktiv punkt (klick på redan valt värde tömmer skalan).
- **Siffrorna `0`–`6`**: Sätt nivå direkt på fokuserad 7-stegsskala (`0` = Saknas, `6` = Mycket hög).
- **Backspace / Delete**: Rensa valt värde tillbaka till tomt på fokuserad skala eller EBC-ruta.

## The End
