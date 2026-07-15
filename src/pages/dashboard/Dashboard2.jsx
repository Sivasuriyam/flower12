import { motion } from 'framer-motion'
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { ArrowUp, ArrowDown, Minus, MoreHorizontal } from 'lucide-react'
import { PageHeader, DropdownPill } from '../../components/ui'

const stats = [
  { label: 'Total Visitors', value: '20.500', delta: '+4.85%', up: true },
  { label: 'Total Followers', value: '21.800', delta: '-5.25%', up: false },
  { label: 'Total Likes', value: '30.400', delta: '+3.55%', up: true },
  { label: 'Total Comments', value: '14.800', delta: '-10.30%', up: false },
]

const visits = [
  { day: 'Mon', value: 1800 }, { day: 'Tue', value: 1400 }, { day: 'Wed', value: 3100 },
  { day: 'Thu', value: 1600 }, { day: 'Fri', value: 2600 }, { day: 'Sat', value: 5800 }, { day: 'Sun', value: 9500 },
]

const followerSegments = [
  { name: 'Instagram', value: 42, color: '#5934db' },
  { name: 'Twitter', value: 22, color: '#f6c453' },
  { name: 'Facebook', value: 21, color: '#22c3d6' },
  { name: 'YouTube', value: 15, color: '#f06a6a' },
]

const newFollowers = [
  { name: 'Devon Williamson', role: 'Product Designer, Apple Inc', avatar: 'https://i.pravatar.cc/80?img=51' },
  { name: 'Debra Wilson', role: 'Project Manager, Facebook Inc', avatar: 'https://i.pravatar.cc/80?img=44' },
  { name: 'Judith Black', role: 'Business Analyst, Google Inc', avatar: 'https://i.pravatar.cc/80?img=36' },
  { name: 'Philip Henry', role: 'Web Developer, Google Inc', avatar: 'https://i.pravatar.cc/80?img=13' },
]

export default function Dashboard2() {
  return (
    <div>
      <PageHeader title="Overview" subtitle="Social performance" action={<DropdownPill label="Last 7 days" />} />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ y: -3 }}
            className="rounded-2xl bg-card p-5 shadow-card transition-shadow hover:shadow-card-hover"
          >
            <p className="text-sm font-medium text-ink-500">{s.label}</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-ink-900">{s.value}</span>
              <span className={`flex items-center gap-0.5 text-xs font-semibold ${s.up ? 'text-brand-600' : 'text-red-500'}`}>
                {s.up ? <ArrowUp size={12} /> : <ArrowDown size={12} />} {s.delta}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl bg-card p-6 shadow-card lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-lg font-bold text-ink-900">Visits</h3>
            <DropdownPill label="19 Aug – 25 Aug" />
          </div>
          <div className="mb-4 flex flex-wrap gap-3 text-xs font-medium text-ink-500">
            <span className="flex items-center gap-1.5 rounded-xl bg-surface px-3 py-2"><ArrowDown size={13} className="text-red-500" /> 1.400 Min</span>
            <span className="flex items-center gap-1.5 rounded-xl bg-surface px-3 py-2"><Minus size={13} /> 3.100 Avg</span>
            <span className="flex items-center gap-1.5 rounded-xl bg-surface px-3 py-2"><ArrowUp size={13} className="text-brand-600" /> 9.500 Max</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={visits} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="visitsFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5934db" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#5934db" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#a3aec0', fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }} />
                <Area type="monotone" dataKey="value" stroke="#5934db" strokeWidth={2.5} fill="url(#visitsFill)" animationDuration={1000} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl bg-card p-6 shadow-card">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-lg font-bold text-ink-900">Followers</h3>
            <button className="rounded-lg p-1.5 text-ink-500 hover:bg-ink-900/5"><MoreHorizontal size={18} /></button>
          </div>
          <div className="relative mx-auto h-44 w-44">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={followerSegments} dataKey="value" innerRadius="70%" outerRadius="100%" paddingAngle={3} startAngle={90} endAngle={-270}>
                  {followerSegments.map((s) => <Cell key={s.name} fill={s.color} stroke="none" />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-bold text-ink-900">21.800</span>
              <span className="text-xs text-ink-500">Total</span>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2 text-xs font-medium text-ink-600">
            {followerSegments.map((s) => (
              <span key={s.name} className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />{s.name}</span>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl bg-card p-6 shadow-card">
        <h3 className="mb-4 text-lg font-bold text-ink-900">New Followers</h3>
        <div className="flex flex-col divide-y divide-ink-900/5">
          {newFollowers.map((f) => (
            <div key={f.name} className="flex items-center justify-between gap-3 py-3">
              <div className="flex items-center gap-3">
                <img src={f.avatar} alt="" className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-ink-900">{f.name}</p>
                  <p className="text-xs text-ink-500">{f.role}</p>
                </div>
              </div>
              <button className="rounded-lg bg-brand-100 px-3.5 py-1.5 text-xs font-semibold text-brand-700 transition hover:bg-brand-200">Follow</button>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
