import { useDisplayPreferencesStore } from '../../src/store/useDisplayPreferencesStore';

describe('useDisplayPreferencesStore', () => {
  beforeEach(() => {
    useDisplayPreferencesStore.getState().resetPreferences();
  });

  it('starts in light mode with regular text weight', () => {
    const state = useDisplayPreferencesStore.getState();

    expect(state.isDarkMode).toBe(false);
    expect(state.isBoldText).toBe(false);
  });

  it('toggles dark mode and bold text independently', () => {
    useDisplayPreferencesStore.getState().toggleDarkMode();
    expect(useDisplayPreferencesStore.getState().isDarkMode).toBe(true);
    expect(useDisplayPreferencesStore.getState().isBoldText).toBe(false);

    useDisplayPreferencesStore.getState().toggleBoldText();
    expect(useDisplayPreferencesStore.getState().isDarkMode).toBe(true);
    expect(useDisplayPreferencesStore.getState().isBoldText).toBe(true);

    useDisplayPreferencesStore.getState().toggleDarkMode();
    expect(useDisplayPreferencesStore.getState().isDarkMode).toBe(false);
    expect(useDisplayPreferencesStore.getState().isBoldText).toBe(true);
  });

  it('supports explicit setters and resets back to defaults', () => {
    useDisplayPreferencesStore.getState().setDarkMode(true);
    useDisplayPreferencesStore.getState().setBoldText(true);
    expect(useDisplayPreferencesStore.getState().isDarkMode).toBe(true);
    expect(useDisplayPreferencesStore.getState().isBoldText).toBe(true);

    useDisplayPreferencesStore.getState().resetPreferences();
    expect(useDisplayPreferencesStore.getState().isDarkMode).toBe(false);
    expect(useDisplayPreferencesStore.getState().isBoldText).toBe(false);
  });
});
