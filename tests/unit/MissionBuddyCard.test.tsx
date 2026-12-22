import { fireEvent, render } from '@testing-library/react-native';

import { MissionBuddyCard } from '../../src/features/nova-game/components/MissionBuddyCard';
import { MISSION_BUDDIES } from '../../src/features/nova-game/constants/missionBuddies';

describe('MissionBuddyCard', () => {
  const buddy = MISSION_BUDDIES[0];

  it('renders buddy details and invokes onPress with buddy id', async () => {
    const onPress = jest.fn();
    const { getByTestId, getByText, queryByText } = await render(
      <MissionBuddyCard
        buddy={buddy}
        selected={false}
        onPress={onPress}
        width={280}
      />,
    );

    expect(getByText(buddy.name)).toBeTruthy();
    expect(getByText(buddy.ageRange)).toBeTruthy();
    expect(
      getByTestId(`mission-buddy-image-${buddy.id}`, {
        includeHiddenElements: true,
      }).props.source,
    ).toBe(buddy.image);
    expect(queryByText('Selected')).toBeNull();

    await fireEvent.press(getByTestId(`mission-buddy-${buddy.id}`));
    expect(onPress).toHaveBeenCalledWith(buddy.id);
  });

  it('shows the selected indicator and radio accessibility state when selected', async () => {
    const { getByTestId, getByText } = await render(
      <MissionBuddyCard
        buddy={buddy}
        selected
        large
        onPress={jest.fn()}
        width={340}
      />,
    );

    const card = getByTestId(`mission-buddy-${buddy.id}`);
    expect(card.props.accessibilityState).toEqual({ selected: true });
    expect(getByText('Selected')).toBeTruthy();
  });
});
