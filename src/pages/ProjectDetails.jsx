import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, CheckCircle2, Circle } from 'lucide-react'
import { projectsList, taskListFlat } from '../data/mockData'
import { Badge, AvatarStack } from '../components/ui'

export default function ProjectDetails() {
  const { id } = useParams()
  const project = projectsList.find((p) => p.id === id) ?? projectsList[0]

  return (
    <div>
      <Link to="/projects" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 hover:text-brand-700">
        <ArrowLeft size={15} /> Back to Projects
      </Link>

      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 flex flex-wrap items-center justify-between gap-3"
      >
        <div>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl text-lg font-bold text-white" style={{ backgroundColor: project.color }}>
            {project.name[0]}
          </span>
          <h1 className="mt-3 text-2xl font-bold text-ink-900 sm:text-3xl">{project.name}</h1>
          <p className="mt-1 flex items-center gap-2 text-sm text-ink-500">
            <Badge tone="gray">{project.tag}</Badge>
            <span className="flex items-center gap-1"><Calendar size={13} /> Due {project.due}</span>
          </p>
        </div>
        <AvatarStack people={project.team.map((n) => `https://i.pravatar.cc/64?img=${n}`)} size={36} />
      </motion.div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-2xl bg-card p-6 shadow-card lg:col-span-2">
          <h3 className="mb-4 text-lg font-bold text-ink-900">Progress</h3>
          <div className="mb-1 flex items-center justify-between text-sm">
            <span className="text-ink-500">Overall completion</span>
            <span className="font-semibold text-ink-900">{project.progress}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-ink-900/5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${project.progress}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-full rounded-full"
              style={{ backgroundColor: project.color }}
            />
          </div>

          <h3 className="mb-3 mt-8 text-lg font-bold text-ink-900">Tasks</h3>
          <div className="flex flex-col divide-y divide-ink-900/5">
            {taskListFlat.slice(0, 5).map((t) => (
              <div key={t.id} className="flex items-center gap-3 py-3">
                {t.status === 'Done' ? (
                  <CheckCircle2 size={18} className="shrink-0 text-brand-600" />
                ) : (
                  <Circle size={18} className="shrink-0 text-ink-300" />
                )}
                <p className={`flex-1 text-sm ${t.status === 'Done' ? 'text-ink-400 line-through' : 'font-medium text-ink-900'}`}>{t.title}</p>
                <span className="text-xs text-ink-500">{t.due}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-card p-6 shadow-card">
          <h3 className="mb-4 text-lg font-bold text-ink-900">Details</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-ink-500">Status</span><Badge tone="brand">Active</Badge></div>
            <div className="flex justify-between"><span className="text-ink-500">Team size</span><span className="font-medium text-ink-900">{project.team.length} members</span></div>
            <div className="flex justify-between"><span className="text-ink-500">Due date</span><span className="font-medium text-ink-900">{project.due}</span></div>
            <div className="flex justify-between"><span className="text-ink-500">Category</span><span className="font-medium text-ink-900">{project.tag}</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}
