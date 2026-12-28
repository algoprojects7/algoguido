import type { Metadata } from 'next';
import { AIProcessingLoader } from '@algoguido/ui';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Algoguido | Administrative Dashboard',
  description: 'Enterprise System Control Center for Algoguido Technologies',
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-white text-slate-900 font-sans antialiased min-h-screen bg-mesh flex flex-col">
        {children}
        <AIProcessingLoader />
        <Analytics />
      </body>
    </html>
  );
}
