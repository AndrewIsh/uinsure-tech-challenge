import Link from 'next/link';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const SubmitCancel = ({ isValid }: { isValid: boolean }) => (
  <Box
    sx={{
      display: 'flex',
      gap: '20px',
      alignItems: 'center',
      justifyContent: 'flex-end'
    }}
  >
    <Box sx={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
      <Link href='/'>
        <Typography variant='body2' sx={{ textTransform: 'uppercase' }}>
          Cancel
        </Typography>
      </Link>
      <Button variant='contained' type='submit' disabled={!isValid}>
        Submit
      </Button>
    </Box>
  </Box>
);

export default SubmitCancel;
