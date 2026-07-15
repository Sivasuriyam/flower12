import { useState, useMemo, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Star,
  ShoppingCart,
  SlidersHorizontal,
  Plus,
  Search,
  X,
  MoreVertical,
  ChevronDown,
  CheckCircle2,
  Ban,
  Trash2,
} from 'lucide-react'
import { products } from '../data/mockData'
import { Modal, Button, ViewToggle, ExportMenu, Pagination } from '../components/ui'
import AddProductDrawer from '../components/AddProductDrawer'
import { runExport } from '../utils/exportData'

const categories = ['All', 'Electronics', 'Home & Living', 'Kitchen', 'Bags', 'Outdoor']
const defaultFilters = { minPrice: '', maxPrice: '', minRating: 0, stock: 'all' }
const PAGE_SIZE = 8

export default function Products() {
  const [items, setItems] = useState(products)
  const [view, setView] = useState('list')
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [filterOpen, setFilterOpen] = useState(false)
  const [filters, setFilters] = useState(defaultFilters)
  const [draftFilters, setDraftFilters] = useState(defaultFilters)
  const [selected, setSelected] = useState([])
  const [actionsOpen, setActionsOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [page, setPage] = useState(1)

  const searchRef = useRef(null)
  const actionsRef = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) setShowSuggestions(false)
      if (actionsRef.current && !actionsRef.current.contains(e.target)) setActionsOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const activeFilterCount =
    (filters.minPrice !== '' ? 1 : 0) +
    (filters.maxPrice !== '' ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.stock !== 'all' ? 1 : 0)

  const filtered = useMemo(() => {
    return items.filter((p) => {
      if (category !== 'All' && p.category !== category) return false
      if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false
      if (filters.minPrice !== '' && p.price < Number(filters.minPrice)) return false
      if (filters.maxPrice !== '' && p.price > Number(filters.maxPrice)) return false
      if (filters.minRating > 0 && p.rating < filters.minRating) return false
      if (filters.stock === 'in' && p.stock <= 0) return false
      if (filters.stock === 'low' && !(p.stock > 0 && p.stock <= 50)) return false
      if (filters.stock === 'out' && p.stock > 0) return false
      return true
    })
  }, [items, category, query, filters])

  const suggestions = useMemo(() => {
    if (!query) return []
    return items.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())).slice(0, 5)
  }, [items, query])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  useEffect(() => setPage(1), [category, query, filters])

  function toggleOne(id) {
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  }
  function toggleAllOnPage() {
    const pageIds = paged.map((p) => p.id)
    const allSelected = pageIds.every((id) => selected.includes(id))
    setSelected((s) => (allSelected ? s.filter((id) => !pageIds.includes(id)) : [...new Set([...s, ...pageIds])]))
  }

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

  const exportColumns = [
    { label: 'Name', value: 'name' },
    { label: 'Category', value: 'category' },
    { label: 'Price', value: (p) => p.price.toFixed(2) },
    { label: 'Stock', value: 'stock' },
    { label: 'Rating', value: 'rating' },
  ]

  function handleExport(kind) {
    const rows = selected.length ? filtered.filter((p) => selected.includes(p.id)) : filtered
    runExport(kind, { filename: 'products', rows, columns: exportColumns, title: 'Products' })
  }

  function bulkAction(kind) {
    if (kind === 'available') setItems((its) => its.map((p) => (selected.includes(p.id) ? { ...p, stock: Math.max(p.stock, 10) } : p)))
    if (kind === 'disabled') setItems((its) => its.map((p) => (selected.includes(p.id) ? { ...p, stock: 0 } : p)))
    if (kind === 'delete') setItems((its) => its.filter((p) => !selected.includes(p.id)))
    setSelected([])
    setActionsOpen(false)
  }

  function handleSaveProduct(newProduct) {
    setItems((its) => [
      { id: `p${its.length + 1}-${Date.now()}`, name: newProduct.name || 'Untitled product', category: newProduct.category, price: Number(newProduct.price) || 0, stock: 50, rating: 4.5, image: newProduct.images[0]?.url || 'https://picsum.photos/seed/newprod/400/300' },
      ...its,
    ])
  }

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6 flex flex-wrap items-center justify-between gap-3"
      >
        <div>
          <h1 className="text-2xl font-bold text-ink-900 sm:text-3xl">Products</h1>
          <p className="mt-1 text-sm text-ink-500">{filtered.length} items available</p>
        </div>
        <div className="flex items-center gap-2">
          <ExportMenu onExport={handleExport} />
          <Button variant="primary" onClick={() => setDrawerOpen(true)}>
            <Plus size={16} />
            <span className="hidden sm:inline">Add Product</span>
          </Button>
        </div>
      </motion.div>

      <div className="mb-6 flex flex-col gap-3 rounded-2xl bg-card p-3 shadow-card sm:p-4">
        {/* search (with live suggestions) + filter + view toggle */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative sm:max-w-xs sm:flex-1" ref={searchRef}>
            <div className="flex items-center gap-2 rounded-xl border border-ink-900/10 px-3 py-2.5 text-sm text-ink-500">
              <Search size={15} className="shrink-0" />
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setShowSuggestions(true)
                }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Search products..."
                className="w-full min-w-0 bg-transparent outline-none placeholder:text-ink-400"
              />
              {query && (
                <button onClick={() => setQuery('')} className="text-ink-300 hover:text-ink-600">
                  <X size={14} />
                </button>
              )}
            </div>

            <AnimatePresence>
              {showSuggestions && suggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-2xl bg-card shadow-card-hover ring-1 ring-ink-900/5"
                >
                  {suggestions.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        setQuery(s.name)
                        setShowSuggestions(false)
                      }}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition hover:bg-surface"
                    >
                      <img src={s.image} alt="" className="h-7 w-7 rounded-lg object-cover" />
                      <span className="truncate text-ink-800">{s.name}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-2">
            {selected.length > 0 ? (
              <div className="relative" ref={actionsRef}>
                <button
                  onClick={() => setActionsOpen((v) => !v)}
                  className="flex items-center gap-2 rounded-xl bg-ink-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-ink-900/90"
                >
                  Actions ({selected.length}) <ChevronDown size={14} />
                </button>
                <AnimatePresence>
                  {actionsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 z-30 mt-2 w-44 overflow-hidden rounded-2xl bg-card p-1.5 shadow-card-hover ring-1 ring-ink-900/5"
                    >
                      <button onClick={() => bulkAction('available')} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-700 transition hover:bg-surface">
                        <CheckCircle2 size={15} className="text-brand-600" /> Mark available
                      </button>
                      <button onClick={() => bulkAction('disabled')} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-700 transition hover:bg-surface">
                        <Ban size={15} className="text-amber-500" /> Mark disabled
                      </button>
                      <button onClick={() => bulkAction('delete')} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50">
                        <Trash2 size={15} /> Delete
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button
                onClick={openFilters}
                className="relative flex items-center justify-center gap-1.5 rounded-xl border border-ink-900/10 px-3 py-2 text-xs font-medium text-ink-600 transition hover:border-brand-400 hover:text-brand-700"
              >
                <SlidersHorizontal size={14} /> Filter
                {activeFilterCount > 0 && (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            )}
            <ViewToggle view={view} onChange={setView} />
          </div>
        </div>

        {/* category pills — horizontally scrollable on small screens */}
        <div className="-mx-3 flex gap-2 overflow-x-auto px-3 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                category === c ? 'bg-brand-600 text-white' : 'bg-surface text-ink-600 hover:bg-ink-900/5'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink-900/10 py-16 text-center">
          <p className="text-base font-semibold text-ink-900">No products match your filters</p>
          <p className="mt-1 text-sm text-ink-500">Try adjusting your search, category, or filter settings.</p>
          <Button variant="outline" className="mt-5" onClick={resetFilters}>Clear filters</Button>
        </div>
      ) : view === 'grid' ? (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {paged.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.35 }}
                whileHover={{ y: -4 }}
                className="group overflow-hidden rounded-2xl bg-card shadow-card transition-shadow duration-300 hover:shadow-card-hover"
              >
                <div className="aspect-[4/3] overflow-hidden bg-surface">
                  <Link to={`/ecommerce/products/${p.id}`}>
                    <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </Link>
                </div>
                <div className="p-4">
                  <p className="text-xs font-medium text-ink-500">{p.category}</p>
                  <Link to={`/ecommerce/products/${p.id}`} className="mt-1 block truncate text-sm font-semibold text-ink-900 hover:text-brand-700">
                    {p.name}
                  </Link>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-base font-bold text-ink-900">${p.price.toFixed(2)}</span>
                    <span className="flex items-center gap-1 text-xs font-semibold text-amber-500">
                      <Star size={13} className="fill-amber-400 text-amber-400" /> {p.rating}
                    </span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-100 py-2 text-xs font-semibold text-brand-700 transition hover:bg-brand-600 hover:text-white"
                  >
                    <ShoppingCart size={14} /> Add to cart
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
          <Pagination page={page} pageCount={pageCount} total={filtered.length} pageSize={PAGE_SIZE} onChange={setPage} />
        </>
      ) : (
        <>
          <div className="overflow-x-auto rounded-2xl bg-card shadow-card">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-ink-900/5 text-xs font-semibold uppercase tracking-wide text-ink-400">
                  <th className="w-10 px-5 py-3">
                    <input
                      type="checkbox"
                      checked={paged.length > 0 && paged.every((p) => selected.includes(p.id))}
                      onChange={toggleAllOnPage}
                      className="h-4 w-4 rounded border-ink-900/20 text-brand-600 focus:ring-brand-400"
                    />
                  </th>
                  <th className="px-3 py-3">Product Name</th>
                  <th className="px-3 py-3">Product No.</th>
                  <th className="px-3 py-3">Category</th>
                  <th className="px-3 py-3">Price</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-3 py-3" />
                </tr>
              </thead>
              <tbody>
                {paged.map((p, i) => (
                  <motion.tr
                    key={p.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                    className={`group border-b border-ink-900/5 transition-colors last:border-0 hover:bg-surface ${selected.includes(p.id) ? 'bg-brand-50' : ''}`}
                  >
                    <td className="px-5 py-3">
                      <input
                        type="checkbox"
                        checked={selected.includes(p.id)}
                        onChange={() => toggleOne(p.id)}
                        className="h-4 w-4 rounded border-ink-900/20 text-brand-600 focus:ring-brand-400"
                      />
                    </td>
                    <td className="flex items-center gap-3 px-3 py-3">
                      <img src={p.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
                      <Link to={`/ecommerce/products/${p.id}`} className="font-medium text-ink-900 hover:text-brand-700">{p.name}</Link>
                    </td>
                    <td className="px-3 py-3 text-ink-500">#{p.id.toUpperCase()}</td>
                    <td className="px-3 py-3 text-ink-500">{p.category}</td>
                    <td className="px-3 py-3 font-semibold text-ink-900">${p.price.toFixed(2)}</td>
                    <td className="px-3 py-3">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${p.stock > 0 ? 'bg-brand-100 text-brand-700' : 'bg-red-50 text-red-500'}`}>
                        {p.stock > 0 ? 'Available' : 'Disabled'}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right">
                      <button className="rounded-lg p-1.5 text-ink-400 opacity-0 transition group-hover:opacity-100 hover:bg-card hover:text-ink-700">
                        <MoreVertical size={16} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={page} pageCount={pageCount} total={filtered.length} pageSize={PAGE_SIZE} onChange={setPage} />
        </>
      )}

      <Modal open={filterOpen} onClose={() => setFilterOpen(false)} title="Filter Products" width="max-w-md">
        <form onSubmit={applyFilters} className="flex flex-col gap-5">
          <div>
            <span className="mb-2 block text-xs font-semibold text-ink-700">Price range</span>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min="0"
                placeholder="Min"
                value={draftFilters.minPrice}
                onChange={(e) => setDraftFilters((f) => ({ ...f, minPrice: e.target.value }))}
                className="w-full rounded-xl border border-ink-900/10 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
              <span className="text-ink-400">–</span>
              <input
                type="number"
                min="0"
                placeholder="Max"
                value={draftFilters.maxPrice}
                onChange={(e) => setDraftFilters((f) => ({ ...f, maxPrice: e.target.value }))}
                className="w-full rounded-xl border border-ink-900/10 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
            </div>
          </div>

          <div>
            <span className="mb-2 block text-xs font-semibold text-ink-700">Minimum rating</span>
            <div className="flex flex-wrap gap-2">
              {[0, 3, 4, 4.5].map((r) => (
                <button
                  type="button"
                  key={r}
                  onClick={() => setDraftFilters((f) => ({ ...f, minRating: r }))}
                  className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    draftFilters.minRating === r ? 'bg-brand-600 text-white' : 'bg-surface text-ink-600 hover:bg-ink-900/5'
                  }`}
                >
                  {r === 0 ? 'Any' : (<><Star size={12} className="fill-current" /> {r}+</>)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="mb-2 block text-xs font-semibold text-ink-700">Availability</span>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                { value: 'all', label: 'All' },
                { value: 'in', label: 'In stock' },
                { value: 'low', label: 'Low stock' },
                { value: 'out', label: 'Out of stock' },
              ].map((opt) => (
                <button
                  type="button"
                  key={opt.value}
                  onClick={() => setDraftFilters((f) => ({ ...f, stock: opt.value }))}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    draftFilters.stock === opt.value ? 'bg-brand-600 text-white' : 'bg-surface text-ink-600 hover:bg-ink-900/5'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between gap-2 border-t border-ink-900/5 pt-4">
            <button type="button" onClick={resetFilters} className="flex items-center gap-1 text-xs font-semibold text-ink-500 transition hover:text-red-500">
              <X size={13} /> Clear all
            </button>
            <div className="flex gap-2">
              <Button type="button" variant="ghost" onClick={() => setFilterOpen(false)}>Cancel</Button>
              <Button type="submit" variant="primary">Apply Filters</Button>
            </div>
          </div>
        </form>
      </Modal>

      <AddProductDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} onSave={handleSaveProduct} />
    </div>
  )
}
