import { useCallback } from 'react';
import type { TextStyle } from 'react-native';

import { useDisplayPreferencesStore } from '@/store/useDisplayPreferencesStore';

import {
  novaColors,
  novaDarkColors,
  novaDarkGradients,
  novaGradients,
  type NovaColorPalette,
  type NovaGradientPalette,
} from './tokens';

type FontWeight = NonNullable<TextStyle['fontWeight']>;

const BOLD_WEIGHT_MAP: Record<string, FontWeight> = {
  normal: '700',
  bold: '900',
  '100': '600',
  '200': '600',
  '300': '700',
  '400': '700',
  '500': '700',
  '600': '800',
  '700': '900',
  '800': '900',
  '900': '900',
};

export interface NovaTheme {
  isDarkMode: boolean;
  isBoldText: boolean;
  colors: NovaColorPalette;
  gradients: NovaGradientPalette;
  getTextStyle: (
    baseWeight?: FontWeight,
    baseFontSize?: number,
  ) => Pick<TextStyle, 'fontWeight' | 'fontSize'>;
}

export function useNovaTheme(): NovaTheme {
  const isDarkMode = useDisplayPreferencesStore((state) => state.isDarkMode);
  const isBoldText = useDisplayPreferencesStore((state) => state.isBoldText);

  const getTextStyle = useCallback(
    (
      baseWeight: FontWeight = '400',
      baseFontSize?: number,
    ): Pick<TextStyle, 'fontWeight' | 'fontSize'> => {
      const fontWeight = isBoldText
        ? (BOLD_WEIGHT_MAP[String(baseWeight)] ?? '900')
        : baseWeight;

      if (baseFontSize === undefined) {
        return { fontWeight };
      }

      return {
        fontWeight,
        fontSize: isBoldText ? baseFontSize + 1 : baseFontSize,
      };
    },
    [isBoldText],
  );

  return {
    isDarkMode,
    isBoldText,
    colors: isDarkMode ? novaDarkColors : novaColors,
    gradients: isDarkMode ? novaDarkGradients : novaGradients,
    getTextStyle,
  };
}
