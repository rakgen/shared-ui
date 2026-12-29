import { Stack, Text, UnstyledButton } from "@mantine/core";
import { themeActions, useThemePrefs } from "../themes/themeStore";
import { LOOKS } from "../themes/themes";

// Look chooser for the settings popover: how surfaces are drawn, on top of any theme.
export function LookPicker() {
  const { look } = useThemePrefs();
  return (
    <Stack gap={8} role="group" aria-label="Look">
      {LOOKS.map((l) => {
        const on = l.id === look;
        return (
          <UnstyledButton key={l.id} onClick={() => themeActions.setLook(l.id)} aria-pressed={on}
            style={{ minHeight: 56, padding: "8px 14px", borderRadius: 16, border: `2px solid ${on ? "currentColor" : "rgba(128,128,160,0.3)"}` }}>
            <Text style={{ fontSize: 16, fontWeight: on ? 700 : 600, lineHeight: 1.25 }}>{l.name}</Text>
            <Text style={{ fontSize: 13, color: "var(--mantine-color-dimmed)", lineHeight: 1.3 }}>{l.blurb}</Text>
          </UnstyledButton>
        );
      })}
    </Stack>
  );
}
