import { Luckiest_Guy } from 'next/font/google';
import './globals.css';

const luckiestGuy = Luckiest_Guy({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-luckiest-guy',
});

export const metadata = {
  title: 'Guest Experience | Feedback',
  description: 'Provide feedback for your dining experience.',
  icons: {
    icon: '/logo.webp',
    apple: '/logo.webp',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={luckiestGuy.variable}>
      <body
        suppressHydrationWarning
        className="font-luckiest bg-white text-black antialiased selection:bg-black selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}