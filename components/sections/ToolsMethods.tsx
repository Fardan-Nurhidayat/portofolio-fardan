import { methodsColumn, toolsColumn } from "@/lib/data";

export function ToolsMethods() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20">
      <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
        <div>
          <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Tools &amp; Stack
          </p>
          <div className="divide-y divide-hairline border-y border-hairline">
            {toolsColumn.map((item) => (
              <div key={item.name} className="py-5">
                <h3 className="font-syne text-lg font-bold text-ink-white">
                  {item.name}
                </h3>
                <p className="mt-1.5 font-serif text-sm leading-relaxed text-body">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Methods
          </p>
          <div className="divide-y divide-hairline border-y border-hairline">
            {methodsColumn.map((item) => (
              <div key={item.name} className="py-5">
                <h3 className="font-syne text-lg font-bold text-ink-white">
                  {item.name}
                </h3>
                <p className="mt-1.5 font-serif text-sm leading-relaxed text-body">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
