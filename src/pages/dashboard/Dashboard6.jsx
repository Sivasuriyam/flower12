import { motion } from 'framer-motion'
import { FunnelChart, Funnel, LabelList, ResponsiveContainer, Tooltip } from 'recharts'
import { ArrowUp, ArrowDown, Users, Target, Handshake } from 'lucide-react'
import { PageHeader, DropdownPill, Badge } from '../../components/ui'

const stats = [
  { label: 'Total Leads', value: '1,240', delta: '+8.2%', up: true, icon: Users },
  { label: 'Qualified', value: '486', delta: '+3.1%', up: true, icon: Target },
  { label: 'Deals Won', value: '92', delta: '-1.4%', up: false, icon: Handshake },
]

const funnel = [
  { name: 'Leads', value: 1240, fill: '#5934db' },
  { name: 'Contacted', value: 860, fill: '#26b3a3' },
  { name: 'Qualified', value: 486, fill: '#22c3d6' },
  { name: 'Proposal', value: 210, fill: '#8fe0d3' },
  { name: 'Won', value: 92, fill: '#c8f0e6' },
]

const deals = [
  { name: 'Acme Corp — Platform license', value: '$24,000', stage: 'Proposal', owner: 'Regina Cooper' },
  { name: 'Nimbus Inc — Annual renewal', value: '$18,500', stage: 'Qualified', owner: 'Judith Black' },
  { name: 'Vertex Labs — Onboarding', value: '$9,200', stage: 'Won', owner: 'Dustin Williamson' },
  { name: 'Solace Co — Pilot program', value: '$6,750', stage: 'Contacted', owner: 'Calvin Flores' },
]

const stageTone = { Won: 'brand', Proposal: 'amber', Qualified: 'blue', Contacted: 'gray' }

export default function Dashboard6() {
  return (
    <div>
      <PageHeader title="Overview" subtitle="Sales pipeline" action={<DropdownPill label="This quarter" />} />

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
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-700"><s.icon size={20} /></span>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl bg-card p-6 shadow-card">
          <h3 className="mb-4 text-lg font-bold text-ink-900">Pipeline Funnel</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <FunnelChart>
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }} />
                <Funnel dataKey="value" data={funnel} isAnimationActive animationDuration={900}>
                  <LabelList position="right" dataKey="name" fill="#42506a" stroke="none" fontSize={12} />
                </Funnel>
              </FunnelChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl bg-card p-6 shadow-card lg:col-span-2">
          <h3 className="mb-4 text-lg font-bold text-ink-900">Active Deals</h3>
          <div className="flex flex-col divide-y divide-ink-900/5">
            {deals.map((d) => (
              <div key={d.name} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div>
                  <p className="text-sm font-semibold text-ink-900">{d.name}</p>
                  <p className="text-xs text-ink-500">Owner: {d.owner}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge tone={stageTone[d.stage]}>{d.stage}</Badge>
                  <span className="text-sm font-bold text-ink-900">{d.value}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
