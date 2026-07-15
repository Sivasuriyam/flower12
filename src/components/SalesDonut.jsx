import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import { ArrowUp, ArrowDown, MoreHorizontal } from 'lucide-react'
import CardBase, { CardHeader } from './Card'
import { salesDonut } from '../data/mockData'

export default function SalesDonut() {
  return (
    <CardBase delay={0.15}>
      <CardHeader
        title="Sales"
        action={
          <button className="rounded-lg p-1.5 text-ink-500 transition hover:bg-ink-900/5">
            <MoreHorizontal size={18} />
          </button>
        }
      />
      <div className="relative mx-auto h-52 w-52">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={salesDonut.segments}
              dataKey="value"
              innerRadius="72%"
              outerRadius="100%"
              startAngle={90}
              endAngle={-270}
              paddingAngle={3}
              animationDuration={1000}
            >
              {salesDonut.segments.map((seg) => (
                <Cell key={seg.name} fill={seg.color} stroke="none" />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-ink-900">{salesDonut.total}</span>
          <span className="text-xs font-medium text-ink-500">Total</span>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {[salesDonut.currentWeek, salesDonut.lastWeek].map((row, i) => (
          <div key={row.label} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 font-medium text-ink-700">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: i === 0 ? '#5934db' : '#22c3d6' }}
              />
              {row.label}
            </span>
            <span className="font-semibold text-ink-900">{row.value}</span>
            <span
              className={`flex items-center gap-0.5 text-xs font-semibold ${
                row.deltaType === 'up' ? 'text-brand-600' : 'text-red-500'
              }`}
            >
              {row.deltaType === 'up' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
              {row.delta}
            </span>
          </div>
        ))}
      </div>
    </CardBase>
  )
}
