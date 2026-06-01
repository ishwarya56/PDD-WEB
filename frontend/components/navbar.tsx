import Link from 'next/link';

const languages = ['EN', 'HI', 'TA', 'TE', 'BN', 'MR'];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-12">
        <Link href="/" className="text-xl font-semibold text-slate-900">MediBridge</Link>
        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/triage" className="text-sm font-medium text-slate-700 hover:text-slate-900">Triage</Link>
          <Link href="/dashboard" className="text-sm font-medium text-slate-700 hover:text-slate-900">Dashboard</Link>
          <Link href="/admin" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm hover:border-pink-300">Admin</Link>
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 sm:flex">
            <span>Lang</span>
            <span className="rounded-full bg-white px-2 py-1 text-slate-900">EN</span>
          </div>
          <Link href="/" className="inline-flex items-center rounded-full bg-gradient-primary px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-pink-500/20">
            Login
          </Link>
        </div>
      </div>
    </header>
  );
}
