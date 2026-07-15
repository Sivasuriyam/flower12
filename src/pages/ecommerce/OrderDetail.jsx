import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Truck, Download } from 'lucide-react'
import { ordersList, products } from '../../data/mockData'
import { Badge, Tabs, Button } from '../../components/ui'

const statusTone = { Delivered: 'brand', Processing: 'amber', Shipped: 'blue', Cancelled: 'red' }

export default function OrderDetail() {
  const { id } = useParams()
  const order = ordersList.find((o) => o.id.replace('#', '') === id) ?? ordersList[0]
  const [tab, setTab] = useState('details')
  const lineItems = products.slice(0, order.items)

  return (
    <div>
      <Link to="/ecommerce/orders" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 hover:text-brand-700">
        <ArrowLeft size={15} /> Back to Orders
      </Link>

      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 flex flex-wrap items-center justify-between gap-3"
      >
        <div>
          <h1 className="flex items-center gap-3 text-2xl font-bold text-ink-900 sm:text-3xl">
            Order {order.id}
            <Badge tone={statusTone[order.status]}>{order.status}</Badge>
          </h1>
          <p className="mt-1 text-sm text-ink-500">Placed on {order.date}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download size={15} /> Invoice
          </Button>
          <Button variant="primary">
            <Truck size={15} /> Update Status
          </Button>
        </div>
      </motion.div>

      <Tabs
        tabs={[
          { label: 'Order Details', value: 'details' },
          { label: 'Products', value: 'products' },
          { label: 'Invoice', value: 'invoice' },
        ]}
        active={tab}
        onChange={setTab}
      />

      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {tab === 'details' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl bg-card p-6 shadow-card">
              <h3 className="mb-4 text-lg font-bold text-ink-900">Shipping Information</h3>
              <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                <div><p className="text-ink-500">Full name</p><p className="font-medium text-ink-900">{order.customer}</p></div>
                <div><p className="text-ink-500">Payment method</p><p className="font-medium text-ink-900">{order.payment}</p></div>
                <div><p className="text-ink-500">Address</p><p className="font-medium text-ink-900">221B Baker Street, New York, NY</p></div>
                <div><p className="text-ink-500">Phone</p><p className="font-medium text-ink-900">+1 234 567 8900</p></div>
              </div>
            </motion.div>
          )}
          {tab === 'products' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl bg-card p-6 shadow-card">
              <h3 className="mb-4 text-lg font-bold text-ink-900">Products ({lineItems.length})</h3>
              <div className="flex flex-col divide-y divide-ink-900/5">
                {lineItems.map((p) => (
                  <div key={p.id} className="flex items-center gap-3 py-3">
                    <img src={p.image} alt="" className="h-14 w-14 rounded-xl object-cover" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-ink-900">{p.name}</p>
                      <p className="text-xs text-ink-500">{p.category}</p>
                    </div>
                    <p className="text-sm font-semibold text-ink-900">${p.price.toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
          {tab === 'invoice' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl bg-card p-6 shadow-card">
              <h3 className="mb-4 text-lg font-bold text-ink-900">Invoice Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-ink-500">Subtotal</span><span className="font-medium text-ink-900">{order.amount}</span></div>
                <div className="flex justify-between"><span className="text-ink-500">Shipping</span><span className="font-medium text-ink-900">$12.00</span></div>
                <div className="flex justify-between"><span className="text-ink-500">Tax</span><span className="font-medium text-ink-900">$8.40</span></div>
                <div className="mt-2 flex justify-between border-t border-ink-900/10 pt-2 text-base font-bold text-ink-900">
                  <span>Total</span><span>{order.amount}</span>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <div className="rounded-2xl bg-card p-6 shadow-card">
          <h3 className="mb-4 text-lg font-bold text-ink-900">Timeline</h3>
          <ol className="space-y-4 border-l-2 border-brand-100 pl-4 text-sm">
            <li><p className="font-semibold text-ink-900">Order placed</p><p className="text-xs text-ink-500">{order.date}</p></li>
            <li><p className="font-semibold text-ink-900">Payment confirmed</p><p className="text-xs text-ink-500">{order.date}</p></li>
            <li><p className="font-semibold text-ink-900">Packed & ready</p><p className="text-xs text-ink-500">Next day</p></li>
            <li className="text-ink-400"><p className="font-semibold">Out for delivery</p><p className="text-xs">Pending</p></li>
          </ol>
        </div>
      </div>
    </div>
  )
}
