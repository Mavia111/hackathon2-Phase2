'use client';

import React from 'react';
import Navbar from '@/components/nav/navbar';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="container mx-auto py-6">
        {children}
      </main>
    </>
  );
}