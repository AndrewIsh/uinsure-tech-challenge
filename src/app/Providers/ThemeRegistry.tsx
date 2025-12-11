'use client';

import { ThemeProvider } from '@mui/material/styles';
import theme from '@/core/theme';

const ThemeRegistry = ({ children }: { children: React.ReactNode }) => {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
};

export default ThemeRegistry;
