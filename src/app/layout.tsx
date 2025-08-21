import './globals.css';
import type { Metadata } from 'next';
import { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Practical Task',
  description: 'Your app description',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link 
          href="https://fonts.googleapis.com/css2?family=Quicksand:wght@300..700&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="font-quicksand bg-[#1E1E1E] text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}