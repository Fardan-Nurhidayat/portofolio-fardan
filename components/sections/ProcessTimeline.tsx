import { processSteps } from "@/lib/data";

export function ProcessTimeline() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20">
      <p className="mb-10 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        Process
      </p>

      <div className="relative border-l border-border pl-8 sm:pl-12">
        <div className="space-y-12">
          {processSteps.map((step) => (
            <div key={step.num} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full border border-accent bg-bg sm:-left-[53px]"
              />
              <span className="font-mono text-xs text-accent">{step.num}</span>
              <h3 className="mt-1 font-syne text-xl font-bold text-ink-white sm:text-2xl">
                {step.title}
              </h3>
              <p className="mt-2 max-w-xl font-serif text-base leading-relaxed text-body">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
