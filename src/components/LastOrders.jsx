import { motion } from 'framer-motion'
import { MoreVertical } from 'lucide-react'
import CardBase, { CardHeader, DateRangePill } from './Card'
import { lastOrders } from '../data/mockData'

export default function LastOrders() {
  return (
    <CardBase className="lg:col-span-2" delay={0.1}>
      <CardHeader title="Last Orders" action={<DateRangePill />} />

      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead>
            <tr className="text-xs font-semibold uppercase tracking-wide text-ink-400">
              <th className="pb-3 pr-4 font-semibold">Customer Name</th>
              <th className="pb-3 pr-4 font-semibold">Order No.</th>
              <th className="pb-3 pr-4 font-semibold">Amount</th>
              <th className="pb-3 pr-4 font-semibold">Payment Type</th>
              <th className="pb-3 pr-4 font-semibold">Date</th>
              <th className="pb-3 font-semibold" />
            </tr>
          </thead>
          <tbody>
            {lastOrders.map((order, i) => (
              <motion.tr
                key={order.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group border-t border-ink-900/5 transition-colors hover:bg-surface"
              >
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={order.avatar}
                      alt={order.name}
                      className="h-9 w-9 rounded-full object-cover ring-2 ring-white transition-transform duration-200 group-hover:scale-105"
                    />
                    <span className="font-medium text-ink-900">{order.name}</span>
                  </div>
                </td>
                <td className="py-3 pr-4 text-ink-500">{order.id}</td>
                <td className="py-3 pr-4 font-semibold text-ink-900">{order.amount}</td>
                <td className="py-3 pr-4 text-ink-500">{order.payment}</td>
                <td className="py-3 pr-4 text-ink-500">{order.date}</td>
                <td className="py-3 text-right">
                  <button className="rounded-lg p-1.5 text-ink-400 opacity-0 transition group-hover:opacity-100 hover:bg-ink-900/5 hover:text-ink-700">
                    <MoreVertical size={16} />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </CardBase>
  )
}
