'use client';

import { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useSearchParams, useRouter } from 'next/navigation';
import { yupResolver } from '@hookform/resolvers/yup';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import FormHelperText from '@mui/material/FormHelperText';
import SubmitCancel from '@/components/forms/form-controls/submit-cancel';
import { YourDetails as YourDetailsType } from '@/core/types';
import schema from './schema';

const YourDetails = () => {
  const emptyFormData: YourDetailsType = {
    firstName: '',
    lastName: '',
    dateOfBirth: new Date()
  };

  const [formData, setFormData] = useState<YourDetailsType>(emptyFormData);

  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const storedData = localStorage.getItem('your-details');
    if (storedData) {
      const formData = JSON.parse(storedData) as YourDetailsType;
      setFormData({
        ...formData,
        dateOfBirth: new Date(formData.dateOfBirth)
      });
    }
  }, []);

  const {
    control,
    formState: { errors },
    trigger,
    watch
  } = useForm<YourDetailsType>({
    resolver: yupResolver(schema),
    values: formData,
    mode: 'all'
  });

  const handleNext = () => {
    trigger().then((isValid) => {
      if (!isValid) return;

      // TODO: The new React compiler is complaining that 'watch' might
      // be incompatible due to the new auto memoization.
      // Ordinarily I would investigate further,
      // but I'm going to suppress the warning for now
      // eslint-disable-next-line react-hooks/incompatible-library
      const data = watch();
      localStorage.setItem('your-details', JSON.stringify(data));

      const policyType = searchParams.get('policy-type');
      switch (policyType) {
        case 'household':
          router.push('/property-details?policy-type=household');
          break;
        case 'buy-to-let':
          router.push('/property-details?policy-type=buy-to-let');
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
                name='firstName'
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
                name='lastName'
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
                name='dateOfBirth'
                sx={{ flex: 1 }}
                slotProps={{ textField: { size: 'small' } }}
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
        {errors.dateOfBirth && (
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
