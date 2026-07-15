import { motion } from 'framer-motion'
import { Folder, FileText, Image, FileSpreadsheet, Upload, MoreVertical } from 'lucide-react'
import { fileFolders, recentFiles } from '../data/mockData'

const fileIcon = { pdf: FileText, image: Image, sheet: FileSpreadsheet, doc: FileText, figma: FileText }

export default function FileManager() {
  const used = 8.2
  const total = 15

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6 flex flex-wrap items-center justify-between gap-3"
      >
        <h1 className="text-2xl font-bold text-ink-900 sm:text-3xl">File Manager</h1>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700"
        >
          <Upload size={16} /> Upload
        </motion.button>
      </motion.div>

      <div className="mb-6 rounded-2xl bg-card p-5 shadow-card sm:p-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-semibold text-ink-900">Storage</span>
          <span className="text-ink-500">{used} GB of {total} GB used</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(used / total) * 100}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-brand-500 to-teal-400"
          />
        </div>
      </div>

      <h2 className="mb-3 text-base font-bold text-ink-900">Folders</h2>
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {fileFolders.map((f, i) => (
          <motion.div
            key={f.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ y: -4 }}
            className="cursor-pointer rounded-2xl bg-card p-5 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
          >
            <div className="mb-4 flex items-center justify-between">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-xl"
                style={{ backgroundColor: `${f.color}1a`, color: f.color }}
              >
                <Folder size={20} />
              </span>
              <button className="rounded-lg p-1 text-ink-400 transition hover:bg-surface hover:text-ink-700">
                <MoreVertical size={16} />
              </button>
            </div>
            <p className="text-sm font-semibold text-ink-900">{f.name}</p>
            <p className="mt-1 text-xs text-ink-500">{f.items} items · {f.size}</p>
          </motion.div>
        ))}
      </div>

      <h2 className="mb-3 text-base font-bold text-ink-900">Recent Files</h2>
      <div className="overflow-hidden rounded-2xl bg-card shadow-card">
        {recentFiles.map((rf, i) => {
          const Icon = fileIcon[rf.type] ?? FileText
          return (
            <motion.div
              key={rf.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between gap-3 border-b border-ink-900/5 p-4 transition-colors last:border-0 hover:bg-surface"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700">
                  <Icon size={16} />
                </span>
                <span className="truncate text-sm font-medium text-ink-900">{rf.name}</span>
              </div>
              <span className="shrink-0 text-xs text-ink-500">{rf.size}</span>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
