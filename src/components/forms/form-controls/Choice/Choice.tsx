import { Control, Controller, FieldErrors } from 'react-hook-form';
import FormControl from '@mui/material/FormControl';
import Box from '@mui/material/Box';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import FormHelperText from '@mui/material/FormHelperText';
import { PossibleFormValues, Question, QuestionOption } from '@/core/types';

const Choice = ({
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
        render={({ field: { onChange, value, ref } }) => {
          const selectedOption =
            question.answer?.values?.find((option) => option.value === value) ||
            null;

          return (
            <Box sx={{ display: 'flex', gap: '10px' }}>
              <Autocomplete
                sx={{ flex: 1 }}
                size='small'
                options={question.answer?.values || []}
                getOptionLabel={(option) => option.label || ''}
                filterOptions={(options, state) => {
                  const lowerValue = state.inputValue.toLowerCase();
                  return options.filter((option) =>
                    option.label.toLowerCase().includes(lowerValue)
                  );
                }}
                isOptionEqualToValue={(option, selectedOption) =>
                  option.value === selectedOption.value
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder={question.displayText}
                    inputRef={ref}
                  />
                )}
                renderOption={(props, option) => {
                  return (
                    <li {...props} key={option.value}>
                      {option.label}
                    </li>
                  );
                }}
                onChange={(_event, selectedOption: QuestionOption | null) =>
                  onChange(selectedOption?.value)
                }
                value={selectedOption}
              />
              {question.isRequired && <Box component='span'>*</Box>}
            </Box>
          );
        }}
        defaultValue={defaultValue}
      />

      {errors[question.key] && (
        <FormHelperText sx={{ color: 'error.main', marginLeft: '0px' }}>
          <>{errors[question.key]?.message}</>
        </FormHelperText>
      )}
    </FormControl>
  );
};

export default Choice;
