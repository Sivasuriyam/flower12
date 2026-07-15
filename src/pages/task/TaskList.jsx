import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Plus, LayoutGrid, List as ListIcon } from 'lucide-react'
import { taskListFlat } from '../../data/mockData'
import { Badge, PageHeader, Button } from '../../components/ui'

const priorityTone = { High: 'red', Medium: 'amber', Low: 'gray' }
const statusTone = { 'To Do': 'gray', 'In Progress': 'blue', 'In Review': 'amber', Done: 'brand' }

export default function TaskList() {
  const [checked, setChecked] = useState([])

  const toggle = (id) => setChecked((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))

  return (
    <div>
      <PageHeader
        title="Task List"
        subtitle={`${taskListFlat.length} tasks — Sprint 14`}
        action={
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-xl border border-ink-900/10 bg-card p-1">
              <Link to="/task/board" className="rounded-lg p-2 text-ink-400 transition hover:text-ink-700">
                <LayoutGrid size={16} />
              </Link>
              <span className="rounded-lg bg-brand-100 p-2 text-brand-700">
                <ListIcon size={16} />
              </span>
            </div>
            <Button variant="primary">
              <Plus size={16} /> Add Task
            </Button>
          </div>
        }
      />

      <div className="overflow-x-auto rounded-2xl bg-card shadow-card">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead>
            <tr className="text-xs font-semibold uppercase tracking-wide text-ink-400">
              <th className="px-4 pb-3 pt-4 w-8" />
              <th className="px-4 pb-3 pt-4">Task</th>
              <th className="px-4 pb-3 pt-4">Tag</th>
              <th className="px-4 pb-3 pt-4">Priority</th>
              <th className="px-4 pb-3 pt-4">Status</th>
              <th className="px-4 pb-3 pt-4">Due</th>
              <th className="px-4 pb-3 pt-4">Assignee</th>
            </tr>
          </thead>
          <tbody>
            {taskListFlat.map((t, i) => (
              <motion.tr
                key={t.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.04 }}
                className="border-t border-ink-900/5 transition hover:bg-surface"
              >
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={checked.includes(t.id)}
                    onChange={() => toggle(t.id)}
                    className="h-4 w-4 rounded border-ink-900/20 text-brand-600 focus:ring-brand-400"
                  />
                </td>
                <td className={`px-4 py-3 font-medium ${checked.includes(t.id) ? 'text-ink-400 line-through' : 'text-ink-900'}`}>
                  {t.title}
                </td>
                <td className="px-4 py-3 text-ink-500">{t.tag}</td>
                <td className="px-4 py-3">
                  <Badge tone={priorityTone[t.priority]}>{t.priority}</Badge>
                </td>
                <td className="px-4 py-3">
                  <Badge tone={statusTone[t.status]}>{t.status}</Badge>
                </td>
                <td className="px-4 py-3 text-ink-500">{t.due}</td>
                <td className="px-4 py-3">
                  <div className="flex -space-x-2">
                    {t.avatars.map((a) => (
                      <img key={a} src={a} alt="" className="h-7 w-7 rounded-full object-cover ring-2 ring-white" />
                    ))}
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
