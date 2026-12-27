import { fireEvent, render } from '@testing-library/react-native';

import { GameplayControlsBar } from '../../src/features/nova-game/components/GameplayControlsBar';

describe('GameplayControlsBar', () => {
  it('handles Start, Restart, and Rating actions in compact layout', async () => {
    const onStart = jest.fn();
    const onStop = jest.fn();
    const onRestart = jest.fn();
    const onOpenRating = jest.fn();

    const { getByTestId, getByText } = await render(
      <GameplayControlsBar
        isCompactLayout
        isMissionComplete={false}
        status="idle"
        isBlowing={false}
        message={null}
        onStart={onStart}
        onStop={onStop}
        onRestart={onRestart}
        onOpenRating={onOpenRating}
      />,
    );

    expect(getByText('Start')).toBeTruthy();
    await fireEvent.press(getByTestId('blow-controls-button'));
    expect(onStart).toHaveBeenCalledTimes(1);

    await fireEvent.press(getByTestId('restart-game-button'));
    expect(onRestart).toHaveBeenCalledTimes(1);

    await fireEvent.press(getByTestId('rating-button'));
    expect(onOpenRating).toHaveBeenCalledTimes(1);
  });

  it('shows Pause, blowing feedback, and error alerts in wide active state', async () => {
    const onStop = jest.fn();

    const { getByTestId, getByText } = await render(
      <GameplayControlsBar
        isCompactLayout={false}
        isMissionComplete={false}
        status="active"
        isBlowing
        message="Motion access is off."
        onStart={jest.fn()}
        onStop={onStop}
        onRestart={jest.fn()}
        onOpenRating={jest.fn()}
      />,
    );

    expect(getByText('Blowing detected! Keep steering.')).toBeTruthy();
    expect(getByText('Motion access is off.')).toBeTruthy();
    expect(getByText('Pause')).toBeTruthy();

    await fireEvent.press(getByTestId('blow-controls-button'));
    expect(onStop).toHaveBeenCalledTimes(1);
  });

  it('disables primary button while requesting and switches to Play again on completion', async () => {
    const onRestart = jest.fn();

    const { getByTestId, getByText, rerender } = await render(
      <GameplayControlsBar
        isCompactLayout
        isMissionComplete={false}
        status="requesting"
        isBlowing={false}
        message={null}
        onStart={jest.fn()}
        onStop={jest.fn()}
        onRestart={onRestart}
        onOpenRating={jest.fn()}
      />,
    );

    expect(getByText('Starting…')).toBeTruthy();
    expect(
      getByTestId('blow-controls-button').props.accessibilityState,
    ).toEqual({ disabled: true });

    await rerender(
      <GameplayControlsBar
        isCompactLayout
        isMissionComplete
        status="idle"
        isBlowing={false}
        message={null}
        onStart={jest.fn()}
        onStop={jest.fn()}
        onRestart={onRestart}
        onOpenRating={jest.fn()}
      />,
    );

    expect(getByText('Play again')).toBeTruthy();
    await fireEvent.press(getByTestId('blow-controls-button'));
    expect(onRestart).toHaveBeenCalledTimes(1);
  });
});
