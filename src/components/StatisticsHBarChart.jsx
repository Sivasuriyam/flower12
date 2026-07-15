import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import CardBase, { CardHeader, DateRangePill } from './Card'
import { statisticsHBarData } from '../data/mockData'

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null
  const income = payload.find((p) => p.dataKey === 'income')?.value
  const expense = Math.abs(payload.find((p) => p.dataKey === 'expense')?.value ?? 0)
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
    </div>
  )
}

export default function StatisticsHBarChart() {
  const data = statisticsHBarData.map((d) => ({ ...d, expenseNeg: -d.expense }))

  return (
    <CardBase className="lg:col-span-2" delay={0.2}>
      <CardHeader
        title="Statistics"
        action={
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-4 text-xs font-medium text-ink-500">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-brand-600" /> Income
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-teal-400" /> Expense
              </span>
            </span>
            <DateRangePill />
          </div>
        }
      />
      <div className="h-64 w-full sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            barGap={4}
            margin={{ top: 10, right: 20, left: -10, bottom: 0 }}
          >
            <CartesianGrid horizontal={false} stroke="#eef1f4" />
            <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#a3aec0', fontSize: 12 }} />
            <YAxis
              type="category"
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#a3aec0', fontSize: 12 }}
              width={24}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(28,37,54,0.03)' }} />
            <Bar dataKey="income" fill="#5934db" radius={[0, 6, 6, 0]} maxBarSize={12} animationDuration={900} />
            <Bar dataKey="expenseNeg" fill="#22c3d6" radius={[6, 0, 0, 6]} maxBarSize={12} animationDuration={900} animationBegin={150} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </CardBase>
  )
}
