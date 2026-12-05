# DESIGN.md – TS-byg Nordsjælland

**Retning: "Valnød & rav"** (palet 1, valgt december 2026). Siden skal føles som en dygtig lokal tømrer – robust, rolig og varm, med træ, håndværk og lyse skandinaviske boliger. Den må ikke ligne et tech-firma eller et dyrt arkitektkontor.

- **Hero:** en montage af Tonnys egne projektklip under et varmt, valnøddebrunt overlay (valgt i runde 3 frem for stillbilledet af sommerhuset). Ikke næsten-sort – det føltes for koldt og hårdt.
- **Sektioner:** lyse i varmt papir og lys eg, med Tonnys egne projektbilleder i dagslys. Fladerne toner blødt over i hinanden – ingen hårde farveskift.
- **Roligt og personligt (runde 2, december 2026):** ingen sektionsetiketter med orange streg, ingen nummerering, Anton i versaler **kun** i hero. Alle andre overskrifter er Barlow 600 med stort begyndelsesbogstav.
- **Lettere (runde 3, december 2026):** ydelser er fire små, lige høje billedkort på én række – "Udvalgte projekter" er den store billedsektion. Anmeldelser er centreret: bedømmelse, ét stort citat, to mindre.
- **Accent:** én klar rav, ikke mudret.

Alle tokens er defineret i `src/styles/global.css` under `@theme`, og den fil er **eneste kilde** til farver, fonte, typeskala, spacing, hjørner, skygger og bevægelse. Tailwinds standardfarver, -fonte, -typeskala, -radier, -skygger og -easing er slået fra (`--*: initial`), så kun disse tokens kan bruges.

**Referencer** (`Referencer/references/`, se `noter.md`):

| Reference | Bidrager med |
|---|---|
| barber | typografi, knapper og social proof |
| spaak | videostemning, hero-layout og tillidsstribe |
| m4 | banner øverst, billedstil til projekter og princippet om én varm accent |

---

## 1. Farver

| Token | Hex | Brug | Kontrast |
|---|---|---|---|
| `ink` | #2A1C12 | Valnød: hero-overlay, mørke flader (navigation ved scroll) | – |
| `ink-2` | #3A2A1D | Valnød 2: rating-pille, flader på mørk | – |
| `paper` | #F6EFE4 | Papir: lys baggrund (standard) | – |
| `paper-2` | #EADBC4 | Lys eg: alternativ sektion, formular, placeholders | – |
| `text` | #2B2119 | Tekst på lys | 13,8:1 paper · 11,6:1 paper-2 |
| `text-muted` | #6E5F50 | Sekundær tekst på lys | 5,4:1 paper · 4,5:1 paper-2 |
| `white` | #FFFAF3 | Varm hvid: H1 og tekst på mørk, formularfelter | 15,9:1 mod ink |
| `white-muted` | #DCCDB9 | Sekundær tekst på mørk | 10,6:1 mod ink |
| `line-dark` | #4B3C30 | Kanter og streger på mørk | – |
| `line-light` | #DFD0B9 | Kanter og streger på lys | – |
| `accent` | #E8962E | Rav: primærknap (med `ink`-tekst), banner, markører, stjerner og ikoner på mørk | 6,6:1 med `ink`-tekst · 6,9:1 mod ink |
| `accent-deep` | #9A4906 | Rav som tekst og fokus på lys: menu-numre, `*`, radio, citat-stjerner, fokusring | 5,5:1 paper · 4,6:1 paper-2 |
| `error` | #B51F32 | Fejl i formular – kun på lyse flader. Tydeligt rød, ikke rav | 5,7:1 paper · 4,8:1 paper-2 |

**Regler**
- **Hvid og sort er brand.** Begge findes i logoet, på varevognen og på T-shirten. I paletten er hvid blevet varm hvid (`white`), og sort er blevet valnød (`ink`).
- **Primærknappen er rav** med valnød-tekst – den samme på mørk og lys. `btn-dark` (valnød) er en sekundær mulighed på lys.
- **Den gamle sides brune og grå farver bruges ikke.** #B38865, #C2A084 og gråtonerne er Webnode-skabelonfarver (`ac-brown`, `cs-gray-3`).
- **Én accent, brugt sparsomt:**
  - primærknappen og banneret
  - 2 px-stregen før forhoveder (dekorativ, også på lys)
  - ikoner i tillidsstriben og stjerner i rating-pillen
  - fokusring på mørk
  - Den bruges **aldrig** som overskriftsfarve eller som stor flade ud over banneret.
- **`accent` som tekst, ikon eller fokusring på lys er forbudt** (2,1:1). Brug `accent-deep`. Som knapflade med `ink`-tekst er den fin.
- **`error` står kun på lyse flader.** Retningen har ingen formularer på mørk.
- **Gennemsigtighed:** laves med `color-mix()` eller Tailwinds `/NN`-modifier på et token. Der må aldrig stå en ny hex-værdi.
- **Undgå:** lilla/blå gradienter, glød og neon.

## 2. Typografi

| Fontpar | Brug |
|---|---|
| **Anton** (400) | **Kun H1 i hero** (`.t-display`), altid VERSALER, bogstavafstand 0,005em. Smal og fed som barber-referencen. Desuden i ordmærket "TS-BYG" og tallet i hero-rating-pillen. |
| **Barlow** (400/500/600) | Alt andet – også H2/H3, som står i 600 med stort begyndelsesbogstav og let negativ bogstavafstand. Knapper, nav-links og hero-forhovedet står i 600 VERSALER. Links (`.link-arrow`), feltlabels og footer-titler står med almindelige bogstaver. |

Begge er Google Fonts og self-hostes via Fontsource (`@fontsource/anton`, `@fontsource/barlow`), så der er ingen opkald til Google. Kun latin-subset indlæses, og det indeholder æ, ø og å.

| Token | 375 → 1440 px | Font | Linjehøjde | Brug |
|---|---|---|---|---|
| `text-display` | 46 → 100 | Anton | 1 | H1 i hero (2 faste linjer, glider op linje for linje) |
| `text-phone` | 44 → 88 | Barlow 600, tabeltal | 1 | Stort telefonnummer i kontakt |
| `text-h2` | 32 → 52 | Barlow 600 | 1,1 | Sektionsoverskrifter, stort begyndelsesbogstav |
| `text-h3` | 22 → 28 | Barlow 600 | 1,2 | Underoverskrifter, ydelser, menu-links |
| `text-quote` | 24 → 42 | Barlow 500 | 1,2 | Stort citat |
| `text-stat` | 32 | Anton | 1 | Tallet i rating-pillen |
| `text-title` | 22 | Barlow 500/600 | 1,2 | Kort-/listetitler, ydelser |
| `text-lead` | 18 → 21 | Barlow 400 | 1,45 | Underoverskrift, intro |
| `text-body` | 17 | Barlow 400 | 1,55 | Brødtekst |
| `text-small` | 15 | Barlow 400/500 | 1,5 | Metadata, hjælpetekst, knaptekst |
| `text-eyebrow` | 13 | Barlow 600 VERSALER, 0,18em | 1,3 | Kun hero-forhovedet og nav-links |

- **Forhold H1 : brødtekst** er ca. 7 : 1 ved 1440 (barber).
- **Linjeafstand mindst 1 i Anton:** Ø's skråstreg går 0,09em under grundlinjen, og versalerne er 0,86em høje. Under 1 rammer Ø og kommaer linjen nedenunder (fx "TØMREREN," over "RINGER").
- **Brødtekst** har maks. ca. 70 tegn pr. linje (`max-w-prose`) og maks. 3 linjer pr. afsnit på desktop.
- **Klasser:** `.t-display` (Anton, kun hero), `.t-h2`, `.t-h3`, `.t-lead`, `.t-quote`, `.eyebrow` (kun hero, uden streg).
- **Ingen sektionsetiketter:** sektionerne starter direkte med overskriften. Ingen "— YDELSER"-forhoveder og ingen nummerering (01, 02 …) nogen steder – heller ikke i mobilmenuen.
- **Undgå:** Inter, Roboto og Arial som overskriftsfont, tynd og elegant font (spaak) og sølvgradient i H1 (barber). H1 er ren varm hvid (`white`).

## 3. Spacing og layout

- **4 px-grid:** `--spacing: 0.25rem`. Brug Tailwinds tal-skala, men hold dig til trinene 1, 2, 3, 4, 6, 8, 10, 12, 16 og 24.
- **Semantiske afstande:**

| Token | Værdi |
|---|---|
| `gutter` | 16 → 44 px (sidemargin) |
| `section` | 72 → 112 px (top og bund i projekter, anmeldelser, Om Tonny og tilbud – strammet i runde 3 fra 96 → 176) |
| `section-sm` | 64 → 96 px (ydelser og afstande inde i projekter) |
| `banner` | 40 px |
| `nav` | 64 px |
| `nav-lg` | 76 px |
| `control` | 52 px (knap- og felthøjde) |
| `control-sm` | 40 px (nav-knapper) |
| `band` | 240 → 544 px (billedbånd før footer) |

- **Bredder:**

| Token | Værdi |
|---|---|
| `page` | 1440 px (`.wrap`) |
| `hero` | 704 px |
| `narrow` | 832 px |
| `prose` | 576 px |
| `panel` | 416 px |
| `clip` | 272 px (videoklip i vandret række på mobil) |

- **Billedformater:** `aspect-portrait` 4:5 (projektkort, galleri), `aspect-landscape` 3:2 (bredt projektkort, ydelser på mobil), `aspect-square` 1:1 (reserve), `aspect-story` 9:16 (videoklip).

- **Rytme:** generøs luft. Varier layoutet mellem sektioner:
  - fuld bredde
  - asymmetrisk 60/40 eller 7/5
  - billede ved siden af tekst
  - stort citat
  - Brug aldrig fem ens kortgrids.
- **Hero:** teksten står nederst til venstre (spaak). Højre side er tom, så fotoet (senere videoen) får plads. Tillidsstriben står nederst.
- **Sektionsrytme på forsiden** (runde 2: færre hårde farveskift – papir og lys eg toner blødt over i hinanden):

| Sektion | Flade | Layout |
|---|---|---|
| Hero | valnød over montagen af Tonnys klip (poster på mobil) | tekst nederst til venstre |
| `#ydelser` "Fra tag til terrasse" | papir, `section-sm` | 4 lige høje billedkort på én række (2 × 2 på mobil) + én linje "Tonny laver også …" med link |
| `#projekter` | papir | 1 stort + 4 små + 1 bredt + lys CTA-flise; klip; "Se flere" |
| `#anmeldelser` | papir → lys eg → papir (`.tone-soft`) | Centreret: bedømmelse øverst, Fernandos citat stort, to mindre citater på én række |
| `#om-tonny` | papir | portræt (DEMO) + varevogn i overlap, kort tekst |
| `#tilbud` (kontakt) | papir → lys eg (`.tone-soft-in`) | stort telefonnummer + kort formular |
| Billedbånd | lys eg → foto → valnød (`.band`) | Tonnys reol, binder kontakt og footer sammen |
| Footer | valnød | 3 kolonner + bundlinje (eneste sted med CVR) |

- **Bløde overgange:** `.tone-soft` og `.tone-soft-in` lader lys eg tone ind (og ud) over sektionens luft (`section`-afstanden) i stedet for en hård kant. Billedbåndet før footeren toner fra lys eg ind i fotoet og ud i valnød.
- **Skillelinjer (`--rule`):** `line-light` på papir og `text` 16 % på lys eg, så stregerne kan ses på begge flader. Bruges af lister, citatkort, projektkort og kontaktlister.
- **Breakpoints:** Tailwind-standard (`sm` 640, `md` 768, `lg` 1024, `xl` 1280) + `xs` 360. Desktop-navigation vises fra `lg`.
- **Smalle telefoner (under `xs`, 360 px):** headerens mellemrum er 12 px i stedet for 24 px. Logoets hus er 24 px højt i stedet for 28 px, og "NORDSJÆLLAND" står med `tracking-wider`. Forhoveder bruger `tracking-wider` (0,12em) i stedet for `widest`, så "Tømrer & snedker · Birkerød" holder én linje ned til ca. 300 px. Hero-forhovedet har hårde mellemrum omkring "·", så "· Birkerød" aldrig står alene. Testet ved 317, 320, 360 og 375 px: menuknappen er inden for kanten, og der er ingen vandret scroll.

## 4. Hjørner, kanter og skygger

- **Hjørner:**
  - Knapper og felter: `radius-xs` (2 px).
  - Kort og billeder: 0.
  - `radius-pill` bruges **kun** til rating-pillen.
- **Kanter:**

| Token | Værdi | Brug |
|---|---|---|
| `border-hair` | 1 px | Skillelinjer, felter, kort |
| `border-bold` | 1,5 px | Knapkanter, understregninger |
| `border-mark` | 2 px | Accent-streg |

- **Fokus:** `focus-width` 2 px og `focus-offset` 3 px. Standard er `accent-deep` (lyse flader). Inden i `.on-dark` og `.site-header` bruges `accent`, og på banneret `ink`. Fokus er altid synligt ved tastatur.
- **Skygger** (sparsomt):
  - `shadow-lift`: lightbox og kort i hover.
  - `shadow-panel`: mobilmenuen.
  - Ingen andre skygger.

## 5. Komponenter

### Knapper (`.btn`)
- **Form:** kantede, Barlow 600 VERSALER med bogstavafstand 0,06em, 52 px høje og 28 px vandret padding. `.btn-sm` er 40 px.

| Klasse | Baggrund | Udseende | Hover |
|---|---|---|---|
| `.btn-primary` | Mørk og lys | Rav udfyldt, `ink`-tekst | Rav blandet 12 % med `ink` |
| `.btn-outline` | Mørk | Varm hvid kant 35 % | Kant 100 % + 8 % hvid flade |
| `.btn-dark` | Lys | Valnød udfyldt, varm hvid tekst | `ink-2` |
| `.btn-outline-dark` | Lys | Valnød kant 30 % | Kant 100 % + 5 % flade |

- **Pil:** `.btn-arrow` glider 3 px ved hover.
- **Rækkefølge:** primær først og altid dominerende, sekundær ved siden af. En knap står altid tæt på den tekst, den hører til.
- **Tekster:** "Få et tilbud", "Ring 25 61 11 38", "Send til Tonny". Ingen SaaS-tone ("Get started", "Book a demo").
- **Tekstlink:** `.link-arrow` er versaler med 1,5 px understregning og pil.

### Rating-pille (`.rating-pill`)
- Stort tal i Anton (5,0 – tilladt, fordi det står i hero), fem stjerner i `accent` og "4 anmeldelser på Google".
- Fuld radius, 1 px kant i 12 % hvid, `ink-2` 72 % og blur.
- Tallene er ægte (Google Maps). Bedømmelsen står kun her i hero og gentages ikke i tillidsstriben.

### Tillidsstribe (`.trust-strip`)
- Fuld bredde nederst i hero med en 1 px topstreg, der toner ud mod venstre, og lodrette skillelinjer i 10 % hvid.
- 4 celler fra `lg` (1024) og 2×2 under (ellers knækker "Hverdage 07–17" ved 768). Hver celle har et lille Lucide-ikon i `accent` og tekst i `white-muted`.
- Indhold: Birkerød · Hele Sjælland `VERIFICÉR` · Gratis tilbud `VERIFICÉR` · Hverdage 07–17 `VERIFICÉR`.

### Banner (`.banner`)
- 40 px højt i `accent` med `ink`-tekst: "Få et uforpligtende tilbud – ring **25 61 11 38**" (`tel:`-link).

### Navigation (`.site-header`)
- Sticky. Ligger gennemsigtigt over hero og får `ink` 78 % + blur (14 px) + hårlinje ved scroll (`.is-scrolled`).
- **Logo:** til venstre.
- **Links i midten:** Barlow 600 VERSALER 13 px med accent-understregning, der vokser ind fra venstre ved hover.
- **Til højre:** "Ring" (outline) og "Få tilbud" (primær). Ring-knappen vises kun som ikon mellem `lg` og `xl`.
- **Mobil:** logo, ring-ikon og burger. Knapgruppen er `flex-none`, så den aldrig bliver presset ud over kanten.

### Mobilmenu (`.menu-panel`) – lys variant
- Fuld højde, glider ind fra højre (420 ms), maks. 416 px bred. **Lys `paper`-flade** med `text`-tekst og `shadow-panel`, så menuen ikke føles tung oven på den mørke hero.
- **Baggrund bag panelet (`.menu-backdrop`):** `ink` 55 % + blur 4 px (`--blur-backdrop`).
- **Top:** forhoved "Menu" i `text-muted` og en mørk luk-knap (`.icon-btn--dark`: `ink`-ikon, kant `ink` 30 %).
- **Links:** Barlow 600 `text-h3` med stort begyndelsesbogstav og `line-light`-streger, uden numre. Hover: `accent-deep`. Linkene glider ind én ad gangen (`duration-panel`, 120 ms forskydning).
- **Nederst** (over en `line-light`-streg): "Få et tilbud" (`btn-primary`, rav), "Ring 25 61 11 38" (`btn-outline-dark`) og e-mail i `text-muted`.
- **Fokus:** ved åbning får selve panelet fokus (`tabindex="-1"`, ingen ring), så der ikke står en orange fokusring på krydset efter et tryk. Tab går videre til krydset og linkene, og fokus holdes i panelet.
- **Lukker ved:** klik på link, krydset, klik udenfor (backdrop) og Escape. Fokus vender tilbage til burgeren.

### Formularfelter (`.field`)
- **Placering:** formularen står på lys eg (`paper-2`) eller papir – aldrig på mørk i denne retning.
- **Label:** Barlow 600 15 px i `text` med almindelige bogstaver. Påkrævede felter markeres med `*` i `accent-deep`.
- **Felter:** varm hvid flade, 52 px høje, 1 px kant i `text` 28 %, 2 px hjørner.
- **Tilstande:**
  - Hover: kant 35 %.
  - Fokus: `accent-deep`-kant + ring.
  - Fejl (`.is-invalid`): dobbelt `error`-kant (kant + indvendig 1 px) og besked under feltet med Lucide `CircleAlert` + tekst i Barlow 500. Farven står aldrig alene.
- **Kontaktformularen** har kun tre felter: Navn*, Telefon* og "Hvad drejer det sig om?". `.field__select` og `.choice` findes stadig i CSS'en, men bruges ikke på siden.

### Kort
- **Projektkort (`.project-card`):** billede i 4:5 uden hjørner og uden skygge. Titel i Barlow 600 22 px og meta til højre (by, antal billeder). Små kort stabler titel og meta. Billedet zoomer til 1,03 over 700 ms ved hover.
- **Citatkort (`.quote-card`):** hårlinje øverst, citat i `text-lead` Barlow 500, accent-stjerner og fornavn + forbogstav.
- **Ydelser (`.services`, `.service`):** fire lige høje billedkort i 4:5, 2 kolonner på mobil og 4 på én række fra `lg`. Titel i `text-title` (17 px på mobil), én kort linje i `text-small` `text-muted`. Ingen forskydning, ingen ikoner, ingen numre. Lige under står resten af ydelserne i én linje (`.services-more`, hårlinje over) med "Spørg om din opgave" til sidst – på egen linje under `xl`.
- **Placeholders:** `.ph` er dashed accent-understregning i tekst (`[VIRKSOMHEDSFORM]`). `.ph-media` er en stribet `paper-2`-flade med ikon og label (`[PORTRÆT AF TONNY]`). Placeholders skal se færdige ud og markeres `<!-- DEMO -->`.
- **Projektbyer:** demoen viser "Nordsjælland" i stedet for `[BY]`. Det er markeret `<!-- DEMO -->`, og de rigtige byer skal komme fra Tonny.

### Sektionskomponenter (fase 4)
- **Projektgrid (`.projects-grid`):** 2 kolonner på mobil, 12 på desktop. `--feature` (6 kolonner × 2 rækker, billedet fylder højden), `--small` (3), `--wide` (8, 3:2) og en lys `.project-cta` (4, `paper-2`). Kortene er `<button>`, der åbner lightboxen. By = "Nordsjælland" (DEMO).
- **Lightbox (`.lightbox`, native `<dialog>`):** fuld flade i `ink`, titel i Barlow 600, billede centreret (absolut placeret, så det altid passer i højden), tæller + billedtekst nederst, pile i `icon-btn`. Piletaster, swipe, Escape og klik ved siden af billedet. Dialogen får selv fokus ved åbning; fokus vender tilbage til kortet.
- **Videoklip (`.clips`):** stående 9:16-kort, vandret scroll-snap på mobil og 5 kolonner fra `lg`. Afspilknap i rav (`radius-xs`). `preload="none"` – videoen hentes først ved tryk, og kun ét klip spiller ad gangen.
- **Se flere (`details.more`):** `btn-outline-dark` som `summary`, 2/3/6 kolonner. Billederne hentes først, når listen foldes ud.
- **Anmeldelser (centreret):** bedømmelsen øverst (`.reviews-head`: `.review-score` i Barlow 600 `text-h2`, fem stjerner på 20 px, "4 anmeldelser på Google · Se dem på Google"). Overskriften er kun for skærmlæsere. Fernandos citat står stort i `t-quote` (`.review-main`, maks. `narrow`). De to andre står mindre som `.quote-card` på én række (`.review-rest`, 2 kolonner fra `sm`). Ingen forklarende tekst. Navnelinjen ombrydes, men navnet knækker aldrig.
- **Kontakt (`#tilbud`, `.tel-big`):** "Ring til Tonny" + telefonnummeret i Barlow 600 `text-phone` med rav-understregning som det vigtigste, åbningstid og "gratis tilbud" i én linje. Ved siden af en kort formular. E-mail, adresse og CVR står kun i footeren – ingen gentagelser.
- **Formular:** validerer navn (påkrævet) og telefon (8 cifre, `+45` tilladt) ved blur og submit. Første fejl får fokus; tak-boksen (`role="status"`) får fokus. Sender intet (DEMO).
- **Billedbånd (`.band`):** Tonnys indbyggede reol (liggende, 1920 px), dekorativt, mellem kontakt og footer. Toner fra `paper-2` ind i fotoet og ud i `ink`.
- **Links (`.link-arrow`):** Barlow 600 17 px med almindelige bogstaver, 1,5 px rav-understregning (bliver tekstfarvet ved hover) og en pil, der glider 3 px.
- **Footer (`.site-footer`):** `ink`, titler i Barlow 600 `white-muted` med almindelige bogstaver, links i `white` med rav ved hover. Adressen linker til Google Maps. Bundlinje: © år, navn, `[VIRKSOMHEDSFORM]` (DEMO) og CVR – **det eneste sted med CVR**.
- **Tekstside (`.prose-page`):** privatlivspolitikken – Barlow-underoverskrifter, firkantede punkter i `accent-deep`, maks. `prose`-bredde.

### Ikoner
- Kun **Lucide** (`@lucide/astro`), stregtykkelse 1,75–2, sparsomt. Aldrig emojis.

## 6. Billeder og video
- **Hero (`Hero.astro`, `.hero`):** banner + hero fylder én skærmhøjde (`100svh` minus banner). Tekst nederst til venstre, tillidsstribe nederst.
  - **Montage (valgt i runde 3):** fem af Tonnys egne klip → `public/media/hero-montage.mp4` (kopi i `assets/videoer/afledt/`). 1280×720, H.264 (VideoToolbox, ~2,1 Mbit/s), uden lyd og metadata, 13 s, 3,4 MB.
    - Klip (2,6 s alene + 0,6 s krydsfade): hårdttræsterrasse i lavt sollys (`200000694`, 5,0 s) → tegltag på lægter (`200000688`, 2,6 s) → terrasse under opbygning med værktøj (`200000676`, 4,4 s) → skifertag (`200000692`, 1,0 s) → glasparti mod haven (`200000687`, 1,0 s) → tilbage til terrassen.
    - Hvert stående klip er beskåret til et 16:9-bånd og skaleret til 1280×720. Let varm grading (mætning 0,9, mellemtoner en anelse mørkere, +3 % rød/−3 % blå i mellemtoner) og let skarphed.
    - **Sømløs løkke:** første klip kopieres (`split`) og sættes ind igen til sidst. Der klippes 0,6 → 13,6 s ud, så løkken springer præcis ét billede.
    - **Poster (art direction via `<picture>`):** desktop = montagens første billede (`montage-desktop.jpg`, renderet fra kilden, widths 960/1280). Mobil, tablet og reduced motion = stående billede af hårdttræsterrassen med hegnet (`montage-mobil.jpg`, 1080×1920, `200000694` ved 9,0 s, widths 540/828/1080).
    - Posteren zoomer meget langsomt ind: `scale` 1,00 → `zoom-scale` 1,06 over `duration-zoom` 20 s, lineært, én gang. Det er den bevægelse, mobil og tablet får.
    - `<video>` hentes og afspilles kun fra `lg` og uden reduced motion, og fader ind over posteren. Mobil, tablet og reduced motion henter aldrig videoen.
    - **Fravalgt i runde 3:** stillbilledet af sommerhuset med terrassen i trin (`assets/billeder/200000272`, udsnit 1199×800 på desktop, og `200000442` på mobil). Det gamle bløde loop fra `IMG_5658` ligger i `assets/videoer/afledt/hero-loop-midlertidig.mp4` og deployes ikke.
  - **H1:** to faste linjer ("Tømreren du" / "ringer til igen"), hver i en maske (`.hero-line`, `overflow: hidden` med 0,08em/0,14em luft, så Ø's skråstreg ikke klippes). Glider op fra 110 % over `duration-line` 900 ms, `ease-out`, start efter `delay-line` 200 ms og `stagger-line` 140 ms mellem linjerne.
  - **Overlay (`.hero-overlay`, alt i `ink`/valnød):**
    - Mobil/tablet: flad 45 % + top 65 % → 0 (26 %) + bund 92 % → 80 % (50 %) → 0 (95 %). Teksten står over næsten hele højden, så fotoet er mørkere her.
    - Desktop: flad 10 % + top 55 % → 0 (20 %) + bund 90 % → 62 % (16 %) → 30 % (30 %) → 0 (50 %) (runde 3: tillidsstriben holder kontrasten over de lyse videoklip) + venstre i faste bredder (runde 3, mørkere): 92 % → 88 % (36rem) → 70 % (48rem) → 30 % (60rem) → 0 (74rem). Roligt og mørkt bag hele tekstblokken, lyst over motivet til højre.
  - **Hero-brødtekst:** `white` (ikke `white-muted`) for kontrast over de lyse klip.
  - **Forhoved i hero:** fuld `white` (ikke `white-muted`) for kontrast over de lyse klip.
  - **Kontrast målt på den lyseste pixel bag teksten** ved 1440, 1024, 768, 375 og 320 px (runde 3; fra `lg` den lyseste pixel over 11 tidspunkter i løkken, under `lg` posteren): H1 ≥ 5,8:1, brødtekst ≥ 8,0:1, forhoved ≥ 7,3:1, tillidsstribe ≥ 4,9:1, navigation ≥ 10,5:1.
- **Projekter og "Om Tonny":** lyse, rolige dagslysbilleder (m4) i ensartet 4:5- eller 3:2-beskæring. Der står aldrig hvid tekst direkte på lyse fotos.
- **Kildemateriale:** kun Tonnys eget materiale (`assets/`, se `assets/oversigt.md`). Billeder lægges i `src/assets/` og optimeres af Astro til AVIF/WebP med `loading="lazy"` (undtagen hero).
- **Video:** H.264 MP4 uden lyd og uden metadata (`-map_metadata -1`, fjerner GPS).
- **Galleriklip (`public/media/klip/`):** 540×960 – samme størrelse som kortene på retina – H.264 (VideoToolbox) 1,1 Mbit/s, 7,3 MB i alt for de fem (før 720×1280 ved 1,75 Mbit/s, 11,6 MB). Klippet fra originalerne i `assets/videoer/`: terrasse `200000676` 0–12 s, tegltag `200000688` 3–14 s, glasparti `200000687` 0,5–13,5 s, skifertag `200000693` 0–5,2 s, solterrasse `200000694` 0–12 s.

## 7. Bevægelse

| Token | Værdi | Brug |
|---|---|---|
| `ease-out` | cubic-bezier(.22, 1, .36, 1) | Hover, menu, billeder |
| `ease-soft` | cubic-bezier(.33, 1, .68, 1) | Scroll-reveal (starter roligere) |
| `ease-in-out` | cubic-bezier(.65, 0, .35, 1) | Reserve |
| `duration-fast` | 160 ms | Hover på knapper og links |
| `duration-base` | 240 ms | Nav-baggrund, kanter, pile |
| `duration-panel` | 420 ms | Mobilmenu ind/ud |
| `duration-reveal` | 1000 ms | Fade + glid op ved scroll (blødere, runde 2) |
| `duration-image` | 700 ms | Billedzoom ved hover |
| `stagger` | 120 ms | Forskydning mellem elementer |
| `reveal-distance` | 16 px | Hvor langt indhold glider op (kort = roligt) |
| `hover-scale` | 1,03 | Billedzoom |
| `nudge` | 3 px | Pil ved hover |
| `duration-line` | 900 ms | Hero-H1 glider op linje for linje ved load (`ease-out`) |
| `delay-line` | 200 ms | Før første linje starter |
| `stagger-line` | 140 ms | Mellem linjerne |
| `duration-zoom` | 20 s | Hero-posteren zoomer langsomt ind (lineært, én gang) |
| `zoom-scale` | 1,06 | Slutstørrelse for hero-zoom |

- **Reveal:** elementer, der står i første skærmbillede ved load (fx hele hero), animerer ind med det samme. Resten: elementer med `data-reveal` (og `style="--i:n"` for forskydning) fader ind og glider op, når de kommer i syne (IntersectionObserver). Det er kun aktivt med JS (`html.js`), så indhold aldrig er skjult uden JS.
- **Blød scroll** til ankre via `scroll-behavior: smooth` og `scroll-padding-top` = nav-højde.
- **`prefers-reduced-motion: reduce`:** alle transitions og animationer slås fra (`animation: none` på H1-linjerne og hero-zoomen), indhold vises straks, og hero viser kun poster-billedet (ingen video, ingen zoom).

## 8. Undgå altid
- Lilla/blå tech-gradienter, glødende blobs og neon-skygger.
- Inter, Roboto eller Arial som overskriftsfont. Tynde, elegante fonte.
- Emojis som ikoner. Tre ens kort med ikon + overskrift + to linjer.
- Klichéer: "Velkommen til …", "Vi brænder for …", "Kvalitet og service i højsædet", "Skræddersyede løsninger", "Din partner i …", "… til næste niveau".
- H1 der kun er firmanavn + by. For mange elementer i hero. Lange tekstblokke.
- Hårdkodede farver, fonte eller afstande uden for `@theme`.
  - Undtagelser, der kræver en bogstavelig værdi: `<meta name="theme-color">` og favicon/OG-filer. De bruger samme hex som `ink` (#2A1C12) og `white`.
