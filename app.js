/* Sensodom – Stiladaptivt digitalt öldomarprotokoll
   Ren Vanilla JS (ES2020+), noll beroenden, autospar i localStorage, tangentbords- och utskriftsvänligt. */

(() => {
  'use strict';

  const STORAGE_KEY = 'sensodom_state_v1';
  const FALLBACK_DATA = {"meta": {"version": "0.1.0", "project": "Sensodom", "scale": {"steps": 7, "minLabel": "Saknas", "maxLabel": "Mycket hög", "ariaLabels": ["Saknas", "Mycket låg", "Låg", "Låg till medel", "Medel", "Hög", "Mycket hög"]}, "ebcScale": [{"ebc": 4, "name": "Mycket ljust halmgul", "hex": "#F8F398"}, {"ebc": 7, "name": "Halmgul", "hex": "#F3DF66"}, {"ebc": 10, "name": "Ljust gyllengul", "hex": "#ECC73C"}, {"ebc": 14, "name": "Gyllengul", "hex": "#E3AA22"}, {"ebc": 18, "name": "Ljust bärnstensfärgad", "hex": "#D88C16"}, {"ebc": 24, "name": "Bärnstensfärgad", "hex": "#C86F10"}, {"ebc": 30, "name": "Ljust kopparfärgad", "hex": "#B5550E"}, {"ebc": 38, "name": "Kopparfärgad", "hex": "#9E3E0D"}, {"ebc": 48, "name": "Mörkt koppar / rödbrun", "hex": "#852C0D"}, {"ebc": 60, "name": "Brun", "hex": "#6B1F0C"}, {"ebc": 75, "name": "Mörkbrun", "hex": "#51160B"}, {"ebc": 90, "name": "Mörkt rödsvart", "hex": "#380E08"}, {"ebc": 110, "name": "Svart med röd/brun ton", "hex": "#220806"}, {"ebc": 140, "name": "Kolsvart", "hex": "#120504"}], "baselines": {"clarity": "Grundregel: Bör vara klart/blankt. Bör inte vara jästgrumligt eller disigt (om inget annat anges).", "foam": "Grundregel: Bör ha tätt, hållbart skum anpassat till stilens kolsyrenivå.", "technical": "Grundregel: Bryggtekniska felsmaker (DMS, diacetyl, acetaldehyd, oxidation, klorfenol, lösningsmedel, metall, ljusskada, autolys, oönskad syra) = SKA INTE förekomma om inget undantag anges."}}, "styles": [{"id": "0", "code": "0", "name": "Fri provning (utan typdefinition)", "isBlank": true, "summary": "Neutralt sensoriskt protokoll utan stilkrav. Används för blindprovning, hembryggarträffar eller experimentöl.", "specs": {"og": "—", "fg": "—", "abv": "—", "ibu": "—", "ebc": "—", "ebcMin": null, "ebcMax": null}, "background": "Detta läge följer samma 8 bedömningsrubriker som tävlingsprotokollet men utan stilbundna förväntningar eller kravnivåer.", "examples": [], "comparisons": [], "sections": {"appearance": {"notes": [], "items": [{"id": "clarity", "label": "Klarhet / disighet", "req": null, "target": null, "examples": ["Blank/klar", "Lätt disig", "Köldgrumling", "Opak/grumlig"]}, {"id": "foam", "label": "Skumkrona (höjd & hållbarhet)", "req": null, "target": null, "examples": ["Tätt/krämigt", "Moussigt", "Stor krona", "Tunt/snabbt fallande"]}]}, "aroma": {"notes": [], "items": [{"id": "malt", "label": "Maltkaraktär", "req": null, "target": null, "examples": ["Brödig", "Karamell/knäck", "Choklad", "Rostad/kaffe"]}, {"id": "hops", "label": "Humlearom", "req": null, "target": null, "examples": ["Örtig/blommig", "Citrus", "Tropisk frukt", "Kådig/barr"]}, {"id": "yeast", "label": "Jäsningskaraktär (estrar & fenoler)", "req": null, "target": null, "examples": ["Fruktig/estrig", "Kryddig/nejlika", "Pepprig", "Stall/brett"]}, {"id": "other", "label": "Övrigt / tillsatser / fat", "req": null, "target": null, "examples": ["Frukt/bär", "Kryddor", "Trä/vanilj", "Rök"]}]}, "flavor": {"notes": [], "items": [{"id": "malt", "label": "Maltsmak & sötma", "req": null, "target": null, "examples": ["Brödig", "Karamell/toffé", "Choklad", "Rostad/bränd"]}, {"id": "hops", "label": "Humlesmak", "req": null, "target": null, "examples": ["Örtig/kryddig", "Citrus", "Tropisk frukt", "Gräsig"]}, {"id": "yeast", "label": "Jäsningskaraktär", "req": null, "target": null, "examples": ["Fruktestrar", "Torkad frukt", "Fenolisk", "Syrlig"]}, {"id": "finish", "label": "Avslutning / eftersmak", "req": null, "target": null, "examples": ["Torr", "Halvtorr", "Söt", "Lång eftersmak"]}]}, "bitterness": {"notes": [], "items": [{"id": "level", "label": "Upplevd beska", "req": null, "target": null, "examples": ["Mjuk", "Krispig", "Lång", "Kärv/sträv"]}]}, "alcohol": {"notes": [], "items": [{"id": "level", "label": "Upplevd alkohol", "req": null, "target": null, "examples": ["Värmande", "Ren", "Spritig", "Lösningsmedel"]}]}, "mouthfeel": {"notes": [], "items": [{"id": "body", "label": "Kropp / fyllighet", "req": null, "target": null, "examples": ["Vattnig", "Lätt", "Fyllig", "Viskös/oljig"]}, {"id": "carbonation", "label": "Kolsyrenivå", "req": null, "target": null, "examples": ["Mjuk/krämig", "Moussig", "Stickig", "Avslagen"]}, {"id": "texture", "label": "Textur & astringens", "req": null, "target": null, "examples": ["Mjuk/len", "Krispig", "Astringent/sträv", "Söt/kladdig"]}]}, "balance": {"notes": [], "items": [{"id": "harmony", "label": "Helhetsbalans & drickbarhet", "req": null, "target": null, "examples": ["Maltdominerad", "Humledominerad", "Jästdominerad", "Välbalanserad"]}]}, "technical": {"notes": ["Markera eventuella bryggtekniska markörer nedan. I fritt läge bedömer du själv om de passar ölet."], "items": [{"id": "diacetyl", "label": "Diacetyl (smör/smörkola)", "req": null, "target": null, "examples": []}, {"id": "dms", "label": "DMS (majs/kokta grönsaker)", "req": null, "target": null, "examples": []}, {"id": "oxidation", "label": "Oxidation (papp/sherry/unken)", "req": null, "target": null, "examples": ["Blöt papp", "Sherry/madeira"]}, {"id": "acetaldehyde", "label": "Acetaldehyd (gröna äpplen)", "req": null, "target": null, "examples": []}, {"id": "off_phenol", "label": "Klorfenol / medicin / plast", "req": null, "target": null, "examples": []}]}}}, {"id": "1A", "code": "1A", "name": "Helles", "isBlank": false, "summary": "Ljust, mjukt, rent och maltdominerat bayerskt lageröl med låg beska.", "specs": {"og": "1.044–1.050", "fg": "1.008–1.012", "abv": "4,5–5,2 %", "ibu": "15–24", "ebc": "7–14", "ebcMin": 7, "ebcMax": 14}, "background": "De första ljusa lagerölen i Bayern bryggdes på 1890-talet. Färgen inspirerades av böhmisk pilsner, men karaktären står närmare traditionell mörk lager med tydlig maltbetoning och mycket diskret humleprofil. Bör dekoktionsmäskas, jäsas kallt och lagras länge.", "examples": ["Berger Vollbier Hell (5,1 %)", "Stierberger Export Hell (5,0 %)"], "comparisons": [{"vs": "1B. Export", "text": "Helles är mjukare, något lägre i alkohol (4,5–5,2 % mot 5,0–6,3 %) och tydligt maltdominerad, medan Export ska vara torrare, krispigare och mer balanserad mellan malt och humle."}, {"vs": "1G/1H. Pilsner", "text": "Helles har mycket diskret humleprofil och låg beska (IBU 15–24 mot 25–40); fokus ligger på ren, mjuk maltighet snarare än humle."}], "sections": {"appearance": {"notes": ["Notis (2020-text): Krav på klarhet och skumkrona saknas explicit i 2020 års text. Grundregeln gäller (bör vara blank/klar med stabilt vitt skum)."], "items": [{"id": "clarity", "label": "Klarhet (grundregel: blank/klar)", "req": "BÖR", "target": [4, 6], "examples": ["Blank/kristallklar", "Lätt disig"]}, {"id": "foam", "label": "Skumkrona (grundregel: tätt vitt skum)", "req": "BÖR", "target": [3, 5], "examples": ["Tätt vitt skum", "Stabilt"]}]}, "aroma": {"notes": [], "items": [{"id": "malt", "label": "Gräddig eller brödig malt", "req": "SKA", "target": [3, 4], "examples": ["Gräddig", "Brödig", "Ljus pilsnermalt"]}, {"id": "hops", "label": "Centraleuropeisk ädelhumle", "req": "FÅR", "target": [0, 2], "examples": ["Blommig", "Örtig", "Kryddig"]}, {"id": "caramel", "label": "Karamellarom", "req": "SKA INTE", "target": [0, 0], "examples": []}]}, "flavor": {"notes": [], "items": [{"id": "malt", "label": "Gräddig eller brödig malt", "req": "SKA", "target": [3, 4], "examples": ["Gräddig", "Brödig", "Mjuk maltighet"]}, {"id": "hops", "label": "Centraleuropeisk humlesmak", "req": "FÅR", "target": [0, 2], "examples": ["Örtig", "Blommig"]}, {"id": "caramel", "label": "Karamellsmak", "req": "SKA INTE", "target": [0, 0], "examples": []}]}, "bitterness": {"notes": ["Notis (2020-text): Kortbeskrivningen anger 'låg beska', medan smaktexten anger att efterbeska på låg nivå 'får finnas'."], "items": [{"id": "level", "label": "Efterbeska / humlebeska", "req": "FÅR", "target": [1, 2], "examples": ["Mjuk", "Ren", "Kärv"]}]}, "alcohol": {"notes": ["Notis (2020-text): Upplevd alkohol nämns inte i 2020 års text. Bör inte vara märkbar i denna styrka."], "items": [{"id": "level", "label": "Märkbar alkoholton", "req": "SKA INTE", "target": [0, 0], "examples": ["Värmande", "Spritig"]}]}, "mouthfeel": {"notes": [], "items": [{"id": "body", "label": "Kropp (medel)", "req": "SKA", "target": [3, 4], "examples": ["Mjuk maltighet"]}, {"id": "carbonation", "label": "Kolsyra (låg till medel)", "req": "SKA", "target": [2, 4], "examples": ["Mjuk", "Stickig"]}]}, "balance": {"notes": [], "items": [{"id": "malt_dom", "label": "Maltdominerad, mjuk och ren helhet", "req": "SKA", "target": [4, 6], "examples": ["Rent helhetsintryck", "Låg beska i bakgrunden"]}]}, "technical": {"notes": ["Utöver generell grundregel för felsmaker är ren kalljäsning utan jäsningsbiprodukter helt central för Helles."], "items": [{"id": "esters", "label": "Fruktestrar", "req": "SKA INTE", "target": [0, 0], "examples": ["Päron", "Äpple", "Banan"]}, {"id": "dms", "label": "DMS (majs/kokta grönsaker)", "req": "SKA INTE", "target": [0, 0], "examples": []}, {"id": "diacetyl", "label": "Diacetyl (smör/smörkola)", "req": "SKA INTE", "target": [0, 0], "examples": []}]}}}, {"id": "4A", "code": "4A", "name": "Engelsk best bitter", "isBlank": false, "summary": "Komplext maltig brittisk ale med balanserande engelsk humle. Inte så besk som namnet antyder.", "specs": {"og": "1.040–1.046", "fg": "1.006–1.012", "abv": "3,7–4,8 %", "ibu": "20–40", "ebc": "25–35", "ebcMin": 25, "ebcMax": 35}, "background": "En Best Bitter definieras främst av sin komplexa maltighet i samspel med brittisk humle. Ofta till sin fördel färsk, gärna som Real Ale med låg kolsyra och källarsval servering.", "examples": ["Fuller's London Pride (4,7 %)", "Adnams Southwold Bitter (4,1 %)", "Goose Island Honkers Ale (4,2 %)"], "comparisons": [{"vs": "3F. English ordinary bitter", "text": "Best bitter är något starkare (3,7–4,8 % mot 3,4–4,0 %) och präglas av komplex maltighet (fudge, toffé, knäck) i balans med humlen, medan Ordinary bitter har mer framträdande humle och lättare maltstöd."}, {"vs": "4B. English strong bitter (ESB)", "text": "Best bitter har lägre alkoholhalt (ESB: 5,5–7,2 %), lättare kropp och något mer återhållen maltighet och fruktighet."}], "sections": {"appearance": {"notes": ["Notis (2020-text): Klarhet och skumkrona saknas explicit i 2020 års text. Grundregeln gäller (lätt köldgrumling är vanligtvis acceptabelt)."], "items": [{"id": "clarity", "label": "Klarhet (grundregel: klar/blank)", "req": "BÖR", "target": [4, 6], "examples": ["Blank", "Lätt köldgrumling"]}, {"id": "foam", "label": "Skumkrona (anpassad till låg CO2)", "req": "BÖR", "target": [2, 4], "examples": ["Tätt/krämigt", "Låg krona"]}]}, "aroma": {"notes": [], "items": [{"id": "hops", "label": "Engelsk humlearom (blommig, örtkryddig)", "req": "SKA", "target": [3, 4], "examples": ["Blommig", "Örtkryddig", "Jordig"]}, {"id": "malt", "label": "Komplex maltarom", "req": "SKA", "target": [3, 4], "examples": ["Fudge", "Toffé", "Knäck", "Karamell"]}, {"id": "esters", "label": "Fruktestrar", "req": "FÅR", "target": [0, 4], "examples": ["Plommon", "Mörka bär", "Torkad frukt", "Äpple/päron"]}]}, "flavor": {"notes": [], "items": [{"id": "hops", "label": "Humlesmak (gräsig, örtig, kryddig)", "req": "SKA", "target": [4, 5], "examples": ["Gräsig", "Örtig", "Kryddig"]}, {"id": "malt", "label": "Karamellig & knäckig maltsmak", "req": "SKA", "target": [3, 4], "examples": ["Fudge", "Toffé", "Knäck", "Karamell"]}, {"id": "fruit", "label": "Fruktighet", "req": "BÖR", "target": [2, 4], "examples": ["Mörka bär", "Plommon", "Marmelad/apelsin"]}, {"id": "citrus", "label": "Citrus / pomerans", "req": "FÅR", "target": [0, 2], "examples": ["Pomerans", "Apelsinskal"]}, {"id": "soapy", "label": "Mjuk tvålighet", "req": "FÅR", "target": [0, 1], "examples": []}]}, "bitterness": {"notes": [], "items": [{"id": "level", "label": "Balanserande beska (medel)", "req": "SKA", "target": [3, 4], "examples": ["Mjuk", "Balanserande", "Kärv"]}]}, "alcohol": {"notes": ["Notis (2020-text): Nämns inte i underklassen; huvudklass 4 anger samverkan utan dominans."], "items": [{"id": "level", "label": "Upplevd alkohol", "req": "BÖR INTE", "target": [0, 1], "examples": ["Värmande", "Spritig"]}]}, "mouthfeel": {"notes": [], "items": [{"id": "body", "label": "Kropp (medel)", "req": "SKA", "target": [3, 4], "examples": ["Mjuk", "Fyllig"]}, {"id": "carbonation", "label": "Kolsyra (låg)", "req": "SKA", "target": [1, 2], "examples": ["Mjuk/pub-känsla", "För stickig"]}]}, "balance": {"notes": [], "items": [{"id": "harmony", "label": "Samspel mellan komplex malt och engelsk humle", "req": "SKA", "target": [4, 6], "examples": ["Malt & humle i balans", "Inte överbesk"]}]}, "technical": {"notes": ["Undantag från grundregeln: Mycket låg diacetyl tillåts i smaken. Fenoler/kryddiga jästtoner är otillåtna (ärvt från huvudklass 4)."], "items": [{"id": "diacetyl", "label": "Diacetyl i smak (undantag: mycket låg)", "req": "FÅR", "target": [0, 1], "examples": ["Lätt smörkola"]}, {"id": "phenols", "label": "Fenoler / kryddiga jästtoner", "req": "SKA INTE", "target": [0, 0], "examples": ["Nejlika", "Peppar", "Plast/medicin"]}]}}}, {"id": "8C", "code": "8C", "name": "Imperial porter", "isBlank": false, "summary": "Kraftig, fyllig, maltigt söt och alkoholvärmande mörk porter (oftast underjäst) utan brända toner.", "specs": {"og": "≥ 1.064", "fg": "1.015–1.030", "abv": "≥ 6,3 %", "ibu": "35–65", "ebc": "60–100", "ebcMin": 60, "ebcMax": 100}, "background": "Oftast underjäst (baltisk porter-tradition runt Östersjön), men överjästa varianter förekommer. Utvecklas ofta positivt med lagring. Obs: Saknar kortfattad karaktärsbeskrivning i 2020 års dokument.", "examples": ["Aldaris Porteris (6,8 %)", "Black Boss Porter (9,4 %)", "Ceres Royal Stout (7,7 %)"], "comparisons": [{"vs": "8D. Imperial stout", "text": "Imperial porter får inte vara kolsvart och ska sakna brända och syrliga toner. Den har lägre beska (IBU 35–65 mot 50–90), mjukare karamell-/lakritsprofil och är oftast underjäst."}, {"vs": "7D. Porter", "text": "Betydligt starkare (ABV ≥ 6,3 % mot 5,0–6,2 %) med tydlig till kraftig alkoholton och starkvinsinslag i aromen."}], "sections": {"appearance": {"notes": ["Tydlig gräns mot Imperial stout: färgen får inte vara kolsvart."], "items": [{"id": "not_black", "label": "Kolsvart nyans", "req": "SKA INTE", "target": [0, 0], "examples": []}, {"id": "foam", "label": "Tjockt skum", "req": "SKA", "target": [4, 6], "examples": ["Tjockt/tätt", "Beige/brunt skum"]}]}, "aroma": {"notes": [], "items": [{"id": "malt", "label": "Maltig doft (karamell, kola, nötter, lakrits)", "req": "SKA", "target": [4, 6], "examples": ["Karamell", "Bränt socker", "Kola", "Nötter", "Lakrits"]}, {"id": "esters", "label": "Fruktestrar", "req": "SKA", "target": [3, 5], "examples": ["Torkad frukt", "Plommon", "Russin"]}, {"id": "burnt", "label": "Brända eller syrliga toner", "req": "SKA INTE", "target": [0, 0], "examples": ["Bränd malt", "Rostad syrlighet"]}, {"id": "hops", "label": "Humlearom", "req": "SKA INTE", "target": [0, 0], "examples": []}]}, "flavor": {"notes": [], "items": [{"id": "malt", "label": "Fyllig sötma med malt & karamell", "req": "SKA", "target": [4, 6], "examples": ["Karamell", "Fyllig maltsötma"]}, {"id": "dried_fruit", "label": "Torkad frukt, sirap & lakrits", "req": "BÖR", "target": [3, 5], "examples": ["Torkad frukt", "Sirap", "Lakrits"]}, {"id": "coffee_choc", "label": "Milda toner av kaffe & choklad", "req": "FÅR", "target": [0, 2], "examples": ["Mild kaffe", "Mjölkchoklad"]}, {"id": "hops", "label": "Smakhumle", "req": "FÅR", "target": [0, 3], "examples": []}, {"id": "burnt", "label": "Brända toner", "req": "SKA INTE", "target": [0, 0], "examples": []}]}, "bitterness": {"notes": [], "items": [{"id": "level", "label": "Balanserad beska", "req": "SKA", "target": [3, 4], "examples": ["Mjuk", "Balanserande"]}]}, "alcohol": {"notes": [], "items": [{"id": "aroma_alc", "label": "Alkoholton i arom (ofta starkvinsinslag)", "req": "SKA", "target": [4, 5], "examples": ["Starkvin/portvin", "Sherry"]}, {"id": "flavor_alc", "label": "Värmande alkohol i smak", "req": "BÖR", "target": [3, 5], "examples": ["Värmande", "Spritig/skarp"]}]}, "mouthfeel": {"notes": ["Notis (2020-text): Kolsyrenivå saknas helt i 2020 års typdefinition."], "items": [{"id": "body", "label": "Stor och fyllig kropp", "req": "SKA", "target": [5, 6], "examples": ["Fyllig", "Len/mjuk"]}, {"id": "carbonation", "label": "Kolsyrenivå (ej angiven i 2020-text)", "req": null, "target": null, "examples": ["Låg", "Medel", "Mjuk"]}]}, "balance": {"notes": [], "items": [{"id": "harmony", "label": "Fyllig sötma balanserad av beska och värmande alkohol", "req": "SKA", "target": [4, 6], "examples": ["Ej bränd", "Harmonisk"]}]}, "technical": {"notes": ["Notis (konflikt/troligt fel i 2020-text): 2020 års definition anger 'DMS från märkbar till tydlig' i aromen – bör granskas och troligen revideras."], "items": [{"id": "diacetyl", "label": "Diacetyl i smak (ingen till lite)", "req": "FÅR", "target": [0, 2], "examples": []}, {"id": "dms", "label": "DMS i arom (2020-text anger märkbar–tydlig!)", "req": "FÅR", "target": [0, 3], "examples": ["Majs", "Kokta grönsaker"]}]}}}, {"id": "8D", "code": "8D", "name": "Imperial stout", "isBlank": false, "summary": "Mycket kraftig, mörk, rostad och komplex stout med kaffe, bitter choklad, fruktestrar och tydlig beska.", "specs": {"og": "≥ 1.070", "fg": "1.014–1.028", "abv": "≥ 7,0 %", "ibu": "50–90", "ebc": "≥ 90", "ebcMin": 90, "ebcMax": 140}, "background": "Utvecklas ofta positivt med lagring, där fruktestrarna övergår allt mer mot konserverade körsbär och vinösa toner. Obs: Saknar kortfattad karaktärsbeskrivning och tydlig alkoholspecifikation i 2020 års text.", "examples": ["Samuel Smith Imperial Stout (7,0 %)", "Slottskällans Imperial Stout (9,0 %)", "Brooklyn Black Chocolate Stout (8,7 %)"], "comparisons": [{"vs": "8C. Imperial porter", "text": "Imperial stout är mörkare (ofta svart), har tydligt rostade och brända toner (kaffe, krut, bitter choklad), högre beska (IBU 50–90 mot 35–65) och tillåter både humlearom och högre rostad syrlighet."}, {"vs": "8A. Foreign stout", "text": "Imperial stout är generellt starkare (ABV ≥ 7,0 % med större kropp), rikare på choklad och vinösa fruktestrar, medan Foreign stout ska vara torrare och aldrig söt och chokladig."}], "sections": {"appearance": {"notes": ["Undantag från grundregeln: Liten skumkrona är okej på grund av hög alkoholhalt."], "items": [{"id": "foam", "label": "Skumkrona (liten skumkrona tillåten)", "req": "FÅR", "target": [1, 5], "examples": ["Liten krona", "Tätt brunt skum"]}]}, "aroma": {"notes": [], "items": [{"id": "roast", "label": "Rostade kaffelika toner & choklad", "req": "SKA", "target": [4, 6], "examples": ["Kaffe", "Mörk choklad", "Rostad malt"]}, {"id": "hops", "label": "Humlearom", "req": "FÅR", "target": [0, 4], "examples": ["Örtig/brittisk", "Citrus/amerikansk"]}, {"id": "fruit", "label": "Vinösa, fruktiga toner", "req": "BÖR", "target": [3, 5], "examples": ["Konserverade körsbär", "Plommon", "Vinös"]}]}, "flavor": {"notes": [], "items": [{"id": "roast", "label": "Rostad malt (bränd & chokladig)", "req": "SKA", "target": [4, 6], "examples": ["Kaffe/cappuccino", "Lakrits", "Krut", "Bitter choklad"]}, {"id": "roast_acid", "label": "Rostad syrlighet (måttlig, ej dominerande)", "req": "BÖR", "target": [1, 3], "examples": ["Måttlig rostad syra", "För skarp/sur"]}, {"id": "hops", "label": "Humlesmak (låg till tydlig)", "req": "FÅR", "target": [2, 4], "examples": []}, {"id": "esters", "label": "Fruktestrar (lagrat: konserverade körsbär)", "req": "BÖR", "target": [3, 5], "examples": ["Konserverade körsbär", "Torkad frukt", "Mörka bär"]}]}, "bitterness": {"notes": [], "items": [{"id": "level", "label": "Beska (måttlig till mycket hög i mörkare varianter)", "req": "SKA", "target": [4, 6], "examples": ["Balanserad", "Bestämd humling", "Kärv"]}]}, "alcohol": {"notes": ["Notis (2020-text): Upplevd alkohol beskrivs inte i 2020 års text trots ABV ≥ 7,0 %."], "items": [{"id": "level", "label": "Upplevd alkohol (ej angiven i 2020-text)", "req": null, "target": null, "examples": ["Värmande", "Spritig"]}]}, "mouthfeel": {"notes": ["Undantag: Låg koldioxidhalt är okej."], "items": [{"id": "body", "label": "Stor kropp", "req": "SKA", "target": [5, 6], "examples": ["Fyllig", "Viskös/oljig"]}, {"id": "carbonation", "label": "Kolsyra (låg halt okej)", "req": "FÅR", "target": [1, 4], "examples": ["Låg", "Mjuk"]}]}, "balance": {"notes": [], "items": [{"id": "harmony", "label": "Rostad/chokladig fyllighet i balans med bestämd humling", "req": "SKA", "target": [4, 6], "examples": ["Syrlighet/bitterhet ej dominerande"]}]}, "technical": {"notes": ["Undantag: Ingen eller endast lite diacetyl tillåts."], "items": [{"id": "diacetyl", "label": "Diacetyl (ingen till lite)", "req": "FÅR", "target": [0, 2], "examples": []}]}}}, {"id": "9D", "code": "9D", "name": "Ljus stark belgisk ale", "isBlank": false, "summary": "Ljus, stark, lätt fenolisk belgisk ale med kraftigt skum som ANTINGEN är lätt och torr ELLER tung och söt.", "specs": {"og": "≥ 1.067", "fg": "1.006–1.016", "abv": "7,0–13,0 %", "ibu": "20–45", "ebc": "7–30", "ebcMin": 7, "ebcMax": 30}, "tracks": [{"id": "A", "label": "Spår A: Lätt & torr (t.ex. Duvel)"}, {"id": "B", "label": "Spår B: Tung & söt (t.ex. Kasteelbier Blonde)"}], "background": "En bred grupp som omfattar både torra, lätta och tunga, söta ljusa starka belgare. Skiljer sig från Tripel genom färre smakkomponenter och att den får vara söt.", "examples": ["Duvel", "Delirium Tremens", "Kasteelbier Blonde", "Brigand", "Judas", "Kwak"], "comparisons": [{"vs": "9C. Tripel", "text": "Ljus stark belgisk ale har en enklare smakbild med färre komponenter än Tripel, och tillåts vara söt (Spår B) samt ha lätt spritighet och låg nivå lösningsmedel – vilket aldrig är tillåtet i Tripel."}, {"vs": "9B. Blonde", "text": "Betydligt starkare (7,0–13,0 % mot 5,5–7,0 %) och mer utpräglad i både estrar och alkoholkaraktär."}], "sections": {"appearance": {"notes": ["Köldgrumling är tillåten."], "items": [{"id": "foam", "label": "Kraftigt skum", "req": "SKA", "target": [5, 6], "examples": ["Kraftigt", "Moussigt"]}, {"id": "clarity", "label": "Köldgrumling", "req": "FÅR", "target": [0, 3], "examples": ["Blank", "Köldgrumling"]}]}, "aroma": {"notes": [], "items": [{"id": "phenols", "label": "Fenoler (låg till medelhög)", "req": "SKA", "target": [2, 4], "examples": ["Pepprig", "Kryddig", "Nejlika"]}, {"id": "esters", "label": "Fruktigt estrig", "req": "BÖR", "target": [3, 5], "examples": ["Banan", "Äpple", "Päron", "Persika", "Tropisk frukt", "Smågodis"]}, {"id": "hops", "label": "Humledoft (låg)", "req": "FÅR", "target": [0, 2], "examples": ["Blommig", "Kryddig"]}]}, "flavor": {"notes": [], "items": [{"id": "esters_phenols", "label": "Tydliga (ej överväldigande) estrar & fenoler", "req": "SKA", "target": [4, 5], "examples": ["Fruktestrar", "Kryddiga fenoler"]}, {"id": "hops", "label": "Humlesmak (låg)", "req": "FÅR", "target": [0, 2], "examples": []}, {"id": "sweetness_A", "label": "Restsötma (Spår A: ska vara torr)", "req": "BÖR INTE", "target": [0, 1], "track": "A", "examples": ["Torr avslutning"]}, {"id": "sweetness_B", "label": "Maltig restsötma (Spår B: söt variant)", "req": "SKA", "target": [3, 5], "track": "B", "examples": ["Tydlig restsötma"]}]}, "bitterness": {"notes": [], "items": [{"id": "level", "label": "Beska (låg till medelhög)", "req": "SKA", "target": [2, 4], "examples": ["Mjuk", "Torr"]}]}, "alcohol": {"notes": [], "items": [{"id": "aroma_alc", "label": "Tydlig alkoholton i arom", "req": "FÅR", "target": [0, 4], "examples": []}, {"id": "flavor_alc", "label": "Viss sötma & spritighet (särskilt i starkare ex.)", "req": "FÅR", "target": [0, 4], "examples": ["Värmande", "Lätt spritig", "Alkoholsötma"]}]}, "mouthfeel": {"notes": ["Notis (2020-text): Kortbeskrivningen anger 'tung och söt' för ena spåret, medan munkänslan bara anger 'lätt till medium kropp'."], "items": [{"id": "carbonation", "label": "Kraftig kolsyra", "req": "BÖR", "target": [5, 6], "examples": ["Moussig", "Livlig"]}, {"id": "body_A", "label": "Lätt kropp (Spår A)", "req": "SKA", "target": [1, 2], "track": "A", "examples": ["Lättdrucken", "Torr"]}, {"id": "body_B", "label": "Medel till fyllig kropp (Spår B)", "req": "SKA", "target": [4, 5], "track": "B", "examples": ["Tung/fyllig"]}]}, "balance": {"notes": ["Välj Spår A eller Spår B överst (eller nedan) för att bedöma ölet konsekvent utifrån dess inriktning."], "items": [{"id": "harmony", "label": "Konsekvent profil (lätt & torr ELLER tung & söt)", "req": "SKA", "target": [4, 6], "examples": ["Enklare smakbild än Tripel"]}]}, "technical": {"notes": ["Undantag från grundregeln: Låga nivåer av lösningsmedel tillåts. Övriga felsmaker (diacetyl/DMS) nämns inte i 2020-texten och följer grundregeln."], "items": [{"id": "solvent", "label": "Toner av lösningsmedel (undantag: låg nivå)", "req": "FÅR", "target": [0, 2], "examples": ["Lätt aceton/estrig alkohol"]}]}}}, {"id": "10A", "code": "10A", "name": "Lambik", "isBlank": false, "summary": "Spontanjäst (eller blandjäst), syrligt, torrt och komplext öl med stalltoner, utan färsk humlekaraktär.", "specs": {"og": "1.040–1.056", "fg": "1.000–1.008", "abv": "4,0–6,5 %", "ibu": "Ej tillämpbart (oxiderad humle)", "ebc": "8–25", "ebcMin": 8, "ebcMax": 25}, "tracks": [{"id": "ung", "label": "Variant: Ung lambik (friskt syrlig, äppelcider/rabarber)"}, {"id": "lagrad", "label": "Variant: Lagrad lambik (vinös, moget fruktig)"}], "background": "Bryggs på kornmalt och 30–40 % omältat vete samt långtidsoxiderad humle som tappat sin bitterhet. Jäses i ett eller flera år med Saccharomyces, Brettanomyces och mjölksyrabakterier.", "examples": ["Cantillon Grand Cru Bruocsella"], "comparisons": [{"vs": "10B. Gueze", "text": "Gueze är en blandning av ung och lagrad lambik som flaskjästs till kraftig kolsyra och moussigt vitt skum ('ölets champagne'), medan lambik har mycket låg till medel kolsyra."}, {"vs": "10E. Berliner weisse", "text": "Lambik har tydliga stall-, kompost- och trätoner samt högre alkohol (4,0–6,5 % mot 2,5–3,8 %), medan Berliner weisse domineras av ren mjölksyra och mycket hög kolsyra."}], "sections": {"appearance": {"notes": ["Överrider grundregeln för klarhet: ofta disig.", "Notis (2020-text): Skumkrona nämns inte (stilla/lågt kolsyrad lambik har ofta mycket litet skum)."], "items": [{"id": "haze", "label": "Disighet (ofta disig)", "req": "FÅR", "target": [0, 5], "examples": ["Disig", "Klar"]}, {"id": "foam", "label": "Skumkrona (ej angiven i 2020-text)", "req": "FÅR", "target": [0, 3], "examples": ["Litet/obefintligt skum", "Lätt skumring"]}]}, "aroma": {"notes": [], "items": [{"id": "sour_barnyard", "label": "Friskt syrlig med stall & kompost", "req": "SKA", "target": [4, 5], "examples": ["Stall", "Kompost", "Frisk mjölksyra"]}, {"id": "nuances", "label": "Komplexa nyanser", "req": "FÅR", "target": [0, 4], "examples": ["Grapefrukt", "Rabarber", "Moget äpple", "Trä", "Jord", "Getost"]}, {"id": "aged_aroma", "label": "Vinös & moget fruktig (vid lagring)", "req": "BÖR", "target": [3, 5], "track": "lagrad", "examples": ["Vinös", "Moget fruktig"]}, {"id": "sharp_sour", "label": "Stickigt sur arom", "req": "BÖR INTE", "target": [0, 1], "examples": ["Vinägerstick"]}, {"id": "fresh_hops", "label": "Doft av färsk humle", "req": "SKA INTE", "target": [0, 0], "examples": []}]}, "flavor": {"notes": [], "items": [{"id": "sour_barnyard", "label": "Torr och syrlig med stalltoner", "req": "SKA", "target": [4, 5], "examples": ["Torr syra", "Stalltoner"]}, {"id": "young_flavor", "label": "Äppelcider, grapefrukt eller rabarber (ung)", "req": "BÖR", "target": [3, 5], "track": "ung", "examples": ["Äppelcider", "Grapefrukt", "Rabarber"]}, {"id": "aged_flavor", "label": "Vinös och moget fruktig (lagrad)", "req": "BÖR", "target": [3, 5], "track": "lagrad", "examples": ["Vinös", "Moget fruktig"]}, {"id": "woody", "label": "Träiga toner (från oxiderad humle/fat)", "req": "FÅR", "target": [0, 3], "examples": ["Ek/trä", "Lätt strävhet"]}]}, "bitterness": {"notes": ["IBU är ej tillämpbart (oxiderad humle). Träiga toner + syra kan dock upplevas som en lätt beska."], "items": [{"id": "conv_bitterness", "label": "Konventionell humlebeska (obetydlig)", "req": "SKA", "target": [0, 1], "examples": ["Obetydlig", "Träig känsla ihop med syra"]}]}, "alcohol": {"notes": ["Notis (2020-text): Upplevd alkohol nämns inte i 2020 års text."], "items": [{"id": "level", "label": "Spritig / framträdande alkohol", "req": "BÖR INTE", "target": [0, 1], "examples": []}]}, "mouthfeel": {"notes": ["Notis (2020-text): Kropp nämns inte uttryckligen (vanligen lätt till medel)."], "items": [{"id": "dry_sour", "label": "Syrlig och torr munkänsla", "req": "SKA", "target": [4, 6], "examples": ["Torr", "Friskt syrlig"]}, {"id": "carbonation", "label": "Kolsyra (mycket låg till medel)", "req": "SKA", "target": [1, 4], "examples": ["Stilla/mycket låg", "Låg till medel"]}]}, "balance": {"notes": [], "items": [{"id": "harmony", "label": "Komplex balans mellan syra, stalltoner och torrhet", "req": "SKA", "target": [4, 6], "examples": ["Inte vinägerhård"]}]}, "technical": {"notes": ["Överrider grundregeln: mjölksyra och Brettanomyces/stall är obligatoriska; förnimbar ättiksyra tillåts. Diacetyl är fortsatt förbjudet."], "items": [{"id": "acetic", "label": "Ättiksyra (förnimbar nivå tillåten)", "req": "FÅR", "target": [0, 2], "examples": ["Förnimbar ättika"]}, {"id": "harsh_vinegar", "label": "Vinägeraktigt hård/stickig syra", "req": "BÖR INTE", "target": [0, 1], "examples": []}, {"id": "diacetyl", "label": "Diacetyl / smörkola", "req": "SKA INTE", "target": [0, 0], "examples": []}]}}}]};

  const SECTION_DEFS = [
    { key: 'appearance', num: 1, title: 'Färg & Utseende', specField: 'ebc', specPrefix: 'Riktvärde EBC' },
    { key: 'aroma', num: 2, title: 'Arom (Bouquet)', specField: null },
    { key: 'flavor', num: 3, title: 'Smak & Eftersmak', specField: null },
    { key: 'bitterness', num: 4, title: 'Beska', specField: 'ibu', specPrefix: 'Riktvärde IBU' },
    { key: 'alcohol', num: 5, title: 'Alkohol', specField: 'alc_og', specPrefix: 'Riktvärde' },
    { key: 'mouthfeel', num: 6, title: 'Munkänsla & Kolsyra', specField: 'fg', specPrefix: 'Riktvärde FG' },
    { key: 'balance', num: 7, title: 'Balans & Helhetsintryck', specField: null },
    { key: 'technical', num: 8, title: 'Teknisk kvalitet & Stilgränser', specField: null }
  ];

  const RATING_CATEGORIES = [
    { id: 'excellent', name: 'Excellent', rangeText: '44–50 p', min: 44, max: 50, blankName: 'Exceptionell' },
    { id: 'very_good', name: 'Mycket bra', rangeText: '35–43 p', min: 35, max: 43, blankName: 'Mycket bra' },
    { id: 'good', name: 'Bra', rangeText: '28–34 p', min: 28, max: 34, blankName: 'Bra' },
    { id: 'not_to_style', name: 'Ej typriktigt', rangeText: '20–27 p', min: 20, max: 27, blankName: 'Mindre bra' },
    { id: 'problematic', name: 'Problematiskt', rangeText: '0–19 p', min: 0, max: 19, blankName: 'Problematiskt' }
  ];

  let catalog = null;
  let state = null;
  let undoSnapshot = null;
  let undoTimer = null;

  function todayISO() {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function createEmptySection() {
    return {
      verdict: null, // 'pass' | 'fail' | null
      comment: '',
      items: {},    // itemId -> { level: null | 0..6, specs: [{ name, level }] }
      custom: []     // [{ id, name, valence: 'good'|'neutral'|'bad', level: null | 0..6 }]
    };
  }

  function createEmptySheet() {
    const sections = {};
    for (const sec of SECTION_DEFS) {
      sections[sec.key] = createEmptySection();
    }
    return {
      track: null,
      ebc: null,
      ebcDeviation: null, // 'light' | 'dark' | null
      sections,
      overallCategory: null,
      score: '',
      overallComment: ''
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          parsed.styleId = parsed.styleId || '4A';
          parsed.meta = parsed.meta || { brewId: '', competition: '', date: todayISO(), judge: '' };
          parsed.sheets = parsed.sheets || {};
          return parsed;
        }
      }
    } catch (err) {
      console.warn('Kunde inte läsa localStorage:', err);
    }
    return {
      styleId: '4A',
      meta: {
        brewId: '',
        competition: '',
        date: todayISO(),
        judge: ''
      },
      sheets: {}
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const el = document.getElementById('save-status');
      if (el) {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const min = String(now.getMinutes()).padStart(2, '0');
        el.textContent = `Sparat lokalt (${hh}:${min})`;
      }
    } catch (err) {
      console.warn('Kunde inte spara till localStorage:', err);
    }
  }

  function getActiveStyle() {
    return catalog.styles.find((s) => s.id === state.styleId) || catalog.styles[0];
  }

  function getActiveSheet() {
    const style = getActiveStyle();
    if (!state.sheets[style.id]) {
      state.sheets[style.id] = createEmptySheet();
    }
    const sheet = state.sheets[style.id];
    for (const sec of SECTION_DEFS) {
      if (!sheet.sections[sec.key]) {
        sheet.sections[sec.key] = createEmptySection();
      }
    }
    return sheet;
  }

  function ensureItemEntry(sheet, sectionKey, itemId) {
    const sec = sheet.sections[sectionKey];
    if (!sec.items[itemId]) {
      sec.items[itemId] = { level: null, specs: [] };
    }
    return sec.items[itemId];
  }

  // Utvärdera en vald nivå (0..6) mot typdefinitionens krav och målintervall
  function evaluateItem(item, level) {
    if (level === null || level === undefined || !item.req) return null;
    const req = item.req;
    const target = item.target;

    if (req === 'SKA INTE') {
      return level === 0
        ? { status: 'ok', text: '✓ Ej funnen' }
        : { status: 'bad', text: '✕ Stilbrott' };
    }

    if (req === 'BÖR INTE') {
      if (level === 0) return { status: 'ok', text: '✓ Ej funnen' };
      if (target && level <= target[1]) return { status: 'warn', text: '⚠ Låg (ej önskvärt)' };
      return { status: 'warn', text: '⚠ Tydlig (ej önskvärt)' };
    }

    if (req === 'SKA') {
      if (target && level >= target[0] && level <= target[1]) {
        return { status: 'ok', text: '✓ I mål' };
      }
      if (level === 0 && (!target || target[0] > 0)) {
        return { status: 'bad', text: '✕ Saknas (SKA)' };
      }
      if (target) {
        return {
          status: 'warn',
          text: level < target[0] ? '⚠ Under mål' : '⚠ Över mål'
        };
      }
      return { status: 'ok', text: '✓ Markerad' };
    }

    if (req === 'BÖR') {
      if (target && level >= target[0] && level <= target[1]) {
        return { status: 'ok', text: '✓ I mål' };
      }
      if (target) {
        return {
          status: 'warn',
          text: level < target[0] ? '⚠ Under mål (BÖR)' : '⚠ Över mål (BÖR)'
        };
      }
      return null;
    }

    if (req === 'FÅR') {
      if (target && level >= target[0] && level <= target[1]) {
        return { status: 'ok', text: '✓ Tillåten nivå' };
      }
      if (target && level > target[1]) {
        return { status: 'warn', text: '⚠ Över tillåten nivå' };
      }
      return null;
    }

    return null;
  }

  function reqBadgeClass(req) {
    if (!req) return '';
    const map = {
      'SKA': 'req-SKA',
      'BÖR': 'req-BOR',
      'FÅR': 'req-FAR',
      'BÖR INTE': 'req-BOR_INTE',
      'SKA INTE': 'req-SKA_INTE'
    };
    return map[req] || 'req-FAR';
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Bygg 7-stegs punktskala (namn enbart på ytterlägena, klick på aktiv punkt rensar)
  function buildDotScaleHTML({ scaleKey, currentLevel, target, labelForAria }) {
    const scaleMeta = catalog.meta.scale;
    const steps = scaleMeta.steps; // 7
    let buttonsHtml = '';

    for (let i = 0; i < steps; i++) {
      const isSelected = currentLevel === i;
      const inTarget = Array.isArray(target) && i >= target[0] && i <= target[1];
      const isStart = inTarget && i === target[0];
      const isEnd = inTarget && i === target[1];

      const classes = [
        'dot-btn',
        inTarget ? 'in-target' : '',
        isStart ? 'target-start' : '',
        isEnd ? 'target-end' : ''
      ].filter(Boolean).join(' ');

      const stepName = scaleMeta.ariaLabels[i] || `Steg ${i}`;
      const targetNote = inTarget ? ' (inom målintervall)' : '';
      const ariaLabel = `${labelForAria}: ${stepName}${targetNote}`;

      buttonsHtml += `
        <button type="button"
          class="${classes}"
          data-action="set-level"
          data-scale-key="${escapeHtml(scaleKey)}"
          data-step="${i}"
          data-focus-key="dot:${escapeHtml(scaleKey)}:${i}"
          aria-pressed="${isSelected ? 'true' : 'false'}"
          aria-label="${escapeHtml(ariaLabel)}"
          title="${escapeHtml(stepName + targetNote)}">
          <span class="dot-circle"></span>
        </button>`;
    }

    return `
      <div class="dot-scale" role="group" aria-label="${escapeHtml(labelForAria)}">
        <span class="scale-end-label">${escapeHtml(scaleMeta.minLabel)}</span>
        <div class="dots-track">${buttonsHtml}</div>
        <span class="scale-end-label">${escapeHtml(scaleMeta.maxLabel)}</span>
      </div>`;
  }

  function getSectionSpecText(style, secDef) {
    if (style.isBlank || !secDef.specField) return null;
    const sp = style.specs || {};
    if (secDef.specField === 'alc_og') {
      return `ABV ${sp.abv} · OG ${sp.og}`;
    }
    const val = sp[secDef.specField];
    return val ? `${secDef.specPrefix}: ${val}` : null;
  }

  function computeSectionStats(style, sheet, secKey) {
    const secStyle = style.sections[secKey] || { items: [] };
    const secData = sheet.sections[secKey];
    let skaTotal = 0;
    let skaMet = 0;
    let violations = 0;
    let warnings = 0;

    for (const item of secStyle.items) {
      if (item.track && sheet.track && item.track !== sheet.track) continue;
      const entry = secData.items[item.id];
      const level = entry ? entry.level : null;
      const ev = evaluateItem(item, level);

      if (item.req === 'SKA') {
        skaTotal++;
        if (ev && ev.status === 'ok') skaMet++;
      }
      if (ev) {
        if (ev.status === 'bad') violations++;
        if (ev.status === 'warn') warnings++;
      }
    }

    // EBC-avvikelse räknas in i Utseende
    if (secKey === 'appearance' && !style.isBlank && sheet.ebc !== null) {
      const min = style.specs.ebcMin;
      const max = style.specs.ebcMax;
      if ((min !== null && sheet.ebc < min) || (max !== null && sheet.ebc > max)) {
        warnings++;
      }
    }

    // Egna negativa intryck
    for (const c of secData.custom) {
      if (c.valence === 'bad' && (c.level === null || c.level > 0)) {
        warnings++;
      }
    }

    return { skaTotal, skaMet, violations, warnings };
  }

  function renderHeaderAndMeta() {
    const select = document.getElementById('style-select');
    select.innerHTML = catalog.styles
      .map((s) => {
        const label = s.isBlank ? `${s.code}. ${s.name}` : `${s.code}. ${s.name}`;
        return `<option value="${escapeHtml(s.id)}"${s.id === state.styleId ? ' selected' : ''}>${escapeHtml(label)}</option>`;
      })
      .join('');

    document.getElementById('meta-brew-id').value = state.meta.brewId || '';
    document.getElementById('meta-competition').value = state.meta.competition || '';
    document.getElementById('meta-date').value = state.meta.date || todayISO();
    document.getElementById('meta-judge').value = state.meta.judge || '';

    const style = getActiveStyle();
    const sheet = getActiveSheet();

    // Banner
    const banner = document.getElementById('style-banner');
    if (style.isBlank) {
      banner.innerHTML = `<div>${escapeHtml(style.summary)}</div>`;
    } else {
      const sp = style.specs;
      banner.innerHTML = `
        <div><strong>${escapeHtml(style.code)}. ${escapeHtml(style.name)}:</strong> ${escapeHtml(style.summary)}</div>
        <div class="style-banner-specs">
          <span><strong>OG:</strong> ${escapeHtml(sp.og)}</span>
          <span><strong>FG:</strong> ${escapeHtml(sp.fg)}</span>
          <span><strong>ABV:</strong> ${escapeHtml(sp.abv)}</span>
          <span><strong>IBU:</strong> ${escapeHtml(sp.ibu)}</span>
          <span><strong>EBC:</strong> ${escapeHtml(sp.ebc)}</span>
        </div>`;
    }

    // Spårväljare
    const trackWrap = document.getElementById('track-selector-wrap');
    if (Array.isArray(style.tracks) && style.tracks.length > 0) {
      trackWrap.hidden = false;
      const btns = [
        `<button type="button" class="track-btn" data-action="set-track" data-track="" aria-pressed="${!sheet.track ? 'true' : 'false'}">Visa båda</button>`,
        ...style.tracks.map(
          (t) => `
          <button type="button" class="track-btn" data-action="set-track" data-track="${escapeHtml(t.id)}" aria-pressed="${sheet.track === t.id ? 'true' : 'false'}">
            ${escapeHtml(t.label)}
          </button>`
        )
      ].join('');
      trackWrap.innerHTML = `
        <span class="track-selector-label">Stilspår / Variant (styr villkorade krav nedan):</span>
        <div class="track-buttons">${btns}</div>`;
    } else {
      trackWrap.hidden = true;
      trackWrap.innerHTML = '';
    }

    // Stilfakta & jämförelser
    const detailsBody = document.getElementById('style-details-body');
    const examplesHtml = style.examples && style.examples.length
      ? `<div class="details-group"><h4>Kommersiella förebilder</h4><p>${escapeHtml(style.examples.join(' · '))}</p></div>`
      : '';
    const comparisonsHtml = style.comparisons && style.comparisons.length
      ? `<div class="details-group">
           <h4>Jämförelse med närliggande stilar (förväxlingsrisker)</h4>
           <ul>${style.comparisons.map((c) => `<li><strong>Mot ${escapeHtml(c.vs)}:</strong> ${escapeHtml(c.text)}</li>`).join('')}</ul>
         </div>`
      : '';
    const baselines = catalog.meta.baselines;
    detailsBody.innerHTML = `
      <div class="details-group">
        <h4>Bakgrund &amp; process</h4>
        <p>${escapeHtml(style.background || '')}</p>
      </div>
      ${examplesHtml}
      ${comparisonsHtml}
      <div class="details-group">
        <h4>Generella grundregler (gäller om inget undantag anges)</h4>
        <ul>
          <li>${escapeHtml(baselines.clarity)}</li>
          <li>${escapeHtml(baselines.foam)}</li>
          <li>${escapeHtml(baselines.technical)}</li>
        </ul>
      </div>`;
  }

  function buildEbcBlockHTML(style, sheet) {
    const ebcScale = catalog.meta.ebcScale;
    const min = style.specs.ebcMin;
    const max = style.specs.ebcMax;
    const hasRange = !style.isBlank && min !== null && max !== null;

    let statusText = 'Ingen kulör vald';
    let statusClass = '';
    if (sheet.ebc !== null) {
      const found = ebcScale.find((e) => e.ebc === sheet.ebc);
      const name = found ? found.name : '';
      if (!hasRange) {
        statusText = `Vald kulör: ~${sheet.ebc} EBC (${name})`;
      } else if (sheet.ebc < min) {
        statusText = `~${sheet.ebc} EBC (${name}) · ⚠ För ljus (mål ${style.specs.ebc})`;
        statusClass = 'status-warn';
      } else if (sheet.ebc > max) {
        statusText = `~${sheet.ebc} EBC (${name}) · ⚠ För mörk (mål ${style.specs.ebc})`;
        statusClass = 'status-warn';
      } else {
        statusText = `~${sheet.ebc} EBC (${name}) · ✓ Inom mål (${style.specs.ebc})`;
        statusClass = 'status-ok';
      }
    } else if (hasRange) {
      statusText = `Målintervall: ${style.specs.ebc} EBC (markerat i skalan)`;
    }

    const swatchesHtml = ebcScale
      .map((sw) => {
        const inTarget = hasRange && sw.ebc >= min && sw.ebc <= max;
        const selected = sheet.ebc === sw.ebc;
        const lightText = sw.ebc >= 38;
        const textColor = lightText ? '#fafaf9' : '#1c1917';
        const labelBg = lightText ? 'rgba(0,0,0,0.35)' : 'rgba(255,255,255,0.55)';
        return `
          <button type="button"
            class="ebc-swatch${inTarget ? ' in-target' : ''}"
            style="background:${sw.hex};color:${textColor};"
            data-action="set-ebc"
            data-ebc="${sw.ebc}"
            data-focus-key="ebc:${sw.ebc}"
            aria-pressed="${selected ? 'true' : 'false'}"
            aria-label="${sw.ebc} EBC, ${escapeHtml(sw.name)}${inTarget ? ' (inom stilens riktvärde)' : ''}"
            title="${sw.ebc} EBC – ${escapeHtml(sw.name)}${inTarget ? ' (inom riktvärde)' : ''}">
            <span class="ebc-swatch-label" style="background:${labelBg}">${selected ? '✓ ' : ''}${sw.ebc}</span>
          </button>`;
      })
      .join('');

    const devButtons = `
      <div class="ebc-deviation-row">
        <span>Avvikelse:</span>
        <button type="button" class="chip-btn" data-action="set-ebc-dev" data-dev="light" aria-pressed="${sheet.ebcDeviation === 'light' ? 'true' : 'false'}">För ljus</button>
        <button type="button" class="chip-btn" data-action="set-ebc-dev" data-dev="dark" aria-pressed="${sheet.ebcDeviation === 'dark' ? 'true' : 'false'}">För mörk</button>
      </div>`;

    return `
      <div class="ebc-block">
        <div class="ebc-header">
          <strong>Kulörbedömning (EBC)</strong>
          <span class="ebc-status ${statusClass ? 'status-indicator ' + statusClass : ''}">${escapeHtml(statusText)}</span>
        </div>
        <div class="ebc-scale-grid" role="group" aria-label="Färgskala EBC">${swatchesHtml}</div>
        ${devButtons}
      </div>`;
  }

  function buildItemHTML(style, sheet, secKey, item) {
    const entry = sheet.sections[secKey].items[item.id] || { level: null, specs: [] };
    const isDimmed = Boolean(item.track && sheet.track && item.track !== sheet.track);
    const ev = evaluateItem(item, entry.level);

    const badgeHtml = item.req
      ? `<span class="req-badge ${reqBadgeClass(item.req)}">${escapeHtml(item.req)}</span>`
      : '';

    const statusHtml = ev
      ? `<span class="status-indicator status-${ev.status}">${escapeHtml(ev.text)}</span>`
      : '';

    const scaleKey = `item:${secKey}:${item.id}`;
    const scaleHtml = buildDotScaleHTML({
      scaleKey,
      currentLevel: entry.level,
      target: item.target,
      labelForAria: item.label
    });

    const activeSpecNames = new Set((entry.specs || []).map((s) => s.name.toLowerCase()));

    const exampleChipsHtml = (item.examples || [])
      .map((ex) => {
        const active = activeSpecNames.has(ex.toLowerCase());
        return `
          <button type="button"
            class="chip-btn"
            data-action="toggle-spec-chip"
            data-sec="${secKey}"
            data-item="${escapeHtml(item.id)}"
            data-name="${escapeHtml(ex)}"
            data-focus-key="chip:${secKey}:${item.id}:${escapeHtml(ex)}"
            aria-pressed="${active ? 'true' : 'false'}">
            ${active ? '✓ ' : '+ '}${escapeHtml(ex)}
          </button>`;
      })
      .join('');

    const activeSpecsHtml = (entry.specs || [])
      .map((sp, idx) => {
        const subScaleKey = `spec:${secKey}:${item.id}:${idx}`;
        return `
          <div class="sub-spec-row">
            <div class="sub-spec-header">
              <span class="sub-spec-name">↳ ${escapeHtml(sp.name)}</span>
              <button type="button" class="remove-btn" data-action="remove-spec" data-sec="${secKey}" data-item="${escapeHtml(item.id)}" data-idx="${idx}" aria-label="Ta bort ${escapeHtml(sp.name)}" title="Ta bort">×</button>
            </div>
            ${buildDotScaleHTML({
              scaleKey: subScaleKey,
              currentLevel: sp.level,
              target: null,
              labelForAria: `${item.label} – ${sp.name}`
            })}
          </div>`;
      })
      .join('');

    const hasActiveSpecs = (entry.specs || []).length > 0;

    return `
      <div class="eval-item${isDimmed ? ' track-dimmed' : ''}">
        <div class="item-top">
          <div class="item-label-group">
            ${badgeHtml}
            <span class="item-label">${escapeHtml(item.label)}</span>
          </div>
          ${statusHtml}
        </div>
        ${scaleHtml}
        <div class="spec-area${hasActiveSpecs ? ' has-active-specs' : ''}">
          <div class="chips-row no-print">
            ${exampleChipsHtml}
            <span class="inline-add-form">
              <input type="text"
                class="inline-add-input"
                data-role="spec-input"
                data-sec="${secKey}"
                data-item="${escapeHtml(item.id)}"
                placeholder="+ Precisera..."
                aria-label="Precisera intryck för ${escapeHtml(item.label)}">
              <button type="button"
                class="btn btn-sm"
                data-action="add-spec-input"
                data-sec="${secKey}"
                data-item="${escapeHtml(item.id)}">Lägg till</button>
            </span>
          </div>
          ${hasActiveSpecs ? `<div class="active-specs-list">${activeSpecsHtml}</div>` : ''}
        </div>
      </div>`;
  }

  function buildCustomImpressionsHTML(sheet, secKey) {
    const list = sheet.sections[secKey].custom || [];
    const rowsHtml = list
      .map((c, idx) => {
        const customScaleKey = `custom:${secKey}:${idx}`;
        return `
          <div class="custom-row" data-custom-id="${escapeHtml(c.id)}">
            <div class="custom-row-top">
              <input type="text"
                class="input custom-name-input"
                data-role="custom-name"
                data-sec="${secKey}"
                data-idx="${idx}"
                value="${escapeHtml(c.name)}"
                placeholder="Beskriv eget intryck (t.ex. tallbarr, hallon, smör)..."
                aria-label="Namn på eget intryck">
              <div class="valence-group" role="group" aria-label="Värdering av intryck">
                <button type="button" class="valence-btn val-good" data-action="set-custom-valence" data-sec="${secKey}" data-idx="${idx}" data-val="good" aria-pressed="${c.valence === 'good' ? 'true' : 'false'}">+ Bra</button>
                <button type="button" class="valence-btn val-neutral" data-action="set-custom-valence" data-sec="${secKey}" data-idx="${idx}" data-val="neutral" aria-pressed="${c.valence === 'neutral' ? 'true' : 'false'}">○ Neutralt</button>
                <button type="button" class="valence-btn val-bad" data-action="set-custom-valence" data-sec="${secKey}" data-idx="${idx}" data-val="bad" aria-pressed="${c.valence === 'bad' ? 'true' : 'false'}">− Dåligt</button>
              </div>
              <button type="button" class="remove-btn" data-action="remove-custom" data-sec="${secKey}" data-idx="${idx}" aria-label="Ta bort eget intryck" title="Ta bort">×</button>
            </div>
            ${buildDotScaleHTML({
              scaleKey: customScaleKey,
              currentLevel: c.level,
              target: null,
              labelForAria: c.name || 'Eget intryck'
            })}
          </div>`;
      })
      .join('');

    return `
      <div class="custom-impressions-block${list.length > 0 ? ' has-custom-items' : ''}">
        ${list.length > 0 ? `<div class="custom-list">${rowsHtml}</div>` : ''}
        <button type="button" class="btn btn-sm no-print" data-action="add-custom" data-sec="${secKey}">
          + Eget intryck utanför typdefinitionen
        </button>
      </div>`;
  }

  function buildSectionHTML(style, sheet, secDef) {
    const secKey = secDef.key;
    const secStyle = style.sections[secKey] || { notes: [], items: [] };
    const secData = sheet.sections[secKey];
    const specText = getSectionSpecText(style, secDef);
    const stats = computeSectionStats(style, sheet, secKey);

    let statsBadge = '';
    if (!style.isBlank) {
      if (stats.violations > 0) {
        statsBadge = `<span class="status-indicator status-bad">${stats.violations} stilbrott</span>`;
      } else if (stats.warnings > 0) {
        statsBadge = `<span class="status-indicator status-warn">${stats.warnings} avvikelse${stats.warnings > 1 ? 'r' : ''}</span>`;
      } else if (stats.skaTotal > 0 && stats.skaMet === stats.skaTotal) {
        statsBadge = `<span class="status-indicator status-ok">✓ Alla SKA i mål (${stats.skaMet}/${stats.skaTotal})</span>`;
      } else if (stats.skaTotal > 0 && stats.skaMet > 0) {
        statsBadge = `<span class="spec-pill">SKA i mål: ${stats.skaMet}/${stats.skaTotal}</span>`;
      }
    }

    const notesHtml = (secStyle.notes || []).length
      ? `<div class="editorial-notes no-print">${secStyle.notes.map((n) => `<p class="editorial-note">${escapeHtml(n)}</p>`).join('')}</div>`
      : '';

    const ebcHtml = secKey === 'appearance' ? buildEbcBlockHTML(style, sheet) : '';
    const itemsHtml = (secStyle.items || [])
      .map((item) => buildItemHTML(style, sheet, secKey, item))
      .join('');

    const verdictHtml = `
      <div class="verdict-group" role="group" aria-label="Bedömning för ${escapeHtml(secDef.title)}">
        <button type="button"
          class="verdict-btn is-pass"
          data-action="set-verdict"
          data-sec="${secKey}"
          data-verdict="pass"
          data-focus-key="verdict:${secKey}:pass"
          aria-pressed="${secData.verdict === 'pass' ? 'true' : 'false'}">Godkänd</button>
        <button type="button"
          class="verdict-btn is-fail"
          data-action="set-verdict"
          data-sec="${secKey}"
          data-verdict="fail"
          data-focus-key="verdict:${secKey}:fail"
          aria-pressed="${secData.verdict === 'fail' ? 'true' : 'false'}">Ej godkänd</button>
      </div>`;

    const commentEmptyClass = !secData.comment.trim() ? ' hide-if-empty-print' : '';

    return `
      <section class="card section-card" id="sec-${secKey}" aria-labelledby="heading-${secKey}">
        <div class="section-header">
          <div class="section-title-wrap">
            <div class="section-title-row">
              <h2 id="heading-${secKey}" class="section-title">${secDef.num}. ${escapeHtml(secDef.title)}</h2>
              ${specText ? `<span class="spec-pill">${escapeHtml(specText)}</span>` : ''}
              ${statsBadge}
            </div>
          </div>
          <div class="section-controls">
            ${verdictHtml}
            <button type="button"
              class="btn btn-ghost btn-sm no-print"
              data-action="reset-section"
              data-sec="${secKey}"
              title="Nollställ ${escapeHtml(secDef.title)}">Nollställ</button>
          </div>
        </div>

        ${notesHtml}
        ${ebcHtml}
        <div class="items-list">${itemsHtml}</div>
        ${buildCustomImpressionsHTML(sheet, secKey)}

        <div class="field section-comment-wrap${commentEmptyClass}">
          <label for="comment-${secKey}">Kommentar – ${escapeHtml(secDef.title)}</label>
          <textarea id="comment-${secKey}"
            class="input textarea"
            rows="2"
            data-role="section-comment"
            data-sec="${secKey}"
            placeholder="Valfri nyansering eller motivering...">${escapeHtml(secData.comment)}</textarea>
        </div>
      </section>`;
  }

  function renderSections(focusKeyToRestore = null) {
    const style = getActiveStyle();
    const sheet = getActiveSheet();
    const container = document.getElementById('sections-container');
    container.innerHTML = SECTION_DEFS.map((secDef) => buildSectionHTML(style, sheet, secDef)).join('');
    renderSummary();

    if (focusKeyToRestore) {
      const target = container.querySelector(`[data-focus-key="${CSS.escape(focusKeyToRestore)}"]`);
      if (target) target.focus();
    }
  }

  function renderSummary() {
    const style = getActiveStyle();
    const sheet = getActiveSheet();

    let totalSka = 0;
    let metSka = 0;
    let totalViolations = 0;
    let anySectionFailed = false;

    const pillsHtml = SECTION_DEFS.map((secDef) => {
      const secData = sheet.sections[secDef.key];
      const st = computeSectionStats(style, sheet, secDef.key);
      totalSka += st.skaTotal;
      metSka += st.skaMet;
      totalViolations += st.violations;
      if (secData.verdict === 'fail') anySectionFailed = true;

      let vBadge = '<span class="text-muted">—</span>';
      if (secData.verdict === 'pass') vBadge = '<strong style="color:var(--ok)">✓ Godkänd</strong>';
      if (secData.verdict === 'fail') vBadge = '<strong style="color:var(--bad)">✕ Ej godk.</strong>';

      return `
        <div class="summary-pill">
          <span>${secDef.num}. ${escapeHtml(secDef.title.split(' ')[0])}</span>
          ${vBadge}
        </div>`;
    }).join('');

    const statsBarHtml = style.isBlank
      ? `<div class="summary-stats-bar"><span>Läge: <strong>Fri sensorisk provning (utan typdefinition)</strong></span></div>`
      : `<div class="summary-stats-bar">
           <span>Uppfyllda <strong>SKA</strong>-krav: <strong>${metSka} av ${totalSka}</strong></span>
           <span>Stilbrott (<strong>SKA INTE</strong> / saknade SKA): <strong>${totalViolations}</strong></span>
         </div>`;

    document.getElementById('summary-overview').innerHTML = `
      <div class="summary-pills-grid">${pillsHtml}</div>
      ${statsBarHtml}`;

    // Poängkategorier
    const catContainer = document.getElementById('rating-categories');
    catContainer.innerHTML = RATING_CATEGORIES.map((cat) => {
      const displayName = style.isBlank ? cat.blankName : cat.name;
      const selected = sheet.overallCategory === cat.id;
      return `
        <button type="button"
          class="cat-btn"
          data-action="set-category"
          data-cat="${cat.id}"
          aria-pressed="${selected ? 'true' : 'false'}">
          <span class="cat-btn-name">${escapeHtml(displayName)}</span>
          <span class="cat-btn-range">${escapeHtml(cat.rangeText)}</span>
        </button>`;
    }).join('');

    const scoreInput = document.getElementById('final-score');
    if (document.activeElement !== scoreInput) {
      scoreInput.value = sheet.score !== null && sheet.score !== undefined ? sheet.score : '';
    }

    const overallComment = document.getElementById('overall-comment');
    if (document.activeElement !== overallComment) {
      overallComment.value = sheet.overallComment || '';
    }
    overallComment.parentElement.classList.toggle('hide-if-empty-print', !sheet.overallComment.trim());

    // Mjuk påminnelse enligt SHBF:s protokollinstruktion om Excellent valts trots Ej godkänd sektion
    const hint = document.getElementById('score-rule-hint');
    const scoreNum = sheet.score === '' ? null : Number(sheet.score);
    const isExcellent = sheet.overallCategory === 'excellent' || (scoreNum !== null && scoreNum >= 44);
    if (!style.isBlank && anySectionFailed && isExcellent) {
      hint.hidden = false;
      hint.textContent = 'Påminnelse enligt SHBF-instruktion: Om någon egenskap markerats "Ej godkänd" brukar ölet inte summeras som Excellent (44–50 p).';
    } else {
      hint.hidden = true;
      hint.textContent = '';
    }
  }

  function categoryForScore(num) {
    if (num === null || Number.isNaN(num)) return null;
    for (const cat of RATING_CATEGORIES) {
      if (num >= cat.min && num <= cat.max) return cat.id;
    }
    return null;
  }

  function pushUndoSnapshot(message) {
    undoSnapshot = JSON.parse(JSON.stringify(state));
    const toast = document.getElementById('undo-toast');
    const msgEl = document.getElementById('undo-message');
    msgEl.textContent = message;
    toast.hidden = false;
    if (undoTimer) clearTimeout(undoTimer);
    undoTimer = setTimeout(() => {
      toast.hidden = true;
      undoSnapshot = null;
    }, 10000);
  }

  function restoreUndo() {
    if (!undoSnapshot) return;
    state = undoSnapshot;
    undoSnapshot = null;
    if (undoTimer) clearTimeout(undoTimer);
    document.getElementById('undo-toast').hidden = true;
    saveState();
    renderHeaderAndMeta();
    renderSections();
  }

  // Hantera klick på punktskala (item, spec eller custom)
  function applyScaleLevel(scaleKey, step, toggleIfSame = true) {
    const sheet = getActiveSheet();
    const parts = scaleKey.split(':');
    const kind = parts[0];

    if (kind === 'item') {
      const [, secKey, itemId] = parts;
      const entry = ensureItemEntry(sheet, secKey, itemId);
      entry.level = toggleIfSame && entry.level === step ? null : step;
    } else if (kind === 'spec') {
      const [, secKey, itemId, idxStr] = parts;
      const entry = ensureItemEntry(sheet, secKey, itemId);
      const sp = entry.specs[Number(idxStr)];
      if (sp) {
        sp.level = toggleIfSame && sp.level === step ? null : step;
      }
    } else if (kind === 'custom') {
      const [, secKey, idxStr] = parts;
      const c = sheet.sections[secKey].custom[Number(idxStr)];
      if (c) {
        c.level = toggleIfSame && c.level === step ? null : step;
      }
    }
  }

  function addSpecializationFromText(secKey, itemId, rawName) {
    const name = (rawName || '').trim();
    if (!name) return;
    const sheet = getActiveSheet();
    const entry = ensureItemEntry(sheet, secKey, itemId);
    const exists = entry.specs.some((s) => s.name.toLowerCase() === name.toLowerCase());
    if (!exists) {
      entry.specs.push({ name, level: null });
      saveState();
      renderSections();
    }
  }

  function exportCurrentProtocolJSON() {
    const style = getActiveStyle();
    const sheet = getActiveSheet();
    const payload = {
      exportedAt: new Date().toISOString(),
      app: 'Sensodom',
      version: catalog.meta.version,
      meta: state.meta,
      style: {
        id: style.id,
        code: style.code,
        name: style.name
      },
      evaluation: sheet
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeBrew = (state.meta.brewId || 'brygd').replace(/[^a-zA-Z0-9_-]/g, '_');
    a.href = url;
    a.download = `sensodom_${style.code}_${safeBrew}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function resetAll() {
    pushUndoSnapshot('Hela formuläret nollställdes.');
    const style = getActiveStyle();
    state.sheets[style.id] = createEmptySheet();
    saveState();
    renderHeaderAndMeta();
    renderSections();
  }

  function bindEvents() {
    // Stilbyte
    document.getElementById('style-select').addEventListener('change', (e) => {
      state.styleId = e.target.value;
      saveState();
      renderHeaderAndMeta();
      renderSections();
    });

    // Metadatafält (autospar utan att störa fokus)
    const metaBindings = [
      ['meta-brew-id', 'brewId'],
      ['meta-competition', 'competition'],
      ['meta-date', 'date'],
      ['meta-judge', 'judge']
    ];
    for (const [elId, prop] of metaBindings) {
      document.getElementById(elId).addEventListener('input', (e) => {
        state.meta[prop] = e.target.value;
        saveState();
      });
    }

    // Spårväljare
    document.getElementById('track-selector-wrap').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action="set-track"]');
      if (!btn) return;
      const sheet = getActiveSheet();
      sheet.track = btn.dataset.track || null;
      saveState();
      renderHeaderAndMeta();
      renderSections();
    });

    // Delegerade klick i sektionerna
    const sectionsEl = document.getElementById('sections-container');
    sectionsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const sheet = getActiveSheet();
      const style = getActiveStyle();
      const focusKey = btn.dataset.focusKey || null;

      if (action === 'set-level') {
        const scaleKey = btn.dataset.scaleKey;
        const step = Number(btn.dataset.step);
        applyScaleLevel(scaleKey, step, true);
        saveState();
        renderSections(focusKey);
      } else if (action === 'set-ebc') {
        const ebcVal = Number(btn.dataset.ebc);
        sheet.ebc = sheet.ebc === ebcVal ? null : ebcVal;
        if (sheet.ebc === null) {
          sheet.ebcDeviation = null;
        } else if (!style.isBlank && style.specs.ebcMin !== null && sheet.ebc < style.specs.ebcMin) {
          sheet.ebcDeviation = 'light';
        } else if (!style.isBlank && style.specs.ebcMax !== null && sheet.ebc > style.specs.ebcMax) {
          sheet.ebcDeviation = 'dark';
        } else {
          sheet.ebcDeviation = null;
        }
        saveState();
        renderSections(focusKey);
      } else if (action === 'set-ebc-dev') {
        const dev = btn.dataset.dev;
        sheet.ebcDeviation = sheet.ebcDeviation === dev ? null : dev;
        saveState();
        renderSections();
      } else if (action === 'set-verdict') {
        const secKey = btn.dataset.sec;
        const v = btn.dataset.verdict;
        const sec = sheet.sections[secKey];
        sec.verdict = sec.verdict === v ? null : v;
        saveState();
        renderSections(focusKey);
      } else if (action === 'reset-section') {
        const secKey = btn.dataset.sec;
        const secTitle = SECTION_DEFS.find((s) => s.key === secKey)?.title || 'Sektionen';
        pushUndoSnapshot(`${secTitle} nollställdes.`);
        sheet.sections[secKey] = createEmptySection();
        if (secKey === 'appearance') {
          sheet.ebc = null;
          sheet.ebcDeviation = null;
        }
        saveState();
        renderSections();
      } else if (action === 'toggle-spec-chip') {
        const secKey = btn.dataset.sec;
        const itemId = btn.dataset.item;
        const name = btn.dataset.name;
        const entry = ensureItemEntry(sheet, secKey, itemId);
        const idx = entry.specs.findIndex((s) => s.name.toLowerCase() === name.toLowerCase());
        if (idx >= 0) {
          entry.specs.splice(idx, 1);
        } else {
          entry.specs.push({ name, level: null });
        }
        saveState();
        renderSections(focusKey);
      } else if (action === 'add-spec-input') {
        const secKey = btn.dataset.sec;
        const itemId = btn.dataset.item;
        const input = sectionsEl.querySelector(
          `input[data-role="spec-input"][data-sec="${secKey}"][data-item="${CSS.escape(itemId)}"]`
        );
        if (input) {
          addSpecializationFromText(secKey, itemId, input.value);
        }
      } else if (action === 'remove-spec') {
        const secKey = btn.dataset.sec;
        const itemId = btn.dataset.item;
        const idx = Number(btn.dataset.idx);
        const entry = ensureItemEntry(sheet, secKey, itemId);
        entry.specs.splice(idx, 1);
        saveState();
        renderSections();
      } else if (action === 'add-custom') {
        const secKey = btn.dataset.sec;
        const id = 'c_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
        sheet.sections[secKey].custom.push({
          id,
          name: '',
          valence: 'neutral',
          level: null
        });
        saveState();
        renderSections();
        const inputs = sectionsEl.querySelectorAll(`input[data-role="custom-name"][data-sec="${secKey}"]`);
        if (inputs.length) inputs[inputs.length - 1].focus();
      } else if (action === 'set-custom-valence') {
        const secKey = btn.dataset.sec;
        const idx = Number(btn.dataset.idx);
        const val = btn.dataset.val;
        const c = sheet.sections[secKey].custom[idx];
        if (c) {
          c.valence = val;
          saveState();
          renderSections();
        }
      } else if (action === 'remove-custom') {
        const secKey = btn.dataset.sec;
        const idx = Number(btn.dataset.idx);
        sheet.sections[secKey].custom.splice(idx, 1);
        saveState();
        renderSections();
      }
    });

    // Textinmatning i sektioner (utan DOM-omrendering)
    sectionsEl.addEventListener('input', (e) => {
      const target = e.target;
      const sheet = getActiveSheet();
      if (target.dataset.role === 'section-comment') {
        const secKey = target.dataset.sec;
        sheet.sections[secKey].comment = target.value;
        target.parentElement.classList.toggle('hide-if-empty-print', !target.value.trim());
        saveState();
      } else if (target.dataset.role === 'custom-name') {
        const secKey = target.dataset.sec;
        const idx = Number(target.dataset.idx);
        const c = sheet.sections[secKey].custom[idx];
        if (c) {
          c.name = target.value;
          saveState();
        }
      }
    });

    // Tangentbordsnavigering i sektionerna (Enter i "+ Precisera", piltangenter & 0-6/Delete på punktskala & EBC)
    sectionsEl.addEventListener('keydown', (e) => {
      const target = e.target;

      if (target.dataset.role === 'spec-input' && e.key === 'Enter') {
        e.preventDefault();
        addSpecializationFromText(target.dataset.sec, target.dataset.item, target.value);
        return;
      }

      if (target.classList.contains('dot-btn')) {
        const scaleKey = target.dataset.scaleKey;
        const step = Number(target.dataset.step);
        const maxStep = catalog.meta.scale.steps - 1;

        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
          e.preventDefault();
          const next = Math.min(maxStep, step + 1);
          const nextBtn = sectionsEl.querySelector(`[data-focus-key="dot:${CSS.escape(scaleKey)}:${next}"]`);
          if (nextBtn) nextBtn.focus();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
          e.preventDefault();
          const prev = Math.max(0, step - 1);
          const prevBtn = sectionsEl.querySelector(`[data-focus-key="dot:${CSS.escape(scaleKey)}:${prev}"]`);
          if (prevBtn) prevBtn.focus();
        } else if (/^[0-6]$/.test(e.key)) {
          e.preventDefault();
          const chosen = Number(e.key);
          applyScaleLevel(scaleKey, chosen, false);
          saveState();
          renderSections(`dot:${scaleKey}:${chosen}`);
        } else if (e.key === 'Backspace' || e.key === 'Delete') {
          e.preventDefault();
          const sheet = getActiveSheet();
          const parts = scaleKey.split(':');
          if (parts[0] === 'item') ensureItemEntry(sheet, parts[1], parts[2]).level = null;
          if (parts[0] === 'spec') {
            const sp = ensureItemEntry(sheet, parts[1], parts[2]).specs[Number(parts[3])];
            if (sp) sp.level = null;
          }
          if (parts[0] === 'custom') {
            const c = sheet.sections[parts[1]].custom[Number(parts[2])];
            if (c) c.level = null;
          }
          saveState();
          renderSections(`dot:${scaleKey}:${step}`);
        }
      }

      if (target.classList.contains('ebc-swatch')) {
        const swatches = Array.from(sectionsEl.querySelectorAll('.ebc-swatch'));
        const idx = swatches.indexOf(target);
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          const next = swatches[Math.min(swatches.length - 1, idx + 1)];
          if (next) next.focus();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = swatches[Math.max(0, idx - 1)];
          if (prev) prev.focus();
        } else if (e.key === 'Backspace' || e.key === 'Delete') {
          e.preventDefault();
          const sheet = getActiveSheet();
          sheet.ebc = null;
          sheet.ebcDeviation = null;
          saveState();
          renderSections(target.dataset.focusKey);
        }
      }
    });

    // Summerat omdöme & Poäng
    document.getElementById('rating-categories').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action="set-category"]');
      if (!btn) return;
      const sheet = getActiveSheet();
      const catId = btn.dataset.cat;
      sheet.overallCategory = sheet.overallCategory === catId ? null : catId;
      saveState();
      renderSummary();
    });

    const scoreInput = document.getElementById('final-score');
    scoreInput.addEventListener('input', () => {
      const sheet = getActiveSheet();
      const raw = scoreInput.value.trim();
      if (raw === '') {
        sheet.score = '';
      } else {
        const clamped = Math.max(0, Math.min(50, Math.round(Number(raw))));
        sheet.score = String(clamped);
        const autoCat = categoryForScore(clamped);
        if (autoCat) sheet.overallCategory = autoCat;
      }
      saveState();
      renderSummary();
    });

    document.getElementById('score-dec').addEventListener('click', () => {
      const sheet = getActiveSheet();
      const cur = sheet.score === '' ? 30 : Number(sheet.score);
      const next = Math.max(0, cur - 1);
      sheet.score = String(next);
      sheet.overallCategory = categoryForScore(next);
      scoreInput.value = sheet.score;
      saveState();
      renderSummary();
    });

    document.getElementById('score-inc').addEventListener('click', () => {
      const sheet = getActiveSheet();
      const cur = sheet.score === '' ? 30 : Number(sheet.score);
      const next = Math.min(50, cur + 1);
      sheet.score = String(next);
      sheet.overallCategory = categoryForScore(next);
      scoreInput.value = sheet.score;
      saveState();
      renderSummary();
    });

    document.getElementById('overall-comment').addEventListener('input', (e) => {
      const sheet = getActiveSheet();
      sheet.overallComment = e.target.value;
      e.target.parentElement.classList.toggle('hide-if-empty-print', !e.target.value.trim());
      saveState();
    });

    // Utskrift, export, nollställning & ångra
    const triggerPrint = () => window.print();
    document.getElementById('btn-print-top').addEventListener('click', triggerPrint);
    document.getElementById('btn-print-bottom').addEventListener('click', triggerPrint);
    document.getElementById('btn-export-json').addEventListener('click', exportCurrentProtocolJSON);
    document.getElementById('btn-reset-all-top').addEventListener('click', resetAll);
    document.getElementById('btn-reset-all-bottom').addEventListener('click', resetAll);
    document.getElementById('btn-undo').addEventListener('click', restoreUndo);
  }

  async function loadCatalog() {
    try {
      const res = await fetch('./styles-data.json');
      if (res.ok) {
        return await res.json();
      }
    } catch (_err) {
      // Faller tillbaka på inbäddad katalog (t.ex. vid direktöppning via file://)
    }
    return FALLBACK_DATA;
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch((err) => {
        console.warn('Service worker kunde inte registreras:', err);
      });
    }
  }

  async function init() {
    catalog = await loadCatalog();
    state = loadState();
    renderHeaderAndMeta();
    renderSections();
    bindEvents();
    registerServiceWorker();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
