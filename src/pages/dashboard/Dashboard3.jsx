import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { ArrowUp, ArrowDown } from 'lucide-react'
import { PageHeader, DropdownPill, Badge } from '../../components/ui'

const coins = [
  { symbol: 'BTC', name: 'Bitcoin', price: '$62,480.20', change: '+3.2%', up: true, color: '#f6975c' },
  { symbol: 'ETH', name: 'Ethereum', price: '$3,410.55', change: '+1.8%', up: true, color: '#818cf8' },
  { symbol: 'SOL', name: 'Solana', price: '$142.90', change: '-2.4%', up: false, color: '#5934db' },
  { symbol: 'ADA', name: 'Cardano', price: '$0.58', change: '+0.6%', up: true, color: '#22c3d6' },
]

const priceHistory = [
  { t: '9AM', v: 60800 }, { t: '11AM', v: 61200 }, { t: '1PM', v: 60950 },
  { t: '3PM', v: 61800 }, { t: '5PM', v: 62300 }, { t: '7PM', v: 61950 }, { t: '9PM', v: 62480 },
]

const holdings = [
  { name: 'Bitcoin', qty: '0.842 BTC', value: '$52,608.11', pct: 58 },
  { name: 'Ethereum', qty: '6.1 ETH', value: '$20,804.36', pct: 23 },
  { name: 'Solana', qty: '84 SOL', value: '$12,003.60', pct: 13 },
  { name: 'Cardano', qty: '9,400 ADA', value: '$5,452.00', pct: 6 },
]

export default function Dashboard3() {
  return (
    <div>
      <PageHeader title="Overview" subtitle="Portfolio performance" action={<DropdownPill label="24h" />} />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {coins.map((c, i) => (
          <motion.div
            key={c.symbol}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ y: -3 }}
            className="rounded-2xl bg-card p-5 shadow-card transition-shadow hover:shadow-card-hover"
          >
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold text-white" style={{ backgroundColor: c.color }}>
                {c.symbol}
              </span>
              <span className="text-sm font-medium text-ink-500">{c.name}</span>
            </div>
            <p className="text-xl font-bold text-ink-900">{c.price}</p>
            <span className={`mt-1 flex w-fit items-center gap-0.5 text-xs font-semibold ${c.up ? 'text-brand-600' : 'text-red-500'}`}>
              {c.up ? <ArrowUp size={12} /> : <ArrowDown size={12} />} {c.change}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl bg-card p-6 shadow-card lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-ink-900">Bitcoin Price</h3>
              <p className="text-2xl font-bold text-ink-900">$62,480.20 <span className="text-sm font-semibold text-brand-600">+3.2%</span></p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={priceHistory} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <XAxis dataKey="t" axisLine={false} tickLine={false} tick={{ fill: '#a3aec0', fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }} />
                <Line type="monotone" dataKey="v" stroke="#f6975c" strokeWidth={2.5} dot={false} animationDuration={1000} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl bg-card p-6 shadow-card">
          <h3 className="mb-4 text-lg font-bold text-ink-900">Holdings</h3>
          <div className="flex flex-col gap-4">
            {holdings.map((h) => (
              <div key={h.name}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-medium text-ink-900">{h.name}</span>
                  <span className="text-ink-500">{h.pct}%</span>
                </div>
                <div className="mb-1 h-2 w-full overflow-hidden rounded-full bg-surface">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${h.pct}%` }} transition={{ duration: 0.8 }} className="h-full rounded-full bg-brand-600" />
                </div>
                <div className="flex items-center justify-between text-xs text-ink-500">
                  <span>{h.qty}</span>
                  <span className="font-semibold text-ink-900">{h.value}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
