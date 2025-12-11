'use client';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import useBuyToLet from '@/hooks/useBuyToLet';
import Choice from '@/components/forms/form-controls/Choice';
import Boolean from '@/components/forms/form-controls/Boolean';
import SubmitCancel from '@/components/forms/form-controls/SubmitCancel';

const Household = () => {
  const { emptyForm, schema, buyToLetForm } = useBuyToLet();

  const onSubmit = (data: unknown) => {
    console.log(data);
  };

  const {
    control,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm({
    // TODO: Remove 'any', used in this case to avoid building the
    // dynamic schema type
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: yupResolver<any, object, any>(schema),
    defaultValues: emptyForm
  });
  console.log(buyToLetForm);
  return (
    <Box
      sx={{
        padding: '50px',
        display: 'flex',
        flexDirection: 'column',
        gap: '30px'
      }}
    >
      <Typography variant='h1'>Buy To Let Policy</Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            marginBottom: '30px'
          }}
        >
          {buyToLetForm?.questions?.map((question) => {
            if (question.type === 'Choice' && question.answer) {
              return (
                <Choice
                  key={question.key}
                  question={question}
                  control={control}
                  defaultValue={emptyForm[question.key]}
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
                  defaultValue={emptyForm[question.key]}
                  errors={errors}
                />
              );
            }

            return null;
          })}
        </Box>
        <SubmitCancel isValid={isValid} />
      </form>
    </Box>
  );
};

export default Household;
