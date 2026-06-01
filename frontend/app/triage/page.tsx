import { useState } from 'react';
import { SymptomAnalysis } from '@/types';

const sampleResult: SymptomAnalysis = {
  symptoms: ['chest pain', 'shortness of breath', 'dizziness'],
  possible_concerns: ['Angina', 'Panic attack', 'Respiratory distress'],
  urgency_level: 'High',
  recommended_action: 'Seek emergency evaluation immediately.',
  doctor_speciality: 'Cardiologist'
};

export default function TriagePage() {
  const [input, setInput] = useState('I have chest pain and shortness of breath since morning.');
  const [result, setResult] = useState<SymptomAnalysis | null>(null);

  const analyze = () => {
    setResult(sampleResult);
  };

  return (
    <main className="min-h-screen bg-background px-6 py-10 text-text md:px-12">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="rounded-[32px] border border-white/80 bg-white/80 p-8 shadow-glass backdrop-blur-xl">
          <h1 className="text-4xl font-semibold text-slate-900">AI Symptom Triage</h1>
          <p className="mt-3 text-slate-600">Enter symptoms in English or supported Indian languages for instant risk scoring.</p>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            className="mt-6 min-h-[180px] w-full rounded-[24px] border border-slate-200 bg-slate-50 px-5 py-4 text-slate-900 outline-none transition focus:border-pink-300"
          />
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button onClick={analyze} className="inline-flex items-center justify-center rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-500/20">
              Analyze symptoms
            </button>
            <p className="text-sm text-slate-500">Speak or type details clearly for the most accurate guidance.</p>
          </div>
        </div>
        {result ? (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-pink-500">Risk assessment</p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-900">{result.urgency_level}</h2>
              <p className="mt-3 text-sm text-slate-600">{result.recommended_action}</p>
              <div className="mt-6 space-y-3">
                <p className="text-sm font-semibold text-slate-900">Symptom list</p>
                <ul className="space-y-2 text-sm text-slate-600">
                  {result.symptoms.map(symptom => (
                    <li key={symptom}>• {symptom}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="card p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-purple-600">Doctor recommendation</p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-900">{result.doctor_speciality}</h2>
              <p className="mt-6 text-sm text-slate-600">Possible concerns</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {result.possible_concerns.map(item => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </div>
    </main>
  );
}
