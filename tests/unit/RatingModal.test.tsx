import { fireEvent, render } from '@testing-library/react-native';

import { RatingModal } from '../../src/features/nova-game/components/RatingModal';

describe('RatingModal', () => {
  it('renders nothing when visible is false', async () => {
    const { queryByTestId } = await render(
      <RatingModal visible={false} onClose={jest.fn()} />,
    );

    expect(queryByTestId('rating-modal')).toBeNull();
  });

  it('lets the user select stars, submit an anonymous rating, and close', async () => {
    const onClose = jest.fn();
    const onSubmitRating = jest.fn();
    const { getByTestId, getByText } = await render(
      <RatingModal visible onClose={onClose} onSubmitRating={onSubmitRating} />,
    );

    const submitButton = getByTestId('rating-submit-button');
    expect(submitButton.props.accessibilityState).toEqual({ disabled: true });

    await fireEvent.press(getByTestId('rating-star-4'));
    expect(submitButton.props.accessibilityState).toEqual({ disabled: false });

    await fireEvent.press(submitButton);
    expect(onSubmitRating).toHaveBeenCalledWith(4);
    expect(getByText('You rated 4 ★')).toBeTruthy();

    await fireEvent.press(getByTestId('rating-done-button'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('closes immediately when the close icon is pressed', async () => {
    const onClose = jest.fn();
    const { getByTestId } = await render(
      <RatingModal visible onClose={onClose} />,
    );

    await fireEvent.press(getByTestId('rating-close-button'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
