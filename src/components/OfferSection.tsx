import { ArrowRight, Check, Lock, Mail, ShieldCheck } from 'lucide-react';
import {
  BONUSES,
  BUNDLE_MOCKUP_URL,
  CHECKOUT_URL,
  CORE_VALUE,
  OFFER_PRICE,
  TOTAL_PACK_VALUE,
} from '../data/landingData';
import { ResilientImage } from './ResilientImage';

export function OfferSection() {
  const savings = (TOTAL_PACK_VALUE - OFFER_PRICE).toFixed(2).replace('.', ',');
  const discountPercent = Math.round(
    ((TOTAL_PACK_VALUE - OFFER_PRICE) / TOTAL_PACK_VALUE) * 100
  );

  return (
    <section
      id="offerta"
      className="border-t border-rule bg-surface py-20 sm:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wide text-accent">
            Accesso completo · Pagamento unico
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] leading-[1.12]">
            Tutto il percorso dell’Accademia, oggi in un unico pack.
          </h2>
          <p className="mt-4 text-base text-ink-muted leading-relaxed">
            Nessun abbonamento, nessun rinnovo nascosto. Confronta cosa ricevi con il costo reale di una singola giornata di corso in presenza.
          </p>
        </div>

        {/* Transparent value anchor comparison */}
        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-rule bg-canvas p-5">
            <p className="text-xs font-medium text-ink-subtle">Workshop in presenza</p>
            <p className="mt-2 font-serif text-2xl font-bold text-ink tabular-nums">
              €75 – €120
            </p>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              Una sola giornata per un singolo dipinto, senza guide da rivedere a casa.
            </p>
          </div>
          <div className="rounded-xl border border-rule bg-canvas p-5">
            <p className="text-xs font-medium text-ink-subtle">Abbonamenti mensili</p>
            <p className="mt-2 font-serif text-2xl font-bold text-ink tabular-nums">
              €29 / mese
            </p>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              Circa €348 all’anno e perdi l’accesso nel momento in cui disdici.
            </p>
          </div>
          <div className="rounded-xl border border-accent/35 bg-canvas p-5">
            <p className="text-xs font-semibold text-accent">Accademia completa oggi</p>
            <p className="mt-2 font-serif text-2xl font-bold text-ink tabular-nums">
              €19,90 una volta
            </p>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              10 libri, +150 progetti, certificato e 7 bonus. Tuoi per sempre.
            </p>
          </div>
        </div>

        {/* Main conversion sheet */}
        <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-2xl border border-rule bg-canvas shadow-[0_24px_60px_-28px_rgba(35,31,29,0.18)]">
          <div className="grid lg:grid-cols-12 items-stretch">
            {/* Left column: Mockup + itemized value stack */}
            <div className="flex flex-col justify-between bg-surface/55 p-6 sm:p-9 lg:col-span-7 border-b lg:border-b-0 lg:border-r border-rule">
              <div>
                <p className="text-xs font-medium text-ink-subtle">
                  Riepilogo trasparente del valore · 10 volumi + 7 bonus
                </p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-ink">
                  Accademia di Acquerello Creativo™
                </h3>

                <div className="mt-5 overflow-hidden rounded-xl border border-rule bg-canvas p-2.5">
                  <ResilientImage
                    src={BUNDLE_MOCKUP_URL}
                    alt="Raccolta completa Accademia di Acquerello Creativo con 10 libri e 7 bonus"
                    className="w-full rounded-lg object-cover aspect-[16/10]"
                  />
                </div>

                <ul className="mt-6 divide-y divide-rule text-sm">
                  <li className="flex items-start justify-between gap-4 py-2.5">
                    <span className="flex items-start gap-2.5 text-ink">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-botanical" />
                      <span>
                        <strong className="font-semibold">Percorso base 10 libri</strong> · +150 progetti e +420 illustrazioni
                      </span>
                    </span>
                    <span className="shrink-0 tabular-nums text-ink-subtle">
                      €{CORE_VALUE}
                    </span>
                  </li>
                  <li className="flex items-start justify-between gap-4 py-2.5">
                    <span className="flex items-start gap-2.5 text-ink">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-botanical" />
                      <span>
                        <strong className="font-semibold">Certificato di completamento</strong> incluso
                      </span>
                    </span>
                    <span className="shrink-0 text-xs font-semibold text-botanical">
                      Incluso
                    </span>
                  </li>
                  {BONUSES.map((bonus) => (
                    <li
                      key={bonus.id}
                      className="flex items-start justify-between gap-4 py-2.5"
                    >
                      <span className="flex items-start gap-2.5 text-ink-muted">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-botanical" />
                        <span>
                          Bonus {bonus.id}: {bonus.title}
                        </span>
                      </span>
                      <span className="shrink-0 tabular-nums text-ink-subtle">
                        €{bonus.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-rule pt-4 text-sm font-semibold text-ink">
                <span>Valore complessivo verificato</span>
                <span className="tabular-nums line-through text-ink-subtle">
                  €{TOTAL_PACK_VALUE},00
                </span>
              </div>
            </div>

            {/* Right column: Price, CTA, trust */}
            <div className="flex flex-col justify-center p-6 sm:p-9 lg:col-span-5 text-center">
              <p className="text-xs font-semibold text-botanical">
                Risparmi €{savings} (-{discountPercent}% sul valore totale)
              </p>

              <p className="mt-4 text-sm text-ink-subtle">
                Prezzo di lancio oggi
              </p>
              <div className="mt-1 flex items-baseline justify-center gap-1 font-serif text-ink">
                <span className="text-2xl font-semibold">€</span>
                <span className="text-6xl sm:text-[4.25rem] font-bold tracking-tight tabular-nums leading-none">
                  19,90
                </span>
              </div>
              <p className="mt-3 text-xs font-medium text-ink-muted">
                Pagamento unico · Accesso a vita · Nessun abbonamento
              </p>

              <a
                href={CHECKOUT_URL}
                className="mt-7 inline-flex w-full min-h-[56px] items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-base font-semibold text-white transition-all duration-200 hover:bg-accent-hover hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <span>Ottieni l’accesso immediato</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>

              <div className="mt-5 flex flex-col gap-2.5 text-left text-xs text-ink-muted border-t border-rule pt-5">
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-ink-subtle" />
                  <span>Consegna immediata via email subito dopo il pagamento</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Lock className="h-4 w-4 shrink-0 text-ink-subtle" />
                  <span>Checkout crittografato e pagamento protetto</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-botanical" />
                  <span>Garanzia soddisfatta o rimborsata di 15 giorni</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 15-Day Guarantee band */}
        <div className="mx-auto mt-10 flex max-w-4xl flex-col sm:flex-row items-center gap-5 rounded-2xl border border-rule bg-canvas p-6 sm:p-8 text-center sm:text-left">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-botanical-soft text-botanical">
            <ShieldCheck className="h-7 w-7" strokeWidth={1.7} />
          </div>
          <div>
            <h3 className="font-serif text-xl font-bold text-ink">
              Garanzia di 15 giorni senza rischi
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
              Esplora i 10 volumi, stampa le guide e dipingi i tuoi primi progetti in totale tranquillità. Se entro 15 giorni senti che l’Accademia non fa per te, scrivici e ti rimborsiamo l’intero importo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
