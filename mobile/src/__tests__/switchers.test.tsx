import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { PickerSheet } from '@/components/PickerSheet';
import { BRANDS } from '@/data/brands';
import { useAppStore } from '@/state/store';

const METRICS = { frame: { x: 0, y: 0, width: 430, height: 932 }, insets: { top: 0, left: 0, right: 0, bottom: 0 } };

describe('Picker sheet', () => {
  it('ticks the current option, and picking another selects it and closes', async () => {
    const onSelect = jest.fn();
    const onClose = jest.fn();
    await render(
      <SafeAreaProvider initialMetrics={METRICS}>
        <PickerSheet
          visible
          title="Switch brand"
          options={BRANDS.map((b) => ({ id: b.name, title: b.name, subtitle: `${b.stores} stores` }))}
          value="Tata Commercial Vehicle"
          icon={null}
          onSelect={onSelect}
          onClose={onClose}
        />
      </SafeAreaProvider>,
    );
    expect(screen.getByText('Switch brand')).toBeTruthy();
    expect(screen.getByRole('radio', { name: 'Tata Commercial Vehicle, 7 stores' }).props.accessibilityState.selected).toBe(true);
    await fireEvent.press(screen.getByRole('radio', { name: 'Tata.ev, 5 stores' }));
    expect(onSelect).toHaveBeenCalledWith('Tata.ev');
    expect(onClose).toHaveBeenCalled();
  });
});

describe('brand and store switching', () => {
  it('starts on the default brand and store, switches, and resets on sign out', async () => {
    const s = useAppStore.getState();
    expect(s.activeBrand).toBe('Tata Commercial Vehicle');
    expect(s.activeStore).toBe('Tata Commercial Vehicle — Indiranagar');
    await act(async () => {
      useAppStore.getState().setActiveBrand('Tata.ev');
      useAppStore.getState().setActiveStore('Tata Commercial Vehicle — Baner');
    });
    expect(useAppStore.getState().activeBrand).toBe('Tata.ev');
    expect(useAppStore.getState().activeStore).toBe('Tata Commercial Vehicle — Baner');
    await act(async () => useAppStore.getState().signOut());
    expect(useAppStore.getState().activeBrand).toBe('Tata Commercial Vehicle');
  });
});
