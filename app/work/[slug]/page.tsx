import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, site } from "@/lib/data";
import { WorkstreamViewer } from "@/components/WorkstreamViewer";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default function CaseStudyPage({
  params,
}: {
  params: { slug: string };
}) {
  const index = projects.findIndex((p) => p.slug === params.slug);
  if (index === -1) notFound();

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <article className="mx-auto w-full max-w-5xl px-6 py-14">
      <Link
        href="/work"
        className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-ink-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to work
      </Link>

      <header className="mt-8 border-b border-hairline pb-10">
        <h1 className="font-syne text-4xl font-extrabold tracking-tight text-ink-white sm:text-6xl">
          {project.title}
        </h1>
        <p className="mt-4 font-mono text-xs text-muted">
          {project.role} · {project.period} · {project.platform} · {project.status}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink-white px-5 py-2.5 font-mono text-xs font-medium text-bg transition-opacity hover:opacity-85"
            >
              Visit website <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent(`Diskusi proyek: ${project.title}`)}`}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 font-mono text-xs text-ink-white transition-colors hover:border-accent"
          >
            Email me about this project
          </a>
        </div>
      </header>

      <section className="mt-10 space-y-6">
        <p className="font-serif text-lg leading-relaxed text-ink sm:text-xl">
          {project.summary}
        </p>
        <p className="font-serif text-base leading-relaxed text-body">
          {project.description}
        </p>

        <div className="mt-8 rounded-2xl border border-border bg-surface/50 p-6">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Key Highlights
          </h2>
          <ul className="mt-4 space-y-3">
            {project.highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-3 font-serif text-base text-body"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {project.workstreams && project.workstreams.length > 0 && (
        <section className="mt-12">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Workstreams &amp; Technical Breakdown
          </h2>
          <WorkstreamViewer workstreams={project.workstreams} />
        </section>
      )}

      {/* Next Project Card */}
      <div className="mt-16 border-t border-hairline pt-10">
        <Link
          href={`/work/${nextProject.slug}`}
          className="group flex items-center justify-between rounded-2xl border border-border bg-surface/60 p-6 transition-colors hover:border-accent"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Next project
            </span>
            <div className="mt-1 font-syne text-2xl font-bold text-ink-white">
              {nextProject.title}
            </div>
            <p className="mt-1 font-serif text-sm text-body">
              {nextProject.subtitle}
            </p>
          </div>
          <ArrowRight className="h-5 w-5 text-accent transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
