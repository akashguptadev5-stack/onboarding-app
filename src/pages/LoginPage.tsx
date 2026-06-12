import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  TextField, Button, Box, Typography, Alert,
  InputAdornment, IconButton,
} from '@mui/material';
import { Visibility, VisibilityOff, LockOutlined } from '@mui/icons-material';
import PageLayout from '../components/PageLayout';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { login } from '../store/slices/onboardingSlice';

const VALID_USERNAME = 'user123';
const VALID_PASSWORD = 'password123';

const validationSchema = Yup.object({
  username: Yup.string().required('Username is required'),
  password: Yup.string().required('Password is required'),
});

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isOnboardingComplete } = useAppSelector((s) => s.onboarding);
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  const formik = useFormik({
    initialValues: { username: '', password: '' },
    validationSchema,
    onSubmit: (values) => {
      if (values.username === VALID_USERNAME && values.password === VALID_PASSWORD) {
        dispatch(login());
        navigate(isOnboardingComplete ? '/home' : '/onboarding');
      } else {
        setAuthError('Invalid credentials. Try user123 / password123');
      }
    },
  });

  return (
    <PageLayout maxWidth="xs">
      <Box sx={{ textAlign: 'center', mb: 3 }}>
        <Box
          sx={{
            width: 60, height: 60, borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            mx: 'auto', mb: 2,
          }}
        >
          <LockOutlined sx={{ color: '#fff', fontSize: 28 }} />
        </Box>
        <Typography variant="h5" sx={{ fontWeight: 700 }} color="primary">
          Welcome Back
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
          Sign in to continue your onboarding
        </Typography>
      </Box>

      {authError && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setAuthError('')}>
          {authError}
        </Alert>
      )}

      <Alert severity="info" sx={{ mb: 3 }}>
        <strong>Demo credentials:</strong> user123 / password123
      </Alert>

      <Box component="form" onSubmit={formik.handleSubmit} noValidate>
        <TextField
          fullWidth
          id="username"
          name="username"
          label="Username"
          value={formik.values.username}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.username && Boolean(formik.errors.username)}
          helperText={formik.touched.username && formik.errors.username}
          sx={{ mb: 2 }}
        />
        <TextField
          fullWidth
          id="password"
          name="password"
          label="Password"
          type={showPassword ? 'text' : 'password'}
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.password && Boolean(formik.errors.password)}
          helperText={formik.touched.password && formik.errors.password}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword((s) => !s)} edge="end">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
          sx={{ mb: 3 }}
        />
        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          sx={{
            py: 1.5, borderRadius: 2, fontWeight: 700,
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
          }}
        >
          Sign In
        </Button>
      </Box>
    </PageLayout>
  );
}
