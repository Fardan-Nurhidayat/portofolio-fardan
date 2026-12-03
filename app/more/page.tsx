import { faq, skills } from "@/lib/data";

export default function MorePage() {
  const skillGroups = [
    { label: "Frontend & Mobile", items: skills.frontend },
    { label: "Backend & Architecture", items: skills.backend },
    { label: "Database", items: skills.database },
    { label: "DevOps & Cloud", items: skills.devops },
    { label: "Tools & Integrations", items: skills.tools },
  ];

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
        More
      </p>
      <h1 className="mt-3 font-syne text-4xl font-extrabold tracking-tight text-ink-white sm:text-5xl">
        Stack teknis &amp; pertanyaan yang sering diajukan.
      </h1>

      {/* Skills Matrix */}
      <section className="mt-12 border-t border-hairline pt-12">
        <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          Technical Stack
        </p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="rounded-2xl border border-border bg-surface/60 p-6"
            >
              <h2 className="font-syne text-lg font-bold text-ink-white">
                {group.label}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border bg-bg/70 px-3 py-1 font-mono text-xs text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-16 border-t border-hairline pt-12">
        <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          FAQ
        </p>
        <div className="divide-y divide-hairline border-y border-hairline">
          {faq.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-syne text-lg font-bold text-ink-white">
                <span>{item.q}</span>
                <span className="font-mono text-sm text-accent transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-3xl font-serif text-base leading-relaxed text-body">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
