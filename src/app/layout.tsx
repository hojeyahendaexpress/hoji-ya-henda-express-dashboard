import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import { Poppins } from 'next/font/google';

import { cn } from '@/lib/utils';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Hoji Ya Henda Express',
  description: 'Created by Selective',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={cn('h-full', 'antialiased', poppins.variable)}>
      <ThemeProvider
        attribute='class'
        defaultTheme='light'
        forcedTheme='light'
        enableSystem={false}
        disableTransitionOnChange
      >
        <body className='min-h-full flex flex-col'>{children}</body>
      </ThemeProvider>
    </html>
  );
}
