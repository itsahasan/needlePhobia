import type { MissionBuddy } from '../types/missionBuddy.types';

export const MISSION_BUDDIES: MissionBuddy[] = [
  {
    id: 'breeze',
    name: 'Breeze Buddy',
    ageRange: 'Age 5–8',
    image: require('../../../../assets/images/buddies/breeze-buddy.png'),
    avatarBackgroundColor: '#DDF5FF',
    description: 'A gentle, curious buddy for little explorers.',
  },
  {
    id: 'comet',
    name: 'Comet Scout',
    ageRange: 'Age 9–12',
    image: require('../../../../assets/images/buddies/comet-scout.png'),
    avatarBackgroundColor: '#FFE7D6',
    description: 'A bright companion for bold adventures.',
  },
  {
    id: 'glow',
    name: 'Glow Puff',
    ageRange: 'Age 12–18',
    image: require('../../../../assets/images/buddies/glow-puff.png'),
    avatarBackgroundColor: '#EFE6FF',
    description: 'A confident sidekick for bigger missions.',
  },
];
