const features = [
  {
    title: 'Symptom Triage',
    description: 'AI-guided symptom evaluation with urgency scoring and doctor recommendations.',
    icon: '⚕️'
  },
  {
    title: 'Report Management',
    description: 'Securely upload, preview, and categorize medical records in one place.',
    icon: '📄'
  },
  {
    title: 'Doctor Search',
    description: 'Discover top local doctors, clinics, and hospitals with real-time availability.',
    icon: '📍'
  },
  {
    title: 'Medication Reminders',
    description: 'Track doses, schedule follow-ups, and stay compliant with health plans.',
    icon: '⏱️'
  }
];

export function FeaturesSection() {
  return (
    <section className="mt-24" id="get-started">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="space-y-3 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-500">Platform features</p>
          <h2 className="text-4xl font-semibold text-slate-900">Everything patients and providers need to stay coordinated.</h2>
          <p className="mx-auto max-w-2xl text-base text-slate-600">
            A premium experience for symptom guidance, follow-up care, medical records, and doctor discovery.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map(feature => (
            <div key={feature.title} className="card p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-[#C084FC] to-[#EC4899] text-xl text-white shadow-lg shadow-pink-500/20">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{feature.title}</h3>
              <p className="mt-3 text-sm text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
