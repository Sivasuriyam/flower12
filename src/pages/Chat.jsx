import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Phone, Video, Search } from 'lucide-react'
import { chatContacts, chatMessages } from '../data/mockData'

const statusColor = { online: 'bg-brand-500', away: 'bg-amber-400', offline: 'bg-ink-400' }

export default function Chat() {
  const [activeId, setActiveId] = useState(chatContacts[0].id)
  const active = chatContacts.find((c) => c.id === activeId)

  return (
    <div>
      <motion.h1
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6 text-2xl font-bold text-ink-900 sm:text-3xl"
      >
        Chat
      </motion.h1>

      <div className="grid grid-cols-1 overflow-hidden rounded-2xl bg-card shadow-card lg:grid-cols-[280px_1fr]">
        {/* Contacts */}
        <div className="border-ink-900/5 lg:border-r">
          <div className="flex items-center gap-2 border-b border-ink-900/5 p-4">
            <div className="flex flex-1 items-center gap-2 rounded-xl bg-surface px-3 py-2">
              <Search size={15} className="text-ink-400" />
              <input placeholder="Search chats" className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400" />
            </div>
          </div>
          <div className="max-h-[65vh] overflow-y-auto">
            {chatContacts.map((c, i) => (
              <motion.button
                key={c.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setActiveId(c.id)}
                className={`flex w-full items-center gap-3 border-b border-ink-900/5 p-4 text-left transition-colors ${
                  activeId === c.id ? 'bg-brand-50' : 'hover:bg-surface'
                }`}
              >
                <div className="relative shrink-0">
                  <img src={c.avatar} alt="" className="h-10 w-10 rounded-full object-cover" />
                  <span className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full ring-2 ring-white ${statusColor[c.status]}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink-900">{c.name}</p>
                  <p className="truncate text-xs text-ink-500">{c.last}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Thread */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between border-b border-ink-900/5 p-4">
            <div className="flex items-center gap-3">
              <img src={active.avatar} alt="" className="h-10 w-10 rounded-full object-cover" />
              <div>
                <p className="text-sm font-bold text-ink-900">{active.name}</p>
                <p className="text-xs capitalize text-ink-500">{active.status}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button className="rounded-lg p-2 text-ink-500 transition hover:bg-surface hover:text-brand-700">
                <Phone size={17} />
              </button>
              <button className="rounded-lg p-2 text-ink-500 transition hover:bg-surface hover:text-brand-700">
                <Video size={17} />
              </button>
            </div>
          </div>

          <div className="flex min-h-[360px] flex-1 flex-col gap-3 overflow-y-auto p-5">
            {chatMessages.map((m, i) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`flex ${m.mine ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                    m.mine ? 'rounded-br-sm bg-brand-600 text-white' : 'rounded-bl-sm bg-surface text-ink-800'
                  }`}
                >
                  {m.text}
                  <div className={`mt-1 text-[10px] ${m.mine ? 'text-white/70' : 'text-ink-400'}`}>{m.time}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center gap-2 border-t border-ink-900/5 p-4">
            <input
              placeholder="Type a message..."
              className="flex-1 rounded-xl bg-surface px-4 py-2.5 text-sm outline-none placeholder:text-ink-400 focus:ring-2 focus:ring-brand-400"
            />
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white transition hover:bg-brand-700"
              aria-label="Send message"
            >
              <Send size={16} />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  )
}
