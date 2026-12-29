import { ActionIcon, Box, Button, Divider, Drawer, Group, Modal, ScrollArea, Text } from "@mantine/core";
import { IconPin, IconX } from "@tabler/icons-react";
import type { CSSProperties, ReactNode } from "react";
import { PageGrid, type PageGridGroup } from "./PageGrid";
import { useLayout } from "./adaptive/useLayout";

// The icon menu both apps use: a bottom sheet on phones, a floating panel at the top left on wider screens. `onPin` (wide screens)
// brings the fixed sidebar back. `settings` is the app's settings row, needed here because the hidden sidebar holds it otherwise.
// Tile colours carry a white icon: keep them at 4.5 to 1 or more with white.
export function PagesMenu({ opened, onClose, onPin, groups, activeKey, favorites, onToggleFavorite, onSelect, settings }: {
  opened: boolean; onClose: () => void; onPin?: () => void; groups: PageGridGroup[]; activeKey?: string | null;
  favorites: string[]; onToggleFavorite: (key: string) => void; onSelect: (key: string) => void; settings?: ReactNode;
}) {
  const phone = useLayout() === "phone";
  const col: CSSProperties = { display: "flex", flexDirection: "column" };
  const head = (
    <Group justify="space-between" wrap="nowrap" gap="xs" px="md" style={{ minHeight: 56, flexShrink: 0 }}>
      <Text component="h2" m={0} style={{ fontSize: 20, fontWeight: 600 }}>Menu</Text>
      <Group gap="xs" wrap="nowrap">
        {!phone && onPin && <Button variant="default" h={48} radius="md" leftSection={<IconPin size={18} />} onClick={onPin}>Keep open</Button>}
        <ActionIcon variant="default" radius="xl" style={{ width: 48, height: 48 }} onClick={onClose} aria-label="Close menu"><IconX size={20} /></ActionIcon>
      </Group>
    </Group>
  );
  const body = (
    <Box px="md" pt={4} pb="md">
      <PageGrid groups={groups} activeKey={activeKey} favorites={favorites} onToggleFavorite={onToggleFavorite} onSelect={onSelect} />
      {settings && <><Divider my="xs" />{settings}</>}
    </Box>
  );
  if (phone) return (
    <Drawer opened={opened} onClose={onClose} position="bottom" size="88%" withCloseButton={false} padding={0} aria-label="Menu" zIndex={200}
      styles={{ content: { ...col, background: "var(--mantine-color-default)", borderRadius: "28px 28px 0 0" }, body: { ...col, flex: 1, minHeight: 0, paddingTop: 8 } }}>
      {head}<ScrollArea style={{ flex: 1 }}>{body}</ScrollArea>
    </Drawer>
  );
  return (
    <Modal opened={opened} onClose={onClose} withCloseButton={false} padding={0} size="min(1080px, calc(100vw - 32px))" xOffset={16} yOffset={60} aria-label="Menu"
      transitionProps={{ transition: "pop-top-left", duration: 150 }}
      styles={{ inner: { justifyContent: "flex-start" }, content: { ...col, borderRadius: 24, maxHeight: "calc(100dvh - 76px)", background: "var(--mantine-color-default)" }, body: { ...col, minHeight: 0, paddingTop: 8 } }}>
      {head}<Box style={{ overflowY: "auto", minHeight: 0 }}>{body}</Box>
    </Modal>
  );
}
