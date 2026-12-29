// shared-ui — themes, components, icons, fonts shared by akfgen-tools and prime-tools.
// CSS: import "shared-ui/styles.css" once (fonts + base styles).
export * from "./themes/themes";
export { configureThemes, themeActions, useActiveTheme, useThemePrefs, type ThemeMode, type ThemePrefs } from "./themes/themeStore";
export { ThemeSync } from "./themes/ThemeSync";
export { frameComponents, figure } from "./themes/components";
export { useTheme, panelStyle, hueColors, type ColorTokens, type Hue } from "./themes/useTheme";
export { Screen, SheetDrawer, useLayout, spring, press, stagger, type Layout } from "./components/adaptive";
export { Hero, HeroLabel, HeroValue, HeroNote, HeroPill } from "./components/Hero";
export { CountUp } from "./components/CountUp";
export { LookPicker } from "./components/LookPicker";
export { ThemePicker } from "./components/ThemePicker";
export { ComfortPicker, ComfortPresets } from "./components/ComfortPicker";
export { SettingsMenu } from "./components/SettingsMenu";
export { AppFrame, SIDEBAR_WIDTH, HEADER_HEIGHT, CONTENT_MAX, type NavItem, type NavGroup, type NavEntry } from "./components/AppFrame";
export { BrandIcon } from "./icons/BrandIcon";
export { Dock, type DockItem } from "./components/Dock";
export { CollapsingDock, useScrollCollapse } from "./components/CollapsingDock";
export { PageGrid, type PageGridGroup, type PageGridItem } from "./components/PageGrid";
export { PagesMenu } from "./components/PagesMenu";
export { useMainAction, useMainActionValue, type MainAction } from "./mainAction";
export { configureNavPreview, setNavPreview, useNavPreviewSwitch } from "./navPreview";
export { DayStrip, type DayStripDay } from "./components/DayStrip";
export { PullToRefresh } from "./components/PullToRefresh";
export { TextInput, Textarea, Autocomplete } from "./components/ClearableInputs";
export { SCALES, SCALE_LABELS, configureScale, applyStoredScale, getScaleIndex, setScale } from "./scale";
export { fs, fsOf, space, radius, TAP, motionMs } from "./tokens";
export { ErrorBoundary } from "./components/ErrorBoundary";
