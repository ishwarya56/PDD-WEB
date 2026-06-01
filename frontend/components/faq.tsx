const faqs = [
  {
    question: 'Is this app a medical diagnosis tool?',
    answer: 'No. MediBridge provides symptom guidance and triage support, but it is not a substitute for a licensed healthcare professional.'
  },
  {
    question: 'How are records stored?',
    answer: 'Medical records are stored securely in Firebase Storage and indexed in Firestore for easy retrieval.'
  },
  {
    question: 'Which languages are supported?',
    answer: 'English, Hindi, Tamil, Telugu, Bengali, and Marathi are supported by the triage input workflow.'
  }
];

export function FAQ() {
  return (
    <section className="mt-24 rounded-[32px] bg-gradient-to-r from-white via-purple-100 to-white p-10 shadow-glass">
      <div className="space-y-4 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">FAQ</p>
        <h2 className="text-3xl font-semibold text-slate-900">Common questions about MediBridge Triage</h2>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {faqs.map(item => (
          <div key={item.question} className="rounded-[28px] bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">{item.question}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{item.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
