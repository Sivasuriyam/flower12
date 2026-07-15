import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Plus, MessageSquare, Paperclip, MoreHorizontal, LayoutGrid, List as ListIcon } from 'lucide-react'
import { taskColumns } from '../data/mockData'

function TaskCard({ task, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35 }}
      whileHover={{ y: -3 }}
      className="cursor-pointer rounded-2xl bg-card p-4 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
    >
      <div className="mb-3 flex items-center justify-between">
        <span
          className="rounded-full px-2.5 py-1 text-[11px] font-semibold text-ink-900"
          style={{ backgroundColor: task.tagColor }}
        >
          {task.tag}
        </span>
        <button className="rounded-lg p-1 text-ink-400 transition hover:bg-ink-900/5 hover:text-ink-700">
          <MoreHorizontal size={16} />
        </button>
      </div>
      <p className="mb-4 text-sm font-semibold leading-snug text-ink-900">{task.title}</p>
      <div className="flex items-center justify-between">
        <div className="flex -space-x-2">
          {task.avatars.map((a) => (
            <img
              key={a}
              src={`https://i.pravatar.cc/64?img=${a}`}
              alt=""
              className="h-7 w-7 rounded-full object-cover ring-2 ring-white"
            />
          ))}
        </div>
        <div className="flex items-center gap-3 text-xs font-medium text-ink-500">
          <span className="flex items-center gap-1">
            <MessageSquare size={13} /> {task.comments}
          </span>
          <span className="flex items-center gap-1">
            <Paperclip size={13} /> {task.files}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export default function TaskBoard() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6 flex flex-wrap items-center justify-between gap-3"
      >
        <div>
          <h1 className="text-2xl font-bold text-ink-900 sm:text-3xl">Task Board</h1>
          <p className="mt-1 text-sm text-ink-500">Product launch — Sprint 14</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-xl border border-ink-900/10 bg-card p-1">
            <span className="rounded-lg bg-brand-100 p-2 text-brand-700">
              <LayoutGrid size={16} />
            </span>
            <Link to="/task/list" className="rounded-lg p-2 text-ink-400 transition hover:text-ink-700">
              <ListIcon size={16} />
            </Link>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700"
          >
            <Plus size={16} /> Add Task
          </motion.button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {taskColumns.map((col, ci) => (
          <motion.div
            key={col.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: ci * 0.08, duration: 0.4 }}
            className="flex flex-col rounded-2xl bg-ink-900/[0.03] p-3"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="flex items-center gap-2 text-sm font-semibold text-ink-900">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: col.color }} />
                {col.title}
                <span className="rounded-full bg-card px-2 py-0.5 text-xs font-semibold text-ink-500">
                  {col.tasks.length}
                </span>
              </span>
              <button className="rounded-lg p-1 text-ink-400 transition hover:bg-card hover:text-ink-700">
                <Plus size={16} />
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {col.tasks.map((task, ti) => (
                <TaskCard key={task.id} task={task} index={ti} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
