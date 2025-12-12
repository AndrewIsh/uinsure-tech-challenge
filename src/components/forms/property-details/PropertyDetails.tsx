'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import useHousehold from '@/hooks/useHousehold';
import useBuyToLet from '@/hooks/useBuyToLet';
import Property from '@/components/forms/property';
import Household from '@/components/forms/household';
import BuyToLet from '@/components/forms/buy-to-let';
import SubmitCancel from '@/components/forms/form-controls/submit-cancel';
import { PropertyDetails as PropertyDetailsType } from '@/core/types';
import propertySchema from './schema';

const PropertyDetails = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialPropertyFormData: PropertyDetailsType = {
    address1: '',
    address2: '',
    address3: '',
    postcode: ''
  };

  const { emptyForm: emptyHouseholdFormData, schema: householdSchema } =
    useHousehold();

  const { emptyForm: emptyBuyToLetFormData, schema: buyToLetSchema } =
    useBuyToLet();

  const policyType = searchParams.get('policy-type');
  if (!policyType || !['household', 'buy-to-let'].includes(policyType)) {
    router.push('/');
  }

  const policySchema =
    policyType === 'household' ? householdSchema : buyToLetSchema;
  const finalSchema = propertySchema.concat(policySchema);

  let initialFormData = {};

  try {
    const storedData = policyType ? localStorage.getItem(policyType) : null;
    if (storedData) {
      initialFormData = JSON.parse(storedData);
    } else {
      initialFormData = {
        ...initialPropertyFormData,
        ...(policyType === 'household'
          ? emptyHouseholdFormData
          : emptyBuyToLetFormData)
      };
    }
  } catch (error) {
    console.error('Error parsing stored data:', error);
  }

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    trigger,
    reset
  } = useForm({
    // TODO: Remove 'any', used in this case to avoid building the
    // dynamic schema type
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: yupResolver<any, object, any>(finalSchema),
    defaultValues: initialFormData,
    mode: 'all'
  });

  const onSubmit = () => {
    // TODO: The new React compiler is complaining that 'watch' might
    // be incompatible due to the new auto memoization.
    // Ordinarily I would investigate further,
    // but I'm going to suppress the warning for now
    // eslint-disable-next-line react-hooks/incompatible-library
    const data = watch();
    trigger().then((isValid) => {
      if (!isValid || !policyType) return;

      localStorage.setItem(policyType, JSON.stringify(data));
      router.push(`/summary?policy-type=${policyType}`);
    });
  };

  return (
    <Box
      sx={{
        padding: '50px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}
    >
      <Typography variant='h1'>
        {policyType === 'household' ? 'Household Policy' : 'Buy to let Policy'}
      </Typography>
      <Typography variant='h2'>Property Details</Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            marginBottom: '30px'
          }}
        >
          <Property control={control} errors={errors} />
          {policyType === 'household' && (
            <Household control={control} errors={errors} />
          )}
          {policyType === 'buy-to-let' && (
            <BuyToLet control={control} errors={errors} reset={reset} />
          )}
        </Box>
        <SubmitCancel submit={onSubmit} />
      </form>
    </Box>
  );
};

export default PropertyDetails;
