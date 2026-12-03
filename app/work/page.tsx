"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";

type Filter = "All" | "Case study" | "Project";

export default function WorkPage() {
  const [filter, setFilter] = React.useState<Filter>("All");

  const counts = {
    All: projects.length,
    "Case study": projects.filter((p) => p.category === "Case study").length,
    Project: projects.filter((p) => p.category === "Project").length,
  };

  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-16">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
          Selected work
        </p>
        <h1 className="mt-3 font-syne text-4xl font-extrabold tracking-tight text-ink-white sm:text-5xl">
          Sistem produksi, arsitektur API, dan produk digital.
        </h1>
        <p className="mt-4 font-serif text-base leading-relaxed text-body sm:text-lg">
          Kumpulan studi kasus dan proyek yang telah saya rancang, bangun, dan luncurkan ke produksi.
        </p>
      </div>

      {/* Filter Pills */}
      <div className="mt-10 flex flex-wrap gap-2">
        {(["All", "Case study", "Project"] as Filter[]).map((tab) => {
          const active = filter === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-colors ${
                active
                  ? "border-ink-white bg-ink-white text-bg"
                  : "border-border text-muted hover:border-border-strong hover:text-ink-white"
              }`}
            >
              {tab} {counts[tab]}
            </button>
          );
        })}
      </div>

      {/* Project List */}
      <div className="mt-12 divide-y divide-hairline border-y border-hairline">
        {visible.map((project) => (
          <div
            key={project.slug}
            className="group grid grid-cols-1 gap-6 py-8 transition-colors hover:bg-[var(--color-hover-tint)] md:grid-cols-[1.4fr_1fr_auto] md:items-center md:px-4"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] text-muted">
                <span>{project.category}</span>
                <span className="text-ghost">·</span>
                <span>{project.period}</span>
                <span className="text-ghost">·</span>
                <span className="text-emerald-400">{project.status}</span>
              </div>
              <h2 className="mt-2 font-syne text-2xl font-bold text-ink-white">
                <Link href={`/work/${project.slug}`} className="hover:text-accent">
                  {project.title}
                </Link>
              </h2>
              <p className="mt-2 max-w-xl font-serif text-sm leading-relaxed text-body">
                {project.summary}
              </p>
            </div>

            <div className="font-mono text-xs text-muted">
              <div>{project.role}</div>
              <div className="mt-1 text-dim">{project.platform}</div>
            </div>

            <div className="flex items-center gap-3">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-border px-3.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-border-strong hover:text-ink-white"
                >
                  Live <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              <Link
                href={`/work/${project.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border-strong px-4 py-1.5 font-mono text-xs text-ink-white transition-colors hover:border-accent"
              >
                Details <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
