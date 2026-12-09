import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Check } from 'lucide-react-native';

import { IconTile, layout } from '@/components/primitives';
import { Sheet, SheetBottomInset, SheetGrabber, SheetHeader } from '@/components/Sheet';
import { Text } from '@/components/Text';
import { colors, radius, type } from '@/theme/tokens';

export type PickerOption = { id: string; title: string; subtitle?: string };

/**
 * A bottom sheet for picking one item from a short list (a brand, a store):
 * each row has an icon, a title and a line under it; the current one is
 * ticked. Picking a row selects it and closes the sheet.
 */
export function PickerSheet({
  visible,
  title,
  options,
  value,
  icon,
  onSelect,
  onClose,
}: {
  visible: boolean;
  title: string;
  options: PickerOption[];
  value: string;
  icon: ReactNode;
  onSelect: (id: string) => void;
  onClose: () => void;
}) {
  return (
    <Sheet visible={visible} onClose={onClose} maxHeightRatio={0.8} accessibilityLabel={title}>
      <SheetGrabber bottom={4} />
      <SheetHeader title={title} onClose={onClose} paddingX={22} />
      <ScrollView style={{ flexShrink: 1 }} contentContainerStyle={styles.body} accessibilityRole="radiogroup">
        {options.map((o) => {
          const on = o.id === value;
          return (
            <Pressable
              key={o.id}
              accessibilityRole="radio"
              accessibilityState={{ selected: on }}
              accessibilityLabel={o.subtitle ? `${o.title}, ${o.subtitle}` : o.title}
              onPress={() => {
                onSelect(o.id);
                onClose();
              }}
              style={({ pressed }) => [styles.row, on && styles.rowOn, pressed && !on && { backgroundColor: colors.surfaceBase }]}
            >
              <IconTile size={40} background={on ? colors.white : colors.blue50}>
                {icon}
              </IconTile>
              <View style={layout.flex1}>
                <Text size={type.callout} weight={on ? 700 : 600} color={colors.textPrimary} numberOfLines={1}>
                  {o.title}
                </Text>
                {o.subtitle ? (
                  <Text size={type.footnote} color={colors.textTertiary} numberOfLines={1} style={{ marginTop: 2 }}>
                    {o.subtitle}
                  </Text>
                ) : null}
              </View>
              {on ? <Check size={18} color={colors.primaryAccent} strokeWidth={2.6} /> : null}
            </Pressable>
          );
        })}
      </ScrollView>
      <SheetBottomInset extra={8} />
    </Sheet>
  );
}

const styles = StyleSheet.create({
  body: { paddingHorizontal: 16, paddingTop: 10, gap: 6 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  rowOn: { backgroundColor: colors.unreadTint, borderColor: colors.infoBorder },
});
