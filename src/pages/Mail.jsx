import { useState } from 'react'
import { motion } from 'framer-motion'
import { PenSquare, Star, Archive, Trash2 } from 'lucide-react'
import { mailFolders, mailMessages } from '../data/mockData'

export default function Mail() {
  const [activeFolder, setActiveFolder] = useState('inbox')
  const [selected, setSelected] = useState(mailMessages[0].id)
  const activeMessage = mailMessages.find((m) => m.id === selected)

  return (
    <div>
      <motion.h1
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6 text-2xl font-bold text-ink-900 sm:text-3xl"
      >
        Mail
      </motion.h1>

      <div className="grid grid-cols-1 gap-4 rounded-2xl bg-card p-3 shadow-card lg:grid-cols-[200px_320px_1fr] lg:p-0">
        {/* Folders */}
        <div className="border-ink-900/5 p-3 lg:border-r lg:p-4">
          <button className="mb-4 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700">
            <PenSquare size={15} /> Compose
          </button>
          <div className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-1 lg:overflow-visible">
            {mailFolders.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFolder(f.id)}
                className={`flex shrink-0 items-center justify-between gap-4 rounded-xl px-3 py-2 text-sm font-medium transition ${
                  activeFolder === f.id ? 'bg-brand-100 text-brand-800' : 'text-ink-600 hover:bg-surface'
                }`}
              >
                {f.label}
                {f.count > 0 && (
                  <span className="rounded-full bg-ink-900/5 px-2 py-0.5 text-[11px] font-semibold text-ink-500">
                    {f.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Message list */}
        <div className="max-h-[70vh] overflow-y-auto border-ink-900/5 lg:border-r">
          {mailMessages.map((m, i) => (
            <motion.button
              key={m.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelected(m.id)}
              className={`flex w-full items-start gap-3 border-b border-ink-900/5 p-4 text-left transition-colors ${
                selected === m.id ? 'bg-brand-50' : 'hover:bg-surface'
              }`}
            >
              <img src={m.avatar} alt="" className="mt-0.5 h-9 w-9 shrink-0 rounded-full object-cover" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className={`truncate text-sm ${m.unread ? 'font-bold text-ink-900' : 'font-medium text-ink-700'}`}>
                    {m.name}
                  </span>
                  <span className="shrink-0 text-[11px] text-ink-400">{m.time}</span>
                </div>
                <p className={`truncate text-xs ${m.unread ? 'font-semibold text-ink-800' : 'text-ink-500'}`}>{m.subject}</p>
                <p className="truncate text-xs text-ink-400">{m.preview}</p>
              </div>
              {m.unread && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-600" />}
            </motion.button>
          ))}
        </div>

        {/* Reading pane */}
        <div className="hidden p-6 lg:block">
          {activeMessage && (
            <motion.div
              key={activeMessage.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-5 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img src={activeMessage.avatar} alt="" className="h-11 w-11 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-bold text-ink-900">{activeMessage.name}</p>
                    <p className="text-xs text-ink-500">{activeMessage.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button className="rounded-lg p-2 text-ink-400 transition hover:bg-surface hover:text-amber-500">
                    <Star size={17} />
                  </button>
                  <button className="rounded-lg p-2 text-ink-400 transition hover:bg-surface hover:text-ink-700">
                    <Archive size={17} />
                  </button>
                  <button className="rounded-lg p-2 text-ink-400 transition hover:bg-surface hover:text-red-500">
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
              <h2 className="mb-4 text-lg font-bold text-ink-900">{activeMessage.subject}</h2>
              <p className="text-sm leading-relaxed text-ink-600">
                {activeMessage.preview} Let me know if you have any questions or would like to
                jump on a quick call to walk through the details together.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
