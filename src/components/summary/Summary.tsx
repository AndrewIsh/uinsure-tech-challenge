'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItemText from '@mui/material/ListItemText';
import useHousehold from '@/hooks/useHousehold';
import useBuyToLet from '@/hooks/useBuyToLet';
import getFormattedAnswer from '@/helpers/get-formatted-answer';

const Summary = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const { form: householdForm } = useHousehold();
  const { form: buyToLetForm } = useBuyToLet();

  const policyType = searchParams.get('policy-type');

  const [yourDetails] = useState(() => {
    const yourDetailsStored = localStorage.getItem('your-details');
    const parsed = JSON.parse(yourDetailsStored || '{}');
    if (parsed.dateOfBirth) {
      parsed.dateOfBirth = new Date(parsed.dateOfBirth);
    }

    return parsed;
  });
  const [household] = useState(() => {
    const householdStored = localStorage.getItem('household');
    return householdStored ? JSON.parse(householdStored) : null;
  });

  const [buyToLet] = useState(() => {
    const buyToLetStored = localStorage.getItem('buy-to-let');
    return buyToLetStored ? JSON.parse(buyToLetStored) : null;
  });

  const propertyDetails = policyType === 'household' ? household : buyToLet;

  const finish = () => {
    localStorage.clear();
    router.push('/');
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
      <Typography variant='h1' sx={{ marginBottom: '20px' }}>
        Summary
      </Typography>
      <Box component='section'>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Typography variant='h2'>Your Details</Typography>
          <Button
            size='small'
            variant='outlined'
            onClick={() => router.push('/your-details?policy-type=household')}
          >
            Edit
          </Button>
        </Box>
        <List>
          <ListItemText primary={`First name: ${yourDetails?.firstName}`} />
          <ListItemText primary={`Last name: ${yourDetails?.lastName}`} />
          <ListItemText
            primary={`Date of birth: ${
              yourDetails?.dateOfBirth
                ? yourDetails.dateOfBirth.toLocaleDateString()
                : 'Not provided'
            }`}
          />
        </List>
      </Box>
      <Box component='section'>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Typography variant='h2'>Property Details</Typography>
          <Button
            size='small'
            variant='outlined'
            onClick={() =>
              router.push('/property-details?policy-type=household')
            }
          >
            Edit
          </Button>
        </Box>
        <List>
          <ListItemText
            primary={`Address line 1: ${propertyDetails?.address1}`}
          />
          <ListItemText
            primary={`Address line 2: ${propertyDetails?.address2}`}
          />
          <ListItemText
            primary={`Address line 3: ${propertyDetails?.address3}`}
          />
          <ListItemText primary={`Postcode: ${propertyDetails?.postcode}`} />
        </List>
      </Box>
      {policyType === 'household' && (
        <Box component='section'>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Typography variant='h2'>Household policy</Typography>
            <Button
              size='small'
              variant='outlined'
              onClick={() =>
                router.push('/property-details?policy-type=household')
              }
            >
              Edit
            </Button>
          </Box>
          <List>
            {householdForm?.questions?.map((question) => (
              <ListItemText
                key={question.key}
                primary={`${question.displayText}: ${getFormattedAnswer(
                  question.key,
                  household?.[question.key],
                  householdForm
                )}`}
              />
            ))}
          </List>
        </Box>
      )}
      {policyType === 'buy-to-let' && (
        <Box component='section'>
          <Typography variant='h2'>Buy to let policy</Typography>
          <List>
            {buyToLetForm?.questions?.map((question) => (
              <ListItemText
                key={question.key}
                primary={`${question.displayText}: ${getFormattedAnswer(
                  question.key,
                  buyToLet?.[question.key],
                  buyToLetForm
                )}`}
              />
            ))}
          </List>
        </Box>
      )}
      <Button
        sx={{ alignSelf: 'flex-start' }}
        variant='contained'
        onClick={finish}
      >
        Start again
      </Button>
    </Box>
  );
};

export default Summary;
