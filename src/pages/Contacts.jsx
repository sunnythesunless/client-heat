export default function Contacts() {
  const contacts = [
    { name: 'Ambulance', phone: '108' },
    { name: 'Disaster Helpline', phone: '1070' },
    { name: 'Municipal Helpline', phone: '155303' },
  ]
  return (
    <div className="max-w-xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-4">Emergency Contacts</h1>
      <div className="space-y-3">
        {contacts.map((c) => (
          <a key={c.phone} href={`tel:${c.phone}`} className="card-soft p-4 flex items-center justify-between">
            <span>{c.name}</span>
            <span className="text-slate-600 dark:text-slate-300">{c.phone}</span>
          </a>
        ))}
      </div>
    </div>
  )
}


