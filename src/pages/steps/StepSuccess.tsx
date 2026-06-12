import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';
import { CheckCircle } from '@mui/icons-material';
import { useAppSelector } from '../../hooks/redux';

export default function StepSuccess() {
  const navigate = useNavigate();
  const { personalProfile } = useAppSelector((s) => s.onboarding);

  useEffect(() => {
    const timer = setTimeout(() => navigate('/home'), 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <Box sx={{ textAlign: 'center', py: 2 }}>
      <CheckCircle sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
        🎉 You're all set, {personalProfile.name || 'there'}!
      </Typography>
      <Typography variant="body1" sx={{ color: 'text.secondary' }}>
        Your onboarding is complete. Welcome aboard!
      </Typography>
      <Typography variant="caption" sx={{ color: 'text.secondary', mt: 1, display: 'block' }}>
        Redirecting to your home page in 3 seconds...
      </Typography>
      <Box sx={{ mt: 4 }}>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/home')}
          sx={{
            py: 1.5, px: 4, borderRadius: 2, fontWeight: 700,
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
          }}
        >
          Go to Home Page →
        </Button>
      </Box>
    </Box>
  );
}
