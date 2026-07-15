import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, ShoppingBag, MoreVertical, Search, SlidersHorizontal, X } from 'lucide-react'
import { customersList } from '../../data/mockData'
import { PageHeader, Button, Modal, ExportMenu } from '../../components/ui'
import { runExport } from '../../utils/exportData'

const defaultFilters = { minOrders: '', minSpent: '' }

export default function Customers() {
  const [query, setQuery] = useState('')
  const [filterOpen, setFilterOpen] = useState(false)
  const [filters, setFilters] = useState(defaultFilters)
  const [draftFilters, setDraftFilters] = useState(defaultFilters)

  const activeFilterCount = (filters.minOrders !== '' ? 1 : 0) + (filters.minSpent !== '' ? 1 : 0)

  const filtered = useMemo(() => {
    return customersList.filter((c) => {
      if (query && !c.name.toLowerCase().includes(query.toLowerCase()) && !c.email.toLowerCase().includes(query.toLowerCase())) return false
      const spent = Number(c.spent.replace(/[^0-9.]/g, ''))
      if (filters.minOrders !== '' && c.orders < Number(filters.minOrders)) return false
      if (filters.minSpent !== '' && spent < Number(filters.minSpent)) return false
      return true
    })
  }, [query, filters])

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
      filename: 'customers',
      title: 'Customers',
      rows: filtered,
      columns: [
        { label: 'Name', value: 'name' },
        { label: 'Email', value: 'email' },
        { label: 'Orders', value: 'orders' },
        { label: 'Spent', value: 'spent' },
        { label: 'Location', value: 'location' },
      ],
    })
  }

  return (
    <div>
      <PageHeader
        title="Customers"
        subtitle={`${filtered.length} of ${customersList.length} customers`}
        action={
          <div className="flex w-full items-center gap-2 sm:w-auto">
            <ExportMenu onExport={handleExport} />
            <Button variant="primary" className="flex-1 sm:flex-none">
              <span className="hidden sm:inline">Add Customer</span>
              <span className="sm:hidden">Add</span>
            </Button>
          </div>
        }
      />

      <div className="mb-5 flex flex-col gap-3 rounded-2xl bg-card p-3 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 rounded-xl border border-ink-900/10 px-3 py-2.5 text-sm text-ink-500 sm:max-w-xs sm:flex-1">
          <Search size={15} className="shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customers..."
            className="w-full min-w-0 bg-transparent outline-none placeholder:text-ink-400"
          />
        </div>
        <button
          onClick={openFilters}
          className="relative flex items-center justify-center gap-1.5 rounded-xl border border-ink-900/10 px-3.5 py-2.5 text-xs font-medium text-ink-600 transition hover:border-brand-400 hover:text-brand-700"
        >
          <SlidersHorizontal size={14} /> Filter
          {activeFilterCount > 0 && (
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink-900/10 py-16 text-center">
          <p className="text-base font-semibold text-ink-900">No customers match your filters</p>
          <p className="mt-1 text-sm text-ink-500">Try adjusting your search or filter settings.</p>
          <Button variant="outline" className="mt-5" onClick={resetFilters}>Clear filters</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl bg-card p-5 shadow-card transition-shadow hover:shadow-card-hover"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img src={c.avatar} alt="" className="h-12 w-12 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-ink-900">{c.name}</p>
                    <p className="flex items-center gap-1 text-xs text-ink-500">
                      <MapPin size={12} /> {c.location}
                    </p>
                  </div>
                </div>
                <button className="rounded-lg p-1.5 text-ink-400 transition hover:bg-ink-900/5 hover:text-ink-700">
                  <MoreVertical size={16} />
                </button>
              </div>
              <p className="mb-4 flex items-center gap-1.5 text-xs text-ink-500">
                <Mail size={13} /> {c.email}
              </p>
              <div className="flex items-center justify-between rounded-xl bg-surface px-3 py-2.5 text-sm">
                <span className="flex items-center gap-1.5 font-medium text-ink-700">
                  <ShoppingBag size={14} /> {c.orders} orders
                </span>
                <span className="font-bold text-ink-900">{c.spent}</span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <Modal open={filterOpen} onClose={() => setFilterOpen(false)} title="Filter Customers" width="max-w-md">
        <form onSubmit={applyFilters} className="flex flex-col gap-5">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-ink-700">Minimum orders</span>
            <input
              type="number"
              min="0"
              placeholder="e.g. 5"
              value={draftFilters.minOrders}
              onChange={(e) => setDraftFilters((f) => ({ ...f, minOrders: e.target.value }))}
              className="w-full rounded-xl border border-ink-900/10 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-ink-700">Minimum total spent ($)</span>
            <input
              type="number"
              min="0"
              placeholder="e.g. 1000"
              value={draftFilters.minSpent}
              onChange={(e) => setDraftFilters((f) => ({ ...f, minSpent: e.target.value }))}
              className="w-full rounded-xl border border-ink-900/10 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>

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
