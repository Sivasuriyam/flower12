import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Lock, Eye, EyeOff } from 'lucide-react'
import { currentUser } from '../data/mockData'

export default function LockScreen() {
  const [show, setShow] = useState(false)

  return (
    <div className="text-center">
      <motion.img
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        src={currentUser.avatar}
        alt={currentUser.name}
        className="mx-auto mb-4 h-20 w-20 rounded-full object-cover ring-4 ring-brand-100"
      />
      <h1 className="text-xl font-bold text-ink-900">Welcome back, {currentUser.name}</h1>
      <p className="mt-1 text-sm text-ink-500">Enter your password to unlock the screen.</p>

      <form className="mt-8 flex flex-col gap-4 text-left" onSubmit={(e) => e.preventDefault()}>
        <label className="block">
          <div className="flex items-center gap-2 rounded-xl border border-ink-900/10 px-3.5 py-2.5 transition focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
            <Lock size={16} className="text-ink-400" />
            <input
              type={show ? 'text' : 'password'}
              placeholder="Enter password"
              className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400"
            />
            <button type="button" onClick={() => setShow((s) => !s)} className="text-ink-400 hover:text-ink-700">
              {show ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </label>

        <Link to="/dashboard">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            className="w-full rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700"
          >
            Unlock
          </motion.button>
        </Link>
      </form>

      <p className="mt-6 text-sm text-ink-500">
        Not you?{' '}
        <Link to="/login" className="font-semibold text-brand-700 hover:underline">
          Sign in with a different account
        </Link>
      </p>
    </div>
  )
}
