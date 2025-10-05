const challenges = [
  { t: 'Adoption', d: 'Reaching low-literacy, low-connectivity users' },
  { t: 'Data Gaps', d: 'Keeping water and shelter points updated' },
  { t: 'Maintenance', d: 'Ensuring points remain functional' },
]

export default function Challenges() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-slate-900">Challenges</h1>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {challenges.map((c) => (
          <div key={c.t} className="card-soft p-6">
            <p className="font-semibold text-slate-900">{c.t}</p>
            <p className="text-sm text-slate-600 mt-1">{c.d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}


