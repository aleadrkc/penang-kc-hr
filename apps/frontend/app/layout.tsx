import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthStatus } from '@/components/AuthStatus';

export const metadata: Metadata = {
  title: 'Penang KC HR',
  description: 'Demo HR and payroll stack',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen">
          <header className="border-b bg-white">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
              <div className="text-lg font-semibold">Penang KC HR</div>
              <nav className="flex items-center gap-4 text-sm text-slate-600">
                <Link href="/health">Health</Link>
                <Link href="/demo">Demo</Link>
                <AuthStatus />
              </nav>
            </div>
          </header>
          <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
