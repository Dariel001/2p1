import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export interface LightboxEntry {
  src: string;
  title: string;
  subtitle?: string;
  meta?: string;
}

interface LightboxModalProps {
  items: LightboxEntry[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;
  const hasMultiple = items.length > 1;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      }
      if (hasMultiple && e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, hasMultiple, items.length, onClose, onNavigate]);

  if (!isOpen || !current || activeIndex === null) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-canvas shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-rule px-5 py-3.5">
          <div className="min-w-0">
            <h3 className="truncate font-serif text-lg font-semibold text-ink">
              {current.title}
            </h3>
            {current.meta && (
              <p className="truncate text-xs text-ink-muted">{current.meta}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi anteprima"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-rule text-ink transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative flex max-h-[68vh] items-center justify-center bg-surface p-4 sm:p-6">
          <ResilientImage
            src={current.src}
            alt={current.title}
            loading="eager"
            className="max-h-[60vh] w-auto rounded-lg object-contain"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                aria-label="Immagine precedente"
                onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-canvas/95 text-ink shadow-md transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Immagine successiva"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-canvas/95 text-ink shadow-md transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {(current.subtitle || hasMultiple) && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-rule px-5 py-3.5 text-sm text-ink-muted">
            <p className="max-w-2xl">{current.subtitle}</p>
            {hasMultiple && (
              <span className="shrink-0 text-xs font-medium tabular-nums text-ink-subtle">
                {activeIndex + 1} / {items.length}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
