const testimonials = [
  {
    quote: 'MediBridge helped me understand fast when I should seek care. The doctor discovery and record upload are incredibly polished.',
    author: 'Anita S.',
    title: 'Patient'
  },
  {
    quote: 'The triage module feels very reassuring, especially with the risk assessment engine and recommended doctor speciality.',
    author: 'Dr. Ravi K.',
    title: 'Physician'
  }
];

export function Testimonials() {
  return (
    <section className="mt-24">
      <div className="space-y-5 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-500">Patient stories</p>
        <h2 className="text-4xl font-semibold text-slate-900">Loved by patients and providers alike.</h2>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {testimonials.map(item => (
          <div key={item.author} className="card p-8">
            <p className="text-base leading-8 text-slate-700">“{item.quote}”</p>
            <div className="mt-6">
              <p className="font-semibold text-slate-900">{item.author}</p>
              <p className="text-sm text-slate-500">{item.title}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
