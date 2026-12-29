import { useSyncExternalStore } from "react";

// One switch per device for the new phone bar and icon menu while they are being tried (Dec 2026). Off by default. The app decides
// who may use it. Delete this file, and the old bar and menu in each app, once the new ones are the only ones.
const KEY = "navPreview";
const read = () => { try { return localStorage.getItem(KEY) === "on"; } catch { return false; } };
let value = read();
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => { listeners.add(cb); return () => { listeners.delete(cb); }; };
export const setNavPreview = (v: boolean) => { value = v; try { localStorage.setItem(KEY, v ? "on" : "off"); } catch { /* this visit only */ } listeners.forEach((l) => l()); };
export const useNavPreviewSwitch = () => useSyncExternalStore(subscribe, () => value);
