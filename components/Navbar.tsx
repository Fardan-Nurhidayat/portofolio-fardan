"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Menu, X } from "lucide-react";
import { site } from "@/lib/data";

const links = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "More", href: "/more" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [themeOpen, setThemeOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const themeRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) {
        setThemeOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const currentIcon = !mounted
    ? "◐"
    : theme === "system"
      ? "◐"
      : resolvedTheme === "dark"
        ? "☾"
        : "☀";

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <header className="sticky top-0 z-50 h-16 w-full px-4 pt-3">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-11 w-full max-w-max items-center justify-between gap-5 rounded-full border border-border bg-[var(--color-nav-bg)] px-5 backdrop-blur-md sm:gap-8"
      >
        <Link
          href="/"
          className="whitespace-nowrap font-syne text-sm font-bold tracking-tight text-ink-white transition-opacity hover:opacity-80"
        >
          {site.name}
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-5 md:flex">
          {links.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`font-mono text-xs transition-colors ${
                    isActive
                      ? "text-ink-white"
                      : "text-muted hover:text-ink-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            className="hidden items-center gap-1.5 rounded-full border border-border bg-surface/60 px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-border-strong hover:text-ink-white sm:inline-flex"
          >
            <span>Ctrl</span>
            <span className="text-dim">K</span>
          </button>

          {/* Theme dropdown */}
          <div className="relative" ref={themeRef}>
            <button
              type="button"
              onClick={() => setThemeOpen((o) => !o)}
              aria-label={`Theme: ${theme ?? "system"}. Currently showing ${resolvedTheme ?? "dark"}.`}
              aria-expanded={themeOpen}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-xs text-ink transition-colors hover:border-border-strong hover:bg-[var(--color-hover-tint-strong)]"
            >
              {currentIcon}
            </button>

            {themeOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-36 rounded-xl border border-border-strong bg-surface p-1.5 shadow-xl"
              >
                {[
                  { id: "light", label: "☀ Light" },
                  { id: "dark", label: "☾ Dark" },
                  { id: "system", label: "◐ System" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={theme === opt.id}
                    onClick={() => {
                      setTheme(opt.id);
                      setThemeOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 font-mono text-xs transition-colors ${
                      theme === opt.id
                        ? "bg-[var(--color-hover-tint-strong)] text-ink-white"
                        : "text-muted hover:bg-[var(--color-hover-tint)] hover:text-ink-white"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {theme === opt.id && (
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-ink transition-colors hover:border-border-strong md:hidden"
          >
            {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Panel */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-sm rounded-2xl border border-border-strong bg-[var(--color-nav-bg)] p-4 backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-2">
            {links.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block rounded-lg px-3 py-2 font-mono text-xs transition-colors ${
                      isActive
                        ? "bg-[var(--color-hover-tint-strong)] text-ink-white"
                        : "text-muted hover:bg-[var(--color-hover-tint)] hover:text-ink-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 border-t border-border pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openCommandPalette();
              }}
              className="flex w-full items-center justify-between rounded-lg border border-border px-3 py-2 font-mono text-xs text-muted hover:text-ink-white"
            >
              <span>Command Palette</span>
              <span>Ctrl K</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
