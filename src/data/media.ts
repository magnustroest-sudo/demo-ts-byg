// Tonnys egne billeder og videoer (hentet fra den gamle side, se assets/oversigt.md).
// Kopieret til src/assets uden metadata (GPS fjernet) og optimeret af Astro ved build.
// DEMO: projektnavne er beskrivende titler, og byer mangler → "Nordsjælland" i demoen. Spørg Tonny.

// Projekter
import lejl1 from '../assets/projekter/lejlighed/01-stue.jpg';
import lejl2 from '../assets/projekter/lejlighed/02-koekken.jpg';
import lejl3 from '../assets/projekter/lejlighed/03-koekken-gang.jpg';
import lejl4 from '../assets/projekter/lejlighed/04-skabsvaeg.jpg';
import lejl5 from '../assets/projekter/lejlighed/05-bad.jpg';
import lejl6 from '../assets/projekter/lejlighed/06-bruseniche.jpg';
import lejl7 from '../assets/projekter/lejlighed/07-bryggers.jpg';
import lejl8 from '../assets/projekter/lejlighed/08-stue-2.jpg';
import lejl9 from '../assets/projekter/lejlighed/09-toilet.jpg';
import kvist1 from '../assets/projekter/kviste/01.jpg';
import kvist3 from '../assets/projekter/kviste/03.jpg';
import kvist4 from '../assets/projekter/kviste/04-stillads.jpg';
import soe1 from '../assets/projekter/soe/01.jpg';
import soe2 from '../assets/projekter/soe/02-trappe.jpg';
import soe3 from '../assets/projekter/soe/03-skraent.jpg';
import koek1 from '../assets/projekter/koekken/01.jpg';
import reol1 from '../assets/projekter/reol/01.jpg';
import reol2 from '../assets/projekter/reol/02-montering.jpg';
import trin1 from '../assets/projekter/trin/01.jpg';
import trin2 from '../assets/projekter/trin/02.jpg';
import trin3 from '../assets/projekter/trin/03.jpg';
import trin4 from '../assets/projekter/trin/04.jpg';

// Flere billeder
import f01 from '../assets/flere/01-terrasse-teglhus.jpg';
import f02 from '../assets/flere/02-glasudestue.jpg';
import f03 from '../assets/flere/03-hvidt-koekken.jpg';
import f04 from '../assets/flere/04-kvist-skifer.jpg';
import f05 from '../assets/flere/05-bad-ovenlys.jpg';
import f06 from '../assets/flere/06-hoveddoer.jpg';
import f07 from '../assets/flere/07-hardttrae-teglhus.jpg';
import f08 from '../assets/flere/08-koekken-trae.jpg';
import f09 from '../assets/flere/09-skifertag-ovenlys.jpg';
import f10 from '../assets/flere/10-anneks.jpg';
import f11 from '../assets/flere/11-trappe-foer.jpg';
import f12 from '../assets/flere/12-trappe-efter.jpg';
import f13 from '../assets/flere/13-tagterrasse.jpg';
import f14 from '../assets/flere/14-koekkenoe-hvid.jpg';
import f15 from '../assets/flere/15-ovenlys-indefra.jpg';
import f16 from '../assets/flere/16-carport.jpg';
import f17 from '../assets/flere/17-panelvaeg.jpg';
import f18 from '../assets/flere/18-altan.jpg';
import f19 from '../assets/flere/19-skabsvaeg.jpg';
import f20 from '../assets/flere/20-traegulv.jpg';
import f21 from '../assets/flere/21-lamelhegn.jpg';
import f22 from '../assets/flere/22-indkoersel.jpg';
import f23 from '../assets/flere/23-braendeskur.jpg';
import f24 from '../assets/flere/24-traefaeldning.jpg';

// Plakater til videoklip
import pTerrasse from '../assets/klip/terrasse.jpg';
import pTegltag from '../assets/klip/tegltag.jpg';
import pGlasparti from '../assets/klip/glasparti.jpg';
import pSkifertag from '../assets/klip/skifertag.jpg';
import pSolterrasse from '../assets/klip/solterrasse.jpg';

export type Photo = { src: ImageMetadata; alt: string };
export type Project = {
  id: string;
  title: string;
  /** Kort linje i lightboxen – kun hvad billederne viser. */
  note: string;
  layout: 'feature' | 'small' | 'wide';
  photos: Photo[];
};

export const projects: Project[] = [
  {
    id: 'lejlighed',
    title: 'Renovering af lejlighed',
    note: 'Stue, køkken, bad, bryggers og skabsvægge – med sildebensparket.',
    layout: 'feature',
    photos: [
      { src: lejl1, alt: 'Lys stue med sildebensparket og hvide dobbeltdøre' },
      { src: lejl2, alt: 'Hvidt køkken med sildebensparket' },
      { src: lejl3, alt: 'Køkkenet set fra gangen' },
      { src: lejl4, alt: 'Hvid skabsvæg med indbygget ovn og åben niche i træ' },
      { src: lejl5, alt: 'Badeværelse med lyse fliser' },
      { src: lejl6, alt: 'Bruseniche med mørke fliser og rundt spejl' },
      { src: lejl7, alt: 'Bryggers med vaskesøjle og sildebensparket' },
      { src: lejl8, alt: 'Stue med sildebensparket og to vinduer' },
      { src: lejl9, alt: 'Toilet med indbyggede hylder' },
    ],
  },
  {
    id: 'kviste',
    title: 'Kviste i tegltag',
    note: 'Nye kviste med hvid beklædning i et rødt tegltag.',
    layout: 'small',
    photos: [
      { src: kvist1, alt: 'Tre nye kviste i et rødt tegltag over en blomsterhave' },
      { src: kvist3, alt: 'Kvist med hvid beklædning i rødt tegltag, tæt på' },
      { src: kvist4, alt: 'Kvist under opbygning med stillads' },
    ],
  },
  {
    id: 'soe',
    title: 'Terrasse ved søen',
    note: 'Terrasse og trappe på en skrænt ned mod vandet.',
    layout: 'small',
    photos: [
      { src: soe1, alt: 'Terrasse i lyst træ på en græsskrænt ned mod en sø' },
      { src: soe2, alt: 'Trappe og terrasse ned mod søen' },
      { src: soe3, alt: 'Trappe op ad skrænten til huset' },
    ],
  },
  {
    id: 'koekken',
    title: 'Køkken med ø',
    note: 'Køkkenø med barstole og lyst plankegulv.',
    layout: 'small',
    photos: [{ src: koek1, alt: 'Lyst køkken med køkkenø, to barstole og lyst plankegulv' }],
  },
  {
    id: 'trin',
    title: 'Terrasse i trin',
    note: 'Trappeterrasse i fyr rundt om et sommerhus.',
    layout: 'small',
    photos: [
      { src: trin2, alt: 'Langt terrassedæk i varm fyr langs et sommerhus' },
      { src: trin1, alt: 'Sommerhus med trappeterrasse i fyr i sol' },
      { src: trin3, alt: 'Trappeterrasse med havemøbler' },
      { src: trin4, alt: 'Trappeterrassen rundt om hjørnet mod plænen' },
    ],
  },
  {
    id: 'reol',
    title: 'Indbygget reol',
    note: 'Snedkerreol med skabe og lys – færdig og under montering.',
    layout: 'wide',
    photos: [
      { src: reol1, alt: 'Hvid indbygget reol med skabe, hylder og lys i en stue' },
      { src: reol2, alt: 'Reolen under montering' },
    ],
  },
];

export const morePhotos: Photo[] = [
  { src: f01, alt: 'Terrasse i lyst træ ved teglhus med glasgavl' },
  { src: f02, alt: 'Glasudestue med sorte profiler og mørkt dæk' },
  { src: f03, alt: 'Hvidt køkken i et langt rum' },
  { src: f04, alt: 'Ny kvist i skifertag' },
  { src: f05, alt: 'Badeværelse med ovenlys og messingarmatur' },
  { src: f06, alt: 'Ny sort hoveddør' },
  { src: f07, alt: 'Hårdttræsterrasse ved nyt teglhus' },
  { src: f08, alt: 'Køkken i lyst træ' },
  { src: f09, alt: 'Skifertag med ovenlys under oplægning' },
  { src: f10, alt: 'Sort beklædt anneks med ny dør og trædæk' },
  { src: f11, alt: 'Trappetrin før afhøvling' },
  { src: f12, alt: 'De samme trappetrin efter afhøvling' },
  { src: f13, alt: 'Tagterrasse i træ på fladt tag' },
  { src: f14, alt: 'Hvid køkkenø og nyt gulv' },
  { src: f15, alt: 'Ovenlysvindue set indefra i et træloft' },
  { src: f16, alt: 'Carport ved villa' },
  { src: f17, alt: 'Lyst rum med brændeovn og panelvæg' },
  { src: f18, alt: 'Altan med lodret plankeværk' },
  { src: f19, alt: 'Grå skabsvæg med indbygget ovn' },
  { src: f20, alt: 'Lyst trægulv lagt i køkken' },
  { src: f21, alt: 'Lamelhegn i træ' },
  { src: f22, alt: 'Ny belægning i indkørsel' },
  { src: f23, alt: 'Brændeskur i træ' },
  { src: f24, alt: 'Træfældning – klatrer i trækronen' },
];

export const clips = [
  { id: 'terrasse', src: '/media/klip/terrasse.mp4', poster: pTerrasse, title: 'Terrassen tager form', alt: 'Terrasse i trykimprægneret træ under opbygning' },
  { id: 'tegltag', src: '/media/klip/tegltag.mp4', poster: pTegltag, title: 'Nyt tegltag', alt: 'Tegltag under renovering med lægter og stillads' },
  { id: 'glasparti', src: '/media/klip/glasparti.mp4', poster: pGlasparti, title: 'Glaspartier på plads', alt: 'Glaspartier skubbes på en glasoverdækning' },
  { id: 'skifertag', src: '/media/klip/skifertag.mp4', poster: pSkifertag, title: 'Skifertag', alt: 'Kameraet glider langs et nyt mørkt tag' },
  { id: 'solterrasse', src: '/media/klip/solterrasse.mp4', poster: pSolterrasse, title: 'Hårdttræ i aftensol', alt: 'Hårdttræsterrasse og stakit i lavt sollys' },
] as const;
