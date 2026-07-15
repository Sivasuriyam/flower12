import { motion } from 'framer-motion'

export default function Card({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      whileHover={{ y: -2 }}
      className={`rounded-2xl bg-card p-5 shadow-card transition-shadow duration-300 hover:shadow-card-hover sm:p-6 ${className}`}
    >
      {children}
    </motion.div>
  )
}

export function CardHeader({ title, action }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <h3 className="text-lg font-bold text-ink-900">{title}</h3>
      {action}
    </div>
  )
}

export function DateRangePill({ label = '19 Aug – 25 Aug' }) {
  return (
    <button className="flex items-center gap-2 rounded-full border border-ink-900/10 bg-card px-3 py-1.5 text-xs font-medium text-ink-700 transition hover:border-brand-400 hover:text-brand-700">
      <span className="hidden sm:inline">{label}</span>
      <span className="sm:hidden">Week</span>
      <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
        <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </button>
  )
}
