import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react'

export default function ForgotPassword() {
  const [sent, setSent] = useState(false)

  return (
    <div>
      <div className="mb-8 flex items-center gap-2">
        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-amber-400 via-brand-400 to-teal-500" />
        <span className="text-lg font-extrabold tracking-wide text-ink-900">FLOWER</span>
      </div>

      <AnimatePresence mode="wait">
        {!sent ? (
          <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <h1 className="text-2xl font-bold text-ink-900">Reset your password</h1>
            <p className="mt-2 text-sm text-ink-500">
              Enter the email associated with your account and we'll send a link to reset your password.
            </p>

            <form
              className="mt-8 flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
            >
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-ink-700">Email</span>
                <div className="flex items-center gap-2 rounded-xl border border-ink-900/10 px-3.5 py-2.5 transition focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
                  <Mail size={16} className="text-ink-400" />
                  <input type="email" placeholder="you@example.com" className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400" />
                </div>
              </label>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="mt-2 w-full rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700"
              >
                Send Reset Link
              </motion.button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-brand-700"
            >
              <CheckCircle2 size={30} />
            </motion.div>
            <h1 className="text-xl font-bold text-ink-900">Check your inbox</h1>
            <p className="mt-2 text-sm text-ink-500">We've sent a password reset link to your email.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <Link to="/login" className="mt-8 flex items-center justify-center gap-1.5 text-sm font-semibold text-ink-600 transition hover:text-brand-700">
        <ArrowLeft size={15} /> Back to Sign In
      </Link>
    </div>
  )
}
