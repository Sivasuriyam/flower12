import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { ArrowUp, ArrowDown } from 'lucide-react'
import CardBase, { CardHeader } from './Card'
import { analyticsData } from '../data/mockData'

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null
  return (
    <div className="rounded-xl bg-ink-900 px-4 py-2.5 text-white shadow-card-hover">
      <p className="text-sm font-semibold">${payload[0].value}.000</p>
      <p className="mt-0.5 text-[11px] text-white/70">22 August, 2019</p>
    </div>
  )
}

export default function AnalyticsChart() {
  return (
    <CardBase delay={0.1}>
      <CardHeader
        title="Analytics"
        action={
          <button className="flex items-center gap-2 rounded-full border border-ink-900/10 bg-card px-3 py-1.5 text-xs font-medium text-ink-700 transition hover:border-brand-400 hover:text-brand-700">
            19 Aug – 25 Aug
          </button>
        }
      />
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <span className="flex items-center gap-2 rounded-xl bg-brand-100 px-3 py-2 text-sm font-semibold text-brand-700">
          <ArrowUp size={14} /> $5.850
        </span>
        <span className="flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-500">
          <ArrowDown size={14} /> $1.750
        </span>
      </div>
      <div className="h-64 w-full sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={analyticsData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="analyticsFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5934db" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#5934db" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="#eef1f4" />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#a3aec0', fontSize: 12 }}
            />
            <YAxis hide />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#5934db', strokeDasharray: '4 4' }} />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#5934db"
              strokeWidth={2.5}
              fill="url(#analyticsFill)"
              dot={{ r: 4, fill: '#fff', stroke: '#5934db', strokeWidth: 2 }}
              activeDot={{ r: 6 }}
              animationDuration={1100}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </CardBase>
  )
}
