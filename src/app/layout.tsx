import type { Metadata } from 'next';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import Providers from '@/app/Providers';
import ThemeRegistry from '@/app/Providers/ThemeRegistry';
import './global.css';

export const metadata: Metadata = {
  title: 'Uinsure Technical Challenge',
  description:
    'An implementation of the Uinsure technical challenge using Next.js'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body>
        <ThemeRegistry>
          <Providers>
            <main>{children}</main>
          </Providers>
        </ThemeRegistry>
      </body>
    </html>
  );
}
