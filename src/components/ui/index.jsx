import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Grid3x3,
  List as ListIcon,
  Download,
  Printer,
  FileSpreadsheet,
  FileText,
  FileDown,
} from 'lucide-react'

/* ---------------- Modal ---------------- */
export function Modal({ open, onClose, title, children, width = 'max-w-lg' }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose?.()
    }
    if (open) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-ink-900/40 backdrop-blur-[2px]"
          />
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 340, damping: 30 }}
              className={`max-h-[88vh] w-full ${width} overflow-y-auto rounded-2xl bg-card p-6 shadow-2xl`}
            >
              {title && (
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-ink-900">{title}</h3>
                  <button
                    onClick={onClose}
                    className="rounded-lg p-1.5 text-ink-500 transition hover:bg-ink-900/5"
                  >
                    <X size={18} />
                  </button>
                </div>
              )}
              {children}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body,
  )
}

/* ---------------- Drawer (slide-over panel) ---------------- */
export function Drawer({ open, onClose, title, children, width = 'max-w-md' }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose?.()
    }
    if (open) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-ink-900/40 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            className={`fixed inset-y-0 right-0 z-[70] flex w-full ${width} flex-col bg-card shadow-2xl`}
          >
            {title && (
              <div className="flex shrink-0 items-center justify-between border-b border-ink-900/5 px-6 py-5">
                <h3 className="text-lg font-bold text-ink-900">{title}</h3>
                <button onClick={onClose} className="rounded-lg p-1.5 text-ink-500 transition hover:bg-ink-900/5">
                  <X size={18} />
                </button>
              </div>
            )}
            <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body,
  )
}

/* ---------------- Export dropdown (Print / Excel / PDF / CSV) ---------------- */
export function ExportMenu({ onExport, label = 'Export' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const options = [
    { key: 'print', label: 'Print', icon: Printer },
    { key: 'excel', label: 'Excel', icon: FileSpreadsheet },
    { key: 'pdf', label: 'PDF', icon: FileText },
    { key: 'csv', label: 'CSV', icon: FileDown },
  ]

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-xl border border-ink-900/10 bg-card px-4 py-2.5 text-sm font-medium text-ink-700 transition hover:border-brand-400 hover:text-brand-700"
      >
        <Download size={15} />
        <span className="hidden sm:inline">{label}</span>
        <ChevronDown size={14} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 z-40 mt-2 w-44 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl bg-card p-1.5 shadow-card-hover ring-1 ring-ink-900/5"
          >
            {options.map((opt) => (
              <button
                key={opt.key}
                onClick={() => {
                  setOpen(false)
                  onExport?.(opt.key)
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-700 transition hover:bg-surface"
              >
                <opt.icon size={16} className="text-ink-400" /> {opt.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ---------------- Pagination ---------------- */
export function Pagination({ page, pageCount, total, pageSize, onChange }) {
  if (pageCount <= 1) return null
  const start = (page - 1) * pageSize + 1
  const end = Math.min(page * pageSize, total)

  const pages = []
  const windowSize = 1
  for (let p = 1; p <= pageCount; p++) {
    if (p === 1 || p === pageCount || Math.abs(p - page) <= windowSize) pages.push(p)
    else if (pages[pages.length - 1] !== '…') pages.push('…')
  }

  return (
    <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
      <p className="text-xs text-ink-500">
        Showing {start}–{end} of {total}
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onChange(Math.max(1, page - 1))}
          disabled={page === 1}
          className="rounded-lg p-2 text-ink-500 transition hover:bg-surface disabled:opacity-30"
          aria-label="Previous page"
        >
          <ChevronLeft size={15} />
        </button>
        {pages.map((p, i) =>
          p === '…' ? (
            <span key={`e${i}`} className="px-1.5 text-xs text-ink-400">
              …
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onChange(p)}
              className={`h-8 w-8 rounded-lg text-xs font-semibold transition ${
                p === page ? 'bg-brand-600 text-white' : 'text-ink-600 hover:bg-surface'
              }`}
            >
              {p}
            </button>
          ),
        )}
        <button
          onClick={() => onChange(Math.min(pageCount, page + 1))}
          disabled={page === pageCount}
          className="rounded-lg p-2 text-ink-500 transition hover:bg-surface disabled:opacity-30"
          aria-label="Next page"
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  )
}

/* ---------------- Buttons ---------------- */
export function Button({ children, variant = 'primary', className = '', ...props }) {
  const styles = {
    primary: 'bg-brand-600 text-white hover:bg-brand-700 shadow-sm',
    outline: 'border border-ink-900/10 text-ink-700 bg-card hover:border-brand-400 hover:text-brand-700',
    ghost: 'text-ink-700 hover:bg-ink-900/5',
    danger: 'bg-red-500 text-white hover:bg-red-600',
  }
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors duration-200 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}

/* ---------------- Tabs ---------------- */
export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-1 rounded-xl bg-surface p-1">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
            active === tab.value ? 'text-ink-900' : 'text-ink-500 hover:text-ink-700'
          }`}
        >
          {active === tab.value && (
            <motion.span
              layoutId="tab-pill"
              className="absolute inset-0 rounded-lg bg-card shadow-sm"
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            />
          )}
          <span className="relative">{tab.label}</span>
        </button>
      ))}
    </div>
  )
}

/* ---------------- View toggle (grid/list) ---------------- */
export function ViewToggle({ view, onChange }) {
  return (
    <div className="flex items-center gap-1 rounded-xl border border-ink-900/10 bg-card p-1">
      <button
        onClick={() => onChange('grid')}
        className={`rounded-lg p-2 transition ${view === 'grid' ? 'bg-brand-100 text-brand-700' : 'text-ink-400 hover:text-ink-700'}`}
        aria-label="Grid view"
      >
        <Grid3x3 size={16} />
      </button>
      <button
        onClick={() => onChange('list')}
        className={`rounded-lg p-2 transition ${view === 'list' ? 'bg-brand-100 text-brand-700' : 'text-ink-400 hover:text-ink-700'}`}
        aria-label="List view"
      >
        <ListIcon size={16} />
      </button>
    </div>
  )
}

/* ---------------- Dropdown ---------------- */
export function DropdownPill({ label }) {
  return (
    <button className="flex items-center gap-2 rounded-full border border-ink-900/10 bg-card px-3 py-2 text-xs font-medium text-ink-700 transition hover:border-brand-400 hover:text-brand-700">
      {label}
      <ChevronDown size={14} />
    </button>
  )
}

/* ---------------- Badge ---------------- */
export function Badge({ children, tone = 'brand' }) {
  const tones = {
    brand: 'bg-brand-100 text-brand-700',
    red: 'bg-red-50 text-red-500',
    amber: 'bg-amber-50 text-amber-600',
    blue: 'bg-blue-50 text-blue-600',
    gray: 'bg-ink-900/5 text-ink-600',
  }
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${tones[tone]}`}>
      {children}
    </span>
  )
}

/* ---------------- Avatar group ---------------- */
export function AvatarStack({ people, size = 28 }) {
  return (
    <div className="flex -space-x-2">
      {people.map((p, i) => (
        <img
          key={i}
          src={p}
          alt=""
          style={{ width: size, height: size }}
          className="rounded-full object-cover ring-2 ring-white"
        />
      ))}
    </div>
  )
}

/* ---------------- Empty state ---------------- */
export function EmptyState({ icon: Icon, title, subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink-900/10 py-16 text-center">
      {Icon && (
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
          <Icon size={24} />
        </div>
      )}
      <p className="text-base font-semibold text-ink-900">{title}</p>
      {subtitle && <p className="mt-1 max-w-xs text-sm text-ink-500">{subtitle}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

/* ---------------- Page header ---------------- */
export function PageHeader({ title, subtitle, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mb-6 flex flex-wrap items-center justify-between gap-3"
    >
      <div>
        <h1 className="text-2xl font-bold text-ink-900 sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-ink-500">{subtitle}</p>}
      </div>
      {action && <div className="flex items-center gap-2">{action}</div>}
    </motion.div>
  )
}
