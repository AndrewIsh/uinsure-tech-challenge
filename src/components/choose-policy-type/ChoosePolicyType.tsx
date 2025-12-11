import Link from 'next/link';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const ChoosePolicyType = () => {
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
        <Link href='/your-details?policy-type=household'>
          <Typography variant='h2'>Household</Typography>
        </Link>
        <Link href='/your-details?policy-type=buy-to-let'>
          <Typography variant='h2'>Buy to let</Typography>
        </Link>
      </Box>
    </Box>
  );
};

export default ChoosePolicyType;
