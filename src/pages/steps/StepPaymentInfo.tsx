import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  TextField, Button, Box, Stack, Typography, Divider, InputAdornment,
} from '@mui/material';
import { CreditCard, Lock } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { savePaymentInfo, goBack } from '../../store/slices/onboardingSlice';
import type { PaymentInfo } from '../../types';

const validationSchema = Yup.object({
  cardHolder: Yup.string().required('Card holder name is required'),
  cardNumber: Yup.string()
    .matches(/^\d{4} \d{4} \d{4} \d{4}$/, 'Card number must be 16 digits')
    .required('Card number is required'),
  expiryDate: Yup.string()
    .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Use format MM/YY')
    .required('Expiry date is required'),
  cvv: Yup.string()
    .matches(/^\d{3,4}$/, 'CVV must be 3 or 4 digits')
    .required('CVV is required'),
});

const formatCardNumber = (value: string) => {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
};

const formatExpiry = (value: string) => {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return digits;
};

export default function StepPaymentInfo() {
  const dispatch = useAppDispatch();
  const saved = useAppSelector((s) => s.onboarding.paymentInfo);

  const formik = useFormik<PaymentInfo>({
    initialValues: {
      cardHolder: saved.cardHolder,
      cardNumber: saved.cardNumber,
      expiryDate: saved.expiryDate,
      cvv: saved.cvv,
    },
    validationSchema,
    onSubmit: (values) => {
      dispatch(savePaymentInfo(values));
    },
  });

  return (
    <Box component="form" onSubmit={formik.handleSubmit} noValidate>
      <Box
        sx={{
          display: 'flex', alignItems: 'center', gap: 1,
          bgcolor: '#e3f2fd', border: '1px solid #90caf9',
          borderRadius: 2, p: 1.5, mb: 3,
        }}
      >
        <Lock fontSize="small" sx={{ color: '#1565c0' }} />
        <Typography variant="caption" sx={{ color: '#1565c0' }}>
          This is a demo form. Do not enter real card details.
        </Typography>
      </Box>

      <Stack spacing={2}>
        <TextField
          fullWidth
          id="cardHolder"
          name="cardHolder"
          label="Card Holder Name"
          placeholder="John Doe"
          value={formik.values.cardHolder}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.cardHolder && Boolean(formik.errors.cardHolder)}
          helperText={formik.touched.cardHolder && formik.errors.cardHolder}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <CreditCard fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />

        <TextField
          fullWidth
          id="cardNumber"
          name="cardNumber"
          label="Card Number"
          placeholder="1234 5678 9012 3456"
          value={formik.values.cardNumber}
          onChange={(e) => formik.setFieldValue('cardNumber', formatCardNumber(e.target.value))}
          onBlur={formik.handleBlur}
          error={formik.touched.cardNumber && Boolean(formik.errors.cardNumber)}
          helperText={formik.touched.cardNumber && formik.errors.cardNumber}
          slotProps={{
            htmlInput: { maxLength: 19 },
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <CreditCard fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />

        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField
            fullWidth
            id="expiryDate"
            name="expiryDate"
            label="Expiry Date"
            placeholder="MM/YY"
            value={formik.values.expiryDate}
            onChange={(e) => formik.setFieldValue('expiryDate', formatExpiry(e.target.value))}
            onBlur={formik.handleBlur}
            error={formik.touched.expiryDate && Boolean(formik.errors.expiryDate)}
            helperText={formik.touched.expiryDate && formik.errors.expiryDate}
            slotProps={{ htmlInput: { maxLength: 5 } }}
          />
          <TextField
            fullWidth
            id="cvv"
            name="cvv"
            label="CVV"
            placeholder="123"
            type="password"
            value={formik.values.cvv}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.cvv && Boolean(formik.errors.cvv)}
            helperText={formik.touched.cvv && formik.errors.cvv}
            slotProps={{
              htmlInput: { maxLength: 4 },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock fontSize="small" />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>
      </Stack>

      <Divider sx={{ my: 3 }} />

      <Box sx={{ display: 'flex', gap: 2 }}>
        <Button
          variant="outlined"
          size="large"
          onClick={() => dispatch(goBack())}
          sx={{ flex: 1, py: 1.5, borderRadius: 2 }}
        >
          ← Back
        </Button>
        <Button
          type="submit"
          variant="contained"
          size="large"
          sx={{ flex: 2, py: 1.5, borderRadius: 2, fontWeight: 700 }}
        >
          Complete Onboarding ✓
        </Button>
      </Box>
    </Box>
  );
}
