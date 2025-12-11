import { ReactNode } from 'react';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const SubmitCancel = ({
  submit,
  label = 'Submit'
}: {
  submit: () => void;
  label?: ReactNode;
}) => (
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
      <Button variant='contained' onClick={submit}>
        {label}
      </Button>
    </Box>
  </Box>
);

export default SubmitCancel;
