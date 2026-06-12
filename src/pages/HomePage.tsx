import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Typography, Avatar, Chip, Divider, Button,
  Card, CardContent, Stack, List, ListItem, ListItemText,
} from '@mui/material';
import { Home, MusicNote, CreditCard, Person, LogoutOutlined } from '@mui/icons-material';
import PageLayout from '../components/PageLayout';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { logout, resetOnboarding } from '../store/slices/onboardingSlice';
import { clearStorage } from '../utils/storage';

export default function HomePage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isLoggedIn, personalProfile, songs, paymentInfo } = useAppSelector((s) => s.onboarding);

  useEffect(() => {
    if (!isLoggedIn) navigate('/');
  }, [isLoggedIn, navigate]);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(resetOnboarding());
    clearStorage();
    navigate('/');
  };

  const maskedCard = paymentInfo.cardNumber
    ? `**** **** **** ${paymentInfo.cardNumber.replace(/\s/g, '').slice(-4)}`
    : 'N/A';

  return (
    <PageLayout maxWidth="md">
      {/* Hero Header */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          borderRadius: 3, p: 3, mb: 3, color: '#fff',
          display: 'flex', alignItems: 'center', gap: 2,
        }}
      >
        <Avatar
          src={personalProfile.profilePicture}
          sx={{ width: 70, height: 70, border: '3px solid rgba(255,255,255,0.5)' }}
        >
          {personalProfile.name?.[0]?.toUpperCase()}
        </Avatar>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Welcome, {personalProfile.name || 'User'}! 👋
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>
            Your onboarding is complete. Here's your profile summary.
          </Typography>
        </Box>
        <Home sx={{ ml: 'auto', fontSize: 40, opacity: 0.4 }} />
      </Box>

      <Stack spacing={3} direction={{ xs: 'column', sm: 'row' }}>
        {/* Personal Info */}
        <Card variant="outlined" sx={{ flex: 1, borderRadius: 2 }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Person color="primary" />
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Personal Info</Typography>
            </Box>
            <Divider sx={{ mb: 1.5 }} />
            <Typography variant="body2"><strong>Name:</strong> {personalProfile.name}</Typography>
            <Typography variant="body2" sx={{ mt: 0.5 }}><strong>Age:</strong> {personalProfile.age}</Typography>
            <Typography variant="body2" sx={{ mt: 0.5 }}><strong>Email:</strong> {personalProfile.email}</Typography>
          </CardContent>
        </Card>

        {/* Payment */}
        <Card variant="outlined" sx={{ flex: 1, borderRadius: 2 }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <CreditCard color="primary" />
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Payment</Typography>
            </Box>
            <Divider sx={{ mb: 1.5 }} />
            <Typography variant="body2"><strong>Card Holder:</strong> {paymentInfo.cardHolder}</Typography>
            <Typography variant="body2" sx={{ mt: 0.5 }}><strong>Card:</strong> {maskedCard}</Typography>
            <Typography variant="body2" sx={{ mt: 0.5 }}><strong>Expiry:</strong> {paymentInfo.expiryDate}</Typography>
          </CardContent>
        </Card>
      </Stack>

      {/* Songs */}
      <Card variant="outlined" sx={{ mt: 3, borderRadius: 2 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <MusicNote color="primary" />
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              Favorite Songs ({songs.length})
            </Typography>
          </Box>
          <Divider sx={{ mb: 1 }} />
          <List dense disablePadding>
            {songs.map((song, i) => (
              <ListItem key={song.id} disablePadding sx={{ py: 0.5, display: 'flex', gap: 1 }}>
                <Chip label={i + 1} size="small" color="primary" variant="outlined" sx={{ minWidth: 32 }} />
                <ListItemText primary={song.title} secondary={song.artist} />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      <Box sx={{ mt: 3, textAlign: 'right' }}>
        <Button
          variant="outlined"
          color="error"
          startIcon={<LogoutOutlined />}
          onClick={handleLogout}
          sx={{ borderRadius: 2 }}
        >
          Logout & Reset
        </Button>
      </Box>
    </PageLayout>
  );
}
