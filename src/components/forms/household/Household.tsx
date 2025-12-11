'use client';

import { Control, FieldErrors } from 'react-hook-form';
import Box from '@mui/material/Box';
import useHousehold from '@/hooks/useHousehold';
import Choice from '@/components/forms/form-controls/choise';

const Household = ({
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
  const { form } = useHousehold();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {form?.questions?.map((question) => {
        if (question.type === 'Choice' && question.answer) {
          return (
            <Choice
              key={question.key}
              question={question}
              control={control}
              errors={errors}
            />
          );
        }

        return null;
      })}
    </Box>
  );
};

export default Household;
