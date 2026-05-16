import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Repair Service Platform',
  description: 'Веб-приложение для создания и отслеживания заявок на ремонт техники',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="dark">
      <body className={`${inter.className} min-h-screen bg-background text-zinc-100 antialiased`}>
        {children}
        <Toaster position="top-right"
          toastOptions={{
            style: {
              background: '#111827',
              color: '#fff',
              border: '1px solid #27272a',
            },
          }} 
        />
      </body>
    </html>
  );
}
