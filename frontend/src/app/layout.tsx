import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/lib/authContext';

export const metadata: Metadata = {
  title: 'Hirely SaaS Framer Template',
  description:
    'Hirely is a modern, conversion-focused SaaS template built in Framer — perfect for showcasing your software with clean design, smooth interactions, and high-performing layouts.',
  icons: {
    icon: 'https://framerusercontent.com/images/PSeVgTScNGt8i84txF9utcl77M.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-[#1c2035] selection:text-white">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
