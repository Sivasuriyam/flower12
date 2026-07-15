import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutGrid,
  ClipboardList,
  ShoppingCart,
  Calendar,
  Mail,
  MessageCircle,
  FolderKanban,
  Folder,
  StickyNote,
  ContactRound,
  Search,
  X,
  ChevronDown,
} from 'lucide-react'
import { navSections } from '../data/mockData'

const iconMap = {
  'layout-grid': LayoutGrid,
  'clipboard-list': ClipboardList,
  'shopping-cart': ShoppingCart,
  calendar: Calendar,
  mail: Mail,
  'message-circle': MessageCircle,
  'folder-kanban': FolderKanban,
  folder: Folder,
  'sticky-note': StickyNote,
  'contact-round': ContactRound,
}

function Logo() {
  return (
    <div className="flex items-center gap-2 px-6 py-6">
      <div className="relative h-8 w-8 shrink-0">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-400 via-brand-400 to-teal-500" />
        <div className="absolute inset-[3px] rounded-full bg-card" />
        <div className="absolute inset-[6px] rounded-full bg-gradient-to-br from-amber-400 via-brand-400 to-teal-500" />
      </div>
      <span className="text-lg font-extrabold tracking-wide text-ink-900">FLOWER</span>
    </div>
  )
}

function NavItem({ item, onClick }) {
  const Icon = iconMap[item.icon] ?? LayoutGrid
  const location = useLocation()
  const hasChildren = Array.isArray(item.children) && item.children.length > 0
  const childActive = hasChildren && item.children.some((c) => location.pathname.startsWith(c.path))
  const [expanded, setExpanded] = useState(childActive)

  // keep the section expanded whenever the user is on one of its child routes
  useEffect(() => {
    if (childActive) setExpanded(true)
  }, [childActive])

  if (hasChildren) {
    return (
      <div>
        <motion.button
          onClick={() => setExpanded((v) => !v)}
          whileTap={{ scale: 0.98 }}
          className={`group relative flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
            childActive ? 'bg-brand-500 text-white' : 'text-ink-700 hover:bg-ink-900/5 hover:text-ink-900'
          }`}
        >
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
              childActive ? 'bg-white/20 text-white' : 'bg-transparent text-ink-500 group-hover:text-ink-900'
            }`}
          >
            <Icon size={17} strokeWidth={2} />
          </span>
          <span className="flex-1 text-left">{item.label}</span>
          <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown size={15} />
          </motion.span>
        </motion.button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="ml-4 mt-1 flex flex-col gap-0.5 border-l border-ink-900/10 pl-4">
                {item.children.map((child) => (
                  <NavLink key={child.path} to={child.path} onClick={onClick}>
                    {({ isActive }) => (
                      <motion.div
                        whileHover={{ x: isActive ? 0 : 3 }}
                        className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors duration-200 ${
                          isActive ? 'bg-brand-100 font-semibold text-brand-800' : 'text-ink-500 hover:bg-ink-900/5 hover:text-ink-800'
                        }`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-brand-600' : 'bg-ink-300'}`} />
                        {child.label}
                      </motion.div>
                    )}
                  </NavLink>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  return (
    <NavLink to={item.path} end={item.path === '/'} onClick={onClick}>
      {({ isActive }) => (
        <motion.div
          whileHover={{ x: isActive ? 0 : 3 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className={`group relative flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
            isActive ? 'bg-brand-100 text-brand-800' : 'text-ink-700 hover:bg-ink-900/5 hover:text-ink-900'
          }`}
        >
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
              isActive ? 'bg-brand-600 text-white' : 'bg-transparent text-ink-500 group-hover:text-ink-900'
            }`}
          >
            <Icon size={17} strokeWidth={2} />
          </span>
          <span className="flex-1 text-left">{item.label}</span>
          {item.badge && (
            <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[11px] font-semibold text-white">
              {item.badge}
            </span>
          )}
        </motion.div>
      )}
    </NavLink>
  )
}

export default function Sidebar({ open, onClose }) {
  const body = (
    <div className="flex h-full flex-col bg-card">
      <div className="flex items-center justify-between">
        <Logo />
        <button
          onClick={onClose}
          className="mr-4 rounded-lg p-2 text-ink-500 hover:bg-ink-900/5 lg:hidden"
          aria-label="Close menu"
        >
          <X size={20} />
        </button>
      </div>

      <div className="px-4">
        <div className="mb-6 flex items-center gap-2 rounded-xl bg-surface px-3 py-2.5 text-ink-500 transition focus-within:ring-2 focus-within:ring-brand-400">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search anything"
            className="w-full bg-transparent text-sm text-ink-700 placeholder:text-ink-400 outline-none"
          />
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 pb-6">
        {navSections.map((section) => (
          <div key={section.title} className="mb-2">
            <p className="mb-2 px-4 text-[11px] font-semibold uppercase tracking-wider text-ink-400">
              {section.title}
            </p>
            <div className="flex flex-col gap-1">
              {section.items.map((item) => (
                <NavItem key={item.id} item={item} onClick={onClose} />
              ))}
            </div>
          </div>
        ))}
      </nav>
    </div>
  )

  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 overflow-y-auto border-r border-ink-900/5 lg:block">
        {body}
      </aside>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-40 bg-ink-900/40 lg:hidden"
            />
            <motion.aside
              key="drawer"
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 left-0 z-50 w-[280px] shadow-2xl lg:hidden"
            >
              {body}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
