import { Control, Controller, FieldErrors } from 'react-hook-form';
import FormControl from '@mui/material/FormControl';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import FormHelperText from '@mui/material/FormHelperText';
import Checkbox from '@mui/material/Checkbox';
import { PossibleFormValues, Question } from '@/core/types';

const Boolean = ({
  question,
  control,
  defaultValue,
  errors
}: {
  // TODO: Remove 'any', used in this case to avoid building the
  // dynamic schema type
  question: Question;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any, object, any>;
  defaultValue: PossibleFormValues;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  errors: FieldErrors<any>;
}) => {
  return (
    <FormControl>
      <Controller
        name={question.key}
        control={control}
        render={({ field: { onChange, value = defaultValue } }) => (
          <Box sx={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <Typography variant='body1'>{question.displayText}</Typography>
            <Checkbox
              checked={value}
              onChange={onChange}
              slotProps={{
                input: { 'aria-label': 'controlled' }
              }}
            />
            {question.isRequired && <Box component='span'>*</Box>}
          </Box>
        )}
      />

      {errors[question.key] && (
        <FormHelperText sx={{ color: 'error.main', marginLeft: '0px' }}>
          <>{errors[question.key]?.message}</>
        </FormHelperText>
      )}
    </FormControl>
  );
};

export default Boolean;
