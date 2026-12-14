import type { Metadata } from 'next';
import { Manrope, Tajawal, Source_Code_Pro } from 'next/font/google';
import { MotionConfig } from 'motion/react';
import { LanguageProvider } from '@/components/LanguageProvider';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '700'],
  variable: '--font-tajawal',
  display: 'swap',
});

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-source-code-pro',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Sharjah Marine Science Research Centre',
  description:
    'Interactive bilingual exhibition kiosk and marine biodiversity experience for the Sharjah Marine Science Research Centre.',
  openGraph: {
    title: 'Sharjah Marine Science Research Centre',
    description:
      'Interactive bilingual exhibition kiosk and marine biodiversity experience for the Sharjah Marine Science Research Centre.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sharjah Marine Science Research Centre',
    description:
      'Interactive bilingual exhibition kiosk and marine biodiversity experience for the Sharjah Marine Science Research Centre.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${manrope.variable} ${tajawal.variable} ${sourceCodePro.variable}`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="bg-surface text-on-surface font-body antialiased selection:bg-secondary selection:text-on-secondary overflow-x-hidden"
      >
        <MotionConfig reducedMotion="user">
          <LanguageProvider>{children}</LanguageProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
