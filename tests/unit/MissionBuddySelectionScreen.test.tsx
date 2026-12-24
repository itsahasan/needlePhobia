import { fireEvent, render } from '@testing-library/react-native';

import { MissionBuddySelectionScreen } from '../../src/features/nova-game/screens/MissionBuddySelectionScreen';

jest.mock('react-native-safe-area-context', () => {
  const { View } =
    jest.requireActual<typeof import('react-native')>('react-native');
  return { SafeAreaView: View };
});

describe('MissionBuddySelectionScreen', () => {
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
});
