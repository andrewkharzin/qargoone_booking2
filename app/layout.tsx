import type {Metadata} from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css'; // Global styles
import { AppLayout } from '@/components/layout/AppLayout';
import { BookingProvider } from '@/components/context/BookingContext';
import { PartyProvider } from '@/components/context/PartyContext';
import { TariffProvider } from '@/components/context/TariffContext';
import { AwbProvider } from '@/components/context/AwbContext';
import { AuthProvider } from '@/components/context/AuthContext';
import { QuotaProvider } from '@/components/context/QuotaContext';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'AeroCargo | Cargo Booking System',
  description: 'Next-generation cargo aviation booking and management system',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <AuthProvider>
          <AwbProvider>
            <TariffProvider>
              <PartyProvider>
                <BookingProvider>
                  <QuotaProvider>
                    <AppLayout>{children}</AppLayout>
                  </QuotaProvider>
                </BookingProvider>
              </PartyProvider>
            </TariffProvider>
          </AwbProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
