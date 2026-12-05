// Én kilde til virksomhedens fakta. Kilder: Rådata/rådata.md (Google Maps),
// den eksisterende hjemmeside (markeret verify) og brief.
// Felter med `verify: true` er påstande fra den gamle side → VERIFICÉR MED KUNDEN.
// Felter med `demo: true` er placeholders → DEMO.

export const site = {
  name: 'TS-byg Nordsjælland',
  // VERIFICÉR MED KUNDEN: efternavnet bruges ikke på siden, før Tonny har bekræftet det.
  // Gammel side: "etableret af Tonny Sibbert", "Indehaver". Brug ownerFirst indtil da.
  owner: 'Tonny Sibbert',
  ownerFirst: 'Tonny',
  trade: 'Tømrer og snedker',
  city: 'Birkerød',
  // DEMO: demo-URL, så canonical/OG/schema ikke peger på kundens rigtige domæne.
  // Ved lancering: 'https://www.byg-nordsjælland.dk/' (og `site` i astro.config.mjs).
  url: 'https://demo-ts-byg.vercel.app/',
  phone: { display: '25 61 11 38', intl: '+45 25 61 11 38', href: 'tel:+4525611138' },
  email: { display: 'Tonnysibbertbyg@outlook.dk', href: 'mailto:Tonnysibbertbyg@outlook.dk' },
  address: {
    street: 'Ravnsnæsvej 218',
    postalCode: '3460',
    city: 'Birkerød',
    country: 'DK',
    mapsHref: 'https://www.google.com/maps/search/?api=1&query=TS-byg+Nordsj%C3%A6lland+Ravnsn%C3%A6svej+218+3460+Birker%C3%B8d',
  },
  // Maps: hverdage 07.00–17.00. Gammel side: "7-18". → VERIFICÉR
  hours: { label: 'Hverdage 07.00–17.00', short: 'Hverdage 07–17', schema: ['Mo-Fr 07:00-17:00'], verify: true },
  serviceArea: { label: 'Hele Sjælland', long: 'hele Sjælland og Hovedstadsområdet', verify: true },
  cvr: '43023667',
  companyForm: { value: '[VIRKSOMHEDSFORM]', demo: true },
  rating: { value: '5,0', count: 4, source: 'Google' }, // ægte tal fra Maps
  claims: {
    freeQuote: { label: 'Gratis tilbud', verify: true }, // gammel side: "Gratis og uforpligtende tilbud"
    experience: { label: 'mere end 20 års erfaring', verify: true },
    insured: { label: 'fuldt forsikret', verify: true },
  },
} as const;

// De 11 ydelser fra /tjenester/ på den gamle side. De fire første vises med billede i #ydelser,
// resten står samlet i én linje ("Tonny laver også …").
export const services = [
  'Tag og renovering',
  'Køkken og garderobe',
  'Gulv og lofter',
  'Gulvafhøvling og behandling',
  'Terrasser og hegn',
  'Totalentreprise',
  'Vinduer og døre',
  'Byg og anlæg',
  'Malerarbejde og spartling',
  'Nedrivning og bortskaffelse',
  'Træfældning og beskæring',
] as const;

// Citater: KUN de danske originaltekster, ordret (rådata.md). Fornavn + forbogstav.
export const reviews = [
  {
    name: 'Fernando M.',
    when: 'for 10 måneder siden',
    text: 'Vi har brugt Tonny til flere forskellige opgaver, og vi er altid blevet mødt med høj kvalitet og professionalisme. Tonny er ekstremt punktlig, holder sine aftaler og leverer et stykke arbejde, der er både grundigt og veludført.',
  },
  {
    name: 'Frederik B.',
    when: 'for 6 måneder siden',
    text: 'Vi har haft Tonny og Co til at lave en del forskellige tømmer opgaver og har kun pæne ord at sige om Tonny. Han er pålidelig, professionel og dygtig til sit arbejde.',
  },
  {
    name: 'Charlotte J.',
    when: 'for 10 måneder siden',
    text: 'Professionel og pålidelig tømrer! Vi kan varmt anbefale TS Byg Nordsjælland. Tonny har været en uvurderlig hjælp …',
  },
] as const;

export const nav = [
  { href: '#ydelser', label: 'Ydelser' },
  { href: '#projekter', label: 'Projekter' },
  { href: '#anmeldelser', label: 'Anmeldelser' },
  { href: '#om-tonny', label: 'Om Tonny' },
  { href: '#tilbud', label: 'Kontakt' },
] as const;
