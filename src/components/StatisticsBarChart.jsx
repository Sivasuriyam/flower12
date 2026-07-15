import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import CardBase, { CardHeader, DateRangePill } from './Card'
import { statisticsBarData } from '../data/mockData'

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null
  const income = payload.find((p) => p.dataKey === 'income')?.value
  const expense = payload.find((p) => p.dataKey === 'expense')?.value
  return (
    <div className="rounded-xl bg-card px-4 py-2.5 shadow-card-hover ring-1 ring-ink-900/5">
      <div className="flex items-center gap-3 text-xs font-semibold text-ink-900">
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-brand-600" /> {income}
        </span>
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-teal-400" /> {expense}
        </span>
      </div>
      <p className="mt-1 text-[11px] text-ink-500">23 August, 2020</p>
    </div>
  )
}

export default function StatisticsBarChart() {
  return (
    <CardBase className="lg:col-span-1" delay={0.05}>
      <CardHeader
        title="Statistics"
        action={
          <div className="flex items-center gap-2">
            <DateRangePill />
          </div>
        }
      />
      <div className="mb-3 flex items-center gap-4 text-xs font-medium text-ink-500">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-brand-600" /> Income
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-teal-400" /> Expense
        </span>
      </div>
      <div className="h-64 w-full sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={statisticsBarData} barGap={6} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#eef1f4" />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#a3aec0', fontSize: 12 }}
            />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#a3aec0', fontSize: 12 }} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(28,37,54,0.03)' }} />
            <Bar dataKey="income" fill="#5934db" radius={[6, 6, 0, 0]} maxBarSize={14} animationDuration={900} />
            <Bar dataKey="expense" fill="#22c3d6" radius={[6, 6, 0, 0]} maxBarSize={14} animationDuration={900} animationBegin={150} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </CardBase>
  )
}
