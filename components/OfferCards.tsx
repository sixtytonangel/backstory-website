"use client";

import { useState } from "react";

export type OfferPart = { title: string; goodFor?: string; meta?: string; text: string };

export type Offer = {
  title: string;
  length: string;
  goodFor?: string;
  summary?: string;
  text?: string[];
  parts?: OfferPart[];
  card: string;
  accent: string;
  // Optional photo, shown at the start of the row on desktop only.
  img?: string;
  alt?: string;
};

// Rows by default (Organisations). Passing `columns` keeps the card grid (Schools).
export default function OfferCards({
  offers,
  columns,
}: {
  offers: Offer[];
  columns?: 2 | 3;
}) {
  return columns ? <OfferGrid offers={offers} columns={columns} /> : <OfferRows offers={offers} />;
}

// Full-width rows. Collapsed: title and length on the left, summary in the
// middle, Read more on the right. Expanded: details open across the full row.
function OfferRows({ offers }: { offers: Offer[] }) {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const toggle = (i: number) => setOpen((o) => ({ ...o, [i]: !o[i] }));

  return (
    <div className="mt-8 flex flex-col gap-4">
      {offers.map((o, i) => {
        const isOpen = !!open[i];
        const panelId = `offer-panel-${i}`;
        return (
          <article key={o.title} className={`${o.card} rounded-xl p-6 sm:p-8`}>
            <div className="md:flex md:items-center md:gap-8">
            {o.img && (
              <img
                src={o.img}
                alt={o.alt ?? ""}
                className="hidden aspect-[4/3] w-[220px] shrink-0 rounded-lg object-cover md:block lg:w-[260px]"
              />
            )}
            <div className="grid min-w-0 flex-1 gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_auto] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)_auto] md:items-center md:gap-8">
              <div>
                <h3 className={`font-display text-[22px] font-semibold ${o.accent}`}>{o.title}</h3>
                <p className="mt-1 font-display text-[15px] font-semibold opacity-80">{o.length}</p>
              </div>
              <div className="text-[16px]">
                {o.summary && <p>{o.summary}</p>}
                {o.goodFor && (
                  <p className={o.summary ? "mt-2" : undefined}>
                    <strong className="font-semibold">Good for: </strong>
                    {o.goodFor}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="inline-flex items-center gap-2 self-start whitespace-nowrap font-display text-[15px] font-semibold underline underline-offset-4 md:self-center"
              >
                {isOpen ? "Show less" : "Read more"}
                <span aria-hidden="true" className={`text-[11px] transition-transform ${isOpen ? "rotate-180" : ""}`}>
                  ▼
                </span>
              </button>
            </div>
            </div>

            {isOpen && (
              <div id={panelId} className="mt-6 border-t border-current/20 pt-6">
                {o.parts ? (
                  <div className={`grid gap-4 ${o.parts.length > 1 ? "md:grid-cols-2" : ""} ${o.parts.length > 2 ? "lg:grid-cols-3" : ""}`}>
                    {o.parts.map((p) => (
                      <div key={p.title} className="rounded-lg bg-black/10 p-5">
                        <h4 className="font-display text-[18px] font-semibold">{p.title}</h4>
                        {p.meta && <p className="mt-1 font-display text-[14px] font-semibold">{p.meta}</p>}
                        {p.goodFor && (
                          <p className="mt-2 text-[16px]">
                            <strong className="font-semibold">Good for: </strong>
                            {p.goodFor}
                          </p>
                        )}
                        <p className="mt-2 text-[16px]">{p.text}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="max-w-[760px] space-y-3 text-[16px]">
                    {o.text?.map((t, k) => (
                      <p key={k}>{t}</p>
                    ))}
                  </div>
                )}
                <a
                  href="#contact"
                  className="mt-6 inline-flex min-h-[44px] items-center rounded-md border-[1.5px] border-current px-5 font-display text-[15px] font-semibold transition-opacity hover:opacity-80"
                >
                  Find out more
                </a>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

function OfferGrid({
  offers,
  columns = 2,
}: {
  offers: Offer[];
  columns?: 2 | 3;
}) {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const toggle = (i: number) => setOpen((o) => ({ ...o, [i]: !o[i] }));

  return (
    <div
      className={`mt-8 grid gap-5 md:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}
    >
      {offers.map((o, i) => {
        const isOpen = !!open[i];
        const panelId = `offer-panel-${i}`;
        return (
          <article key={o.title} className={`${o.card} flex flex-col rounded-xl p-7 sm:p-8`}>
            <h3 className="font-display text-[22px] font-semibold">{o.title}</h3>
            <p className={`mt-1 font-display text-[15px] font-semibold ${o.accent}`}>{o.length}</p>
            {o.summary && <p className="mt-3 text-[16px]">{o.summary}</p>}
            {o.goodFor && (
              <p className="mt-3 text-[16px]">
                <strong className="font-semibold">Good for: </strong>
                {o.goodFor}
              </p>
            )}

            {isOpen && (
              <div id={panelId} className="mt-5 border-t border-current/20 pt-5">
                {o.parts ? (
                  <div className="space-y-4">
                    {o.parts.map((p) => (
                      <div key={p.title} className="rounded-lg bg-black/10 p-5">
                        <h4 className="font-display text-[18px] font-semibold">{p.title}</h4>
                        {p.meta && <p className="mt-1 font-display text-[14px] font-semibold">{p.meta}</p>}
                        {p.goodFor && (
                          <p className="mt-2 text-[16px]">
                            <strong className="font-semibold">Good for: </strong>
                            {p.goodFor}
                          </p>
                        )}
                        <p className="mt-2 text-[16px]">{p.text}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3 text-[16px]">
                    {o.text?.map((t, k) => (
                      <p key={k}>{t}</p>
                    ))}
                  </div>
                )}
                <a
                  href="#contact"
                  className="mt-5 inline-flex min-h-[44px] items-center rounded-md border-[1.5px] border-current px-5 font-display text-[15px] font-semibold transition-opacity hover:opacity-80"
                >
                  Find out more
                </a>
              </div>
            )}

            <button
              type="button"
              onClick={() => toggle(i)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="mt-auto inline-flex items-center gap-2 self-start pt-5 font-display text-[15px] font-semibold underline underline-offset-4"
            >
              {isOpen ? "Show less" : "Read more"}
              <span aria-hidden="true" className={`text-[11px] transition-transform ${isOpen ? "rotate-180" : ""}`}>
                ▼
              </span>
            </button>
          </article>
        );
      })}
    </div>
  );
}
