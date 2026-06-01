export default function AdminPage() {
  return (
    <main className="min-h-screen bg-background px-6 py-10 text-text md:px-12">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="card p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-purple-600">Admin Panel</p>
              <h1 className="mt-2 text-4xl font-semibold text-slate-900">System analytics and user management</h1>
            </div>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {['Active users', 'Triage requests', 'Upload stats'].map(metric => (
              <div key={metric} className="rounded-[28px] bg-slate-50 p-6 shadow-sm">
                <p className="text-sm text-slate-500">{metric}</p>
                <p className="mt-4 text-3xl font-semibold text-slate-900">{metric === 'Active users' ? '242' : metric === 'Triage requests' ? '78' : '42'}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card p-8">
            <h2 className="text-xl font-semibold text-slate-900">Recent user activity</h2>
            <div className="mt-5 space-y-4 text-sm text-slate-600">
              <div className="rounded-3xl bg-white p-4 shadow-sm">
                <p className="font-semibold text-slate-900">New patient registered</p>
                <p className="mt-1">Review onboarding details and confirm account status.</p>
              </div>
              <div className="rounded-3xl bg-white p-4 shadow-sm">
                <p className="font-semibold text-slate-900">Appointment request pending</p>
                <p className="mt-1">Manage doctor requests and confirm availability.</p>
              </div>
            </div>
          </div>
          <div className="card p-8">
            <h2 className="text-xl font-semibold text-slate-900">Admin actions</h2>
            <ul className="mt-5 space-y-3 text-sm text-slate-600">
              <li className="rounded-3xl bg-slate-50 p-4">Block or restore user accounts</li>
              <li className="rounded-3xl bg-slate-50 p-4">Review document uploads and reports</li>
              <li className="rounded-3xl bg-slate-50 p-4">View triage risk category analytics</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
