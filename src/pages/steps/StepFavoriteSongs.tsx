import { useFormik, FieldArray, FormikProvider } from 'formik';
import * as Yup from 'yup';
import {
  TextField, Button, Box, IconButton, Typography,
  Stack, Paper, Divider,
} from '@mui/material';
import { Add, Delete, MusicNote } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { saveSongs, goBack } from '../../store/slices/onboardingSlice';
import type { Song } from '../../types';

const songSchema = Yup.object({
  title: Yup.string().required('Song title is required'),
  artist: Yup.string().required('Artist name is required'),
});

const validationSchema = Yup.object({
  songs: Yup.array().of(songSchema).min(1, 'Add at least one song'),
});

export default function StepFavoriteSongs() {
  const dispatch = useAppDispatch();
  const savedSongs = useAppSelector((s) => s.onboarding.songs);

  const formik = useFormik<{ songs: Song[] }>({
    initialValues: {
      songs: savedSongs.length > 0
        ? savedSongs
        : [{ id: crypto.randomUUID(), title: '', artist: '' }],
    },
    validationSchema,
    onSubmit: (values) => {
      dispatch(saveSongs(values.songs));
    },
  });

  return (
    <FormikProvider value={formik}>
      <Box component="form" onSubmit={formik.handleSubmit} noValidate>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
          Add your favorite songs below. You can add as many as you like!
        </Typography>

        <FieldArray name="songs">
          {({ remove, push }) => (
            <Stack spacing={2}>
              {formik.values.songs.map((_, index) => (
                <Paper key={index} variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                    <MusicNote fontSize="small" color="primary" sx={{ mr: 1 }} />
                    <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main' }}>
                      Song #{index + 1}
                    </Typography>
                    {formik.values.songs.length > 1 && (
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => remove(index)}
                        sx={{ ml: 'auto' }}
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    )}
                  </Box>
                  <Stack spacing={1.5}>
                    <TextField
                      fullWidth
                      size="small"
                      name={`songs[${index}].title`}
                      label="Song Title"
                      value={formik.values.songs[index].title}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        !!(formik.touched.songs?.[index]) &&
                        Boolean((formik.errors.songs?.[index] as any)?.title)
                      }
                      helperText={
                        !!(formik.touched.songs?.[index]) &&
                        (formik.errors.songs?.[index] as any)?.title
                      }
                    />
                    <TextField
                      fullWidth
                      size="small"
                      name={`songs[${index}].artist`}
                      label="Artist Name"
                      value={formik.values.songs[index].artist}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        !!(formik.touched.songs?.[index]) &&
                        Boolean((formik.errors.songs?.[index] as any)?.artist)
                      }
                      helperText={
                        !!(formik.touched.songs?.[index]) &&
                        (formik.errors.songs?.[index] as any)?.artist
                      }
                    />
                  </Stack>
                </Paper>
              ))}
              <Button
                type="button"
                variant="outlined"
                startIcon={<Add />}
                onClick={() => push({ id: crypto.randomUUID(), title: '', artist: '' })}
                sx={{ borderRadius: 2, borderStyle: 'dashed' }}
              >
                Add Another Song
              </Button>
            </Stack>
          )}
        </FieldArray>

        <Divider sx={{ my: 3 }} />
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" size="large" onClick={() => dispatch(goBack())} sx={{ flex: 1, py: 1.5, borderRadius: 2 }}>
            ← Back
          </Button>
          <Button type="submit" variant="contained" size="large" sx={{ flex: 2, py: 1.5, borderRadius: 2, fontWeight: 700 }}>
            Next: Payment →
          </Button>
        </Box>
      </Box>
    </FormikProvider>
  );
}
