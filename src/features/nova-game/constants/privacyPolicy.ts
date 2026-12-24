export interface PrivacyPolicyItem {
  number: number;
  title: string;
  description: string;
}

export const PRIVACY_POLICY_LAST_UPDATED = 'December 2026';

export const PRIVACY_POLICY_ITEMS: readonly PrivacyPolicyItem[] = [
  {
    number: 1,
    title: 'What we collect',
    description:
      'Nothing personal. No name, birthday, photo, email or account. The optional visit code only links a session for your care team.',
  },
  {
    number: 2,
    title: 'Camera and microphone',
    description:
      'The camera places balloons in your room. The microphone only listens for your phoo to pop them. Nothing is recorded or saved.',
  },
  {
    number: 3,
    title: 'Your game data',
    description:
      'Your buddy and your points stay on this tablet during the visit and are cleared when you finish.',
  },
  {
    number: 4,
    title: 'Feedback',
    description:
      'Star ratings are anonymous. They only help us make NOVA calmer and more fun.',
  },
  {
    number: 5,
    title: 'No ads, no sharing',
    description:
      'NOVA shows no ads and never sells or shares information with anyone.',
  },
  {
    number: 6,
    title: 'Questions?',
    description:
      'Ask your nurse or a parent, or contact the clinic that gave you the tablet.',
  },
];
