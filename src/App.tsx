import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Minus,
  Pause,
  Play,
  Plus,
  Rows3,
  Star,
  Volume2,
  VolumeX,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  BONUSES,
  BONUS_TOTAL_VALUE,
  CERTIFICATE_IMAGE_URL,
  CHECKOUT_URL,
  COMPARISON_ROWS,
  FAQS,
  HERO_VIDEO_URL,
  METHOD_STEPS,
  PROJECTS,
  TESTIMONIALS,
  type ProjectItem,
} from './data/landingData';
import { Navbar } from './components/Navbar';
import { ResilientImage } from './components/ResilientImage';
import { LightboxModal, type LightboxEntry } from './components/LightboxModal';
import { OfferSection } from './components/OfferSection';

type ProjectLevelFilter = 'Tutti' | ProjectItem['level'];
type LightboxGroup =
  | { kind: 'projects'; index: number }
  | { kind: 'bonuses'; index: number }
  | { kind: 'testimonials'; index: number }
  | { kind: 'certificate'; index: 0 }
  | null;

export default function App() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const projectsTrackRef = useRef<HTMLDivElement | null>(null);
  const testimonialsTrackRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [activeStep, setActiveStep] = useState(0);
  const [levelFilter, setLevelFilter] = useState<ProjectLevelFilter>('Tutti');
  const [galleryMode, setGalleryMode] = useState<'carousel' | 'grid'>('carousel');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [lightbox, setLightbox] = useState<LightboxGroup>(null);
  const [showMobileBar, setShowMobileBar] = useState(false);

  const filteredProjects = useMemo(
    () =>
      levelFilter === 'Tutti'
        ? PROJECTS
        : PROJECTS.filter((item) => item.level === levelFilter),
    [levelFilter]
  );

  // Attempt safe autoplay on mount and show compact mobile CTA after scrolling past hero
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    }

    const onScroll = () => {
      setShowMobileBar(window.scrollY > 560);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const slideTrack = (ref: React.RefObject<HTMLDivElement | null>, dir: 'prev' | 'next') => {
    const track = ref.current;
    if (!track) return;
    const cardWidth = track.firstElementChild
      ? (track.firstElementChild as HTMLElement).getBoundingClientRect().width + 16
      : 280;
    const maxScroll = track.scrollWidth - track.clientWidth;

    if (dir === 'next') {
      if (track.scrollLeft >= maxScroll - 16) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: cardWidth, behavior: 'smooth' });
      }
    } else {
      if (track.scrollLeft <= 16) {
        track.scrollTo({ left: maxScroll, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: -cardWidth, behavior: 'smooth' });
      }
    }
  };

  const lightboxItems: LightboxEntry[] = useMemo(() => {
    if (!lightbox) return [];
    if (lightbox.kind === 'projects') {
      return filteredProjects.map((p) => ({
        src: p.image,
        title: p.title,
        subtitle: p.subtitle,
        meta: `Livello ${p.level} · ${p.duration} · Passo dopo passo`,
      }));
    }
    if (lightbox.kind === 'bonuses') {
      return BONUSES.map((b) => ({
        src: b.image,
        title: `Bonus ${b.id} — ${b.title}`,
        subtitle: b.description,
        meta: `Valore singolo €${b.value} · Incluso gratis oggi`,
      }));
    }
    if (lightbox.kind === 'testimonials') {
      return TESTIMONIALS.map((t) => ({
        src: t.image,
        title: t.artworkTitle,
        subtitle: `“${t.quote}”`,
        meta: `${t.author} · ${t.role} · ${t.city}`,
      }));
    }
    return [
      {
        src: CERTIFICATE_IMAGE_URL,
        title: 'Certificato Accademia di Acquerello Creativo™',
        subtitle:
          'Riconoscimento ufficiale del percorso completato, incluso nel pack senza costi aggiuntivi.',
        meta: 'Incluso nel pack completo',
      },
    ];
  }, [lightbox, filteredProjects]);

  const currentStep = METHOD_STEPS[activeStep];

  return (
    <div id="inizio" className="min-h-screen bg-canvas text-ink pb-16 md:pb-0">
      <Navbar />

      <main>
        {/* 1. HERO — Full-width editorial split */}
        <section className="paper-texture border-b border-rule">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-stretch">
              {/* Left Copy & Conversion Anchor */}
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-semibold tracking-wide text-accent">
                  Percorso digitale · Accesso immediato · Principianti
                </p>

                <h1 className="mt-4 font-serif text-[clamp(2.25rem,4.6vw,3.8rem)] font-bold leading-[1.06] tracking-tight text-ink">
                  Crea acquerelli meravigliosi,{' '}
                  <em className="font-semibold italic text-accent">
                    anche se parti da zero.
                  </em>
                </h1>

                <p className="mt-5 max-w-xl text-base sm:text-[17px] leading-relaxed text-ink-muted">
                  Oltre 150 progetti guidati passo dopo passo e 10 libri digitali in un unico percorso ordinato, per dipingere al tuo ritmo e senza più perderti tra tutorial sparsi.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-ink">
                  <span
                    className="inline-flex items-center gap-0.5 text-amber-600"
                    aria-label="Valutazione 4,8 su 5"
                  >
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </span>
                  <span className="font-semibold tabular-nums">4,8/5</span>
                  <span className="text-ink-subtle" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-ink-muted">Oltre 4.200 allieve in Italia</span>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
                  <a
                    href="#offerta"
                    className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm sm:text-base font-semibold text-white transition-all duration-200 hover:bg-accent-hover hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    <span>Sì, voglio iniziare a €19,90</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </a>
                  <a
                    href="#progetti"
                    className="inline-flex min-h-[48px] items-center justify-center px-4 py-2 text-sm font-medium text-ink underline decoration-rule underline-offset-8 transition-colors hover:decoration-ink whitespace-nowrap"
                  >
                    Guarda i progetti
                  </a>
                </div>

                <p className="mt-4 text-xs text-ink-subtle">
                  Pagamento unico · Accesso a vita · Garanzia 15 giorni · 7 bonus e certificato inclusi
                </p>
              </div>

              {/* Right Live Video Preview */}
              <div className="lg:col-span-6 flex">
                <div className="relative flex w-full flex-col overflow-hidden rounded-2xl border border-rule bg-surface shadow-[0_24px_60px_-30px_rgba(35,31,29,0.22)]">
                  <div className="relative flex-1 min-h-[280px] sm:min-h-[360px] bg-surface-strong">
                    <video
                      ref={videoRef}
                      className="h-full w-full object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      aria-label="Anteprima dei progetti ad acquerello guidati"
                    >
                      <source src={HERO_VIDEO_URL} type="video/mp4" />
                    </video>

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/65 via-ink/20 to-transparent" />

                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-3">
                      <p className="text-xs font-medium text-white/95 drop-shadow">
                        Estratto dai progetti guidati · Dal foglio bianco all’opera finita
                      </p>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={togglePlay}
                          aria-label={isPlaying ? 'Metti in pausa video' : 'Riproduci video'}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-canvas/90 text-ink transition-colors hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                          {isPlaying ? (
                            <Pause className="h-4 w-4" />
                          ) : (
                            <Play className="h-4 w-4 translate-x-0.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={toggleMute}
                          aria-label={isMuted ? 'Attiva audio video' : 'Disattiva audio video'}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-canvas/90 text-ink transition-colors hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                          {isMuted ? (
                            <VolumeX className="h-4 w-4" />
                          ) : (
                            <Volume2 className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width 4-metric proof strip */}
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-rule pt-8 sm:grid-cols-4">
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-bold text-ink tabular-nums">
                  +150
                </p>
                <p className="mt-1 text-xs sm:text-sm text-ink-muted">
                  Progetti guidati passo dopo passo
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-bold text-ink tabular-nums">
                  10 libri
                </p>
                <p className="mt-1 text-xs sm:text-sm text-ink-muted">
                  Un unico percorso ordinato
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-bold text-ink tabular-nums">
                  +420
                </p>
                <p className="mt-1 text-xs sm:text-sm text-ink-muted">
                  Illustrazioni di riferimento
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-bold text-accent tabular-nums">
                  4,8/5
                </p>
                <p className="mt-1 text-xs sm:text-sm text-ink-muted">
                  Valutazione media allieve
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. PAIN -> TRANSFORMATION */}
        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-wide text-ink-subtle">
                Perché quasi tutte si fermano all’inizio
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Non è mancanza di talento. È mancanza di una guida chiara.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                La maggior parte delle persone abbandona l’acquerello perché prova da sola, salta da un video all’altro e non capisce come ottenere colori puliti.
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-2xl border border-rule bg-canvas">
              <div className="hidden sm:grid sm:grid-cols-2 border-b border-rule bg-surface text-xs font-semibold tracking-wide">
                <div className="px-6 py-3.5 text-ink-subtle">Senza un metodo</div>
                <div className="border-l border-rule px-6 py-3.5 text-botanical">
                  Con l’Accademia di Acquerello Creativo™
                </div>
              </div>
              <div className="divide-y divide-rule">
                {COMPARISON_ROWS.map((row, idx) => (
                  <div key={idx} className="grid sm:grid-cols-2">
                    <div className="flex items-start gap-3 px-5 py-4 sm:px-6 sm:py-5 text-sm leading-relaxed text-ink-muted">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-accent/80" />
                      <span>{row.without}</span>
                    </div>
                    <div className="flex items-start gap-3 border-t sm:border-t-0 sm:border-l border-rule bg-botanical-soft/35 px-5 py-4 sm:px-6 sm:py-5 text-sm font-medium leading-relaxed text-ink">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-botanical" />
                      <span>{row.withMethod}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="mx-auto mt-8 max-w-xl text-center text-sm sm:text-base text-ink-muted">
              <strong className="font-semibold text-ink">
                L’acquerello non è un dono riservato a pochi.
              </strong>{' '}
              È un’abilità concreta che si costruisce con la giusta sequenza di esercizi.
            </p>
          </div>
        </section>

        {/* 3. INTERACTIVE 4-STEP METHOD */}
        <section id="metodo" className="border-t border-rule bg-surface py-20 sm:py-24 scroll-mt-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-wide text-accent">
                Come funziona ogni progetto
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Quattro passaggi semplici per passare dal foglio bianco all’opera finita.
              </h2>
              <p className="mt-4 text-base text-ink-muted leading-relaxed">
                Tocca ogni fase per scoprire cosa succede nei 20–30 minuti che dedichi al tuo tavolo da pittura.
              </p>
            </div>

            <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="Fasi del metodo">
              {METHOD_STEPS.map((step, idx) => {
                const selected = idx === activeStep;
                return (
                  <button
                    key={step.number}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveStep(idx)}
                    className={`cursor-pointer rounded-xl border p-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      selected
                        ? 'border-ink bg-ink text-canvas shadow-sm'
                        : 'border-rule bg-canvas text-ink hover:border-ink/40'
                    }`}
                  >
                    <p
                      className={`text-xs font-semibold tabular-nums ${
                        selected ? 'text-gold' : 'text-accent'
                      }`}
                    >
                      Passo {step.number}
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-bold leading-snug">
                      {step.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        selected ? 'text-canvas/80' : 'text-ink-muted'
                      }`}
                    >
                      {step.short}
                    </p>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              className="mt-6 rounded-2xl border border-rule bg-canvas p-6 sm:p-8 lg:p-10"
            >
              <div className="grid gap-6 md:grid-cols-12 md:items-center">
                <div className="md:col-span-8">
                  <p className="text-xs font-medium text-ink-subtle tabular-nums">
                    {currentStep.number}. {currentStep.title} · {currentStep.timeHint}
                  </p>
                  <p className="mt-3 text-base sm:text-lg leading-relaxed text-ink">
                    {currentStep.detail}
                  </p>
                </div>
                <div className="border-t border-rule pt-4 md:col-span-4 md:border-t-0 md:border-l md:pl-8 md:pt-0">
                  <p className="text-xs font-medium text-ink-subtle">
                    Risultato del passaggio
                  </p>
                  <p className="mt-1.5 font-serif text-xl font-semibold text-botanical leading-snug">
                    {currentStep.outcome}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. PROJECTS SHOWCASE — Carousel & Grid + Filter + Lightbox */}
        <section id="progetti" className="border-t border-rule py-20 sm:py-24 scroll-mt-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-accent">
                  Anteprima della raccolta · +150 progetti inclusi
                </p>
                <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Dieci tavole di esempio tratte dall’Accademia.
                </h2>
                <p className="mt-3 text-base text-ink-muted leading-relaxed">
                  Tocca una tavola per ingrandirla e osservare sfumature, luce e dettagli.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Level segmented filter */}
                <div
                  className="inline-flex items-center rounded-lg border border-rule bg-surface p-1"
                  role="group"
                  aria-label="Filtra progetti per livello"
                >
                  {(['Tutti', 'Base', 'Intermedio', 'Creativo'] as ProjectLevelFilter[]).map(
                    (lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setLevelFilter(lvl)}
                        className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                          levelFilter === lvl
                            ? 'bg-canvas text-ink shadow-xs'
                            : 'text-ink-muted hover:text-ink'
                        }`}
                      >
                        {lvl}
                      </button>
                    )
                  )}
                </div>

                {/* View toggle */}
                <div
                  className="hidden sm:inline-flex items-center rounded-lg border border-rule bg-surface p-1"
                  role="group"
                  aria-label="Modalità di visualizzazione"
                >
                  <button
                    type="button"
                    onClick={() => setGalleryMode('carousel')}
                    aria-label="Vista carosello"
                    className={`cursor-pointer rounded-md p-1.5 transition-colors ${
                      galleryMode === 'carousel'
                        ? 'bg-canvas text-ink shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    <Rows3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setGalleryMode('grid')}
                    aria-label="Vista griglia"
                    className={`cursor-pointer rounded-md p-1.5 transition-colors ${
                      galleryMode === 'grid'
                        ? 'bg-canvas text-ink shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {galleryMode === 'carousel' ? (
              <div className="mt-10">
                <div
                  ref={projectsTrackRef}
                  className="no-scrollbar flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3"
                >
                  {filteredProjects.map((project, idx) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setLightbox({ kind: 'projects', index: idx })}
                      className="group w-[72vw] max-w-[270px] sm:w-[268px] shrink-0 snap-center cursor-pointer overflow-hidden rounded-xl border border-rule bg-canvas text-left transition-all duration-200 hover:border-ink/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
                        <ResilientImage
                          src={project.image}
                          alt={project.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-canvas/90 text-ink opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <ZoomIn className="h-4 w-4" />
                        </span>
                      </div>
                      <div className="p-4">
                        <p className="text-[11px] font-medium text-ink-subtle tabular-nums">
                          {project.level} · {project.duration}
                        </p>
                        <h3 className="mt-1 font-serif text-lg font-semibold text-ink">
                          {project.title}
                        </h3>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between gap-4">
                  <p className="text-xs font-medium tracking-wide text-ink-subtle">
                    Scorri per vedere altre tavole →
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => slideTrack(projectsTrackRef, 'prev')}
                      aria-label="Tavole precedenti"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-rule bg-canvas text-ink transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => slideTrack(projectsTrackRef, 'next')}
                      aria-label="Tavole successive"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-rule bg-canvas text-ink transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
                {filteredProjects.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setLightbox({ kind: 'projects', index: idx })}
                    className="group cursor-pointer overflow-hidden rounded-xl border border-rule bg-canvas text-left transition-all duration-200 hover:border-ink/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
                      <ResilientImage
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-3.5">
                      <p className="text-[11px] font-medium text-ink-subtle tabular-nums">
                        {project.level} · {project.duration}
                      </p>
                      <h3 className="mt-0.5 font-serif text-base font-semibold text-ink">
                        {project.title}
                      </h3>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 5. CERTIFICATE — Museum-grade espresso band */}
        <section className="bg-ink py-20 sm:py-28 text-canvas">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-wide text-gold">
                  Certificato incluso nel pack
                </p>
                <h2 className="mt-3 font-serif text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl">
                  Non impari soltanto a dipingere.{' '}
                  <em className="font-semibold italic text-gold">
                    Ottieni il tuo certificato.
                  </em>
                </h2>
                <p className="mt-5 text-base leading-relaxed text-canvas/80">
                  Al completamento del percorso ricevi il <strong className="font-semibold text-white">Certificato Accademia di Acquerello Creativo™</strong>: un riconoscimento personale del tempo dedicato alla tua creatività, già incluso senza costi extra.
                </p>

                <ul className="mt-8 space-y-3 border-t border-canvas/15 pt-6 text-sm text-canvas/90">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>Certificato digitale pronto da stampare e incorniciare</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>Riconoscimento del percorso e delle competenze acquisite</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>Incluso oggi senza alcuna spesa aggiuntiva</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => setLightbox({ kind: 'certificate', index: 0 })}
                  className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-canvas/20 bg-canvas p-3 sm:p-4 text-left transition-transform duration-200 hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <ResilientImage
                    src={CERTIFICATE_IMAGE_URL}
                    alt="Certificato ufficiale Accademia di Acquerello Creativo"
                    className="w-full rounded-xl object-cover"
                  />
                  <span className="mt-3 flex items-center justify-between px-1 text-xs font-medium text-ink-muted">
                    <span>Certificato Accademia di Acquerello Creativo™</span>
                    <span className="inline-flex items-center gap-1 text-ink">
                      <ZoomIn className="h-3.5 w-3.5" />
                      Ingrandisci
                    </span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 6. 7 BONUSES BENTO */}
        <section id="bonus" className="border-t border-rule py-20 sm:py-24 scroll-mt-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-accent">
                  Solo in questa offerta · Valore reale €{BONUS_TOTAL_VALUE}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  7 bonus pratici inclusi gratis con il tuo pack.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  Strumenti creati per toglierti ogni dubbio: quali colori mescolare, cosa comprare, come comporre il foglio e come allenarti nei primi 30 giorni.
                </p>
              </div>
              <p className="shrink-0 text-sm font-medium text-botanical tabular-nums">
                Totale bonus €{BONUS_TOTAL_VALUE} → €0 oggi
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {BONUSES.map((bonus, idx) => (
                <article
                  key={bonus.id}
                  className={`flex flex-col overflow-hidden rounded-2xl border border-rule bg-canvas ${
                    idx === 0 ? 'lg:col-span-2 lg:flex-row' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLightbox({ kind: 'bonuses', index: idx })}
                    className={`group relative cursor-pointer overflow-hidden bg-surface ${
                      idx === 0 ? 'lg:w-[46%] shrink-0 aspect-[4/3] lg:aspect-auto' : 'aspect-[4/3] w-full'
                    }`}
                  >
                    <ResilientImage
                      src={bonus.image}
                      alt={bonus.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-canvas/90 text-ink opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <p className="text-xs font-medium text-ink-subtle tabular-nums">
                        Bonus {String(bonus.id).padStart(2, '0')} · {bonus.highlight}
                      </p>
                      <h3 className="mt-2 font-serif text-xl font-bold leading-snug text-ink">
                        {bonus.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                        {bonus.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-rule pt-3.5 text-xs">
                      <span className="text-ink-subtle line-through tabular-nums">
                        Valore €{bonus.value}
                      </span>
                      <span className="font-semibold text-botanical">
                        Incluso gratis
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. TESTIMONIALS & REAL ARTWORKS */}
        <section id="recensioni" className="border-t border-rule bg-canvas py-20 sm:py-24 scroll-mt-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-accent">
                  4,8/5 · Oltre 4.200 allieve
                </p>
                <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Cosa dicono le allieve che hanno già iniziato.
                </h2>
                <p className="mt-3 text-base text-ink-muted leading-relaxed">
                  Guarda alcune opere realizzate e leggi le esperienze di chi ha deciso di dedicarsi del tempo con l’acquerello.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => slideTrack(testimonialsTrackRef, 'prev')}
                  aria-label="Recensioni precedenti"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-rule bg-canvas text-ink transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => slideTrack(testimonialsTrackRef, 'next')}
                  aria-label="Recensioni successive"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-rule bg-canvas text-ink transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div
              ref={testimonialsTrackRef}
              className="no-scrollbar mt-10 flex gap-5 overflow-x-auto snap-x snap-mandatory pb-3"
            >
              {TESTIMONIALS.map((item, idx) => (
                <article
                  key={item.id}
                  className="flex w-[80vw] max-w-[330px] sm:w-[325px] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-rule bg-canvas"
                >
                  <button
                    type="button"
                    onClick={() => setLightbox({ kind: 'testimonials', index: idx })}
                    className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-surface"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={`${item.artworkTitle} — opera di ${item.author}`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-canvas/90 text-ink opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div
                        className="inline-flex items-center gap-0.5 text-amber-600"
                        aria-label="5 stelle su 5"
                      >
                        {[...Array(5)].map((_, s) => (
                          <Star key={s} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <blockquote className="mt-3 font-serif text-[15px] italic leading-relaxed text-ink">
                        “{item.quote}”
                      </blockquote>
                    </div>

                    <footer className="mt-5 border-t border-rule pt-3.5 text-xs text-ink-muted">
                      <span className="font-semibold text-ink">{item.author}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.role}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.city}</span>
                    </footer>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-4 text-xs font-medium tracking-wide text-ink-subtle">
              Scorri per leggere altre testimonianze →
            </p>
          </div>
        </section>

        {/* 8. OFFER & GUARANTEE */}
        <OfferSection />

        {/* 9. FAQ ACCORDION */}
        <section className="border-t border-rule bg-canvas py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-wide text-ink-subtle">
                Tutto chiaro prima di iniziare
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Domande frequenti
              </h2>
            </div>

            <div className="mt-10 divide-y divide-rule border-y border-rule">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-sm sm:text-base font-semibold text-ink transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    >
                      <span>{faq.question}</span>
                      <span className="shrink-0 text-ink-subtle">
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm leading-relaxed text-ink-muted">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. FINAL CLOSE */}
        <section className="bg-ink py-20 sm:py-24 text-center text-canvas">
          <div className="mx-auto max-w-2xl px-4 sm:px-6">
            <p className="text-xs font-semibold tracking-wide text-gold">
              Il tuo spazio creativo inizia oggi
            </p>
            <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-white sm:text-5xl">
              È arrivato il tuo momento di dipingere.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-canvas/80">
              Non serve talento innato né esperienza precedente. Bastano un pennello, venti minuti tranquilli e un percorso chiaro che ti accompagna passo dopo passo.
            </p>
            <a
              href={CHECKOUT_URL}
              className="mt-8 inline-flex min-h-[56px] items-center justify-center gap-2 rounded-full bg-canvas px-8 py-3.5 text-base font-semibold text-ink transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <span>Inizia ora a €19,90</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </a>
            <p className="mt-4 text-xs text-canvas/65">
              Pagamento unico · Accesso immediato via email · Garanzia di 15 giorni
            </p>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-canvas/10 bg-[#1a1715] py-10 text-center text-xs text-canvas/65">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-serif text-base font-semibold text-white">
            Accademia di Acquerello Creativo™
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a href="#metodo" className="hover:text-white transition-colors">
              Il metodo
            </a>
            <a href="#progetti" className="hover:text-white transition-colors">
              Progetti
            </a>
            <a href="#bonus" className="hover:text-white transition-colors">
              7 bonus
            </a>
            <a href="#offerta" className="hover:text-white transition-colors">
              Offerta
            </a>
          </div>
          <p className="mt-5">
            © 2026 Accademia di Acquerello Creativo™ · Tutti i diritti riservati · Prodotto digitale con accesso immediato via email.
          </p>
        </div>
      </footer>

      {/* Mobile compact sticky bottom CTA (strictly <= 15% height combined with 64px header) */}
      {showMobileBar && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-rule bg-canvas/95 px-4 py-2 backdrop-blur-md md:hidden">
          <div className="flex h-10 items-center justify-between gap-3">
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[11px] text-ink-subtle line-through tabular-nums">
                €197,00
              </p>
              <p className="font-serif text-lg font-bold text-ink tabular-nums leading-none">
                €19,90
              </p>
            </div>
            <a
              href={CHECKOUT_URL}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-accent px-5 text-xs font-semibold text-white whitespace-nowrap"
            >
              <span>Ottieni il pack</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightbox ? lightbox.index : null}
        onClose={() => setLightbox(null)}
        onNavigate={(nextIndex) =>
          setLightbox((prev) => (prev ? { ...prev, index: nextIndex } as LightboxGroup : null))
        }
      />
    </div>
  );
}
