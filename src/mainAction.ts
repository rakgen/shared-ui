import { useEffect, useRef, useSyncExternalStore } from "react";

// The page's main action ("New order"), shown as the round button beside the phone bar. A page (or its add button) registers it
// while mounted; the app's bar reads it. onClick always runs the page's latest handler, never an old one.
export type MainAction = { label: string; onClick: () => void };
let action: MainAction | null = null;
const listeners = new Set<() => void>();
const set = (a: MainAction | null) => { action = a; listeners.forEach((l) => l()); };
const subscribe = (cb: () => void) => { listeners.add(cb); return () => { listeners.delete(cb); }; };

export const useMainActionValue = () => useSyncExternalStore(subscribe, () => action);

export function useMainAction(on: boolean, label: string, onClick: () => void) {
  const latest = useRef(onClick);
  useEffect(() => { latest.current = onClick; });
  useEffect(() => {
    if (!on) return;
    const a = { label, onClick: () => latest.current() };
    set(a);
    return () => { if (action === a) set(null); };
  }, [on, label]);
}
