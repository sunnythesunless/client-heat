const phases = [
  { t: 'Data Collection', d: 'IMD/NOAA + civic inputs on water/shelter points' },
  { t: 'Modeling', d: 'Risk index from temp/humidity, urban heat modifiers' },
  { t: 'Product', d: 'Apps, SMS/IVR alerts, kiosk printouts' },
  { t: 'Deployment', d: 'City pilots, ward-level partners' },
]

export default function Approach() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-slate-900">Approach</h1>
      <ol className="mt-8 space-y-4">
        {phases.map((p, i) => (
          <li key={p.t} className="card-soft p-6">
            <p className="font-semibold text-slate-900">{i + 1}. {p.t}</p>
            <p className="text-sm text-slate-600 mt-1">{p.d}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}


