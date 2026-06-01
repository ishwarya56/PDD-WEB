import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative mx-auto max-w-6xl rounded-[32px] border border-white/80 bg-white/80 p-10 shadow-glass backdrop-blur-xl">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] items-center">
        <div className="space-y-6">
          <span className="inline-flex rounded-full bg-gradient-to-r from-[#C084FC] to-[#EC4899] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-pink-500/20">
            Your Smart Health Companion
          </span>
          <h1 className="max-w-3xl text-5xl font-semibold leading-tight text-slate-900 sm:text-6xl">
            AI-powered symptom triage, multilingual healthcare assistance, medical record management, and doctor discovery.
          </h1>
          <p className="max-w-2xl text-lg text-slate-600">
            Experience a premium care workflow with symptom analysis, digital prescriptions, appointment tracking, and health reminders—all in one polished portal.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link href="#get-started" className="inline-flex items-center justify-center rounded-full bg-gradient-primary px-7 py-3 text-sm font-semibold text-white shadow-xl shadow-pink-500/25 transition hover:scale-[1.01]">
              Get Started
            </Link>
            <Link href="#symptom-checker" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-pink-300">
              Try Symptom Checker
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -right-8 -top-12 h-44 w-44 rounded-full bg-gradient-secondary opacity-60 blur-2xl" />
          <div className="relative overflow-hidden rounded-[30px] border border-white/70 bg-purple-50/90 p-6 shadow-glass">
            <div className="space-y-6">
              <div className="rounded-[28px] bg-white p-5 shadow-sm">
                <p className="text-sm uppercase tracking-[0.24em] text-pink-500">Triage Snapshot</p>
                <h2 className="mt-3 text-2xl font-semibold text-slate-900">Chest pain + dizziness</h2>
                <p className="mt-2 text-sm text-slate-600">Urgency: <span className="font-semibold text-danger">High</span></p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[24px] bg-white p-5 shadow-sm">
                  <p className="text-sm text-slate-500">Recommended action</p>
                  <p className="mt-3 text-lg font-semibold text-slate-900">Seek immediate care</p>
                </div>
                <div className="rounded-[24px] bg-white p-5 shadow-sm">
                  <p className="text-sm text-slate-500">Doctor speciality</p>
                  <p className="mt-3 text-lg font-semibold text-slate-900">Cardiology</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
