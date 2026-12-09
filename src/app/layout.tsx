import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { JobsProvider } from '@/lib/store';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'BlueCollar Jobs · Skilled Trades & Direct Hiring Platform',
  description:
    'Connect skilled blue-collar workers—electricians, welders, masons, drivers, mechanics, plumbers, and carpenters—with verified employers.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body
        className={`${jakarta.className} min-h-full bg-slate-50 text-slate-900 flex flex-col`}
      >
        <JobsProvider>{children}</JobsProvider>
      </body>
    </html>
  );
}
