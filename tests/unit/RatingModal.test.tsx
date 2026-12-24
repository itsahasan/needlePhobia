import { fireEvent, render } from '@testing-library/react-native';

import { RatingModal } from '../../src/features/nova-game/components/RatingModal';

describe('RatingModal', () => {
  it('renders nothing when visible is false', async () => {
    const { queryByTestId } = await render(
      <RatingModal visible={false} onClose={jest.fn()} />,
    );

    expect(queryByTestId('rating-modal')).toBeNull();
  });

  it('lets the user select stars, type an optional comment, and submit review', async () => {
    const onClose = jest.fn();
    const onSubmitRating = jest.fn();
    const { getByTestId, getByText } = await render(
      <RatingModal visible onClose={onClose} onSubmitRating={onSubmitRating} />,
    );

    expect(getByText('Rate Your Experience')).toBeTruthy();
    expect(getByText('Tell us more')).toBeTruthy();
    expect(getByText('Optional')).toBeTruthy();
    expect(getByTestId('rating-char-count').props.children).toEqual([
      0,
      ' / ',
      200,
    ]);

    const submitButton = getByTestId('rating-submit-button');
    expect(submitButton.props.accessibilityState).toEqual({ disabled: true });

    await fireEvent.press(getByTestId('rating-star-4'));
    expect(submitButton.props.accessibilityState).toEqual({ disabled: false });

    await fireEvent.changeText(
      getByTestId('rating-comment-input'),
      '  Popping the big balloons was fun!  ',
    );
    expect(getByTestId('rating-char-count').props.children).toEqual([
      37,
      ' / ',
      200,
    ]);

    await fireEvent.press(submitButton);
    expect(onSubmitRating).toHaveBeenCalledWith({
      stars: 4,
      comment: 'Popping the big balloons was fun!',
    });
    expect(getByText('You rated 4 ★')).toBeTruthy();

    await fireEvent.press(getByTestId('rating-done-button'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('clamps comments to 200 characters and closes via the close icon', async () => {
    const onClose = jest.fn();
    const onSubmitRating = jest.fn();
    const { getByTestId } = await render(
      <RatingModal visible onClose={onClose} onSubmitRating={onSubmitRating} />,
    );

    await fireEvent.press(getByTestId('rating-star-5'));
    await fireEvent.changeText(
      getByTestId('rating-comment-input'),
      'a'.repeat(250),
    );
    expect(getByTestId('rating-char-count').props.children).toEqual([
      200,
      ' / ',
      200,
    ]);

    await fireEvent.press(getByTestId('rating-close-button'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
