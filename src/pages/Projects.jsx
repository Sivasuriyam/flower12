import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Plus, Calendar } from 'lucide-react'
import { projectsList } from '../data/mockData'

export default function Projects() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6 flex flex-wrap items-center justify-between gap-3"
      >
        <div>
          <h1 className="text-2xl font-bold text-ink-900 sm:text-3xl">Projects</h1>
          <p className="mt-1 text-sm text-ink-500">{projectsList.length} active projects</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700"
        >
          <Plus size={16} /> New Project
        </motion.button>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {projectsList.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07, duration: 0.4 }}
            whileHover={{ y: -4 }}
            className="rounded-2xl bg-card p-5 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
          >
            <Link to={`/projects/${p.id}`} className="block">
            <div className="mb-4 flex items-start justify-between">
              <span
                className="rounded-full px-2.5 py-1 text-[11px] font-semibold text-white"
                style={{ backgroundColor: p.color }}
              >
                {p.tag}
              </span>
              <span className="flex items-center gap-1 text-xs font-medium text-ink-500">
                <Calendar size={13} /> {p.due}
              </span>
            </div>
            <h3 className="mb-4 text-base font-bold text-ink-900">{p.name}</h3>

            <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-ink-500">
              <span>Progress</span>
              <span className="text-ink-900">{p.progress}%</span>
            </div>
            <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-surface">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${p.progress}%` }}
                transition={{ duration: 0.9, delay: 0.2 + i * 0.05, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{ backgroundColor: p.color }}
              />
            </div>

            <div className="flex -space-x-2">
              {p.team.map((a) => (
                <img
                  key={a}
                  src={`https://i.pravatar.cc/64?img=${a}`}
                  alt=""
                  className="h-8 w-8 rounded-full object-cover ring-2 ring-white"
                />
              ))}
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-surface text-[11px] font-semibold text-ink-500 ring-2 ring-white">
                +{Math.max(p.team.length - 3, 0) + 3}
              </span>
            </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
