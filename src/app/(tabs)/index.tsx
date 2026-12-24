import { useState } from 'react';

import {
  MissionBuddySelectionScreen,
  NovaGameplayScreen,
  PrivacyPolicyScreen,
} from '../../features/nova-game';

export default function HomeScreen() {
  const [selectedBuddyId, setSelectedBuddyId] = useState<string | null>(null);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);

  if (showPrivacyPolicy) {
    return <PrivacyPolicyScreen onBack={() => setShowPrivacyPolicy(false)} />;
  }

  if (selectedBuddyId) {
    return (
      <NovaGameplayScreen
        fallbackBackground={require('../../../assets/images/nova-gameplay-base-state.png')}
        onChangeBuddy={() => setSelectedBuddyId(null)}
        selectedBuddyId={selectedBuddyId}
      />
    );
  }

  return (
    <MissionBuddySelectionScreen
      onContinue={setSelectedBuddyId}
      onOpenPrivacyPolicy={() => setShowPrivacyPolicy(true)}
    />
  );
}
