import { fireEvent, render } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';

import { DisplayPreferencesToggle } from '../../src/components/common/DisplayPreferencesToggle';
import { useDisplayPreferencesStore } from '../../src/store/useDisplayPreferencesStore';
import { novaColors, novaDarkColors } from '../../src/theme';

describe('DisplayPreferencesToggle', () => {
  beforeEach(() => {
    useDisplayPreferencesStore.getState().resetPreferences();
  });

  it('renders Bold and Dark switches in the unchecked state by default', async () => {
    const { getByTestId, getByText } = await render(
      <DisplayPreferencesToggle />,
    );

    const pill = getByTestId('display-preferences-toggle');
    const boldSwitch = getByTestId('bold-text-toggle');
    const darkSwitch = getByTestId('dark-mode-toggle');

    expect(getByText('Bold')).toBeTruthy();
    expect(getByText('Dark')).toBeTruthy();
    expect(boldSwitch.props.accessibilityRole).toBe('switch');
    expect(boldSwitch.props.accessibilityState).toEqual({ checked: false });
    expect(darkSwitch.props.accessibilityRole).toBe('switch');
    expect(darkSwitch.props.accessibilityState).toEqual({ checked: false });
    expect(StyleSheet.flatten(pill.props.style).backgroundColor).toBe(
      novaColors.surface.hudPanel,
    );
  });

  it('toggles bold text and dark mode states and updates pill styling', async () => {
    const { getByTestId, getByText } = await render(
      <DisplayPreferencesToggle />,
    );

    await fireEvent.press(getByTestId('bold-text-toggle'));
    expect(useDisplayPreferencesStore.getState().isBoldText).toBe(true);
    expect(getByTestId('bold-text-toggle').props.accessibilityState).toEqual({
      checked: true,
    });
    expect(StyleSheet.flatten(getByText('Bold').props.style).fontWeight).toBe(
      '800',
    );

    await fireEvent.press(getByTestId('dark-mode-toggle'));
    expect(useDisplayPreferencesStore.getState().isDarkMode).toBe(true);
    expect(getByTestId('dark-mode-toggle').props.accessibilityState).toEqual({
      checked: true,
    });
    expect(
      StyleSheet.flatten(getByTestId('display-preferences-toggle').props.style)
        .backgroundColor,
    ).toBe(novaDarkColors.surface.hudPanel);
  });
});
