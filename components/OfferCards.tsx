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
};

export default function OfferCards({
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
      className={`mt-8 grid items-start gap-5 md:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}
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
              className="mt-5 inline-flex items-center gap-2 self-start font-display text-[15px] font-semibold underline underline-offset-4"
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
