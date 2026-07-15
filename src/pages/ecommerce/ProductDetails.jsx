import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Star, Minus, Plus, ShoppingCart, Heart } from 'lucide-react'
import { products } from '../../data/mockData'
import { Badge, Button } from '../../components/ui'

export default function ProductDetails() {
  const { id } = useParams()
  const product = products.find((p) => p.id === id) ?? products[0]
  const [qty, setQty] = useState(1)

  return (
    <div>
      <Link to="/ecommerce/products" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 hover:text-brand-700">
        <ArrowLeft size={15} /> Back to Products
      </Link>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="overflow-hidden rounded-2xl bg-card p-4 shadow-card"
        >
          <img src={product.image} alt={product.name} className="aspect-[4/3] w-full rounded-xl object-cover" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Badge tone="brand">{product.category}</Badge>
          <h1 className="mt-3 text-2xl font-bold text-ink-900 sm:text-3xl">{product.name}</h1>
          <div className="mt-2 flex items-center gap-2 text-sm text-ink-500">
            <span className="flex items-center gap-1 font-semibold text-amber-500">
              <Star size={14} fill="currentColor" /> {product.rating}
            </span>
            <span>·</span>
            <span>{product.stock} in stock</span>
          </div>
          <p className="mt-4 text-3xl font-extrabold text-ink-900">${product.price.toFixed(2)}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-500">
            Thoughtfully designed and built to last — finished with premium materials and backed
            by a 2-year warranty. Free returns within 30 days.
          </p>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 px-3 py-2">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="text-ink-500 hover:text-ink-900">
                <Minus size={16} />
              </button>
              <span className="w-6 text-center font-semibold text-ink-900">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="text-ink-500 hover:text-ink-900">
                <Plus size={16} />
              </button>
            </div>
            <Button variant="primary" className="flex-1">
              <ShoppingCart size={16} /> Add to Cart
            </Button>
            <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink-900/10 text-ink-500 transition hover:border-red-300 hover:text-red-500">
              <Heart size={18} />
            </button>
          </div>
        </motion.div>
      </div>

      <div className="mt-8">
        <h3 className="mb-4 text-lg font-bold text-ink-900">You may also like</h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.filter((p) => p.id !== product.id).slice(0, 4).map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -3 }}
            >
              <Link to={`/ecommerce/products/${p.id}`} className="block overflow-hidden rounded-2xl bg-card shadow-card transition-shadow hover:shadow-card-hover">
                <img src={p.image} alt={p.name} className="aspect-[4/3] w-full object-cover" />
                <div className="p-3">
                  <p className="truncate text-sm font-semibold text-ink-900">{p.name}</p>
                  <p className="mt-1 text-sm font-bold text-brand-700">${p.price.toFixed(2)}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
