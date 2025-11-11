import './globals.css';
import type { Metadata } from 'next';
import { Providers } from '@/redux/provider';

export const metadata: Metadata = {
  title: 'Fedipost',
  description: 'Schedule posts for Mastodon, Pleroma, Firefish and more',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
