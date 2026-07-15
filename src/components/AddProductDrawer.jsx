import { useState } from 'react'
import { Bold, Italic, Underline, List, ListOrdered, AlignLeft, AlignCenter, AlignRight, UploadCloud, ImageIcon, FileIcon, Trash2, X } from 'lucide-react'
import { Drawer, Button } from './ui'

const categories = ['Phone', 'Watch', 'Notebook', 'Tablet', 'Accessory']

export default function AddProductDrawer({ open, onClose, onSave }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState(categories[0])
  const [price, setPrice] = useState('')
  const [discount, setDiscount] = useState('')
  const [tags, setTags] = useState(['Apple', 'iPhone'])
  const [tagInput, setTagInput] = useState('')
  const [images, setImages] = useState([])

  function addTag(e) {
    e.preventDefault()
    const t = tagInput.trim()
    if (t && !tags.includes(t)) setTags((ts) => [...ts, t])
    setTagInput('')
  }

  function removeTag(t) {
    setTags((ts) => ts.filter((x) => x !== t))
  }

  function handleFiles(fileList) {
    const files = Array.from(fileList).slice(0, 6 - images.length)
    const withPreviews = files.map((f) => ({ name: f.name, url: URL.createObjectURL(f) }))
    setImages((imgs) => [...imgs, ...withPreviews])
  }

  function reset() {
    setName('')
    setDescription('')
    setCategory(categories[0])
    setPrice('')
    setDiscount('')
    setTags(['Apple', 'iPhone'])
    setImages([])
  }

  function handleSave(e) {
    e.preventDefault()
    onSave?.({ name, description, category, price, discount, tags, images })
    reset()
    onClose?.()
  }

  return (
    <Drawer open={open} onClose={onClose} title="Add Product" width="max-w-lg">
      <form onSubmit={handleSave} className="flex flex-col gap-5">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-ink-700">Product Name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Apple iPhone 11 Pro Max 64GB Midnight Green"
            className="w-full rounded-xl border border-ink-900/10 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />
        </label>

        <div>
          <span className="mb-1.5 block text-xs font-semibold text-ink-700">Description</span>
          <div className="rounded-xl border border-ink-900/10 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
            <div className="flex flex-wrap items-center gap-0.5 border-b border-ink-900/5 px-2 py-1.5 text-ink-400">
              {[Bold, Italic, Underline, List, ListOrdered, AlignLeft, AlignCenter, AlignRight].map((Icon, i) => (
                <button
                  type="button"
                  key={i}
                  className="rounded-lg p-1.5 transition hover:bg-surface hover:text-ink-700"
                  onClick={(e) => e.preventDefault()}
                >
                  <Icon size={14} />
                </button>
              ))}
            </div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder="Type something..."
              className="w-full resize-none rounded-b-xl px-3.5 py-2.5 text-sm outline-none"
            />
          </div>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-ink-700">Category</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-ink-900/10 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-2 gap-4">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-ink-700">Price</span>
            <div className="flex items-center gap-1.5 rounded-xl border border-ink-900/10 px-3.5 py-2.5 transition focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
              <span className="text-ink-400">$</span>
              <input
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                inputMode="decimal"
                placeholder="2,500"
                className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400"
              />
            </div>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-ink-700">Discount</span>
            <div className="flex items-center gap-1.5 rounded-xl border border-ink-900/10 px-3.5 py-2.5 transition focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
              <input
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                inputMode="decimal"
                placeholder="15"
                className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400"
              />
              <span className="text-ink-400">%</span>
            </div>
          </label>
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-semibold text-ink-700">Product Images</span>
          <label
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              if (e.dataTransfer.files?.length) handleFiles(e.dataTransfer.files)
            }}
            className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ink-900/15 px-4 py-8 text-center text-ink-400 transition hover:border-brand-400 hover:text-brand-600"
          >
            <UploadCloud size={22} />
            <p className="text-xs">
              Drag and Drop or <span className="font-semibold text-brand-600">Browse</span> to upload
            </p>
            <input
              type="file"
              multiple
              accept="image/*"
              className="hidden"
              onChange={(e) => e.target.files && handleFiles(e.target.files)}
            />
          </label>

          {images.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {images.map((img, i) => (
                <div key={i} className="group relative h-16 w-16 overflow-hidden rounded-xl border border-ink-900/10">
                  <img src={img.url} alt={img.name} className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setImages((imgs) => imgs.filter((_, idx) => idx !== i))}
                    className="absolute inset-0 flex items-center justify-center bg-ink-900/50 text-white opacity-0 transition group-hover:opacity-100"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="mt-3 flex items-center gap-2 text-ink-300">
            <ImageIcon size={16} />
            <FileIcon size={16} />
            <span className="text-xs text-ink-400">JPG, PNG up to 5MB — {images.length}/6 uploaded</span>
          </div>
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-semibold text-ink-700">Tags</span>
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-ink-900/10 px-2 py-2 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
            {tags.map((t) => (
              <span key={t} className="flex items-center gap-1 rounded-full bg-brand-100 px-2.5 py-1 text-xs font-semibold text-brand-700">
                {t}
                <button type="button" onClick={() => removeTag(t)} className="text-brand-500 hover:text-brand-800">
                  <X size={12} />
                </button>
              </span>
            ))}
            <input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ',') addTag(e)
              }}
              placeholder="Add tag…"
              className="min-w-[80px] flex-1 bg-transparent px-1 py-1 text-sm outline-none placeholder:text-ink-400"
            />
          </div>
        </div>

        <div className="mt-2 flex items-center justify-end gap-2 border-t border-ink-900/5 pt-5">
          <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="primary">Save</Button>
        </div>
      </form>
    </Drawer>
  )
}
