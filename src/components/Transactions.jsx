import { motion } from 'framer-motion'
import { MoreHorizontal } from 'lucide-react'
import CardBase, { CardHeader } from './Card'
import { transactions } from '../data/mockData'

export default function Transactions() {
  return (
    <CardBase delay={0.15}>
      <CardHeader
        title="Transactions"
        action={
          <button className="rounded-lg p-1.5 text-ink-500 transition hover:bg-ink-900/5">
            <MoreHorizontal size={18} />
          </button>
        }
      />
      <div className="flex flex-col gap-1">
        {transactions.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ x: 2 }}
            className="flex items-center justify-between rounded-xl px-2 py-2.5 transition-colors hover:bg-surface"
          >
            <div className="flex items-center gap-3">
              <img
                src={t.avatar}
                alt={t.name}
                className="h-9 w-9 rounded-full object-cover ring-2 ring-white"
              />
              <div>
                <p className="text-sm font-semibold text-ink-900">{t.name}</p>
                <p className="text-xs text-ink-500">{t.time}</p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-sm font-bold ${t.positive ? 'text-brand-600' : 'text-red-500'}`}>
                {t.amount}
              </p>
              <p className="text-xs text-ink-500">{t.type}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </CardBase>
  )
}
