const links = [
  { label: 'IMD - India Meteorological Department', url: 'https://mausam.imd.gov.in' },
  { label: 'NDMA - National Disaster Management Authority', url: 'https://ndma.gov.in' },
  { label: 'WHO - Heatwaves', url: 'https://www.who.int/health-topics/heatwaves' },
]

export default function References() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-slate-900">References</h1>
      <ul className="mt-6 space-y-3">
        {links.map((l) => (
          <li key={l.url} className="card-soft p-4">
            <a href={l.url} target="_blank" className="text-brand-700 hover:underline">{l.label}</a>
          </li>
        ))}
      </ul>
    </section>
  )
}


