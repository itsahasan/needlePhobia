import { render } from '@testing-library/react-native';
import { Animated } from 'react-native';

import { BalloonBurst } from '../../src/features/nova-game/components/BalloonBurst';
import type { BurstState } from '../../src/features/nova-game/hooks/useNovaGameplay';

const BASE_BURST: BurstState = {
  id: 'balloon-01-100',
  x: 160,
  y: 220,
  points: 10,
  viewportWidth: 400,
  viewportHeight: 800,
};

describe('BalloonBurst', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('renders a standard burst without fireworks for balloons under 50 points', async () => {
    const onComplete = jest.fn();
    const { getByTestId, getByText, queryByTestId } = await render(
      <BalloonBurst burst={BASE_BURST} onComplete={onComplete} />,
    );

    expect(getByTestId(`balloon-burst-${BASE_BURST.id}`)).toBeTruthy();
    expect(getByText('+10')).toBeTruthy();
    expect(queryByTestId(`balloon-firework-${BASE_BURST.id}`)).toBeNull();
  });

  it('renders the firework celebration layer for 50-point balloons', async () => {
    const burst: BurstState = {
      ...BASE_BURST,
      id: 'balloon-04-200',
      points: 50,
    };
    const { getByTestId, getByText } = await render(
      <BalloonBurst burst={burst} onComplete={jest.fn()} />,
    );

    expect(getByTestId(`balloon-burst-${burst.id}`)).toBeTruthy();
    expect(getByTestId(`balloon-firework-${burst.id}`)).toBeTruthy();
    expect(getByText('+50')).toBeTruthy();
  });

  it('calls onComplete when the burst animation finishes', async () => {
    const onComplete = jest.fn();
    jest.spyOn(Animated, 'timing').mockReturnValue({
      start: (callback) => {
        callback?.({ finished: true });
      },
      stop: jest.fn(),
      reset: jest.fn(),
    });

    await render(<BalloonBurst burst={BASE_BURST} onComplete={onComplete} />);

    expect(onComplete).toHaveBeenCalledWith(BASE_BURST.id);
  });
});
