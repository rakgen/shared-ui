import { Text, UnstyledButton } from "@mantine/core";
import { IconSearch, IconStar, IconStarFilled } from "@tabler/icons-react";
import { useState } from "react";
import type { ReactNode } from "react";
import { useTheme } from "../themes/useTheme";
import { TextInput } from "./ClearableInputs";

// Every page as an icon with its name (Dec 2026): search on top, starred pages first, then the app's groups, one colour per group.
// The app supplies the container (a sheet on phones, a floating panel on wide screens) and the groups the person may see.
export type PageGridItem = { key: string; label: string; icon: ReactNode; color: string; /** opens this address in a new tab instead of calling onSelect */ href?: string };
export type PageGridGroup = { key: string; label: string; items: PageGridItem[] };

export function PageGrid({ groups, activeKey, favorites, onToggleFavorite, onSelect }: {
  groups: PageGridGroup[]; activeKey?: string | null; favorites: string[]; onToggleFavorite: (key: string) => void; onSelect: (key: string) => void;
}) {
  const C = useTheme();
  const [q, setQ] = useState("");
  const [starring, setStarring] = useState(false);
  const all = groups.flatMap((g) => g.items);
  const starred = favorites.map((k) => all.find((i) => i.key === k)).filter((i): i is PageGridItem => !!i);
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const found = words.length ? groups.flatMap((g) => g.items.filter((i) => words.every((w) => `${i.label} ${g.label}`.toLowerCase().includes(w)))) : null;

  const tile = (i: PageGridItem) => {
    const on = i.key === activeKey, star = favorites.includes(i.key);
    return (
      <UnstyledButton key={i.key} className="sui-pg-tile" {...(i.href && !starring ? { component: "a" as const, href: i.href, target: "_blank", rel: "noopener noreferrer" } : { onClick: () => (starring ? onToggleFavorite(i.key) : onSelect(i.key)) })}
        aria-current={!starring && on ? "page" : undefined} aria-pressed={starring ? star : undefined} style={{ background: on && !starring ? C.bgSubtle : undefined, color: C.textPrimary }}>
        <span className="sui-pg-icon" style={{ background: i.color }}>
          {i.icon}
          {starring && <span className="sui-pg-star" style={{ background: C.bgSurface, color: star ? "#B7791F" : C.textTertiary }}>{star ? <IconStarFilled size={16} /> : <IconStar size={16} />}</span>}
        </span>
        <span className="sui-pg-label" style={{ fontWeight: on ? 600 : 400 }}>{i.label}</span>
      </UnstyledButton>
    );
  };
  const section = (key: string, label: string, items: PageGridItem[]) => items.length > 0 && (
    <section key={key} className="sui-pg-group" aria-label={label}>
      <Text component="h3" className="sui-pg-title" style={{ color: C.textSecondary }}>{label}</Text>
      <div className="sui-pg-tiles">{items.map(tile)}</div>
    </section>
  );

  return (
    <div>
      <div className="sui-pg-tools">
        <TextInput value={q} onChange={(e) => setQ(e.currentTarget.value)} placeholder="Find a page" aria-label="Find a page" leftSection={<IconSearch size={18} />} style={{ flex: 1, minWidth: 0 }}
          styles={{ input: { minHeight: 48, fontSize: 16, borderRadius: 14 } }}
          onKeyDown={(e) => { if (e.key === "Enter" && found?.length === 1 && !found[0].href && !starring) onSelect(found[0].key); }} />
        <UnstyledButton className="sui-pg-edit" aria-pressed={starring} onClick={() => setStarring((v) => !v)} style={{ color: starring ? C.pillInk : C.textSecondary, background: starring ? C.pillBg : undefined }}>
          {starring ? "Done" : "Edit stars"}
        </UnstyledButton>
      </div>
      {starring && <Text style={{ color: C.textSecondary, fontSize: 14, marginBottom: 8 }}>Tap a page to add or remove its star. Starred pages come first.</Text>}
      {found
        ? (found.length ? section("found", "Found", found) : <Text py="md" style={{ color: C.textSecondary }}>No page matches "{q.trim()}". Clear the search to see them all.</Text>)
        : <div className="sui-pg-groups">{section("starred", "Starred", starred)}{groups.map((g) => section(g.key, g.label, g.items))}</div>}
    </div>
  );
}
