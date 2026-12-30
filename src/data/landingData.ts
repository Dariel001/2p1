export const CHECKOUT_URL = 'https://manual-arteterapia.impultienda.ar/checkout';

export const HERO_VIDEO_URL =
  'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791240939624_video-landing-liviano.mp4';

export const BUNDLE_MOCKUP_URL =
  'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791239990480_academia-de-acuarela-creativa.webp';

export const CERTIFICATE_IMAGE_URL =
  'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791241575847_certificato-acquerello-creativo.webp';

export interface ProjectItem {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  level: 'Base' | 'Intermedio' | 'Creativo';
  duration: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    title: 'Tavola guidata 01',
    subtitle: 'Bozzetto essenziale, velature morbide e rifiniture finali',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791239989859_imagen-de-chatgpt-5-oct-2026-06-36-53-p-m-1.webp',
    level: 'Base',
    duration: '20 min',
  },
  {
    id: 2,
    title: 'Tavola guidata 02',
    subtitle: 'Controllo dell’acqua e transizioni tonali pulite',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791239989308_imagen-de-chatgpt-5-oct-2026-06-36-48-p-m-2.webp',
    level: 'Base',
    duration: '25 min',
  },
  {
    id: 3,
    title: 'Tavola guidata 03',
    subtitle: 'Sovrapposizione di strati trasparenti e luci naturali',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791239988756_imagen-de-chatgpt-5-oct-2026-06-36-47-p-m-1.webp',
    level: 'Base',
    duration: '25 min',
  },
  {
    id: 4,
    title: 'Tavola guidata 04',
    subtitle: 'Armonia cromatica con palette limitata a 3 pigmenti',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791239988114_imagen-de-chatgpt-5-oct-2026-06-36-54-p-m-3.webp',
    level: 'Intermedio',
    duration: '30 min',
  },
  {
    id: 5,
    title: 'Tavola guidata 05',
    subtitle: 'Gestione dei bordi morbidi e contrasti netti',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791239987469_imagen-de-chatgpt-5-oct-2026-06-36-54-p-m-2.webp',
    level: 'Intermedio',
    duration: '35 min',
  },
  {
    id: 6,
    title: 'Tavola guidata 06',
    subtitle: 'Costruzione del volume con ombre calde e fredde',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791239986892_imagen-de-chatgpt-5-oct-2026-06-36-57-p-m-8.webp',
    level: 'Intermedio',
    duration: '35 min',
  },
  {
    id: 7,
    title: 'Tavola guidata 07',
    subtitle: 'Texture leggere e dettagli finali a pennello sottile',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791239986243_imagen-de-chatgpt-5-oct-2026-06-36-56-p-m-7.webp',
    level: 'Creativo',
    duration: '40 min',
  },
  {
    id: 8,
    title: 'Tavola guidata 08',
    subtitle: 'Equilibrio tra spazi bianchi e macchie espressive',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791239985617_imagen-de-chatgpt-5-oct-2026-06-36-55-p-m-5.webp',
    level: 'Creativo',
    duration: '40 min',
  },
  {
    id: 9,
    title: 'Tavola guidata 09',
    subtitle: 'Stratificazione progressiva per profondità atmosferica',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791239984933_imagen-de-chatgpt-5-oct-2026-06-36-58-p-m-10.webp',
    level: 'Creativo',
    duration: '45 min',
  },
  {
    id: 10,
    title: 'Tavola guidata 10',
    subtitle: 'Rifinitura d’autore pronta da incorniciare o regalare',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791239984097_imagen-de-chatgpt-5-oct-2026-06-36-57-p-m-9.webp',
    level: 'Creativo',
    duration: '45 min',
  },
];

export interface MethodStep {
  number: string;
  title: string;
  short: string;
  detail: string;
  timeHint: string;
  outcome: string;
}

export const METHOD_STEPS: MethodStep[] = [
  {
    number: '01',
    title: 'Bozzetto semplice',
    short: 'Parti da una traccia chiara senza stress da disegno.',
    detail:
      'Ogni progetto si apre con forme geometriche semplici e guide visive proporzionate. Anche se non hai mai disegnato, sai esattamente dove appoggiare la matita prima di toccare il colore.',
    timeHint: 'Circa 5 minuti',
    outcome: 'Foglio pronto e composizione già bilanciata',
  },
  {
    number: '02',
    title: 'Prime velature',
    short: 'Stendi i colori chiari rispettando acqua e luce.',
    detail:
      'Ti mostriamo la quantità ideale di acqua e pigmento per ogni passaggio, evitando macchie indesiderate o colori spenti. Impari a lasciare respirare il bianco della carta.',
    timeHint: 'Circa 10 minuti',
    outcome: 'Fondo luminoso e sfumature trasparenti',
  },
  {
    number: '03',
    title: 'Strati e profondità',
    short: 'Costruisci volume con ombre, contrasti e texture.',
    detail:
      'Una volta asciutta la prima base, aggiungi i mezzitoni e i punti scuri nella sequenza corretta. È il momento in cui il foglio piatto prende vita e acquista tridimensionalità.',
    timeHint: 'Circa 10 minuti',
    outcome: 'Dipinto equilibrato con luce naturale',
  },
  {
    number: '04',
    title: 'Dettagli e firma',
    short: 'Completa i tocchi finali e conserva il tuo progresso.',
    detail:
      'Rifinisci solo ciò che attira lo sguardo con il pennello sottile, togli il nastro carta e goditi un’opera pulita, coerente e degna di essere incorniciata o regalata.',
    timeHint: 'Circa 5 minuti',
    outcome: 'Opera finita di cui essere fiera',
  },
];

export interface ComparisonRow {
  without: string;
  withMethod: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    without: 'Apri il quaderno e resti bloccata davanti al foglio bianco.',
    withMethod: 'Hai oltre 150 progetti in ordine di difficoltà: sai subito cosa dipingere oggi.',
  },
  {
    without: 'Mescoli i colori a caso e ottieni tinte fangose o troppo spente.',
    withMethod: 'Segui tabelle pratiche di miscele testate per ottenere tonalità pulite e luminose.',
  },
  {
    without: 'Salti da un tutorial su YouTube all’altro senza un vero filo logico.',
    withMethod: 'Segui un percorso unico diviso in 10 volumi progressivi, senza distrazioni.',
  },
  {
    without: 'Spendi soldi in pennelli o carte sbagliate che complicano ogni prova.',
    withMethod: 'Consulti la lista essenziale per livello e budget prima di fare qualsiasi acquisto.',
  },
];

export interface BonusItem {
  id: number;
  title: string;
  description: string;
  value: number;
  highlight: string;
  image: string;
}

export const BONUSES: BonusItem[] = [
  {
    id: 1,
    title: 'Guida alle miscele di colori',
    description:
      'Tabella scaricabile con oltre 40 combinazioni pronte per trovare la tonalità esatta senza sprecare pigmento né carta.',
    value: 27,
    highlight: '+40 combinazioni pronte',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791240854088_bonus-1-guida-alle-miscele-di-colori.webp',
  },
  {
    id: 2,
    title: 'Guida livello pro',
    description:
      'Tecniche avanzate spiegate in modo semplice: velature multiple, granulazione, mascheratura e gestione controllata degli strati.',
    value: 39,
    highlight: 'Tecniche avanzate passo passo',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791240855234_bonus-2-guida-livello-pro.webp',
  },
  {
    id: 3,
    title: 'Modelli di composizione',
    description:
      '5 schemi stampabili per organizzare i soggetti sul foglio con equilibrio professionale prima di intingere il pennello.',
    value: 15,
    highlight: '5 schemi stampabili',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791242794394_bonus-3-modelli-di-composizione-azul.webp',
  },
  {
    id: 4,
    title: 'Lista dei materiali essenziali',
    description:
      'Selezione ragionata di pennelli, grammatura della carta e set di colori suddivisa per livello di esperienza e budget.',
    value: 12,
    highlight: 'Risparmia su acquisti inutili',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791240857091_bonus-4-lista-dei-materiali-essenziali.webp',
  },
  {
    id: 5,
    title: 'Guida alla flora e ai botanicals',
    description:
      'Istruzioni dettagliate per dipingere petali, foglie, venature e rami armoniosi. Include 20 specie botaniche illustrate.',
    value: 22,
    highlight: '20 specie botaniche',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791240857719_bonus-5-guida-alla-flora-e-ai-botanicals.webp',
  },
  {
    id: 6,
    title: 'Tabella di marcia per principianti',
    description:
      'Piano guidato di 30 giorni con progetti ordinati dal più semplice al più ricco per trasformare la pratica in un’abitudine rilassante.',
    value: 17,
    highlight: 'Piano guidato 30 giorni',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791242793663_bonus-6-tabella-di-marcia-per-principianti-rojo-pavo-real.webp',
  },
  {
    id: 7,
    title: 'Palette di colori per stagione',
    description:
      '4 palette curate nei minimi dettagli — primavera, estate, autunno e inverno — con armonie già bilanciate da copiare subito.',
    value: 14,
    highlight: '4 palette stagionali',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791240859582_bonus-7-palette-di-colori-per-stagione.webp',
  },
];

export const CORE_VALUE = 51;
export const BONUS_TOTAL_VALUE = BONUSES.reduce((acc, b) => acc + b.value, 0); // 146
export const TOTAL_PACK_VALUE = CORE_VALUE + BONUS_TOTAL_VALUE; // 197
export const OFFER_PRICE = 19.9;

export interface TestimonialItem {
  id: number;
  artworkTitle: string;
  quote: string;
  author: string;
  role: string;
  city: string;
  image: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    artworkTitle: 'Tramonto in montagna',
    quote:
      'Non avrei mai pensato di poter dipingere qualcosa di così bello nella prima settimana. Ho già completato 12 progetti.',
    author: 'Chiara F.',
    role: 'Principiante',
    city: 'Milano',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791241193499_foto-1-atardecer-montana.webp',
  },
  {
    id: 2,
    artworkTitle: 'Carpe koi',
    quote:
      'La guida alle miscele di colori ha cambiato tutto. Prima mescolavo senza capire; ora i miei acquerelli sono completamente diversi.',
    author: 'Giulia M.',
    role: 'Hobbista',
    city: 'Roma',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791241194432_foto-2-peces-koi.webp',
  },
  {
    id: 3,
    artworkTitle: 'Costa marina',
    quote:
      'Qui posso andare al mio ritmo e in un mese ho fatto più progetti che nell’anno precedente.',
    author: 'Elena R.',
    role: 'Allieva',
    city: 'Torino',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791241192214_foto-3-costa-mar.webp',
  },
  {
    id: 4,
    artworkTitle: 'Cielo galattico',
    quote:
      'Ogni progetto è spiegato in modo chiaro e mi ha dato la spinta per continuare. Ora dipingo ogni fine settimana.',
    author: 'Francesca T.',
    role: 'Designer',
    city: 'Bologna',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791241192902_foto-4-galaxia.webp',
  },
  {
    id: 5,
    artworkTitle: 'Ritratto di volpe',
    quote:
      'Ho comprato il pack come regalo per mia madre. Dice che è il regalo più utile degli ultimi anni.',
    author: 'Valentina C.',
    role: 'Allieva',
    city: 'Napoli',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791241191206_foto-5-zorro.webp',
  },
  {
    id: 6,
    artworkTitle: 'Colibrì botanico',
    quote:
      'Pensavo di non avere talento. Ora ho i miei quadri appesi in casa e questo non ha prezzo.',
    author: 'Alessandra B.',
    role: 'Allieva',
    city: 'Firenze',
    image:
      'https://aekpgsbqjzqntlbucbts.supabase.co/storage/v1/object/public/store-resources/ad159bb8-ba25-497e-ba11-5549a3bf8c75/1791241208966_foto-6-colibri.webp',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'Non ho mai preso un pennello in mano: è adatto anche a me?',
    answer:
      'Sì. L’Accademia parte dalle basi assolute con progetti ordinati dal più semplice al più completo. La Tabella di marcia di 30 giorni ti accompagna un piccolo passo alla volta, anche con soli 20 minuti liberi.',
  },
  {
    question: 'È un pagamento unico o un abbonamento mensile?',
    answer:
      'È un pagamento unico di €19,90. Non ci sono rinnovi automatici, costi nascosti né abbonamenti. Una volta acquistato, il percorso resta tuo per sempre.',
  },
  {
    question: 'Come e quando ricevo il materiale dopo l’acquisto?',
    answer:
      'Subito dopo la conferma del pagamento ricevi un’email con il link diretto per accedere e scaricare i 10 volumi, gli oltre 150 progetti, i 7 bonus e le istruzioni per il certificato.',
  },
  {
    question: 'Posso consultarlo da cellulare o tablet, o va stampato?',
    answer:
      'Puoi fare entrambe le cose. Tutto il materiale è leggibile comodamente da smartphone, tablet o computer, e gli schemi di composizione e la guida alle miscele sono pronti da stampare se preferisci tenerli accanto alla tavolozza.',
  },
  {
    question: 'Che materiali devo comprare per iniziare?',
    answer:
      'Puoi iniziare con una semplice scatola di acquerelli scolastici, uno o due pennelli tondi e carta da 300 g/m². Nel Bonus 4 trovi la lista essenziale divisa per budget così non sprechi denaro in accessori superflui.',
  },
  {
    question: 'Come funziona esattamente il certificato di completamento?',
    answer:
      'È già incluso nel prezzo senza costi aggiuntivi. Al termine del tuo percorso potrai ottenere il Certificato Accademia di Acquerello Creativo™ come ricordo tangibile del traguardo raggiunto.',
  },
  {
    question: 'Cosa lo distingue dai tutorial gratuiti su YouTube o Pinterest?',
    answer:
      'I video sparsi ti lasciano senza un metodo e spesso danno per scontati passaggi fondamentali. Qui hai un percorso strutturato di 10 libri, oltre 420 illustrazioni di riferimento e un ordine preciso per migliorare davvero.',
  },
  {
    question: 'Come funziona la garanzia di 15 giorni?',
    answer:
      'Hai 15 giorni completi dal momento dell’acquisto per sfogliare i libri e provare i progetti. Se senti che il percorso non fa per te, ti basta contattarci per ricevere il rimborso completo.',
  },
];
