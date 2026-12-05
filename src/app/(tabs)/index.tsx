import { Alert } from 'react-native';

import { MissionBuddySelectionScreen } from '../../features/nova-game';

export default function HomeScreen() {
  const handleContinue = (buddyId: string) => {
    Alert.alert(
      'Mission buddy selected',
      `You selected ${buddyId}. We will connect the next screen here.`,
    );
  };

  return <MissionBuddySelectionScreen onContinue={handleContinue} />;
}
