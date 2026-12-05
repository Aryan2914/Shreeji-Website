import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MotionProvider } from '@/components/MotionProvider';
import { CartProvider } from '@/lib/cart-context';
import { AuthProvider } from '@/lib/auth-context';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Shreeji Infotech — Enterprise Hardware, Networking, Memory & Industrial M12',
  description:
    'Ahmedabad’s authorized distributor for Cat6/Cat6A cabling, Crucial & Kingston RAM, Samsung NVMe SSDs, and IP67 M12 connectivity with 2-hour Porter dispatch and GST invoicing.',
  keywords: [
    'Shreeji Infotech',
    'Ahmedabad Networking cables',
    'Cat6 UTP 305m roll',
    'Crucial DDR4 RAM Ahmedabad',
    'Samsung 980 PRO NVMe SSD',
    'M12 4-Pin D-coded ethernet cable',
    'B2B GST wholesale hardware Gujarat',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-dvh flex flex-col bg-[#060911] text-[#f4f7fb] antialiased font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#1248a8] focus:text-white focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <AuthProvider>
            <CartProvider>
              <Header />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer />
            </CartProvider>
          </AuthProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
