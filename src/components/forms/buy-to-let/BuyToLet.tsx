'use client';

import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import useBuyToLet from '@/hooks/useBuyToLet';
import Choice from '@/components/forms/form-controls/Choice';
import Boolean from '@/components/forms/form-controls/Boolean';
import SubmitCancel from '@/components/forms/form-controls/SubmitCancel';
import Property from '@/components/forms/property';
import { PropertyDetails } from '@/core/types';
import { PropertyHandle } from '@/components/forms/property/types';

const Household = () => {
  const propertyRef = useRef<PropertyHandle>(null);

  const [isPropertyValid, setIsPropertyValid] = useState(false);
  const [propertyDetails, setPropertyDetails] = useState<PropertyDetails>();

  const { emptyForm, schema, buyToLetForm } = useBuyToLet();

  const onSubmit = (data: unknown) => {
    console.log(data);
  };

  const {
    control,
    formState: { errors, isValid },
    trigger,
    watch
  } = useForm({
    // TODO: Remove 'any', used in this case to avoid building the
    // dynamic schema type
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: yupResolver<any, object, any>(schema),
    defaultValues: emptyForm,
    mode: 'all'
  });

  // The new React compiler is complaining that watch is not
  // compatible. Ordinarily I'd investigate and mitigate if
  // appropriate, but for now I'll disable the rule
  // eslint-disable-next-line react-hooks/incompatible-library
  const values = watch();

  const submit = () => {
    trigger();
    if (propertyRef.current) {
      propertyRef.current.validate();
    }
    console.log(values);
    console.log(propertyDetails);
  };

  console.log(isPropertyValid, isValid);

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
      <form>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <Property
            setIsPropertyValid={setIsPropertyValid}
            setPropertyDetails={setPropertyDetails}
            ref={propertyRef}
          />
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
          <SubmitCancel submit={submit} />
        </Box>
      </form>
    </Box>
  );
};

export default Household;
