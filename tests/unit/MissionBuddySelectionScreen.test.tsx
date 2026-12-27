import { fireEvent, render } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';

import { MissionBuddySelectionScreen } from '../../src/features/nova-game/screens/MissionBuddySelectionScreen';
import { useDisplayPreferencesStore } from '../../src/store/useDisplayPreferencesStore';
import { novaDarkColors } from '../../src/theme';

jest.mock('react-native-safe-area-context', () => {
  const { View } =
    jest.requireActual<typeof import('react-native')>('react-native');
  return { SafeAreaView: View };
});

describe('MissionBuddySelectionScreen', () => {
  beforeEach(() => {
    useDisplayPreferencesStore.getState().resetPreferences();
  });

  it('keeps Continue disabled until a buddy is chosen, then forwards the buddy id', async () => {
    const onContinue = jest.fn();
    const { getByTestId, getByText } = await render(
      <MissionBuddySelectionScreen onContinue={onContinue} />,
    );

    const continueButton = getByTestId('continue-button');
    expect(continueButton.props.accessibilityState).toEqual({ disabled: true });
    expect(getByText('Choose a buddy to continue')).toBeTruthy();

    await fireEvent.press(continueButton);
    expect(onContinue).not.toHaveBeenCalled();

    await fireEvent.press(getByTestId('mission-buddy-breeze'));
    expect(getByText('Continue with Breeze Buddy')).toBeTruthy();
    expect(continueButton.props.accessibilityState).toEqual({
      disabled: false,
    });

    await fireEvent.press(continueButton);
    expect(onContinue).toHaveBeenCalledWith('breeze');
  });

  it('opens the Privacy Policy screen when the Privacy Policy link is pressed', async () => {
    const onOpenPrivacyPolicy = jest.fn();
    const { getByTestId } = await render(
      <MissionBuddySelectionScreen
        onContinue={jest.fn()}
        onOpenPrivacyPolicy={onOpenPrivacyPolicy}
      />,
    );

    await fireEvent.press(getByTestId('privacy-policy-link'));
    expect(onOpenPrivacyPolicy).toHaveBeenCalledTimes(1);
  });

  it('supports switching Dark mode and Bold text from the top corner', async () => {
    const { getByTestId, getByText } = await render(
      <MissionBuddySelectionScreen onContinue={jest.fn()} />,
    );

    await fireEvent.press(getByTestId('dark-mode-toggle'));
    await fireEvent.press(getByTestId('bold-text-toggle'));

    const headingStyle = StyleSheet.flatten(
      getByText('Choose your mission buddy').props.style,
    );
    expect(headingStyle.color).toBe(novaDarkColors.text.heading);
    expect(headingStyle.fontWeight).toBe('900');
  });
});
