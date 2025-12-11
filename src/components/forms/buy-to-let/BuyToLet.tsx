'use client';

import { useEffect } from 'react';
import { Control, FieldErrors, UseFormReset } from 'react-hook-form';
import Box from '@mui/material/Box';
import useBuyToLet from '@/hooks/useBuyToLet';
import Choice from '@/components/forms/form-controls/choise';
import Boolean from '@/components/forms/form-controls/boolean';

const BuyToLet = ({
  control,
  errors,
  reset
}: {
  // TODO: Remove 'any', used in this case to avoid building the
  // dynamic schema type
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any, object, any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  errors: FieldErrors<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  reset: UseFormReset<any>;
}) => {
  const { form } = useBuyToLet();

  // Ick, work around a bug in react-hook-form
  // See: https://github.com/orgs/react-hook-form/discussions/7341
  useEffect(() => {
    setTimeout(() => {
      reset({
        IsPropertyLetToStudents: false
      });
    }, 1000);
  }, [reset]);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}
    >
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

        if (question.type === 'Boolean') {
          return (
            <Boolean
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

export default BuyToLet;
