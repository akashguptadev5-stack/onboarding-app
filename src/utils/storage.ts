import type { OnboardingState } from '../types';

const STORAGE_KEY = 'azodha_onboarding_state';

export const saveStateToStorage = (state: OnboardingState): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Could not save state to localStorage', e);
  }
};

export const loadStateFromStorage = (): Partial<OnboardingState> | undefined => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    return JSON.parse(raw) as Partial<OnboardingState>;
  } catch (e) {
    console.warn('Could not load state from localStorage', e);
    return undefined;
  }
};

export const clearStorage = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};
