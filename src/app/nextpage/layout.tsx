import React from 'react';
//import components
import NextSidebar from '@/components/next-sidebar';

function NextLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen flex gap-10">
      <NextSidebar />

      <main className="flex-1 p-8 bg-gray-50">{children}</main>
    </div>
  );
}

export default NextLayout;
