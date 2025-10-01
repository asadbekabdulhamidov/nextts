// import type { Metadata } from 'next';
// import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
// components
import Navbar from '../components/navbar';
import Footer from '../components/footer';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <title>Next darsi</title>
      <body className="flex flex-col h-screen">
        <header className="bg-blue-600">
          <Navbar />
        </header>

        <main className="flex-grow"> {children}</main>
        <footer>
          <Footer />
        </footer>
      </body>
    </html>
  );
}
