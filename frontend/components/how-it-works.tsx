const steps = [
  {
    title: 'Describe your symptoms',
    detail: 'Enter text or use voice input in your preferred language for instant analysis.'
  },
  {
    title: 'Review risk insights',
    detail: 'Get urgency levels, doctor guidance and safe next steps within seconds.'
  },
  {
    title: 'Manage your care',
    detail: 'Upload records, track prescriptions, and request appointments in one dashboard.'
  }
];

export function HowItWorks() {
  return (
    <section className="mt-24 rounded-[32px] border border-white/80 bg-white/80 p-10 shadow-glass backdrop-blur-xl">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">How it works</p>
          <h2 className="mt-4 text-4xl font-semibold text-slate-900">A streamlined triage workflow built for early care and peace of mind.</h2>
          <p className="mt-4 max-w-xl text-base text-slate-600">
            MediBridge uses AI, multilingual input, and medical record context to guide patients toward the right next step.
          </p>
        </div>
        <div className="space-y-6">
          {steps.map((step, index) => (
            <div key={step.title} className="rounded-[28px] bg-slate-50 p-6 shadow-sm">
              <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-secondary text-lg text-white">
                {index + 1}
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
