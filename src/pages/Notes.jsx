import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Pin, Search } from 'lucide-react'
import { notesList } from '../data/mockData'

export default function Notes() {
  const [activeId, setActiveId] = useState(notesList[0].id)
  const active = notesList.find((n) => n.id === activeId)

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6 flex flex-wrap items-center justify-between gap-3"
      >
        <h1 className="text-2xl font-bold text-ink-900 sm:text-3xl">Notes</h1>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700"
        >
          <Plus size={16} /> Add Note
        </motion.button>
      </motion.div>

      <div className="grid grid-cols-1 overflow-hidden rounded-2xl bg-card shadow-card lg:grid-cols-[320px_1fr]">
        <div className="border-ink-900/5 lg:border-r">
          <div className="flex items-center gap-2 border-b border-ink-900/5 p-4">
            <div className="flex flex-1 items-center gap-2 rounded-xl bg-surface px-3 py-2">
              <Search size={15} className="text-ink-400" />
              <input placeholder="Search notes" className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400" />
            </div>
          </div>
          <div className="max-h-[60vh] overflow-y-auto">
            {notesList.map((n, i) => (
              <motion.button
                key={n.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setActiveId(n.id)}
                className={`flex w-full flex-col gap-1 border-b border-ink-900/5 p-4 text-left transition-colors ${
                  activeId === n.id ? 'bg-brand-50' : 'hover:bg-surface'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="truncate text-sm font-semibold text-ink-900">{n.title}</span>
                  {n.pinned && <Pin size={13} className="shrink-0 text-brand-600" />}
                </div>
                <p className="truncate text-xs text-ink-500">{n.preview}</p>
                <span className="text-[11px] text-ink-400">{n.date}</span>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {active && (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold text-ink-900">{active.title}</h2>
                <span className="text-xs text-ink-500">{active.date}</span>
              </div>
              <p className="text-sm leading-relaxed text-ink-600">
                {active.preview} Add supporting detail, links, or checklists here — this panel behaves
                like a lightweight editor for capturing quick thoughts tied to the note above.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
