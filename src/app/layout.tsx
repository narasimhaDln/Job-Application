'use client';

import './globals.css';
import Providers from '../components/Providers';
// Replace Geist with a supported Google font, e.g., Inter and Roboto_Mono
import { Inter, Roboto_Mono } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import Footer from '../pages/Footer';
import Navbar from '../pages/Navbar';
import { useRouter, usePathname } from 'next/navigation';
import { useState } from 'react';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

const robotoMono = Roboto_Mono({
  variable: '--font-roboto-mono',
  subsets: ['latin'],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query: string) => {
    if (pathname !== '/dashboard') {
      if (query.trim()) {
        router.push(`/dashboard?search=${encodeURIComponent(query.trim())}`);
      } else {
        router.push('/dashboard');
      }
    } else {
      if (query.trim()) {
        router.replace(
          `/dashboard?search=${encodeURIComponent(query.trim())}`,
          { scroll: false },
        );
      } else {
        router.replace('/dashboard', { scroll: false });
      }
    }
  };

  const handleClearSearch = () => {
    if (pathname === '/dashboard') {
      router.replace('/dashboard', { scroll: false });
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${robotoMono.variable} antialiased`}
      >
        <Providers>
          <Navbar
            onSearch={handleSearch}
            onClearSearch={handleClearSearch}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
          {children}
          <Footer />
        </Providers>
        <Toaster position="top-right" reverseOrder={false} />
      </body>
    </html> 
  );
}