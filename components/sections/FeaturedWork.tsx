import Link from "next/link";
import { ArrowRight, Code2, Cpu, Layers, Zap } from "lucide-react";
import { projects, type CaseStudySlide } from "@/lib/data";

function SlideIcon({ variant }: { variant: CaseStudySlide["variant"] }) {
  switch (variant) {
    case "architecture":
      return <Layers className="h-4 w-4" />;
    case "realtime":
      return <Zap className="h-4 w-4" />;
    case "pipeline":
      return <Cpu className="h-4 w-4" />;
    default:
      return <Code2 className="h-4 w-4" />;
  }
}

export function FeaturedWork() {
  const featured = projects.slice(0, 3);

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20">
      <div className="space-y-24">
        {featured.map((project) => (
          <article key={project.slug} className="space-y-8">
            {/* Header Row */}
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {project.role} · {project.period}
                </p>
                <h2 className="font-syne text-3xl font-extrabold uppercase tracking-tight text-ink-white sm:text-4xl">
                  {project.title}
                </h2>
                <p className="mt-3 font-serif text-base leading-relaxed text-body sm:text-lg">
                  {project.summary}
                </p>
              </div>

              <Link
                href={`/work/${project.slug}`}
                className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-ink-white px-5 py-2.5 font-mono text-xs font-medium text-bg transition-opacity hover:opacity-85"
              >
                View project
              </Link>
            </div>

            {/* Horizontal Media Track */}
            <div className="media-scroll-track flex gap-5 overflow-x-auto pb-4">
              {project.slides.map((slide) => (
                <div
                  key={slide.id}
                  style={{ backgroundColor: project.accentDark }}
                  className="flex min-h-[280px] w-[min(85vw,420px)] shrink-0 flex-col justify-between rounded-2xl border border-white/10 p-6 text-white shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] text-white/70">
                      <span>{slide.label}</span>
                      <SlideIcon variant={slide.variant} />
                    </div>
                    <h3 className="mt-4 font-syne text-xl font-bold leading-snug text-white">
                      {slide.title}
                    </h3>
                    <p className="mt-2 font-serif text-sm leading-relaxed text-white/80">
                      {slide.caption}
                    </p>
                  </div>

                  <div className="mt-6 space-y-3">
                    {slide.metrics && (
                      <div className="flex flex-wrap gap-2">
                        {slide.metrics.map((m) => (
                          <span
                            key={m}
                            className="rounded-md bg-white/10 px-2.5 py-1 font-mono text-[11px] text-white"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                      {slide.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[10px] uppercase tracking-wider text-white/65"
                        >
                          {tech} ·
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              {/* End Card: View Project CTA */}
              <Link
                href={`/work/${project.slug}`}
                className="group flex min-h-[280px] w-[260px] shrink-0 flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent"
              >
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                  Case Study
                </span>
                <div>
                  <div className="font-syne text-2xl font-bold text-ink-white">
                    {project.title}
                  </div>
                  <div className="mt-2 inline-flex items-center gap-2 font-mono text-xs text-accent transition-transform group-hover:translate-x-1">
                    View project <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* More work link */}
      <div className="mt-16 flex justify-center border-t border-hairline pt-12">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3 font-mono text-xs text-ink-white transition-colors hover:border-accent hover:bg-[var(--color-hover-tint-strong)]"
        >
          View all projects ({projects.length}) <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
