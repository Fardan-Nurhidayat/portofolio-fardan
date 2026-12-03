"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Mail, MessageSquare, Minus, Plus, Maximize2 } from "lucide-react";
import { bio, canvasFrames, site } from "@/lib/data";

type SelectedId = "intro" | "status" | string | null;

export function CanvasHero() {
  const [selectedId, setSelectedId] = React.useState<SelectedId>("bpw-web-apps");
  const [pan, setPan] = React.useState({ x: 0, y: 0 });
  const [zoom, setZoom] = React.useState(0.92);
  const [isDragging, setIsDragging] = React.useState(false);
  const [contactOpen, setContactOpen] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const dragStart = React.useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const contactRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (contactRef.current && !contactRef.current.contains(e.target as Node)) {
        setContactOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const selectedFrame = React.useMemo(
    () => canvasFrames.find((f) => f.id === selectedId) ?? null,
    [selectedId]
  );

  const handleSelectLayer = (id: SelectedId) => {
    setSelectedId(id);
    if (id === "intro" || id === "status") {
      setPan({ x: 20, y: 10 });
      return;
    }
    const frame = canvasFrames.find((f) => f.id === id);
    if (frame && viewportRef.current) {
      const rect = viewportRef.current.getBoundingClientRect();
      const targetX = rect.width * 0.5 - (frame.x + frame.w / 2) * zoom;
      const targetY = rect.height * 0.5 - (frame.y + frame.h / 2) * zoom;
      setPan({ x: targetX, y: targetY });
    }
  };

  const handleFit = () => {
    setPan({ x: 0, y: 0 });
    setZoom(0.92);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-canvas-interactive='true']")) {
      return;
    }
    setIsDragging(true);
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStart.current) return;
    setPan({
      x: dragStart.current.panX + (e.clientX - dragStart.current.x),
      y: dragStart.current.panY + (e.clientY - dragStart.current.y),
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStart.current = null;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.08 : 0.08;
      setZoom((z) => Math.min(1.5, Math.max(0.5, Number((z + delta).toFixed(2)))));
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section aria-label="Interactive design canvas hero" className="w-full border-b border-border">
      {/* Desktop 3-column Figma-style Studio */}
      <div className="hidden h-[clamp(600px,calc(100vh-84px),800px)] w-full grid-cols-[220px_1fr_250px] lg:grid">
        {/* Left Sidebar: Layers */}
        <aside className="flex flex-col justify-between border-r border-border bg-surface/60 p-4">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Layers
              </span>
              <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-dim">
                v2.0
              </span>
            </div>

            <div className="mb-5">
              <p className="mb-2 px-2 font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                TEXT
              </p>
              <div className="space-y-1">
                {[
                  { id: "intro", label: "T  Intro" },
                  { id: "status", label: "T  Status" },
                ].map((item) => {
                  const active = selectedId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectLayer(item.id)}
                      aria-pressed={active}
                      className={`flex w-full items-center rounded-md px-2.5 py-1.5 text-left font-mono text-xs transition-colors ${
                        active
                          ? "bg-[var(--color-hover-tint-strong)] text-ink-white"
                          : "text-muted hover:bg-[var(--color-hover-tint)] hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2 px-2 font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                FRAMES
              </p>
              <div className="space-y-1">
                {canvasFrames.map((frame) => {
                  const active = selectedId === frame.id;
                  return (
                    <button
                      key={frame.id}
                      type="button"
                      onClick={() => handleSelectLayer(frame.id)}
                      aria-pressed={active}
                      className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left font-mono text-xs transition-colors ${
                        active
                          ? "bg-[var(--color-hover-tint-strong)] text-ink-white"
                          : "text-muted hover:bg-[var(--color-hover-tint)] hover:text-ink"
                      }`}
                    >
                      <span
                        className="h-2 w-2 shrink-0 rounded-[2px]"
                        style={{ backgroundColor: frame.accent }}
                      />
                      <span className="truncate">{frame.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="border-t border-hairline pt-3 font-mono text-[10px] text-dim">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
              <span>Ready for production</span>
            </div>
          </div>
        </aside>

        {/* Center Dotted Canvas */}
        <div
          ref={viewportRef}
          role="region"
          aria-label="Design canvas"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onWheel={handleWheel}
          className={`dc-dots relative overflow-hidden bg-bg select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {/* Transformed World */}
          <div
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              transformOrigin: "0 0",
            }}
            className="relative h-full w-full transition-transform duration-150 ease-out"
          >
            {/* Intro Block */}
            <div
              data-canvas-interactive="true"
              onClick={() => setSelectedId("intro")}
              className={`absolute left-10 top-10 max-w-[360px] rounded-xl p-5 transition-all ${
                selectedId === "intro"
                  ? "ring-1 ring-accent bg-surface/40"
                  : "hover:ring-1 hover:ring-border-strong"
              }`}
            >
              {selectedId === "intro" && (
                <span className="mb-2 inline-block font-mono text-[10px] text-accent">
                  Frame / Intro
                </span>
              )}
              <h1 className="font-syne text-3xl font-extrabold leading-[1.05] tracking-tight text-ink-white">
                Fardan <span className="text-dim">(Full Stack)</span> Nurhidayat.
              </h1>
              <p className="mt-3 font-syne text-base font-semibold leading-snug text-ink">
                Saya merancang dan membangun produk web &amp; mobile, dari arsitektur hingga produksi.
              </p>
              <p className="mt-3 font-serif text-sm leading-relaxed text-body">
                {bio}
              </p>
            </div>

            {/* Status & Quick Contact Block */}
            <div
              data-canvas-interactive="true"
              onClick={() => setSelectedId("status")}
              className={`absolute left-10 top-[355px] max-w-[360px] rounded-xl p-5 transition-all ${
                selectedId === "status"
                  ? "ring-1 ring-accent bg-surface/40"
                  : "hover:ring-1 hover:ring-border-strong"
              }`}
            >
              <div className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
                <p className="font-mono text-xs leading-relaxed text-ink">
                  {site.availability}
                </p>
              </div>

              <div className="relative mt-4 flex flex-wrap items-center gap-2" ref={contactRef}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setContactOpen((o) => !o);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-1.5 font-mono text-xs text-ink-white transition-colors hover:border-accent"
                >
                  Kontak &amp; CV {contactOpen ? "↑" : "↓"}
                </button>

                <Link
                  href="/work"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-border-strong hover:text-ink-white"
                >
                  Selected work <ArrowUpRight className="h-3 w-3" />
                </Link>

                {contactOpen && (
                  <div className="absolute left-0 top-11 z-30 w-72 rounded-xl border border-border-strong bg-surface p-2 shadow-2xl">
                    <a
                      href={`mailto:${site.email}`}
                      className="flex items-center justify-between rounded-lg px-3 py-2 font-mono text-xs text-ink transition-colors hover:bg-[var(--color-hover-tint-strong)]"
                    >
                      <span className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 text-accent" />
                        Email langsung
                      </span>
                      <span className="text-[10px] text-dim">mailto ↗</span>
                    </a>
                    <a
                      href={site.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg px-3 py-2 font-mono text-xs text-ink transition-colors hover:bg-[var(--color-hover-tint-strong)]"
                    >
                      <span className="flex items-center gap-2">
                        <MessageSquare className="h-3.5 w-3.5 text-emerald-400" />
                        WhatsApp
                      </span>
                      <span className="text-[10px] text-dim">chat ↗</span>
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left font-mono text-xs text-ink transition-colors hover:bg-[var(--color-hover-tint-strong)]"
                    >
                      <span className="flex items-center gap-2">
                        {copied ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-muted" />
                        )}
                        {copied ? "Email disalin!" : "Salin alamat email"}
                      </span>
                      <span className="text-[10px] text-dim">copy</span>
                    </button>
                    <Link
                      href="/about"
                      className="mt-1 block border-t border-border px-3 pb-1.5 pt-2 font-mono text-[11px] text-accent hover:underline"
                    >
                      Lihat pengalaman &amp; profil lengkap →
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Project Artwork Frames */}
            {canvasFrames.map((frame) => {
              const isSelected = selectedId === frame.id;
              return (
                <div
                  key={frame.id}
                  data-canvas-interactive="true"
                  onClick={() => setSelectedId(frame.id)}
                  style={{
                    left: `${frame.x}px`,
                    top: `${frame.y}px`,
                    width: `${frame.w}px`,
                    height: `${frame.h}px`,
                  }}
                  className={`group absolute cursor-pointer rounded-xl border bg-surface/95 p-4 shadow-lg transition-all ${
                    isSelected
                      ? "border-accent ring-1 ring-accent"
                      : "border-border-strong hover:border-muted"
                  }`}
                >
                  {/* Figma Selection Corner Handles */}
                  {isSelected && (
                    <>
                      <span className="absolute -left-1 -top-1 h-2 w-2 border border-accent bg-bg" />
                      <span className="absolute -right-1 -top-1 h-2 w-2 border border-accent bg-bg" />
                      <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-accent bg-bg" />
                      <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-accent bg-bg" />
                    </>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-dim">{frame.year}</span>
                    <span
                      className="rounded-full px-2 py-0.5 font-mono text-[10px] text-ink-white"
                      style={{ backgroundColor: `${frame.accent}28`, color: frame.accent }}
                    >
                      {frame.tag}
                    </span>
                  </div>

                  <h2 className="mt-3 font-syne text-base font-bold text-ink-white">
                    {frame.name}
                  </h2>
                  <p className="mt-1 font-mono text-[11px] text-muted">{frame.platform}</p>

                  {/* Mini schematic preview bars */}
                  <div className="mt-4 space-y-1.5">
                    <div className="h-1.5 w-3/4 rounded-full bg-border-strong/70" />
                    <div className="h-1.5 w-1/2 rounded-full bg-border/80" />
                  </div>

                  <div className="mt-4 flex items-center justify-between font-mono text-[11px]">
                    <span className="text-dim">{frame.status}</span>
                    <Link
                      href={`/work/${frame.id}`}
                      className="text-accent opacity-80 transition-opacity group-hover:opacity-100 hover:underline"
                    >
                      Open →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom-left Hint Pill */}
          <div className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-border bg-surface/85 px-3 py-1 font-mono text-[10px] text-dim backdrop-blur-sm">
            Drag to pan · Ctrl/⌘ + scroll to zoom
          </div>

          {/* Bottom-right Zoom Toolbar */}
          <div
            data-canvas-interactive="true"
            className="absolute bottom-4 right-4 flex items-center gap-1 rounded-full border border-border bg-surface/90 p-1 font-mono text-[11px] text-ink backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.1).toFixed(2))))}
              aria-label="Zoom out"
              className="rounded-full p-1.5 text-muted hover:bg-[var(--color-hover-tint-strong)] hover:text-ink-white"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="min-w-[44px] text-center text-[11px]">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.1).toFixed(2))))}
              aria-label="Zoom in"
              className="rounded-full p-1.5 text-muted hover:bg-[var(--color-hover-tint-strong)] hover:text-ink-white"
            >
              <Plus className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={handleFit}
              className="ml-0.5 flex items-center gap-1 rounded-full border-l border-border px-2.5 py-1 text-[10px] text-muted hover:text-ink-white"
            >
              <Maximize2 className="h-2.5 w-2.5" />
              Fit
            </button>
          </div>
        </div>

        {/* Right Sidebar: Inspector */}
        <aside className="flex flex-col justify-between border-l border-border bg-surface/60 p-4">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Inspector
              </span>
              {selectedFrame && (
                <span className="h-2 w-2 rounded-full bg-accent" />
              )}
            </div>

            {selectedFrame ? (
              <div className="space-y-5">
                <div>
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                    POSITION
                  </p>
                  <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                    <div className="rounded-md border border-border bg-bg/60 px-2.5 py-1.5">
                      <span className="mr-2 text-dim">X</span>
                      <span className="text-ink">{selectedFrame.x}</span>
                    </div>
                    <div className="rounded-md border border-border bg-bg/60 px-2.5 py-1.5">
                      <span className="mr-2 text-dim">Y</span>
                      <span className="text-ink">{selectedFrame.y}</span>
                    </div>
                    <div className="rounded-md border border-border bg-bg/60 px-2.5 py-1.5">
                      <span className="mr-2 text-dim">W</span>
                      <span className="text-ink">{selectedFrame.w}</span>
                    </div>
                    <div className="rounded-md border border-border bg-bg/60 px-2.5 py-1.5">
                      <span className="mr-2 text-dim">H</span>
                      <span className="text-ink">{selectedFrame.h}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-hairline pt-4">
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                    PROJECT
                  </p>
                  <dl className="space-y-2.5 font-mono text-xs">
                    <div>
                      <dt className="text-[10px] text-dim">Name</dt>
                      <dd className="text-ink-white">{selectedFrame.name}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] text-dim">Role</dt>
                      <dd className="text-body">{selectedFrame.role}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] text-dim">Year</dt>
                      <dd className="text-body">{selectedFrame.year}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] text-dim">Stack</dt>
                      <dd className="text-body">{selectedFrame.platform}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] text-dim">Status</dt>
                      <dd className="text-emerald-400">{selectedFrame.status}</dd>
                    </div>
                  </dl>
                </div>

                <Link
                  href={`/work/${selectedFrame.id}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent-deep px-3 py-2 font-mono text-xs text-white transition-opacity hover:opacity-90"
                >
                  Open project →
                </Link>
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-border p-4 text-center font-mono text-xs text-dim">
                {selectedId === "intro"
                  ? "Selected: Intro text block"
                  : selectedId === "status"
                    ? "Selected: Availability & CV block"
                    : "Nothing selected — click a frame on the canvas."}
              </div>
            )}
          </div>

          <div className="border-t border-hairline pt-3 font-mono text-[10px] text-dim">
            Press <span className="text-ink">Ctrl K</span> to jump anywhere
          </div>
        </aside>
      </div>

      {/* Mobile / Tablet Stacked Mode */}
      <div className="mx-auto max-w-6xl px-6 py-12 lg:hidden">
        <h1 className="font-syne text-4xl font-extrabold leading-[1.06] tracking-tight text-ink-white sm:text-5xl">
          Fardan <span className="text-dim">(Full Stack)</span> Nurhidayat.
        </h1>
        <p className="mt-4 font-syne text-lg font-semibold leading-snug text-ink sm:text-xl">
          Saya merancang dan membangun produk web &amp; mobile, dari arsitektur hingga produksi.
        </p>
        <p className="mt-4 max-w-2xl font-serif text-base leading-relaxed text-body">
          {bio}
        </p>

        <div className="mt-6 flex items-start gap-2.5">
          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
          <p className="font-mono text-xs leading-relaxed text-ink">{site.availability}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2 font-mono text-xs text-ink-white"
          >
            Email Fardan ↗
          </a>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-mono text-xs text-muted"
          >
            Selected work →
          </Link>
        </div>

        {/* Embedded Compact Canvas Preview */}
        <div className="dc-dots mt-8 overflow-x-auto rounded-2xl border border-border bg-surface/40 p-4">
          <div className="flex min-w-max gap-3">
            {canvasFrames.map((frame) => (
              <Link
                key={frame.id}
                href={`/work/${frame.id}`}
                className="w-60 rounded-xl border border-border-strong bg-surface p-4 transition-colors hover:border-accent"
              >
                <span className="font-mono text-[10px] text-dim">{frame.year}</span>
                <h2 className="mt-2 font-syne text-sm font-bold text-ink-white">
                  {frame.name}
                </h2>
                <p className="mt-1 font-mono text-[11px] text-muted">{frame.platform}</p>
                <span className="mt-3 inline-block font-mono text-[11px] text-accent">
                  Open →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
