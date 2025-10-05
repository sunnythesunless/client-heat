const aspects = [
  { t: 'Technical', d: 'Uses proven APIs and simple models' },
  { t: 'Economic', d: 'Low-cost deployment with partners' },
  { t: 'Operational', d: 'Local govts + NGOs for maintenance' },
]

export default function Feasibility() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-slate-900">Feasibility</h1>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {aspects.map((a) => (
          <div key={a.t} className="card-soft p-6">
            <p className="font-semibold text-slate-900">{a.t}</p>
            <p className="text-sm text-slate-600 mt-1">{a.d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}


