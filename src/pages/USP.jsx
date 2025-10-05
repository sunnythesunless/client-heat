const usps = [
  { t: 'Rapid Access', d: '1-tap access to nearest water and shade' },
  { t: 'Low-Bandwidth', d: 'Works with SMS/IVR in low-connectivity areas' },
  { t: 'Localised', d: 'Ward-level accuracy and partners' },
]

export default function USP() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-slate-900">Unique Selling Proposition</h1>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {usps.map((u) => (
          <div key={u.t} className="card-soft p-6">
            <p className="font-semibold text-slate-900">{u.t}</p>
            <p className="text-sm text-slate-600 mt-1">{u.d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}


