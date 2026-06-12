import { Stepper, Step, StepLabel, Box } from '@mui/material';

const STEPS = ['Personal Profile', 'Favorite Songs', 'Payment Info', 'Complete'];

interface Props {
  currentStep: number; // 1–4
}

export default function OnboardingStepper({ currentStep }: Props) {
  return (
    <Box sx={{ width: '100%', mb: 4 }}>
      <Stepper activeStep={currentStep - 1} alternativeLabel>
        {STEPS.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
}
