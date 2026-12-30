import { Text, UnstyledButton } from "@mantine/core";
import { IconChevronUp } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useTheme } from "../themes/useTheme";
import type { DockItem } from "./Dock";

// Phone bottom bar that gets out of the way (Dec 2026): a floating frosted bar with icons and words, which shrinks to one round
// button (the page you are on) while the page scrolls down, and comes back on scrolling up or tapping it. The page's main action
// (for example "New order") is a separate round button at the right, always in reach. `current` is what the small button shows; it
// is passed separately because the open page is often not one of the bar's items. `more` are the pages that
// do not fit: a chevron at the end of the bar opens them in a small panel above it. The collapse is CSS width and opacity (base.css).
const STEP = 6, TOP = 40;   // px of travel that counts as a scroll; above TOP the bar is always open

export function useScrollCollapse(resetKey: unknown) {
  const [small, setSmall] = useState(false);
  useEffect(() => { setSmall(false); }, [resetKey]);
  useEffect(() => {
    const max = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const at = () => Math.min(Math.max(0, window.scrollY), max());   // iOS bounces past both ends: that is not a scroll
    let last = at();
    const onScroll = () => {
      const y = at(), d = y - last;
      if (y < TOP) { setSmall(false); last = y; return; }
      if (Math.abs(d) < STEP) return;
      setSmall(d > 0); last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return [small, setSmall] as const;
}

export function CollapsingDock({ items, more = [], activeKey, resetKey = activeKey, current, action, ariaLabel = "Navigation", zIndex = 99 }: {
  items: DockItem[]; more?: DockItem[]; activeKey?: string | null; /** the bar opens again when this changes (the page); default activeKey */ resetKey?: string | null; current: { label: string; icon: ReactNode };
  action?: { label: string; icon: ReactNode; onClick: () => void } | null; ariaLabel?: string; zIndex?: number;
}) {
  const C = useTheme();
  const [small, setSmall] = useScrollCollapse(resetKey);
  const [moreOpen, setMoreOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null), bar = useRef<HTMLDivElement>(null), chevron = useRef<HTMLButtonElement>(null);
  useEffect(() => { setMoreOpen(false); }, [resetKey, small]);
  useEffect(() => {
    if (!moreOpen) return;
    const away = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setMoreOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setMoreOpen(false); chevron.current?.focus(); } };
    document.addEventListener("pointerdown", away); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, [moreOpen]);
  const at = items.findIndex((i) => i.key === activeKey);
  const open = () => { setSmall(false); requestAnimationFrame(() => bar.current?.querySelector<HTMLElement>("[aria-current], button, a")?.focus({ preventScroll: true })); };
  const glass = { background: `color-mix(in srgb, var(--sui-bar, ${C.bgSurface}) 97%, transparent)`, borderColor: C.border };
  const button = (t: DockItem) => {
    const on = t.key === activeKey;
    return (
      <UnstyledButton key={t.key} className="sui-cdock-item" aria-current={on ? "page" : undefined} aria-label={t.ariaLabel ?? (t.badge ? `${t.label}, ${t.badge}` : t.label)}
        {...t.buttonProps} onClick={() => { setMoreOpen(false); t.onClick?.(); }} style={{ color: on ? C.pillInk : C.textSecondary }}>
        {t.badge ? <span className="sui-cdock-badged">{t.icon}<span aria-hidden className="sui-cdock-badge" style={{ background: C.warning, color: C.bgSurface }}>{t.badge > 99 ? "99+" : t.badge}</span></span> : t.icon}
        <Text component="span" className="sui-cdock-label" style={{ fontWeight: on ? 600 : 500 }}>{t.label}</Text>
      </UnstyledButton>
    );
  };
  return (
    <div ref={root} className="sui-cdock" data-small={small || undefined} data-action={action ? "" : undefined} style={{ zIndex }}>
      {more.length > 0 && (
        <div id="sui-cdock-more" role="group" aria-label="More starred pages" className="sui-cdock-more sui-cdock-glass" data-open={moreOpen || undefined} inert={!moreOpen}
          style={{ background: C.bgSurface, borderColor: C.border }}>{more.map(button)}</div>
      )}
      <nav className="sui-cdock-bar sui-cdock-glass" aria-label={ariaLabel} style={glass}>
        <div ref={bar} className="sui-cdock-row" inert={small}>
          <div className="sui-cdock-items">
            {at >= 0 && <span aria-hidden className="sui-cdock-pill" style={{ width: `${100 / items.length}%`, transform: `translateX(${at * 100}%)`, background: C.pillBg }} />}
            {items.map(button)}
          </div>
          {more.length > 0 && (
            <UnstyledButton ref={chevron} className="sui-cdock-chevron" aria-label={moreOpen ? "Close starred pages" : "More starred pages"} aria-expanded={moreOpen} aria-controls="sui-cdock-more"
              onClick={() => setMoreOpen((v) => !v)} style={{ color: moreOpen || more.some((t) => t.key === activeKey) ? C.accent : C.textSecondary }}><IconChevronUp size={22} /></UnstyledButton>
          )}
        </div>
        <UnstyledButton className="sui-cdock-current" inert={!small} aria-label={`${current.label}. Show the menu bar`} onClick={open} style={{ color: C.accent }}>{current.icon}</UnstyledButton>
      </nav>
      {action && (
        <UnstyledButton className="sui-cdock-action" aria-label={action.label} onClick={() => { setMoreOpen(false); action.onClick(); }}
          style={{ background: "var(--mantine-primary-color-filled)", color: "var(--mantine-primary-color-contrast, #fff)" }}>{action.icon}</UnstyledButton>
      )}
    </div>
  );
}
