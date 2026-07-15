import { motion } from 'framer-motion'
import { DollarSign, BarChart2, User, ArrowUp, ArrowDown } from 'lucide-react'

const iconMap = {
  'dollar-sign': DollarSign,
  'bar-chart-2': BarChart2,
  user: User,
}

export default function StatCard({ label, value, delta, deltaType, icon, index = 0 }) {
  const Icon = iconMap[icon] ?? DollarSign
  const isUp = deltaType === 'up'

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className="flex items-center justify-between rounded-2xl bg-card p-5 shadow-card transition-shadow duration-300 hover:shadow-card-hover sm:p-6"
    >
      <div>
        <p className="text-sm font-medium text-ink-500">{label}</p>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-ink-900 sm:text-[26px]">{value}</span>
          <span
            className={`flex items-center gap-0.5 text-xs font-semibold ${
              isUp ? 'text-brand-600' : 'text-red-500'
            }`}
          >
            {isUp ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
            {delta}
          </span>
        </div>
      </div>
      <motion.span
        whileHover={{ scale: 1.1, rotate: 4 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-100 text-brand-700"
      >
        <Icon size={20} strokeWidth={2.2} />
      </motion.span>
    </motion.div>
  )
}
