import { Sora, DM_Serif_Display } from 'next/font/google';
import './globals.css';

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400'],
  style: ['normal', 'italic'],
  display: 'swap',
});

export const metadata = {
  title: 'KitDrop — Authentic Football Jerseys',
  description: 'Shop authentic football jerseys from clubs across Europe, South America & India. Delivered fast via WhatsApp.',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sora.variable} ${dmSerif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
