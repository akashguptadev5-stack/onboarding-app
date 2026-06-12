export interface PersonalProfile {
  name: string;
  age: string;
  email: string;
  profilePicture: string; // base64 string
}

export interface Song {
  id: string;
  title: string;
  artist: string;
}

export interface PaymentInfo {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardHolder: string;
}

export type OnboardingStep = 0 | 1 | 2 | 3 | 4;
// 0 = not started (login), 1 = profile, 2 = songs, 3 = payment, 4 = success/done

export interface OnboardingState {
  currentStep: OnboardingStep;
  isLoggedIn: boolean;
  isOnboardingComplete: boolean;
  personalProfile: PersonalProfile;
  songs: Song[];
  paymentInfo: PaymentInfo;
}
