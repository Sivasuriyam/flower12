import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Search, SlidersHorizontal, MoreVertical, X } from 'lucide-react'
import { ordersList } from '../../data/mockData'
import { Badge, Tabs, PageHeader, Modal, Button, ExportMenu } from '../../components/ui'
import { runExport } from '../../utils/exportData'

const statusTone = { Delivered: 'brand', Processing: 'amber', Shipped: 'blue', Cancelled: 'red' }
const defaultFilters = { payment: 'all', minAmount: '', maxAmount: '' }

export default function Orders() {
  const [tab, setTab] = useState('all')
  const [query, setQuery] = useState('')
  const [filterOpen, setFilterOpen] = useState(false)
  const [filters, setFilters] = useState(defaultFilters)
  const [draftFilters, setDraftFilters] = useState(defaultFilters)

  const activeFilterCount =
    (filters.payment !== 'all' ? 1 : 0) + (filters.minAmount !== '' ? 1 : 0) + (filters.maxAmount !== '' ? 1 : 0)

  const filtered = useMemo(() => {
    return ordersList.filter((o) => {
      if (tab !== 'all' && o.status.toLowerCase() !== tab) return false
      if (query && !o.id.toLowerCase().includes(query.toLowerCase()) && !o.customer.toLowerCase().includes(query.toLowerCase())) return false
      const amount = Number(o.amount.replace(/[^0-9.]/g, ''))
      if (filters.payment !== 'all' && o.payment !== filters.payment) return false
      if (filters.minAmount !== '' && amount < Number(filters.minAmount)) return false
      if (filters.maxAmount !== '' && amount > Number(filters.maxAmount)) return false
      return true
    })
  }, [tab, query, filters])

  function openFilters() {
    setDraftFilters(filters)
    setFilterOpen(true)
  }
  function applyFilters(e) {
    e.preventDefault()
    setFilters(draftFilters)
    setFilterOpen(false)
  }
  function resetFilters() {
    setDraftFilters(defaultFilters)
    setFilters(defaultFilters)
    setFilterOpen(false)
  }
  function handleExport(kind) {
    runExport(kind, {
      filename: 'orders',
      title: 'Orders',
      rows: filtered,
      columns: [
        { label: 'Order No.', value: 'id' },
        { label: 'Customer', value: 'customer' },
        { label: 'Items', value: 'items' },
        { label: 'Amount', value: 'amount' },
        { label: 'Payment', value: 'payment' },
        { label: 'Status', value: 'status' },
        { label: 'Date', value: 'date' },
      ],
    })
  }

  return (
    <div>
      <PageHeader
        title="Orders"
        subtitle={`${filtered.length} of ${ordersList.length} orders`}
        action={
          <div className="flex w-full items-center gap-2 sm:w-auto">
            <ExportMenu onExport={handleExport} />
            <button
              onClick={openFilters}
              className="relative flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-ink-900/10 bg-card px-4 py-2.5 text-sm font-medium text-ink-700 transition hover:border-brand-400 hover:text-brand-700 sm:flex-none"
            >
              <SlidersHorizontal size={15} /> Filter
              {activeFilterCount > 0 && (
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        }
      />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="-mx-1 overflow-x-auto px-1 sm:overflow-visible">
          <Tabs
            tabs={[
              { label: 'All', value: 'all' },
              { label: 'Delivered', value: 'delivered' },
              { label: 'Processing', value: 'processing' },
              { label: 'Shipped', value: 'shipped' },
              { label: 'Cancelled', value: 'cancelled' },
            ]}
            active={tab}
            onChange={setTab}
          />
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-ink-900/10 bg-card px-3 py-2.5 text-sm text-ink-500">
          <Search size={15} className="shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search order no. or customer"
            className="w-full min-w-0 bg-transparent outline-none placeholder:text-ink-400 sm:w-40"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink-900/10 py-16 text-center">
          <p className="text-base font-semibold text-ink-900">No orders match your filters</p>
          <p className="mt-1 text-sm text-ink-500">Try adjusting your search, tab, or filter settings.</p>
          <Button variant="outline" className="mt-5" onClick={resetFilters}>Clear filters</Button>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-x-auto rounded-2xl bg-card p-2 shadow-card sm:p-4"
        >
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="text-xs font-semibold uppercase tracking-wide text-ink-400">
                <th className="px-3 pb-3 pt-2">Customer</th>
                <th className="px-3 pb-3 pt-2">Order No.</th>
                <th className="px-3 pb-3 pt-2">Items</th>
                <th className="px-3 pb-3 pt-2">Amount</th>
                <th className="px-3 pb-3 pt-2">Payment</th>
                <th className="px-3 pb-3 pt-2">Status</th>
                <th className="px-3 pb-3 pt-2">Date</th>
                <th className="px-3 pb-3 pt-2" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((o, i) => (
                <motion.tr
                  key={o.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className="group border-t border-ink-900/5 transition hover:bg-surface"
                >
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      <img src={o.avatar} alt="" className="h-9 w-9 rounded-full object-cover" />
                      <span className="font-medium text-ink-900">{o.customer}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <Link to={`/ecommerce/orders/${o.id.replace('#', '')}`} className="font-medium text-brand-700 hover:underline">
                      {o.id}
                    </Link>
                  </td>
                  <td className="px-3 py-3 text-ink-500">{o.items}</td>
                  <td className="px-3 py-3 font-semibold text-ink-900">{o.amount}</td>
                  <td className="px-3 py-3 text-ink-500">{o.payment}</td>
                  <td className="px-3 py-3">
                    <Badge tone={statusTone[o.status]}>{o.status}</Badge>
                  </td>
                  <td className="px-3 py-3 text-ink-500">{o.date}</td>
                  <td className="px-3 py-3 text-right">
                    <button className="rounded-lg p-1.5 text-ink-400 opacity-0 transition group-hover:opacity-100 hover:bg-card hover:text-ink-700">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}

      <Modal open={filterOpen} onClose={() => setFilterOpen(false)} title="Filter Orders" width="max-w-md">
        <form onSubmit={applyFilters} className="flex flex-col gap-5">
          <div>
            <span className="mb-2 block text-xs font-semibold text-ink-700">Payment method</span>
            <div className="flex flex-wrap gap-2">
              {['all', 'Credit Card', 'PayPal'].map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setDraftFilters((f) => ({ ...f, payment: p }))}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    draftFilters.payment === p ? 'bg-brand-600 text-white' : 'bg-surface text-ink-600 hover:bg-ink-900/5'
                  }`}
                >
                  {p === 'all' ? 'All' : p}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="mb-2 block text-xs font-semibold text-ink-700">Order amount</span>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min="0"
                placeholder="Min"
                value={draftFilters.minAmount}
                onChange={(e) => setDraftFilters((f) => ({ ...f, minAmount: e.target.value }))}
                className="w-full rounded-xl border border-ink-900/10 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
              <span className="text-ink-400">–</span>
              <input
                type="number"
                min="0"
                placeholder="Max"
                value={draftFilters.maxAmount}
                onChange={(e) => setDraftFilters((f) => ({ ...f, maxAmount: e.target.value }))}
                className="w-full rounded-xl border border-ink-900/10 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between gap-2 border-t border-ink-900/5 pt-4">
            <button
              type="button"
              onClick={resetFilters}
              className="flex items-center gap-1 text-xs font-semibold text-ink-500 transition hover:text-red-500"
            >
              <X size={13} /> Clear all
            </button>
            <div className="flex gap-2">
              <Button type="button" variant="ghost" onClick={() => setFilterOpen(false)}>Cancel</Button>
              <Button type="submit" variant="primary">Apply Filters</Button>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  )
}
