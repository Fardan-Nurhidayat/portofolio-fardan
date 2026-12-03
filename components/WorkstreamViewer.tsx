"use client";

import * as React from "react";

interface WorkstreamGroup {
  group: string;
  items: {
    id: string;
    name: string;
    summary: string;
    before: string;
    after: string;
  }[];
}

export function WorkstreamViewer({
  workstreams,
}: {
  workstreams: WorkstreamGroup[];
}) {
  const flatItems = React.useMemo(
    () => workstreams.flatMap((g) => g.items),
    [workstreams]
  );
  const [activeId, setActiveId] = React.useState(flatItems[0]?.id ?? "");

  const activeIndex = flatItems.findIndex((i) => i.id === activeId);
  const activeItem = flatItems[activeIndex] ?? flatItems[0];

  if (!activeItem) return null;

  return (
    <div className="mt-14 rounded-2xl border border-border bg-surface/60">
      <div className="grid grid-cols-1 md:grid-cols-[240px_1fr]">
        {/* Left Rail */}
        <aside className="border-b border-border p-4 md:border-b-0 md:border-r">
          <div className="space-y-5">
            {workstreams.map((group) => (
              <div key={group.group}>
                <p className="mb-2 px-2 font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                  {group.group}
                </p>
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const isSelected = item.id === activeItem.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveId(item.id)}
                        className={`w-full rounded-lg px-2.5 py-2 text-left font-mono text-xs transition-colors ${
                          isSelected
                            ? "bg-[var(--color-hover-tint-strong)] text-ink-white"
                            : "text-muted hover:bg-[var(--color-hover-tint)] hover:text-ink"
                        }`}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Stage */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center justify-between font-mono text-xs text-dim">
              <span>
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(flatItems.length).padStart(2, "0")}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const prev =
                      (activeIndex - 1 + flatItems.length) % flatItems.length;
                    setActiveId(flatItems[prev].id);
                  }}
                  className="rounded-md border border-border px-2.5 py-1 text-muted hover:border-border-strong hover:text-ink-white"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = (activeIndex + 1) % flatItems.length;
                    setActiveId(flatItems[next].id);
                  }}
                  className="rounded-md border border-border px-2.5 py-1 text-muted hover:border-border-strong hover:text-ink-white"
                >
                  Next
                </button>
              </div>
            </div>

            <h3 className="mt-4 font-syne text-2xl font-bold text-ink-white">
              {activeItem.name}
            </h3>
            <p className="mt-2 font-serif text-base leading-relaxed text-body">
              {activeItem.summary}
            </p>

            {/* Before / After Comparison */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-bg/70 p-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                  Before
                </span>
                <p className="mt-2 font-serif text-sm leading-relaxed text-muted">
                  {activeItem.before}
                </p>
              </div>
              <div className="rounded-xl border border-accent/40 bg-bg/70 p-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                  After
                </span>
                <p className="mt-2 font-serif text-sm leading-relaxed text-ink">
                  {activeItem.after}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
