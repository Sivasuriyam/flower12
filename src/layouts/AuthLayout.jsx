import { motion } from 'framer-motion'
import { Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen bg-card">
      {/* Illustration panel — hidden on small screens */}
      <div className="relative hidden w-1/2 items-center justify-center overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-teal-500 lg:flex">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative z-10 px-12 text-center text-white"
        >
          <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/15 backdrop-blur">
            <div className="h-8 w-8 rounded-full bg-white" />
          </div>
          <h2 className="text-3xl font-bold leading-snug">
            Manage your work,
            <br /> all in one place
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-sm text-white/80">
            Track sales, tasks, projects, and conversations without switching
            between a dozen tools.
          </p>
        </motion.div>

        {/* ambient shapes */}
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-10 top-16 h-40 w-40 rounded-[2rem] bg-white/10"
        />
        <motion.div
          animate={{ y: [0, 16, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-10 right-0 h-56 w-56 rounded-full bg-white/10"
        />
        <motion.div
          animate={{ rotate: [0, 8, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-24 left-20 h-24 w-24 rounded-3xl bg-white/10"
        />
      </div>

      {/* Form panel */}
      <div className="flex w-full items-center justify-center px-6 py-12 sm:px-10 lg:w-1/2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="w-full max-w-sm"
        >
          <Outlet />
        </motion.div>
      </div>
    </div>
  )
}
