import { create } from 'zustand';

export interface DisplayPreferencesState {
  isDarkMode: boolean;
  isBoldText: boolean;
  toggleDarkMode: () => void;
  toggleBoldText: () => void;
  setDarkMode: (enabled: boolean) => void;
  setBoldText: (enabled: boolean) => void;
  resetPreferences: () => void;
}

/**
 * Volatile, in-memory display accessibility preferences (Light/Dark mode and Bold text).
 * Intentionally not persisted to disk or transmitted over the network (GDPR / MASVS-STORAGE-1).
 */
export const useDisplayPreferencesStore = create<DisplayPreferencesState>(
  (set) => ({
    isDarkMode: false,
    isBoldText: false,
    toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
    toggleBoldText: () => set((state) => ({ isBoldText: !state.isBoldText })),
    setDarkMode: (enabled) => set({ isDarkMode: enabled }),
    setBoldText: (enabled) => set({ isBoldText: enabled }),
    resetPreferences: () => set({ isDarkMode: false, isBoldText: false }),
  }),
);
