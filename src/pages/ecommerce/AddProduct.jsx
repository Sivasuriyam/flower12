import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, ImagePlus, Check } from 'lucide-react'
import { PageHeader, Button } from '../../components/ui'

const steps = ['Information', 'Images', 'Pricing', 'Inventory', 'Shipping']

export default function AddProduct() {
  const [step, setStep] = useState(0)

  return (
    <div>
      <Link to="/ecommerce/products" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 hover:text-brand-700">
        <ArrowLeft size={15} /> Back to Products
      </Link>
      <PageHeader title="Add New Product" subtitle="Fill in the details below to list a new product" />

      <div className="mb-6 flex flex-wrap items-center gap-2">
        {steps.map((s, i) => (
          <button
            key={s}
            onClick={() => setStep(i)}
            className="flex items-center gap-2 text-sm font-medium"
          >
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                i < step ? 'bg-brand-600 text-white' : i === step ? 'bg-brand-100 text-brand-700 ring-2 ring-brand-500' : 'bg-ink-900/5 text-ink-400'
              }`}
            >
              {i < step ? <Check size={13} /> : i + 1}
            </span>
            <span className={i === step ? 'text-ink-900' : 'text-ink-400'}>{s}</span>
            {i < steps.length - 1 && <span className="mx-1 h-px w-6 bg-ink-900/10 sm:w-10" />}
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-card p-6 shadow-card sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
          >
            {step === 0 && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Product name" placeholder="Minimal Desk Lamp" />
                <Field label="Category" placeholder="Home & Living" />
                <div className="sm:col-span-2">
                  <span className="mb-1.5 block text-xs font-semibold text-ink-700">Description</span>
                  <textarea
                    rows={4}
                    placeholder="Short description of the product..."
                    className="w-full rounded-xl border border-ink-900/10 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <span className="mb-3 block text-xs font-semibold text-ink-700">Product images</span>
                <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <img key={i} src={`https://picsum.photos/seed/prod${i}/200/200`} alt="" className="aspect-square w-full rounded-xl object-cover" />
                  ))}
                  <label className="flex aspect-square w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-ink-900/15 text-ink-400 transition hover:border-brand-400 hover:text-brand-600">
                    <ImagePlus size={20} />
                    <span className="text-xs font-medium">Upload</span>
                  </label>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Base price" placeholder="$49.00" />
                <Field label="Discount price" placeholder="$39.00" />
                <Field label="Tax rate" placeholder="8%" />
                <Field label="Currency" placeholder="USD" />
              </div>
            )}

            {step === 3 && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="SKU" placeholder="LMP-2024-001" />
                <Field label="Stock quantity" placeholder="124" />
                <Field label="Low stock alert" placeholder="10" />
                <Field label="Barcode (ISBN, UPC)" placeholder="0123456789" />
              </div>
            )}

            {step === 4 && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Weight (kg)" placeholder="1.2" />
                <Field label="Dimensions (cm)" placeholder="30 x 20 x 15" />
                <Field label="Shipping class" placeholder="Standard" />
                <Field label="Origin country" placeholder="United States" />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-between border-t border-ink-900/5 pt-6">
          <Button variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
            Back
          </Button>
          {step < steps.length - 1 ? (
            <Button variant="primary" onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}>
              Continue
            </Button>
          ) : (
            <Button variant="primary">Publish Product</Button>
          )}
        </div>
      </div>
    </div>
  )
}

function Field({ label, placeholder }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-ink-700">{label}</span>
      <input
        placeholder={placeholder}
        className="w-full rounded-xl border border-ink-900/10 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
      />
    </label>
  )
}
