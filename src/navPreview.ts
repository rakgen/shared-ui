import { useSyncExternalStore } from "react";

// One switch per device for the new phone bar and icon menu while they are being tried (Dec 2026). Off unless the app
// calls configureNavPreview(true) before first render; a person's own choice always wins. Delete this file, and the old bar and menu in each app, once the new ones are the only ones.
const KEY = "navPreview";
let byDefault = false;
const read = () => { try { const v = localStorage.getItem(KEY); return v === null ? byDefault : v === "on"; } catch { return byDefault; } };
let value = read();
export const configureNavPreview = (on: boolean) => { byDefault = on; value = read(); };
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => { listeners.add(cb); return () => { listeners.delete(cb); }; };
export const setNavPreview = (v: boolean) => { value = v; try { localStorage.setItem(KEY, v ? "on" : "off"); } catch { /* this visit only */ } listeners.forEach((l) => l()); };
export const useNavPreviewSwitch = () => useSyncExternalStore(subscribe, () => value);
