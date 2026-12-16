# NordLiving – Kundeserviceplatform

NordLiving er udviklet i Fordybelsesspor II på multimediedesigneruddannelsens
3. semester med specialisering i webudvikling. Projektet er bygget med
React, TypeScript, Vite og SCSS.

Platformen hjælper medarbejdere i en webshop med møbler og boliginteriør
med at vurdere og besvare kundehenvendelser. Medarbejderen kan skrive
svaret selv eller bruge et simuleret AI-forslag som udgangspunkt.

## Lokal opsætning

Installér Node.js 24 LTS med npm. Kør følgende fra projektets rod.

```bash
npm ci
npm run dev
```

Åbn den adresse, som terminalen viser.

## Funktioner

- Simuleret login med personalenummer og mulighed for at logge af.
- Indbakke med dynamiske nøgletal for nye sager, høj prioritet og aktive sager.
- Søgning på kundenavn og emne, filtre for status, kategori og prioritet samt sortering efter prioritet eller ventetid.
- Manuel vurdering af kategori og prioritet samt redigering af svar.
- AI-forslag med resumé, kategori, prioritet, svarudkast og eventuelle kontrolpunkter.
- Mulighed for at redigere, godkende eller afvise AI-forslag.
- Relevante retningslinjer under kundens besked og en samlet oversigt i menuen.
- Skrivebeskyttet visning af afsluttede sager og tidligere svar.

## Afprøvning

Log ind med et fiktivt personalenummer, f.eks. `123`. Ved opstart indeholder
indbakken seks aktive sager. To sager ligger under **Afsluttede sager**.

**Manuel behandling**  
Åbn en ny sag. Status skifter til **Under behandling**. Kontrollér kategori
og prioritet, skriv et svar, og vælg **Send svar**. Sagen flyttes til
**Afsluttede sager**.

**AI-assisteret behandling**  
Åbn en anden sag, og vælg **Analysér med AI**. Sammenhold forslaget med
kundens besked og retningslinjerne. Redigér forslaget efter behov.
**Godkend forslag** overfører kategori, prioritet og svar til arbejdsfelterne.
**Afvis forslag** bevarer medarbejderens egne oplysninger. Kun **Send svar**
afslutter sagen.

**Log af** bevarer ændringerne i den aktuelle session. Genindlæs siden
for at vende tilbage til velkomstsiden med de oprindelige data.

## Data og lagring

- `public/data/inquiries.json` indeholder fiktive kunder, ordrer, henvendelser, svar og faste, simulerede AI-forslag.
- `public/data/guidelines.json` indeholder seks interne retningslinjer.

Ved opstart kalder `App.tsx` funktionen `loadNordLivingData` fra `useEffect`.
Den fælles funktion `readJson` henter begge filer parallelt med `fetch` og
`Promise.all`. Indlæsningen kontrollerer bl.a. obligatoriske oplysninger,
gyldige kategorier, prioriteter og statusser samt unikke sagsnumre.
`App.tsx` gemmer de validerede data i React-state eller viser en fejl,
hvis en af filerne ikke kan hentes eller valideres.

Ændringer i en sag og medarbejderens svar gemmes i React-state via callbacks.
Et AI-forslag redigeres lokalt i `InquiryPage`, indtil medarbejderen godkender det.
JSON-filerne ændres aldrig af brugerens handlinger. Der bruges hverken
`localStorage` eller database.

## Projektstruktur

| Sti | Ansvar |
|---|---|
| `src/` | `main.tsx` starter React. `App.tsx` styrer navigation og fælles data. |
| `src/api/loadNordLivingData.ts` | Indlæsning og kontrol af JSON-data |
| `src/assets/icons/` | SVG-ikoner til den fælles `Icon`-komponent |
| `src/components/` | Genanvendelige komponenter til formularer, navigation, indbakke og sager |
| `src/config/` | Valgmuligheder for kategori, prioritet og status |
| `src/pages/` | Login, indbakke og sagsbehandling |
| `src/templates/` | Layout for login, arbejdsområde og sagsvisning |
| `src/types/` | Fælles TypeScript-typer og interfaces |
| `src/utils/` | Ventetid, retningslinjer, søgning, filtrering, sortering og validering |
| `src/styles/` | Design tokens, grundstyling og SCSS fordelt efter funktion. `style.scss` samler filerne med `@use`. |
| `public/data/` | Lokale JSON-filer med henvendelser og retningslinjer |
| `docs/` | Testlederens noter til brugertesten |

Atomic Design kommer til udtryk i den måde, komponenterne er sat sammen på.
Eksempelvis indgår `PriorityBadge` og `Status` i `InquiryRow`, som genbruges i
`InquiryTable`. Siden `InboxPage` samler tabellen, filtrene og nøgletallene
i skabelonen `DashboardLayout`.

## Kommandoer

```bash
npm run dev      # Start den lokale udviklingsserver
npm run build    # Kontrollér TypeScript, og byg projektet i dist/
npm run preview  # Vis det seneste produktionsbuild lokalt
```

Kør `npm run build` før `npm run preview`.

## Manuel kontrol

1. Kontrollér, at et tomt eller ugyldigt personalenummer blokerer login. Log ind med `123`.
2. Kontrollér starttallene på fire nye, to med høj prioritet og seks aktive. Søg efter `Anna`, og vælg høj prioritet. Kontrollér, at resultatet er tomt, og at nøgletallene er uændrede. Nulstil filtrene, og prøv begge sorteringer.
3. Åbn en ny sag, ret kategori og prioritet, og skriv en kladde. Gå tilbage, og åbn sagen igen. Kontrollér, at ændringerne er bevaret.
4. Vælg **Analysér med AI**, og redigér udkastet. Kontrollér, at **Send svar** er deaktiveret. Afvis forslaget, og kontrollér, at den oprindelige kladde stadig står i svarfeltet.
5. Aktivér AI igen, ret forslaget, og godkend det. Kontrollér, at de redigerede værdier er overført, og at svaret stadig kan ændres.
6. Vælg **Send svar**. Kontrollér bekræftelsen, nøgletallene og den afsluttede sag. Sagen skal kun kunne læses, og knapperne til AI og afsendelse skal være skjult.
7. Log af og ind igen. Kontrollér, at sagen stadig er afsluttet. Genindlæs siden, log ind, og kontrollér, at de oprindelige sager og nøgletal er tilbage.

## Afgrænsning

NordLiving er en fiktiv virksomhed. Løsningen er en funktionel webprototype
uden egentlig autentifikation, backend, database, AI-API eller e-mailafsendelse.

AI-forslagene simuleres med faste JSON-data. Enkelte forslag indeholder
bevidste fejl til brugertest. Se [testlederens noter](docs/brugertest-ai.md)
for en beskrivelse af fejlene og de relevante observationer.
