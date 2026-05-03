import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aiqify | Intelligent Execution for Digital Growth',
  description: 'Premium course platform for selling websites and building digital offers.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
