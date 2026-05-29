import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import '@/styles/globals.css';
import { Providers } from '@/components/layout/Providers';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'CHANDELIER-64 | Quantum Infrastructure Network',
  description: 'Quantum Infrastructure For The Next Generation. Connect to the most advanced decentralized quantum computing network.',
  keywords: ['quantum', 'blockchain', 'web3', 'defi', 'infrastructure'],
  openGraph: {
    title: 'CHANDELIER-64 Quantum Network',
    description: 'Quantum Infrastructure For The Next Generation',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="bg-space-black text-arctic-white antialiased">
        <Providers>
          <div className="noise-overlay" />
          <div className="scan-line" />
          {children}
        </Providers>
      </body>
    </html>
  );
}
