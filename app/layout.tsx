import type {Metadata} from 'next';
import { Figtree, Inter } from 'next/font/google';
import './globals.css';
import AppLayout from './app-layout';

const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'InstaCRM - Instagram CRM',
  description: 'Manage your Instagram contacts and interactions with style.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${figtree.variable} ${inter.variable} dark`}>
      <body className="antialiased font-sans bg-bg-base text-[#e0e0e0] min-h-screen" suppressHydrationWarning>
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}
