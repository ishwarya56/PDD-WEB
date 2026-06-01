import { useMemo } from 'react';
import { BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const metrics = [
  { name: 'Reports', value: 28 },
  { name: 'Reminders', value: 14 },
  { name: 'Appointments', value: 9 },
  { name: 'Consults', value: 12 }
];

export default function DashboardPage() {
  const welcome = useMemo(() => ({ name: 'Sneha' }), []);

  return (
    <main className="min-h-screen bg-background px-6 py-10 text-text md:px-12">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="rounded-[32px] border border-white/80 bg-white/80 p-8 shadow-glass backdrop-blur-xl">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-500">Dashboard</p>
              <h1 className="mt-3 text-4xl font-semibold text-slate-900">Hello, {welcome.name}</h1>
              <p className="mt-2 text-slate-600">Your latest health summary and triage activity are below.</p>
            </div>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {['Last Symptom Analysis', 'Upcoming Reminders', 'Recent Reports', 'Total Consultations'].map(label => (
              <div key={label} className="rounded-[28px] bg-slate-50 p-5 shadow-sm">
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-4 text-2xl font-semibold text-slate-900">{label === 'Total Consultations' ? '12' : label === 'Recent Reports' ? '3' : '2 days'}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="card p-8">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Health Activity Timeline</h2>
                <p className="mt-2 text-sm text-slate-600">Recent triage requests and report uploads.</p>
              </div>
            </div>
            <div className="mt-8 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={metrics} margin={{ top: 15, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="name" tick={{ fill: '#475569', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#475569', fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#EC4899" radius={[12, 12, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="card p-8">
            <h2 className="text-xl font-semibold text-slate-900">Recent Insights</h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-[24px] bg-slate-50 p-5">
                <p className="font-semibold text-slate-900">Urgency: High</p>
                <p className="mt-2 text-sm text-slate-600">Chest pain and shortness of breath detected. Emergency care recommended.</p>
              </div>
              <div className="rounded-[24px] bg-slate-50 p-5">
                <p className="font-semibold text-slate-900">Doctor recommendation</p>
                <p className="mt-2 text-sm text-slate-600">Consult Cardiologist or ER for immediate evaluation.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
