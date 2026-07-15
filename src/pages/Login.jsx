import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  return (
    <div>
      <div className="mb-8 flex items-center gap-2">
        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-amber-400 via-brand-400 to-teal-500" />
        <span className="text-lg font-extrabold tracking-wide text-ink-900">FLOWER</span>
      </div>

      <h1 className="text-2xl font-bold text-ink-900">Welcome back 👋</h1>
      <p className="mt-2 text-sm text-ink-500">Sign in to continue to your dashboard.</p>

      <form className="mt-8 flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); navigate('/dashboard') }}>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-ink-700">Email</span>
          <div className="flex items-center gap-2 rounded-xl border border-ink-900/10 px-3.5 py-2.5 transition focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
            <Mail size={16} className="text-ink-400" />
            <input type="email" placeholder="you@example.com" className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400" />
          </div>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-ink-700">Password</span>
          <div className="flex items-center gap-2 rounded-xl border border-ink-900/10 px-3.5 py-2.5 transition focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
            <Lock size={16} className="text-ink-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400"
            />
            <button type="button" onClick={() => setShowPassword((v) => !v)} className="text-ink-400 transition hover:text-ink-700">
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </label>

        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-ink-600">
            <input type="checkbox" className="h-4 w-4 rounded border-ink-900/20 text-brand-600 focus:ring-brand-400" />
            Remember me
          </label>
          <Link to="/forgot-password" className="font-semibold text-brand-700 transition hover:text-brand-800">
            Forgot password?
          </Link>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="mt-2 w-full rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700"
        >
          Sign In
        </motion.button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-500">
        Don't have an account?{' '}
        <Link to="/register" className="font-semibold text-brand-700 transition hover:text-brand-800">
          Sign up
        </Link>
      </p>
    </div>
  )
}
