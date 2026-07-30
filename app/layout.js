import { Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500'],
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
    <html lang="en" className={poppins.variable}>
      <body 
        suppressHydrationWarning 
        className="font-poppins bg-[#fae588] text-black antialiased selection:bg-black selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}