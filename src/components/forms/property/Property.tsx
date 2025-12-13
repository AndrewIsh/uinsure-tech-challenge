import { Control, Controller, FieldErrors } from 'react-hook-form';
import FormControl from '@mui/material/FormControl';
import Box from '@mui/material/Box';
import FormHelperText from '@mui/material/FormHelperText';
import { TextField } from '@mui/material';

const Property = ({
  control,
  errors
}: {
  // TODO: Remove 'any', used in this case to avoid building the
  // dynamic schema type
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any, object, any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  errors: FieldErrors<any>;
}) => {
  return (
    <>
      <FormControl>
        <Controller
          name='address1'
          control={control}
          render={({ field: { onChange, value, ref } }) => (
            <Box sx={{ display: 'flex', gap: '10px' }}>
              <TextField
                name='address1'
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
              name='address2'
              size='small'
              value={value}
              onChange={(event) => onChange(event.target.value)}
              label='Address Line 2'
              inputRef={ref}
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
              name='address3'
              size='small'
              value={value}
              onChange={(event) => onChange(event.target.value)}
              label='Address Line 3'
              inputRef={ref}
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
                name='postcode'
                sx={{ flex: 1 }}
                size='small'
                value={value}
                onChange={onChange}
                label='Postcode'
                inputRef={ref}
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
    </>
  );
};

export default Property;
