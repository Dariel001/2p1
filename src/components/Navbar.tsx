import { useEffect, useState } from 'react';

const STORAGE_KEY = 'acquerello_lancio_end_v2';
const DURATION_MS = 20 * 60 * 1000;

function formatTime(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function Navbar() {
  const [remaining, setRemaining] = useState<number>(DURATION_MS);

  useEffect(() => {
    const now = Date.now();
    let target = Number(localStorage.getItem(STORAGE_KEY) || 0);
    if (!target || target <= now || target > now + DURATION_MS) {
      target = now + DURATION_MS;
      localStorage.setItem(STORAGE_KEY, String(target));
    }

    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        setRemaining(0);
        return;
      }
      setRemaining(diff);
    };

    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <div className="bg-ink text-canvas px-4 py-2.5 text-center text-xs sm:text-[13px] font-medium">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
          <span>
            Offerta di lancio: pack completo a <strong className="font-semibold text-white">€19,90</strong> invece di €197
          </span>
          <span className="hidden sm:inline opacity-40" aria-hidden="true">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5 text-gold tabular-nums font-semibold">
            {remaining > 0 ? (
              <>
                <span>Prezzo riservato per</span>
                <span>{formatTime(remaining)}</span>
              </>
            ) : (
              <span>Ultima finestra disponibile oggi</span>
            )}
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-rule/80 bg-canvas/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <a
            href="#inizio"
            className="font-serif text-lg sm:text-xl font-bold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded"
          >
            Acquerello Creativo
          </a>

          <nav
            aria-label="Navigazione principale"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-muted"
          >
            <a
              href="#metodo"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-ink"
            >
              Il metodo
            </a>
            <a
              href="#progetti"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-ink"
            >
              Progetti
            </a>
            <a
              href="#bonus"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-ink"
            >
              7 bonus
            </a>
            <a
              href="#recensioni"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-ink"
            >
              Recensioni
            </a>
          </nav>

          <a
            href="#offerta"
            className="whitespace-nowrap shrink-0 rounded-full bg-accent px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors duration-200 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            Inizia a €19,90
          </a>
        </div>
      </header>
    </>
  );
}
