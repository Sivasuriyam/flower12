import { motion } from 'framer-motion'
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from 'recharts'
import { Flame, Footprints, Moon } from 'lucide-react'
import { PageHeader, DropdownPill } from '../../components/ui'

const rings = [
  { name: 'Move', value: 82, fill: '#f06a6a' },
  { name: 'Exercise', value: 64, fill: '#22c3d6' },
  { name: 'Stand', value: 90, fill: '#818cf8' },
]

const stats = [
  { label: 'Calories', value: '1,840', unit: 'kcal', icon: Flame },
  { label: 'Steps', value: '9,240', unit: 'steps', icon: Footprints },
  { label: 'Sleep', value: '7h 20m', unit: 'last night', icon: Moon },
]

const weeklyActivity = [
  { day: 'Mon', min: 42 }, { day: 'Tue', min: 58 }, { day: 'Wed', min: 30 },
  { day: 'Thu', min: 64 }, { day: 'Fri', min: 48 }, { day: 'Sat', min: 76 }, { day: 'Sun', min: 25 },
]

export default function Dashboard5() {
  return (
    <div>
      <PageHeader title="Overview" subtitle="Today's activity" action={<DropdownPill label="Today" />} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center rounded-2xl bg-card p-6 shadow-card">
          <h3 className="mb-2 self-start text-lg font-bold text-ink-900">Activity Rings</h3>
          <div className="relative h-52 w-52">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart innerRadius="35%" outerRadius="100%" data={rings} startAngle={90} endAngle={-270}>
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <RadialBar dataKey="value" background={{ fill: '#f4f6f8' }} cornerRadius={12} />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex gap-4 text-xs font-medium text-ink-600">
            {rings.map((r) => (
              <span key={r.name} className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: r.fill }} />{r.name} {r.value}%</span>
            ))}
          </div>
        </motion.div>

        <div className="flex flex-col gap-4 lg:col-span-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -3 }}
                className="rounded-2xl bg-card p-5 shadow-card transition-shadow hover:shadow-card-hover"
              >
                <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-700"><s.icon size={18} /></span>
                <p className="text-xl font-bold text-ink-900">{s.value}</p>
                <p className="text-xs text-ink-500">{s.label} · {s.unit}</p>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex-1 rounded-2xl bg-card p-6 shadow-card">
            <h3 className="mb-4 text-lg font-bold text-ink-900">Weekly Active Minutes</h3>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyActivity} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="fitFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22c3d6" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#22c3d6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#a3aec0', fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }} />
                  <Area type="monotone" dataKey="min" stroke="#26b3a3" strokeWidth={2.5} fill="url(#fitFill)" animationDuration={1000} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
