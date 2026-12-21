import { render } from '@testing-library/react-native';

import { FloatingBalloon } from '../../src/features/nova-game/components/FloatingBalloon';
import { NOVA_BALLOONS } from '../../src/features/nova-game/constants/balloon';

describe('FloatingBalloon', () => {
  it('renders the balloon points and accessibility metadata', async () => {
    const balloon = NOVA_BALLOONS[0];
    const { getByLabelText, getByTestId, getByText } = await render(
      <FloatingBalloon balloon={balloon} />,
    );

    expect(getByTestId(balloon.id)).toBeTruthy();
    expect(getByLabelText(`${balloon.points} points balloon`)).toBeTruthy();
    expect(getByText(`+${balloon.points}`)).toBeTruthy();
  });
});
