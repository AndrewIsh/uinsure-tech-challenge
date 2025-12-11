import { useEffect, forwardRef, useImperativeHandle } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import FormControl from '@mui/material/FormControl';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import FormHelperText from '@mui/material/FormHelperText';
import { TextField } from '@mui/material';
import { PropertyDetails } from '@/core/types';
import schema from './schema';
import { PropertyProps } from './types';

const Property = forwardRef(
  ({ setIsPropertyValid, setPropertyDetails }: PropertyProps, ref) => {
    const emptyForm: PropertyDetails = {
      address1: '',
      address2: '',
      address3: '',
      postcode: ''
    };

    const {
      control,
      formState: { errors, isValid },
      watch,
      trigger
    } = useForm({
      resolver: yupResolver(schema),
      defaultValues: emptyForm,
      mode: 'all'
    });

    useImperativeHandle(ref, () => ({
      validate: () => {
        trigger();
      }
    }));

    const values = watch();

    const valuesString = JSON.stringify(values);

    useEffect(() => {
      setPropertyDetails(values as PropertyDetails);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [valuesString, setPropertyDetails]);

    useEffect(() => setIsPropertyValid(isValid), [isValid, setIsPropertyValid]);

    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <Typography variant='h2'>Property Details</Typography>
        <FormControl>
          <Controller
            name='address1'
            control={control}
            render={({ field: { onChange, value, ref } }) => (
              <Box sx={{ display: 'flex', gap: '10px' }}>
                <TextField
                  sx={{ flex: 1 }}
                  size='small'
                  value={value}
                  onChange={onChange}
                  label='Address Line 1'
                  inputRef={ref}
                />
                <Box component='span'>*</Box>
              </Box>
            )}
          />
          {errors.address1 && (
            <FormHelperText sx={{ color: 'error.main', marginLeft: '0px' }}>
              <>{errors.address1.message}</>
            </FormHelperText>
          )}
        </FormControl>
        <FormControl>
          <Controller
            name='address2'
            control={control}
            render={({ field: { onChange, value, ref } }) => (
              <TextField
                size='small'
                value={value}
                onChange={(event) => onChange(event.target.value)}
                label='Address Line 2'
                inputRef={ref}
                error={!!errors.address2}
              />
            )}
          />
        </FormControl>
        <FormControl>
          <Controller
            name='address3'
            control={control}
            render={({ field: { onChange, value, ref } }) => (
              <TextField
                size='small'
                value={value}
                onChange={(event) => onChange(event.target.value)}
                label='Address Line 3'
                inputRef={ref}
                error={!!errors.address3}
              />
            )}
          />
        </FormControl>
        <FormControl>
          <Controller
            name='postcode'
            control={control}
            render={({ field: { onChange, value, ref } }) => (
              <Box sx={{ display: 'flex', gap: '10px' }}>
                <TextField
                  sx={{ flex: 1 }}
                  size='small'
                  value={value}
                  onChange={onChange}
                  label='Postcode'
                  inputRef={ref}
                  error={!!errors.postcode}
                />
                <Box component='span'>*</Box>
              </Box>
            )}
          />
          {errors.postcode && (
            <FormHelperText sx={{ color: 'error.main', marginLeft: '0px' }}>
              <>{errors.postcode.message}</>
            </FormHelperText>
          )}
        </FormControl>
      </Box>
    );
  }
);

Property.displayName = 'Property';

export default Property;
