const tips = {
  en: [
    { id: 1, text: 'Drink water frequently' },
    { id: 2, text: 'Avoid outdoor work between 11AM–4PM' },
    { id: 3, text: 'Use shelters when temperature rises' },
  ],
  hi: [
    { id: 1, text: 'बार-बार पानी पीएं' },
    { id: 2, text: 'सुबह 11 से शाम 4 बजे तक बाहर काम न करें' },
    { id: 3, text: 'तापमान बढ़ने पर शरण केंद्र का उपयोग करें' },
  ],
}

export default function Tips({ lang = 'en' }) {
  const items = tips[lang] || tips.en
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-4">Safety & Precautions</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map((t) => (
          <div key={t.id} className="card-soft p-4">{t.text}</div>
        ))}
      </div>
    </div>
  )
}


