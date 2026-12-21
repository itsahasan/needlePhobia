import { render } from '@testing-library/react-native';
import { Text } from 'react-native';

import { NovaCameraBackground } from '../../src/features/nova-game/ar/NovaCameraBackground';

const mockUseCameraPermissions = jest.fn();

jest.mock('expo-camera', () => {
  const { View } =
    jest.requireActual<typeof import('react-native')>('react-native');
  return {
    CameraView: Object.assign(
      (props: Record<string, unknown>) => (
        <View testID="camera-view" {...props} />
      ),
      { isAvailableAsync: jest.fn().mockResolvedValue(true) },
    ),
    useCameraPermissions: () => mockUseCameraPermissions(),
  };
});

describe('NovaCameraBackground', () => {
  beforeEach(() => {
    mockUseCameraPermissions.mockReset();
  });

  it('renders the live camera when permission is granted', async () => {
    mockUseCameraPermissions.mockReturnValue([
      { granted: true, canAskAgain: true },
      jest.fn(),
    ]);

    const { getByTestId, getByText } = await render(
      <NovaCameraBackground>
        {(isUsingFallback) => (
          <Text>{isUsingFallback ? 'fallback' : 'camera'}</Text>
        )}
      </NovaCameraBackground>,
    );

    expect(getByTestId('camera-view')).toBeTruthy();
    expect(getByText('camera')).toBeTruthy();
  });

  it('falls back gracefully when camera permission is denied', async () => {
    const requestPermission = jest.fn().mockResolvedValue({ granted: false });
    mockUseCameraPermissions.mockReturnValue([
      { granted: false, canAskAgain: false },
      requestPermission,
    ]);

    const { queryByTestId, getByText } = await render(
      <NovaCameraBackground>
        {(isUsingFallback) => (
          <Text>{isUsingFallback ? 'fallback' : 'camera'}</Text>
        )}
      </NovaCameraBackground>,
    );

    expect(queryByTestId('camera-view')).toBeNull();
    expect(getByText('fallback')).toBeTruthy();
    expect(requestPermission).not.toHaveBeenCalled();
  });
});
