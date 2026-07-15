import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { ArrowUp, ArrowDown, Wallet, PiggyBank, CreditCard } from 'lucide-react'
import { PageHeader, DropdownPill, Badge } from '../../components/ui'

const stats = [
  { label: 'Total Balance', value: '$48,204', delta: '+12.4%', up: true, icon: Wallet },
  { label: 'Total Savings', value: '$12,850', delta: '+4.1%', up: true, icon: PiggyBank },
  { label: 'Total Spending', value: '$6,320', delta: '-2.8%', up: false, icon: CreditCard },
]

const cashflow = [
  { m: 'Feb', income: 5200, expense: 3400 }, { m: 'Mar', income: 5600, expense: 3900 },
  { m: 'Apr', income: 4900, expense: 3100 }, { m: 'May', income: 6100, expense: 4200 },
  { m: 'Jun', income: 5800, expense: 3700 }, { m: 'Jul', income: 6400, expense: 4000 },
]

const bills = [
  { name: 'Rent', due: 'Aug 1', amount: '$1,450', status: 'Paid' },
  { name: 'Electricity', due: 'Aug 5', amount: '$84', status: 'Paid' },
  { name: 'Internet', due: 'Aug 12', amount: '$60', status: 'Due' },
  { name: 'Car loan', due: 'Aug 18', amount: '$320', status: 'Due' },
]

export default function Dashboard4() {
  return (
    <div>
      <PageHeader title="Overview" subtitle="Personal finance" action={<DropdownPill label="This month" />} />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -3 }}
            className="flex items-center justify-between rounded-2xl bg-card p-5 shadow-card transition-shadow hover:shadow-card-hover"
          >
            <div>
              <p className="text-sm font-medium text-ink-500">{s.label}</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-ink-900">{s.value}</span>
                <span className={`flex items-center gap-0.5 text-xs font-semibold ${s.up ? 'text-brand-600' : 'text-red-500'}`}>
                  {s.up ? <ArrowUp size={12} /> : <ArrowDown size={12} />} {s.delta}
                </span>
              </div>
            </div>
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
              <s.icon size={20} />
            </span>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl bg-card p-6 shadow-card lg:col-span-2">
          <h3 className="mb-5 text-lg font-bold text-ink-900">Cash Flow</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cashflow} barGap={6} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fill: '#a3aec0', fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }} />
                <Bar dataKey="income" fill="#5934db" radius={[6, 6, 0, 0]} maxBarSize={16} />
                <Bar dataKey="expense" fill="#f6975c" radius={[6, 6, 0, 0]} maxBarSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl bg-card p-6 shadow-card">
          <h3 className="mb-4 text-lg font-bold text-ink-900">Upcoming Bills</h3>
          <div className="flex flex-col divide-y divide-ink-900/5">
            {bills.map((b) => (
              <div key={b.name} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-semibold text-ink-900">{b.name}</p>
                  <p className="text-xs text-ink-500">Due {b.due}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-ink-900">{b.amount}</p>
                  <Badge tone={b.status === 'Paid' ? 'brand' : 'amber'}>{b.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
