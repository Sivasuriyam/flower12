import { motion } from 'framer-motion'
import { Download, ChevronDown } from 'lucide-react'
import StatCard from '../components/StatCard'
import StatisticsBarChart from '../components/StatisticsBarChart'
import AnalyticsChart from '../components/AnalyticsChart'
import SalesDonut from '../components/SalesDonut'
import StatisticsHBarChart from '../components/StatisticsHBarChart'
import LastOrders from '../components/LastOrders'
import Transactions from '../components/Transactions'
import { statCards } from '../data/mockData'

export default function Dashboard() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6 flex flex-wrap items-center justify-between gap-3"
      >
        <h1 className="text-2xl font-bold text-ink-900 sm:text-3xl">Overview</h1>
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-ink-900/10 bg-card text-ink-700 transition hover:border-brand-400 hover:text-brand-700"
            aria-label="Download report"
          >
            <Download size={17} />
          </motion.button>
          <button className="flex items-center gap-2 rounded-xl border border-ink-900/10 bg-card px-4 py-2.5 text-sm font-medium text-ink-700 transition hover:border-brand-400 hover:text-brand-700">
            Last 7 days
            <ChevronDown size={14} />
          </button>
        </div>
      </motion.div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {statCards.map((card, i) => (
          <StatCard key={card.id} {...card} index={i} />
        ))}
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <StatisticsBarChart />
        <AnalyticsChart />
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <SalesDonut />
        <StatisticsHBarChart />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <LastOrders />
        <Transactions />
      </div>
    </div>
  )
}
