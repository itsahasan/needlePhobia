export interface NovaColorPalette {
  brand: {
    wordmark: string;
    accent: string;
    accentStrong: string;
    accentDark: string;
    accentDeep: string;
    primary: string;
    danger: string;
    star: string;
  };
  text: {
    heading: string;
    navy: string;
    primary: string;
    score: string;
    secondary: string;
    muted: string;
    hud: string;
    inverse: string;
  };
  surface: {
    white: string;
    pill: string;
    pillSelected: string;
    pointsPill: string;
    inputBackground: string;
    cameraPlaceholder: string;
    hudPanel: string;
    hudChip: string;
    buddyBadge: string;
    modalBackdrop: string;
    toggleTrackOff: string;
    toggleTrackOn: string;
    toggleThumb: string;
  };
  border: {
    card: string;
    pill: string;
    pointsPill: string;
    orb: string;
    buddyBadge: string;
    hudPanel: string;
  };
  buddyAvatar: {
    breeze: string;
    comet: string;
    glow: string;
  };
  sparkle: {
    lavender: string;
    gold: string;
    mint: string;
  };
  shadow: {
    primary: string;
    accent: string;
    modal: string;
  };
}

export interface NovaGradientPalette {
  brandMark: readonly [string, string, string];
  screenBackground: readonly [string, string, string, string];
  primaryButton: readonly [string, string];
  primaryButtonDisabled: readonly [string, string];
  celebrationButton: readonly [string, string];
}

export const novaColors: NovaColorPalette = {
  brand: {
    wordmark: '#5148D8',
    accent: '#6558F5',
    accentStrong: '#6258ED',
    accentDark: '#5C4FD1',
    accentDeep: '#5D4FD8',
    primary: '#4169F5',
    danger: '#E95C65',
    star: '#FFD44F',
  },
  text: {
    heading: '#080812',
    navy: '#182038',
    primary: '#25314D',
    score: '#252840',
    secondary: '#31405D',
    muted: '#6C7388',
    hud: '#24304B',
    inverse: '#FFFFFF',
  },
  surface: {
    white: '#FFFFFF',
    pill: '#EEEAFF',
    pillSelected: '#E4E0FF',
    pointsPill: '#EFEBFF',
    inputBackground: '#F7F6FF',
    cameraPlaceholder: '#DDB88C',
    hudPanel: 'rgba(255,255,255,0.94)',
    hudChip: 'rgba(255,255,255,0.82)',
    buddyBadge: 'rgba(255, 226, 179, 0.88)',
    modalBackdrop: 'rgba(20, 26, 46, 0.36)',
    toggleTrackOff: '#DCD8F7',
    toggleTrackOn: '#6558F5',
    toggleThumb: '#FFFFFF',
  },
  border: {
    card: '#CEC9FF',
    pill: '#8D83FF',
    pointsPill: '#C9C0FF',
    orb: 'rgba(111, 98, 230, 0.08)',
    buddyBadge: 'rgba(255,255,255,0.8)',
    hudPanel: '#FFFFFF',
  },
  buddyAvatar: {
    breeze: '#DDF5FF',
    comet: '#FFE7D6',
    glow: '#EFE6FF',
  },
  sparkle: {
    lavender: '#A996FF',
    gold: '#FFC947',
    mint: '#8FE3D9',
  },
  shadow: {
    primary: '#3A58E8',
    accent: '#6258ED',
    modal: '#1B2444',
  },
};

export const novaDarkColors: NovaColorPalette = {
  brand: {
    wordmark: '#B5ACFF',
    accent: '#9E94FF',
    accentStrong: '#8A7EFF',
    accentDark: '#C8C1FF',
    accentDeep: '#D0CAFF',
    primary: '#4E75FF',
    danger: '#F0646E',
    star: '#FFD44F',
  },
  text: {
    heading: '#F5F7FF',
    navy: '#F5F7FF',
    primary: '#E2E7FA',
    score: '#F5F7FF',
    secondary: '#C2CCE8',
    muted: '#A3AFCF',
    hud: '#F2F5FF',
    inverse: '#FFFFFF',
  },
  surface: {
    white: '#1A213A',
    pill: '#283154',
    pillSelected: '#343F6B',
    pointsPill: '#2A3359',
    inputBackground: '#13192E',
    cameraPlaceholder: '#181E34',
    hudPanel: 'rgba(20, 26, 48, 0.92)',
    hudChip: 'rgba(20, 26, 48, 0.88)',
    buddyBadge: 'rgba(42, 51, 88, 0.92)',
    modalBackdrop: 'rgba(6, 9, 20, 0.68)',
    toggleTrackOff: '#3A456E',
    toggleTrackOn: '#7C6FFF',
    toggleThumb: '#FFFFFF',
  },
  border: {
    card: '#3B4773',
    pill: '#786EFF',
    pointsPill: '#59669C',
    orb: 'rgba(148, 138, 255, 0.14)',
    buddyBadge: 'rgba(181, 172, 255, 0.6)',
    hudPanel: '#3E4B78',
  },
  buddyAvatar: {
    breeze: '#1E3C4F',
    comet: '#432E27',
    glow: '#31274F',
  },
  sparkle: {
    lavender: '#B8ACFF',
    gold: '#FFD35C',
    mint: '#8FE3D9',
  },
  shadow: {
    primary: '#1E3499',
    accent: '#4C42BA',
    modal: '#050712',
  },
};

export const novaGradients: NovaGradientPalette = {
  brandMark: ['#58D9F5', '#6860EF', '#E56BD5'],
  screenBackground: ['#F8F3FA', '#F2F1FF', '#EAF8FF', '#FFF1E4'],
  primaryButton: ['#4D6CF5', '#3E5DEB'],
  primaryButtonDisabled: ['#A8B5F8', '#9BAAF0'],
  celebrationButton: ['#4F74FF', '#3A58E8'],
};

export const novaDarkGradients: NovaGradientPalette = {
  brandMark: ['#58D9F5', '#7C73FF', '#E56BD5'],
  screenBackground: ['#0E1224', '#141A33', '#121E36', '#1C1933'],
  primaryButton: ['#5577FF', '#4161F0'],
  primaryButtonDisabled: ['#3E4975', '#343E66'],
  celebrationButton: ['#587BFF', '#4161F0'],
};

export const novaSpacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const novaRadius = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 28,
  pill: 999,
} as const;

export const novaTypography = {
  fontSize: {
    xs: 11,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 22,
    title: 32,
    hero: 40,
  },
} as const;
