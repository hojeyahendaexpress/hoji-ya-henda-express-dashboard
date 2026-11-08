import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';

import { Providers } from '@/components/global/providers';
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
    <html
      lang='en'
      className={cn(
        'h-full',
        'antialiased',
        poppins.variable,
        'light'
      )}
      style={{ colorScheme: 'light' }}
    >
      <head>
        <link
          rel='stylesheet'
          href='https://sets.hugeicons.com/p5rsta6m0t.css'
        />
      </head>
      <body className='min-h-full flex flex-col'>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
