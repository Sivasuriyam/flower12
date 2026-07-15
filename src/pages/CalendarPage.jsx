import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { calendarEvents } from '../data/mockData'
import { Modal, Button } from '../components/ui'

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

// August 2026 starts on a Saturday -> 5 leading blanks (Mon-Fri), 31 days
const leadingBlanks = 5
const daysInMonth = 31

export default function CalendarPage() {
  const [monthLabel] = useState('August 2026')
  const [open, setOpen] = useState(false)
  const cells = [...Array(leadingBlanks).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)]

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6 flex flex-wrap items-center justify-between gap-3"
      >
        <div>
          <h1 className="text-2xl font-bold text-ink-900 sm:text-3xl">Calendar</h1>
          <p className="mt-1 text-sm text-ink-500">{monthLabel}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-xl border border-ink-900/10 bg-card p-1">
            <button className="rounded-lg p-1.5 text-ink-500 transition hover:bg-surface">
              <ChevronLeft size={16} />
            </button>
            <button className="rounded-lg p-1.5 text-ink-500 transition hover:bg-surface">
              <ChevronRight size={16} />
            </button>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700"
          >
            <Plus size={16} /> New Event
          </motion.button>
        </div>
      </motion.div>

      <div className="overflow-hidden rounded-2xl bg-card shadow-card">
        <div className="grid grid-cols-7 border-b border-ink-900/5">
          {weekDays.map((d) => (
            <div key={d} className="px-2 py-3 text-center text-xs font-semibold uppercase tracking-wide text-ink-400">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {cells.map((day, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.008 }}
              className={`min-h-[92px] border-b border-r border-ink-900/5 p-2 transition-colors sm:min-h-[112px] ${
                day ? 'hover:bg-surface' : 'bg-surface/40'
              } ${i % 7 === 6 ? 'border-r-0' : ''}`}
            >
              {day && (
                <>
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${
                      day === 12 ? 'bg-brand-600 text-white' : 'text-ink-700'
                    }`}
                  >
                    {day}
                  </span>
                  <div className="mt-1 flex flex-col gap-1">
                    {(calendarEvents[day] || []).slice(0, 2).map((ev, idx) => (
                      <span
                        key={idx}
                        className="truncate rounded-md px-1.5 py-0.5 text-[10px] font-semibold text-white sm:text-[11px]"
                        style={{ backgroundColor: ev.color }}
                      >
                        {ev.title}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="New Event">
        <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); setOpen(false) }}>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-ink-700">Event title</span>
            <input placeholder="Design review" className="w-full rounded-xl border border-ink-900/10 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
          </label>
          <div className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-ink-700">Date</span>
              <input type="date" className="w-full rounded-xl border border-ink-900/10 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-ink-700">Time</span>
              <input type="time" className="w-full rounded-xl border border-ink-900/10 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-ink-700">Calendar</span>
            <select className="w-full rounded-xl border border-ink-900/10 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100">
              <option>Important</option>
              <option>Meeting</option>
              <option>Event</option>
              <option>Work</option>
            </select>
          </label>
          <div className="mt-2 flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Save Event</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
