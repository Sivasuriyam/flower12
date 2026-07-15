import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, Search, Bell, ChevronDown, Lock, LogOut, Sun, Moon, ShoppingCart, Server, MessageSquare, CheckCircle2, UserPlus } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { currentUser, notificationsList } from '../data/mockData'

const notifIconMap = {
  order: { icon: ShoppingCart, tone: 'text-brand-600 bg-brand-100' },
  system: { icon: Server, tone: 'text-blue-600 bg-blue-50' },
  comment: { icon: MessageSquare, tone: 'text-teal-500 bg-teal-500/10' },
  task: { icon: CheckCircle2, tone: 'text-emerald-600 bg-emerald-50' },
  customer: { icon: UserPlus, tone: 'text-amber-600 bg-amber-50' },
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  return (
    <motion.button
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-700 transition hover:bg-ink-900/5"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? 'moon' : 'sun'}
          initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
          transition={{ duration: 0.2 }}
          className="flex items-center justify-center"
        >
          {isDark ? <Moon size={18} /> : <Sun size={18} />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

function NotificationBell() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const unreadCount = notificationsList.filter((n) => n.unread).length

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <motion.button
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen((v) => !v)}
        className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-700 transition hover:bg-ink-900/5"
        aria-label="Notifications"
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white animate-pulseSoft">
            {unreadCount}
          </span>
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-x-3 top-[4.25rem] z-40 max-h-[70vh] w-auto overflow-hidden rounded-2xl bg-card shadow-card-hover ring-1 ring-ink-900/5 sm:absolute sm:inset-x-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-80"
          >
            <div className="flex items-center justify-between border-b border-ink-900/5 px-4 py-3">
              <p className="text-sm font-bold text-ink-900">Notifications</p>
              {unreadCount > 0 && (
                <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[11px] font-semibold text-brand-700">
                  {unreadCount} new
                </span>
              )}
            </div>
            <div className="max-h-80 overflow-y-auto">
              {notificationsList.map((n) => {
                const meta = notifIconMap[n.tag] ?? notifIconMap.task
                const Icon = meta.icon
                return (
                  <div
                    key={n.id}
                    className={`flex gap-3 border-b border-ink-900/5 px-4 py-3 transition last:border-b-0 hover:bg-surface ${
                      n.unread ? 'bg-brand-50/40 dark:bg-brand-900/10' : ''
                    }`}
                  >
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${meta.tone}`}>
                      <Icon size={16} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-ink-900">{n.title}</p>
                      <p className="truncate text-xs text-ink-500">{n.desc}</p>
                      <p className="mt-0.5 text-[11px] text-ink-400">{n.time}</p>
                    </div>
                    {n.unread && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-500" />}
                  </div>
                )
              })}
            </div>
            <button
              onClick={() => setOpen(false)}
              className="w-full border-t border-ink-900/5 py-2.5 text-center text-xs font-semibold text-brand-700 transition hover:bg-surface"
            >
              Mark all as read
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Topbar({ onMenuClick }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-ink-900/5 bg-card/90 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-ink-700 transition hover:bg-ink-900/5 lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
      </div>

      <div className="flex items-center gap-1 sm:gap-2">
        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          className="hidden h-10 w-10 items-center justify-center rounded-full text-ink-700 transition hover:bg-ink-900/5 sm:inline-flex"
          aria-label="Search"
        >
          <Search size={18} />
        </motion.button>

        <ThemeToggle />
        <NotificationBell />

        <div className="relative" ref={ref}>
          <motion.button
            whileHover={{ backgroundColor: 'rgba(28,37,54,0.05)' }}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 sm:pr-3 transition"
          >
            <img
              src={currentUser.avatar}
              alt="User avatar"
              className="h-8 w-8 rounded-full object-cover ring-2 ring-card"
            />
            <span className="hidden text-sm font-semibold text-ink-900 sm:inline">{currentUser.name}</span>
            <ChevronDown size={14} className="hidden text-ink-500 sm:inline" />
          </motion.button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-52 overflow-hidden rounded-2xl bg-card p-1.5 shadow-card-hover ring-1 ring-ink-900/5"
              >
                <Link
                  to="/lock-screen"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-700 transition hover:bg-surface"
                >
                  <Lock size={16} /> Lock Screen
                </Link>
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50"
                >
                  <LogOut size={16} /> Log Out
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
