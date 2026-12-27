import { fireEvent, render } from '@testing-library/react-native';

import {
  PRIVACY_POLICY_ITEMS,
  PRIVACY_POLICY_LAST_UPDATED,
} from '../../src/features/nova-game/constants/privacyPolicy';
import { PrivacyPolicyScreen } from '../../src/features/nova-game/screens/PrivacyPolicyScreen';
import { useDisplayPreferencesStore } from '../../src/store/useDisplayPreferencesStore';

jest.mock('react-native-safe-area-context', () => {
  const { View } =
    jest.requireActual<typeof import('react-native')>('react-native');
  return { SafeAreaView: View };
});

describe('PrivacyPolicyScreen', () => {
  beforeEach(() => {
    useDisplayPreferencesStore.getState().resetPreferences();
  });

  it('renders the heading, all six privacy points, and last updated date', async () => {
    const { getByTestId, getByText } = await render(
      <PrivacyPolicyScreen onBack={jest.fn()} />,
    );

    expect(getByText('Privacy Policy')).toBeTruthy();
    expect(getByText('Your privacy, made simple')).toBeTruthy();
    expect(
      getByText(`Last updated: ${PRIVACY_POLICY_LAST_UPDATED}`),
    ).toBeTruthy();

    for (const item of PRIVACY_POLICY_ITEMS) {
      expect(getByTestId(`privacy-item-${item.number}`)).toBeTruthy();
      expect(getByText(item.title)).toBeTruthy();
    }
  });

  it('calls onBack from both the top back button and bottom CTA', async () => {
    const onBack = jest.fn();
    const { getByTestId } = await render(
      <PrivacyPolicyScreen onBack={onBack} />,
    );

    await fireEvent.press(getByTestId('privacy-back-button'));
    await fireEvent.press(getByTestId('privacy-got-it-button'));

    expect(onBack).toHaveBeenCalledTimes(2);
    expect(getByTestId('display-preferences-toggle')).toBeTruthy();
  });
});
