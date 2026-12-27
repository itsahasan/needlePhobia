import { fireEvent, render, within } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';

import { NOVA_BALLOONS } from '../../src/features/nova-game/constants/balloon';
import { NovaGameplayScreen } from '../../src/features/nova-game/screens/NovaGameplayScreen';
import { useDisplayPreferencesStore } from '../../src/store/useDisplayPreferencesStore';
import { useRatingStore } from '../../src/store/useRatingStore';
import { novaDarkColors } from '../../src/theme';

const mockStreamStart = jest.fn().mockResolvedValue(undefined);
const mockStreamStop = jest.fn();

jest.mock('react-native-safe-area-context', () => {
  const { View } =
    jest.requireActual<typeof import('react-native')>('react-native');
  return { SafeAreaView: View };
});

jest.mock('expo-camera', () => {
  const { View } =
    jest.requireActual<typeof import('react-native')>('react-native');
  return {
    CameraView: Object.assign(
      (props: Record<string, unknown>) => (
        <View testID="camera-view" {...props} />
      ),
      { isAvailableAsync: jest.fn().mockResolvedValue(false) },
    ),
    useCameraPermissions: () => [
      { granted: false, canAskAgain: false },
      jest.fn(),
    ],
  };
});

jest.mock('expo-audio', () => ({
  requestRecordingPermissionsAsync: jest
    .fn()
    .mockResolvedValue({ granted: true }),
  useAudioStream: () => ({
    stream: {
      start: mockStreamStart,
      stop: mockStreamStop,
    },
  }),
}));

jest.mock('expo-sensors', () => ({
  DeviceMotion: {
    isAvailableAsync: jest.fn().mockResolvedValue(false),
    requestPermissionsAsync: jest.fn().mockResolvedValue({ granted: false }),
    setUpdateInterval: jest.fn(),
    addListener: jest.fn(() => ({ remove: jest.fn() })),
  },
}));

describe('NovaGameplayScreen', () => {
  beforeEach(() => {
    mockStreamStart.mockClear();
    mockStreamStop.mockClear();
    useRatingStore.getState().clearReviews();
    useDisplayPreferencesStore.getState().resetPreferences();
  });

  it('renders the selected buddy, score, balloons, and triggers navigation/controls', async () => {
    const onChangeBuddy = jest.fn();
    const onPointsChange = jest.fn();
    const { findByText, getByLabelText, getByTestId, getByText } = await render(
      <NovaGameplayScreen
        selectedBuddyId="comet"
        points={15}
        onChangeBuddy={onChangeBuddy}
        onPointsChange={onPointsChange}
      />,
    );

    expect(getByLabelText('Comet Scout')).toBeTruthy();
    expect(getByTestId('gameplay-buddy-image-comet')).toBeTruthy();
    expect(getByText('15 Points')).toBeTruthy();
    expect(getByTestId(NOVA_BALLOONS[0].id)).toBeTruthy();
    expect(onPointsChange).toHaveBeenCalledWith(15);

    await fireEvent.press(getByLabelText('Change mission buddy'));
    expect(onChangeBuddy).toHaveBeenCalledTimes(1);

    await fireEvent.press(getByTestId('blow-controls-button'));
    expect(mockStreamStart).toHaveBeenCalledTimes(1);
    expect(await findByText('Pause')).toBeTruthy();

    await fireEvent.press(getByTestId('restart-game-button'));
    expect(mockStreamStop).toHaveBeenCalled();
    expect(getByText('Start')).toBeTruthy();

    await fireEvent.press(getByTestId('rating-button'));
    expect(getByTestId('rating-modal')).toBeTruthy();

    await fireEvent.press(getByTestId('rating-star-5'));
    await fireEvent.changeText(
      getByTestId('rating-comment-input'),
      'Great game',
    );
    await fireEvent.press(getByTestId('rating-submit-button'));
    expect(useRatingStore.getState().reviews).toHaveLength(1);
    expect(useRatingStore.getState().reviews[0]).toMatchObject({
      stars: 5,
      comment: 'Great game',
    });
  });

  it('docks controls outside the playfield in portrait mode so they never overlap the buddy', async () => {
    const { getByTestId } = await render(
      <NovaGameplayScreen selectedBuddyId="breeze" />,
    );

    const playfield = getByTestId('gameplay-playfield');
    expect(getByTestId('gameplay-controls-panel')).toBeTruthy();
    expect(
      within(playfield).queryByTestId('gameplay-controls-panel'),
    ).toBeNull();
  });

  it('toggles Bold text and Dark mode from the top-corner preferences pill', async () => {
    const { getByTestId, getByText } = await render(
      <NovaGameplayScreen selectedBuddyId="breeze" points={40} />,
    );

    expect(getByTestId('display-preferences-toggle')).toBeTruthy();

    await fireEvent.press(getByTestId('bold-text-toggle'));
    expect(
      StyleSheet.flatten(getByText('40 Points').props.style).fontWeight,
    ).toBe('900');

    await fireEvent.press(getByTestId('dark-mode-toggle'));
    expect(StyleSheet.flatten(getByText('40 Points').props.style).color).toBe(
      novaDarkColors.text.score,
    );
  });
});
