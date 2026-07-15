import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, Mail, Lock } from 'lucide-react'

export default function Register() {
  const navigate = useNavigate()
  return (
    <div>
      <div className="mb-8 flex items-center gap-2">
        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-amber-400 via-brand-400 to-teal-500" />
        <span className="text-lg font-extrabold tracking-wide text-ink-900">FLOWER</span>
      </div>

      <h1 className="text-2xl font-bold text-ink-900">Create your account</h1>
      <p className="mt-2 text-sm text-ink-500">Start managing your work in one place.</p>

      <form className="mt-8 flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); navigate('/dashboard') }}>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-ink-700">Full name</span>
          <div className="flex items-center gap-2 rounded-xl border border-ink-900/10 px-3.5 py-2.5 transition focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
            <User size={16} className="text-ink-400" />
            <input type="text" placeholder="Jane Cooper" className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400" />
          </div>
        </label>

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
            <input type="password" placeholder="Create a password" className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400" />
          </div>
        </label>

        <label className="mt-1 flex items-start gap-2 text-xs text-ink-600">
          <input type="checkbox" className="mt-0.5 h-4 w-4 rounded border-ink-900/20 text-brand-600 focus:ring-brand-400" />
          I agree to the Terms of Service and Privacy Policy
        </label>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="mt-2 w-full rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700"
        >
          Create Account
        </motion.button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-500">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-brand-700 transition hover:text-brand-800">
          Sign in
        </Link>
      </p>
    </div>
  )
}
