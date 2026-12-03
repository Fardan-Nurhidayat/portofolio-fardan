import { impactMetrics } from "@/lib/data";

export function MetricsGrid() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20">
      <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        Di balik sistem produksi yang telah diluncurkan
      </p>

      <div className="grid grid-cols-1 border-l border-t border-hairline sm:grid-cols-2">
        {impactMetrics.map((metric) => (
          <div
            key={metric.value}
            className="border-b border-r border-hairline p-8 transition-colors hover:bg-[var(--color-hover-tint)] sm:p-10"
          >
            <div className="font-syne text-4xl font-extrabold tracking-tight text-ink-white sm:text-6xl">
              {metric.value}
            </div>
            <p className="mt-3 max-w-sm font-serif text-base leading-relaxed text-body">
              {metric.label}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-4 font-mono text-[11px] text-dim">
        Angka tercatat dari sistem produksi di DraftCoding.ID, PT Suka Teknologi Global, dan BPW Web Apps (2025–2026).
      </p>
    </section>
  );
}
