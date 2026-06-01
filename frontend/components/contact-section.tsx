export function ContactSection() {
  return (
    <section className="mt-24 rounded-[32px] border border-white/80 bg-white/90 p-10 shadow-glass backdrop-blur-xl">
      <div className="grid gap-8 lg:grid-cols-[0.7fr_0.3fr] items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-500">Contact</p>
          <h2 className="mt-4 text-4xl font-semibold text-slate-900">Ready to bring premium healthcare to your patients?</h2>
          <p className="mt-4 max-w-xl text-base text-slate-600">
            Use MediBridge Triage for smarter symptom navigation, medical record organization, and trusted doctor discovery.
          </p>
        </div>
        <div className="rounded-[28px] bg-gradient-secondary p-8 text-white shadow-xl shadow-pink-500/20">
          <p className="text-sm uppercase tracking-[0.22em] text-white/80">Contact sales</p>
          <p className="mt-4 text-2xl font-semibold">hello@medibridge.app</p>
          <p className="mt-4 text-sm text-white/80">Talk to our team and see how MediBridge can fit your healthcare workflow.</p>
        </div>
      </div>
    </section>
  );
}
