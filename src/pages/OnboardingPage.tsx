import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Typography } from '@mui/material';
import PageLayout from '../components/PageLayout';
import OnboardingStepper from '../components/OnboardingStepper';
import StepPersonalProfile from './steps/StepPersonalProfile';
import StepFavoriteSongs from './steps/StepFavoriteSongs';
import StepPaymentInfo from './steps/StepPaymentInfo';
import StepSuccess from './steps/StepSuccess';
import { useAppSelector } from '../hooks/redux';

const STEP_TITLES: Record<number, string> = {
  1: '👤 Personal Profile',
  2: '🎵 Favorite Songs',
  3: '💳 Payment Information',
  4: '🎉 Onboarding Complete',
};

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { isLoggedIn, currentStep } = useAppSelector((s) => s.onboarding);

  // Guard: redirect to login if not authenticated
  useEffect(() => {
    if (!isLoggedIn) navigate('/');
  }, [isLoggedIn, navigate]);

  const renderStep = () => {
    switch (currentStep) {
      case 1: return <StepPersonalProfile />;
      case 2: return <StepFavoriteSongs />;
      case 3: return <StepPaymentInfo />;
      case 4: return <StepSuccess />;
      default: return <Typography>Unknown step</Typography>;
    }
  };

  return (
    <PageLayout title={STEP_TITLES[currentStep] || 'Onboarding'} maxWidth="sm">
      {/* Only show stepper for steps 1–3 */}
      {currentStep < 4 && <OnboardingStepper currentStep={currentStep} />}
      {renderStep()}
    </PageLayout>
  );
}
