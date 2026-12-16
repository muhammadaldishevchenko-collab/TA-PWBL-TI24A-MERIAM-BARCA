import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import UtilityBar from '@/components/UtilityBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SWRProvider from '@/components/providers/SWRProvider';
import { Toaster } from '@/components/ui/sonner';

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-poppins' });

export const metadata: Metadata = {
  title: 'RS Husada | Pelayanan Kesehatan Terpercaya',
  description: 'Booking dokter, paket medical check up, dan layanan 24 jam RS Husada.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={poppins.variable}>
      <body className="font-sans antialiased">
        <SWRProvider>
          <UtilityBar />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SWRProvider>
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}