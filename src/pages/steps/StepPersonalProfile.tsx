import { useRef } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  TextField, Button, Box, Avatar, Typography, IconButton, Stack,
} from '@mui/material';
import { PhotoCamera } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { savePersonalProfile } from '../../store/slices/onboardingSlice';
import type { PersonalProfile } from '../../types';

const validationSchema = Yup.object({
  name: Yup.string().min(2, 'At least 2 characters').required('Name is required'),
  age: Yup.number()
    .typeError('Must be a number')
    .min(1, 'Age must be positive')
    .max(120, 'Invalid age')
    .required('Age is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
});

export default function StepPersonalProfile() {
  const dispatch = useAppDispatch();
  const saved = useAppSelector((s) => s.onboarding.personalProfile);
  const fileRef = useRef<HTMLInputElement>(null);

  const formik = useFormik<PersonalProfile>({
    initialValues: {
      name: saved.name,
      age: saved.age,
      email: saved.email,
      profilePicture: saved.profilePicture,
    },
    validationSchema,
    onSubmit: (values) => {
      dispatch(savePersonalProfile(values));
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      formik.setFieldValue('profilePicture', reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <Box component="form" onSubmit={formik.handleSubmit} noValidate>
      {/* Avatar upload */}
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
        <Avatar
          src={formik.values.profilePicture}
          sx={{ width: 90, height: 90, mb: 1, bgcolor: 'primary.light', fontSize: 36 }}
        >
          {formik.values.name?.[0]?.toUpperCase() || '?'}
        </Avatar>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          hidden
          onChange={handleImageChange}
        />
        <IconButton
          color="primary"
          onClick={() => fileRef.current?.click()}
          size="small"
        >
          <PhotoCamera fontSize="small" />
          <Typography variant="caption" sx={{ ml: 0.5 }}>Upload photo</Typography>
        </IconButton>
      </Box>

      <Stack spacing={2}>
        <TextField
          fullWidth
          id="name"
          name="name"
          label="Full Name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.name && Boolean(formik.errors.name)}
          helperText={formik.touched.name && formik.errors.name}
        />
        <TextField
          fullWidth
          id="age"
          name="age"
          label="Age"
          type="number"
          value={formik.values.age}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.age && Boolean(formik.errors.age)}
          helperText={formik.touched.age && formik.errors.age}
        />
        <TextField
          fullWidth
          id="email"
          name="email"
          label="Email Address"
          type="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email && Boolean(formik.errors.email)}
          helperText={formik.touched.email && formik.errors.email}
        />
      </Stack>

      <Button
        type="submit"
        fullWidth
        variant="contained"
        size="large"
        sx={{ mt: 4, py: 1.5, borderRadius: 2, fontWeight: 700 }}
      >
        Next: Favorite Songs →
      </Button>
    </Box>
  );
}
