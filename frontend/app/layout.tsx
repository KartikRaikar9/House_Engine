import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'AeroAbode',
  description: 'Geo-spatial real estate search engine',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-50">
        <header className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
          <div className="font-semibold tracking-tight text-lg">AeroAbode</div>
          <nav className="flex gap-4 text-sm text-slate-300">
            <a href="/" className="hover:text-white">Home</a>
            <a href="/search" className="hover:text-white">Search</a>
            <a href="/auth/login" className="hover:text-white">Login</a>
          </nav>
        </header>
        <main className="px-6 py-6 max-w-6xl mx-auto">{children}</main>
      </body>
    </html>
  );
}

