import { configureStore } from '@reduxjs/toolkit';
import onboardingReducer from './slices/onboardingSlice';
import { saveStateToStorage } from '../utils/storage';

export const store = configureStore({
  reducer: {
    onboarding: onboardingReducer,
  },
});

// ── Persist to localStorage on every state change ────────────────────────────
store.subscribe(() => {
  saveStateToStorage(store.getState().onboarding);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
