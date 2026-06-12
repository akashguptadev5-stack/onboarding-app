import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { OnboardingState, PersonalProfile, Song, PaymentInfo, OnboardingStep } from '../../types';
import { loadStateFromStorage } from '../../utils/storage';

// ─── Initial State ────────────────────────────────────────────────────────────
const defaultState: OnboardingState = {
  currentStep: 1,
  isLoggedIn: false,
  isOnboardingComplete: false,
  personalProfile: { name: '', age: '', email: '', profilePicture: '' },
  songs: [{ id: crypto.randomUUID(), title: '', artist: '' }],
  paymentInfo: { cardNumber: '', expiryDate: '', cvv: '', cardHolder: '' },
};

// Merge persisted state with defaults (handles partial/missing keys safely)
const persistedState = loadStateFromStorage();
const initialState: OnboardingState = persistedState
  ? { ...defaultState, ...persistedState }
  : defaultState;

// ─── Slice ────────────────────────────────────────────────────────────────────
const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    login(state) {
      state.isLoggedIn = true;
      state.currentStep = 1;
    },

    logout(state) {
      state.isLoggedIn = false;
      state.currentStep = 1;
      state.isOnboardingComplete = false;
      state.personalProfile = defaultState.personalProfile;
      state.songs = defaultState.songs;
      state.paymentInfo = defaultState.paymentInfo;
    },

    setCurrentStep(state, action: PayloadAction<OnboardingStep>) {
      state.currentStep = action.payload;
    },

    savePersonalProfile(state, action: PayloadAction<PersonalProfile>) {
      state.personalProfile = action.payload;
      state.currentStep = 2;
    },

    saveSongs(state, action: PayloadAction<Song[]>) {
      state.songs = action.payload;
      state.currentStep = 3;
    },

    savePaymentInfo(state, action: PayloadAction<PaymentInfo>) {
      state.paymentInfo = action.payload;
      state.currentStep = 4;
      state.isOnboardingComplete = true;
    },

    goBack(state) {
      if (state.currentStep > 1) {
        state.currentStep = (state.currentStep - 1) as OnboardingStep;
      }
    },

    resetOnboarding(state) {
      Object.assign(state, defaultState);
    },
  },
});

export const {
  login, logout, setCurrentStep,
  savePersonalProfile, saveSongs, savePaymentInfo,
  goBack, resetOnboarding,
} = onboardingSlice.actions;

export default onboardingSlice.reducer;
