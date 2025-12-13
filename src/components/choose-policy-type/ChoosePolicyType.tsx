'use client';

import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

const ChoosePolicyType = () => {
  const router = useRouter();

  const route = (policyType: string) => {
    router.push(`/your-details?policy-type=${policyType}`);
  };

  return (
    <Box
      sx={{
        padding: '50px',
        display: 'flex',
        flexDirection: 'column',
        gap: '30px'
      }}
    >
      <Typography variant='h1'>
        To start, please choose the policy type you require:
      </Typography>
      <Box sx={{ display: 'flex', flex: 1, gap: '20px' }}>
        <Button variant='contained' onClick={() => route('household')}>
          Household
        </Button>
        <Button variant='contained' onClick={() => route('buy-to-let')}>
          Buy to let
        </Button>
      </Box>
    </Box>
  );
};

export default ChoosePolicyType;
