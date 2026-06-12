import { Box, Container, Paper, Typography } from '@mui/material';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  title?: string;
  maxWidth?: 'xs' | 'sm' | 'md';
}

export default function PageLayout({ children, title, maxWidth = 'sm' }: Props) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Container maxWidth={maxWidth}>
        <Paper elevation={8} sx={{ p: { xs: 3, sm: 4 }, borderRadius: 3 }}>
          {title && (
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, color: 'primary.main' }}>
              {title}
            </Typography>
          )}
          {children}
        </Paper>
      </Container>
    </Box>
  );
}
