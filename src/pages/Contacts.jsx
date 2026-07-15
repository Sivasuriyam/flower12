import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Mail, Phone, MoreVertical, Search } from 'lucide-react'
import { contactsList } from '../data/mockData'
import { PageHeader, Button, ViewToggle } from '../components/ui'

export default function Contacts() {
  const [view, setView] = useState('grid')
  const [query, setQuery] = useState('')

  const filtered = contactsList.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))

  return (
    <div>
      <PageHeader
        title="Contacts"
        subtitle={`${filtered.length} contacts`}
        action={<Button variant="primary"><Plus size={16} /> Add Contact</Button>}
      />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-card p-3 shadow-card">
        <div className="flex items-center gap-2 rounded-xl bg-surface px-3 py-2 text-sm text-ink-500">
          <Search size={15} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search contact..."
            className="w-48 bg-transparent outline-none placeholder:text-ink-400"
          />
        </div>
        <ViewToggle view={view} onChange={setView} />
      </div>

      {view === 'grid' ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl bg-card p-5 text-center shadow-card transition-shadow hover:shadow-card-hover"
            >
              <div className="mb-2 flex justify-end">
                <button className="rounded-lg p-1 text-ink-400 transition hover:bg-ink-900/5 hover:text-ink-700">
                  <MoreVertical size={16} />
                </button>
              </div>
              <img src={c.avatar} alt="" className="mx-auto h-20 w-20 rounded-2xl object-cover" />
              <p className="mt-3 font-semibold text-ink-900">{c.name}</p>
              <span className="mt-1 inline-block rounded-full bg-brand-100 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700">
                {c.role}
              </span>
              <div className="mt-4 space-y-1.5 border-t border-ink-900/5 pt-3 text-left text-xs text-ink-500">
                <p className="flex justify-between"><span>Company:</span><span className="font-medium text-ink-700">{c.company}</span></p>
                <p className="flex justify-between"><span>Email:</span><span className="font-medium text-ink-700">{c.email}</span></p>
                <p className="flex justify-between"><span>Phone:</span><span className="font-medium text-ink-700">{c.phone}</span></p>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl bg-card shadow-card">
          {filtered.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group flex flex-col gap-3 border-b border-ink-900/5 p-4 transition-colors last:border-0 hover:bg-surface sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3">
                <img src={c.avatar} alt="" className="h-11 w-11 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-ink-900">{c.name}</p>
                  <p className="text-xs text-ink-500">{c.role} · {c.company}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="flex items-center gap-1.5 text-xs text-ink-500">
                  <Mail size={13} /> {c.email}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-ink-500">
                  <Phone size={13} /> {c.phone}
                </span>
                <button className="rounded-lg p-1.5 text-ink-400 opacity-0 transition group-hover:opacity-100 hover:bg-card hover:text-ink-700">
                  <MoreVertical size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
