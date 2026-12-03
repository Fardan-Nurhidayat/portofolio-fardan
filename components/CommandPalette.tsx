"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { ArrowUpRight, Mail, Moon, Search, Sun, X } from "lucide-react";
import { projects, site } from "@/lib/data";

interface CommandItem {
  id: string;
  group: "PAGES" | "PROJECTS" | "ACTIONS";
  label: string;
  hint?: string;
  action: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);

  const openPalette = React.useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      setQuery("");
      setActiveIndex(0);
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      dialog.close();
    }
  }, []);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openPalette();
      }
    };
    const onCustomOpen = () => openPalette();
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, [openPalette]);

  // Fallback light-dismiss for browsers without closedby="any"
  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const closePalette = () => {
    dialogRef.current?.close();
  };

  const items: CommandItem[] = React.useMemo(
    () => [
      {
        id: "page-home",
        group: "PAGES",
        label: "Home",
        hint: "/",
        action: () => {
          closePalette();
          router.push("/");
        },
      },
      {
        id: "page-work",
        group: "PAGES",
        label: "Work",
        hint: "/work",
        action: () => {
          closePalette();
          router.push("/work");
        },
      },
      {
        id: "page-about",
        group: "PAGES",
        label: "About",
        hint: "/about",
        action: () => {
          closePalette();
          router.push("/about");
        },
      },
      {
        id: "page-more",
        group: "PAGES",
        label: "More",
        hint: "/more",
        action: () => {
          closePalette();
          router.push("/more");
        },
      },
      ...projects.slice(0, 4).map((p) => ({
        id: `proj-${p.slug}`,
        group: "PROJECTS" as const,
        label: p.title,
        hint: p.period,
        action: () => {
          closePalette();
          router.push(`/work/${p.slug}`);
        },
      })),
      {
        id: "act-email",
        group: "ACTIONS",
        label: `Email ${site.shortName}`,
        hint: site.email,
        action: () => {
          closePalette();
          window.location.href = `mailto:${site.email}`;
        },
      },
      {
        id: "act-wa",
        group: "ACTIONS",
        label: "WhatsApp Fardan",
        hint: site.phone,
        action: () => {
          closePalette();
          window.open(site.whatsappUrl, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-theme",
        group: "ACTIONS",
        label: `Toggle theme (current: ${resolvedTheme ?? "dark"})`,
        hint: "Theme",
        action: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          closePalette();
        },
      },
    ],
    [router, resolvedTheme, setTheme]
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        (i.hint && i.hint.toLowerCase().includes(q)) ||
        i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const groups: Array<"PAGES" | "PROJECTS" | "ACTIONS"> = ["PAGES", "PROJECTS", "ACTIONS"];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIndex]?.action();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-label="Command palette"
      className="m-auto w-[min(92vw,560px)] rounded-2xl border border-border-strong bg-surface p-0 text-ink shadow-2xl open:animate-in open:fade-in-0"
    >
      <div className="flex flex-col" onKeyDown={handleKeyDown}>
        <div className="flex items-center gap-3 border-b border-border px-4 py-3.5 focus-within:border-accent">
          <Search className="h-4 w-4 shrink-0 text-muted" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Type a command or search..."
            aria-label="Search commands"
            className="w-full bg-transparent font-mono text-sm text-ink-white placeholder:text-dim focus:outline-none"
          />
          <button
            type="button"
            onClick={closePalette}
            aria-label="Close command palette"
            className="rounded-md p-1 text-muted transition-colors hover:bg-[var(--color-hover-tint-strong)] hover:text-ink-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center font-mono text-xs text-muted">
              No matching commands found.
            </p>
          ) : (
            groups.map((groupName) => {
              const groupItems = filtered.filter((i) => i.group === groupName);
              if (groupItems.length === 0) return null;
              return (
                <div key={groupName} className="mb-2 last:mb-0">
                  <div className="px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-dim">
                    {groupName}
                  </div>
                  <div className="space-y-0.5">
                    {groupItems.map((item) => {
                      const flatIndex = filtered.indexOf(item);
                      const isActive = flatIndex === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(flatIndex)}
                          onClick={item.action}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition-colors ${
                            isActive
                              ? "bg-[var(--color-hover-tint-strong)] text-ink-white"
                              : "text-body hover:bg-[var(--color-hover-tint)]"
                          }`}
                        >
                          <span className="flex items-center gap-2.5 font-mono text-xs">
                            {item.id === "act-email" && <Mail className="h-3.5 w-3.5 text-accent" />}
                            {item.id === "act-theme" &&
                              (resolvedTheme === "dark" ? (
                                <Sun className="h-3.5 w-3.5 text-accent" />
                              ) : (
                                <Moon className="h-3.5 w-3.5 text-accent" />
                              ))}
                            <span>{item.label}</span>
                          </span>
                          {item.hint && (
                            <span className="flex items-center gap-1 font-mono text-[11px] text-dim">
                              {item.hint}
                              <ArrowUpRight className="h-3 w-3 opacity-60" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border px-4 py-2 font-mono text-[10px] text-dim">
          <span>↑↓ navigate · ↵ select</span>
          <span>ESC to close</span>
        </div>
      </div>
    </dialog>
  );
}
