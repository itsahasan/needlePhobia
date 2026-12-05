import { useState } from 'react';

import {
  MissionBuddySelectionScreen,
  NovaGameplayScreen,
} from '../../features/nova-game';

export default function HomeScreen() {
  const [selectedBuddyId, setSelectedBuddyId] = useState<string | null>(null);

  if (selectedBuddyId) {
    return (
      <NovaGameplayScreen
        fallbackBackground={require('../../../assets/images/nova-gameplay-base-state.png')}
        onChangeBuddy={() => setSelectedBuddyId(null)}
        selectedBuddyId={selectedBuddyId}
      />
    );
  }

  return <MissionBuddySelectionScreen onContinue={setSelectedBuddyId} />;
}
