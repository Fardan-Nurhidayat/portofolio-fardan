import { capabilityTicker, companies } from "@/lib/data";

export function MarqueeTicker() {
  const items = [...capabilityTicker, ...capabilityTicker];
  return (
    <div
      aria-label="Core capabilities"
      className="w-full overflow-hidden border-y border-hairline bg-surface/40 py-3.5"
    >
      <div className="animate-marquee flex items-center gap-8 font-mono text-xs text-muted">
        {items.map((item, idx) => (
          <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
            <span>{item}</span>
            <span className="text-ghost" aria-hidden="true">
              ·
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function CompaniesMarquee() {
  const items = [...companies, ...companies];
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16">
      <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        Perusahaan dan organisasi yang pernah dibangun
      </p>
      <div className="overflow-hidden py-2">
        <div className="animate-marquee-slow flex items-center gap-4">
          {items.map((company, idx) => (
            <div
              key={`${company}-${idx}`}
              className="whitespace-nowrap rounded-full border border-border px-5 py-2.5 font-mono text-xs tracking-wider text-ink transition-colors hover:border-border-strong"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
