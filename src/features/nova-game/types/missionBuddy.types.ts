import type { ImageSourcePropType } from 'react-native';

export interface MissionBuddy {
  id: string;
  name: string;
  ageRange: string;
  image: ImageSourcePropType;
  avatarBackgroundColor: string;
  description: string;
}
