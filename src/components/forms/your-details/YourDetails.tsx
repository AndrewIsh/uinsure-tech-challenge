'use client';

import { useForm, Controller } from 'react-hook-form';
import { useSearchParams, useRouter } from 'next/navigation';
import { yupResolver } from '@hookform/resolvers/yup';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import FormHelperText from '@mui/material/FormHelperText';
import SubmitCancel from '@/components/forms/form-controls/SubmitCancel';
import { YourDetails as YourDetailsType } from '@/core/types';
import schema from './schema';

const YourDetails = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const emptyForm: YourDetailsType = {
    firstName: '',
    lastName: '',
    dateOfBirth: null
  };

  const {
    control,
    formState: { errors },
    trigger
  } = useForm({
    // For some reason the Yup schema is not being properly inferred here,
    // although dateOfBirth is nullable, the resulting type is Date, rather
    // than Date | null. So I'm casting to any to avoid the type issue,
    // ordinarily I would investigate further, but to save time I'm adding the cast.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: yupResolver(schema) as any,
    defaultValues: emptyForm,
    mode: 'all'
  });

  const handleNext = () => {
    trigger().then((isValid) => {
      if (!isValid) return;

      const policyType = searchParams.get('policy-type');
      switch (policyType) {
        case 'household':
          router.push('/household');
          break;
        case 'buy-to-let':
          router.push('/buy-to-let');
          break;
        default:
          router.push('/');
      }
    });
  };

  return (
    <Box
      sx={{
        padding: '50px',
        display: 'flex',
        flexDirection: 'column',
        gap: '30px'
      }}
    >
      <Typography variant='h2'>Your Details</Typography>
      <FormControl>
        <Controller
          name='firstName'
          control={control}
          render={({ field: { onChange, value, ref } }) => (
            <Box sx={{ display: 'flex', gap: '10px' }}>
              <TextField
                sx={{ flex: 1 }}
                size='small'
                value={value}
                onChange={onChange}
                label='First Name'
                inputRef={ref}
              />
              <Box component='span'>*</Box>
            </Box>
          )}
        />
        {errors.firstName && (
          <FormHelperText sx={{ color: 'error.main', marginLeft: '0px' }}>
            <>{errors.firstName.message}</>
          </FormHelperText>
        )}
      </FormControl>
      <FormControl>
        <Controller
          name='lastName'
          control={control}
          render={({ field: { onChange, value, ref } }) => (
            <Box sx={{ display: 'flex', gap: '10px' }}>
              <TextField
                sx={{ flex: 1 }}
                size='small'
                value={value}
                onChange={onChange}
                label='Last Name'
                inputRef={ref}
              />
              <Box component='span'>*</Box>
            </Box>
          )}
        />
        {errors.lastName && (
          <FormHelperText sx={{ color: 'error.main', marginLeft: '0px' }}>
            <>{errors.lastName.message}</>
          </FormHelperText>
        )}
      </FormControl>
      <FormControl>
        <Controller
          name='dateOfBirth'
          control={control}
          render={({ field: { onChange, value, ref } }) => (
            <Box sx={{ display: 'flex', gap: '10px' }}>
              <DatePicker
                value={value}
                onChange={onChange}
                inputRef={ref}
                label='Date of birth'
                format='dd/MM/yyyy'
              />
              <Box component='span'>*</Box>
            </Box>
          )}
        />
        {errors.lastName && (
          <FormHelperText sx={{ color: 'error.main', marginLeft: '0px' }}>
            <>{errors.dateOfBirth?.message}</>
          </FormHelperText>
        )}
      </FormControl>
      <SubmitCancel submit={handleNext} label='Next' />
    </Box>
  );
};

export default YourDetails;
