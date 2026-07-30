import { Luckiest_Guy, Poppins } from 'next/font/google';
import './globals.css';

const luckiestGuy = Luckiest_Guy({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-luckiest-guy',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700'],
  variable: '--font-poppins',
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
    <html lang="en" className={`${luckiestGuy.variable} ${poppins.variable}`}>
      <body
        suppressHydrationWarning
        className="font-luckiest bg-white text-black antialiased selection:bg-black selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}