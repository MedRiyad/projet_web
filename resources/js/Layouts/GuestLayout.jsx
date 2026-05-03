import { Link } from '@inertiajs/react';
import { BookOpen } from 'lucide-react';

export default function GuestLayout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-700/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="inline-flex items-center gap-2 font-bold text-lg">
            <BookOpen className="h-8 w-8 text-indigo-400" />
            <span className="bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent text-xl font-bold">
              Journal Scientifique
            </span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Gradient Card */}
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-xl blur opacity-20"></div>
            <div className="relative bg-slate-800 rounded-xl border border-slate-700 p-8 backdrop-blur-xl">
              {children}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 py-6 px-4">
        <div className="text-center text-sm text-slate-400">
          © 2026 Journal Scientifique — Tous droits réservés
        </div>
      </footer>
    </div>
  );
}
