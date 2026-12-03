import { Code2, Layers, Smartphone, Terminal } from "lucide-react";
import { capabilities } from "@/lib/data";

const icons = [Layers, Code2, Smartphone, Terminal];

export function Capabilities() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20">
      <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        What I do
      </p>

      <div className="divide-y divide-hairline border-y border-hairline">
        {capabilities.map((cap, idx) => {
          const Icon = icons[idx % icons.length];
          return (
            <div
              key={cap.num}
              className="grid grid-cols-1 gap-4 py-8 transition-colors hover:bg-[var(--color-hover-tint)] sm:grid-cols-[1fr_2fr] sm:px-4"
            >
              <div className="flex items-start justify-between sm:flex-col sm:justify-start sm:gap-4">
                <Icon className="h-5 w-5 text-accent" />
                <span className="font-mono text-xs text-dim">{cap.num}</span>
              </div>
              <div>
                <h3 className="font-syne text-xl font-bold text-ink-white sm:text-2xl">
                  {cap.title}
                </h3>
                <p className="mt-2.5 max-w-2xl font-serif text-base leading-relaxed text-body">
                  {cap.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
