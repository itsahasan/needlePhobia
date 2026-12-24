import { fireEvent, render } from '@testing-library/react-native';

import { CelebrationModal } from '../../src/features/nova-game/components/CelebrationModal';

describe('CelebrationModal', () => {
  it('renders nothing when visible is false', async () => {
    const { queryByTestId } = await render(
      <CelebrationModal
        visible={false}
        points={40}
        onClose={jest.fn()}
        onPlayAgain={jest.fn()}
      />,
    );

    expect(queryByTestId('celebration-modal')).toBeNull();
  });

  it('shows earned points and triggers onPlayAgain when pressed', async () => {
    const onPlayAgain = jest.fn();
    const { getByTestId, getByText } = await render(
      <CelebrationModal
        visible
        points={40}
        onClose={jest.fn()}
        onPlayAgain={onPlayAgain}
      />,
    );

    expect(getByText('Wonderful work')).toBeTruthy();
    expect(getByText('Hooray!')).toBeTruthy();
    expect(getByText('+40 Points')).toBeTruthy();

    await fireEvent.press(getByTestId('celebration-play-again-button'));
    expect(onPlayAgain).toHaveBeenCalledTimes(1);
  });

  it('triggers onClose when the close button is pressed', async () => {
    const onClose = jest.fn();
    const { getByTestId } = await render(
      <CelebrationModal
        visible
        points={40}
        onClose={onClose}
        onPlayAgain={jest.fn()}
      />,
    );

    await fireEvent.press(getByTestId('celebration-close-button'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
