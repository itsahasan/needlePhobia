export const novaColors = {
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
    cameraPlaceholder: '#DDB88C',
    hudPanel: 'rgba(255,255,255,0.94)',
    hudChip: 'rgba(255,255,255,0.82)',
    buddyBadge: 'rgba(255, 226, 179, 0.88)',
    modalBackdrop: 'rgba(20, 26, 46, 0.36)',
  },
  border: {
    card: '#CEC9FF',
    pill: '#8D83FF',
    pointsPill: '#C9C0FF',
    orb: 'rgba(111, 98, 230, 0.08)',
    buddyBadge: 'rgba(255,255,255,0.8)',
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
} as const;

export const novaGradients = {
  brandMark: ['#58D9F5', '#6860EF', '#E56BD5'] as const,
  screenBackground: ['#F8F3FA', '#F2F1FF', '#EAF8FF', '#FFF1E4'] as const,
  primaryButton: ['#4D6CF5', '#3E5DEB'] as const,
  primaryButtonDisabled: ['#A8B5F8', '#9BAAF0'] as const,
  celebrationButton: ['#4F74FF', '#3A58E8'] as const,
} as const;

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
