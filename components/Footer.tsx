import Link from "next/link";
import { site } from "@/lib/data";

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-6 pb-12 pt-20">
      {/* Say hello CTA */}
      <div className="mb-20 max-w-3xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          Say hello
        </p>
        <h2 className="font-syne text-3xl font-bold leading-[1.08] tracking-tight text-ink-white sm:text-5xl">
          Punya proyek, lowongan, atau ingin berdiskusi soal engineering?
        </h2>
        <p className="mt-5 max-w-xl font-serif text-base leading-relaxed text-body sm:text-lg">
          Saya selalu terbuka untuk membahas pengembangan produk web, mobile Flutter, arsitektur API Go/Laravel, maupun kolaborasi tim jangka panjang.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 font-mono text-xs text-ink-white transition-colors hover:border-accent hover:bg-[var(--color-hover-tint-strong)]"
          >
            Get in touch <span aria-hidden="true">↗</span>
          </a>
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 font-mono text-xs text-muted transition-colors hover:border-border-strong hover:text-ink-white"
          >
            WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      {/* Bottom hairline links */}
      <div className="flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 font-mono text-xs text-muted sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/" className="transition-colors hover:text-ink-white">
            Home
          </Link>
          <Link href="/work" className="transition-colors hover:text-ink-white">
            Work
          </Link>
          <Link href="/about" className="transition-colors hover:text-ink-white">
            About
          </Link>
          <Link href="/more" className="transition-colors hover:text-ink-white">
            More
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={`mailto:${site.email}`}
            className="transition-colors hover:text-ink-white"
          >
            Email
          </a>
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink-white"
          >
            WhatsApp
          </a>
          <a
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink-white"
          >
            Website
          </a>
        </div>
      </div>
    </footer>
  );
}
