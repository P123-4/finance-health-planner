import './globals.css';
import Link from 'next/link';
import React from 'react';

export const metadata = {
  title: 'Finance & Health Daily Planner',
  description: 'Privacy-first finance and medication planner',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white font-bold flex items-center justify-center text-sm shadow">FH</div>
              <span className="font-bold text-slate-800 text-th">Finance & Health Hub</span>
            </div>
            <nav className="flex items-center space-x-2 sm:space-x-4 text-sm font-medium">
              <Link href="/" className="px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition">Dashboard</Link>
              <Link href="/finance" className="px-3 py-1.5 rounded-lg text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition">Finance</Link>
              <Link href="/health" className="px-3 py-1.5 rounded-lg text-blue-700 bg-blue-50 hover:bg-blue-100 transition">Medications</Link>
              <Link href="/settings" className="px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition">Privacy & Export</Link>
            </nav>
            <div className="hidden sm:flex items-center text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500 mr-1.5 animate-pulse"></span>
              Local Only
            </div>
          </div>
        </header>
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="bg-white border-t border-slate-200 py-6 text-xs text-slate-500">
          <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p>Finance & Health Planner &mdash; Data stored purely in client storage.</p>
            <p className="text-amber-800 bg-amber-50 px-2.5 py-1 rounded border border-amber-200">
              Disclaimer: Not intended as medical or licensed financial guidance.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
