import { useEffect, useState } from 'react'
import { Pencil, Plus, RotateCcw, Trash2, X } from 'lucide-react'
import { loadContent, resetContent, saveContent } from '../../lib/store'
import type { Faq, Testimonial } from '../../data/defaults'

const input = 'w-full rounded-lg border border-hairline bg-white px-3 py-2.5 text-sm outline-none focus:border-ink'
const uid = () => crypto.randomUUID().slice(0, 8)

function useList<K extends 'testimonials' | 'faqs'>(key: K) {
  type T = K extends 'testimonials' ? Testimonial : Faq
  const [items, setItems] = useState<T[] | null>(null)
  const [error, setError] = useState('')
  useEffect(() => { loadContent(key).then((v) => setItems(v as T[])) }, [key])
  const persist = async (next: T[]) => {
    try { await saveContent(key, next as never); setItems(next); setError('') }
    catch (e) { setError(e instanceof Error ? e.message : 'Could not save') }
  }
  const reset = async () => {
    if (!confirm('Reset to the original sample content? Your edits will be lost.')) return
    try { await resetContent(key); setItems((await loadContent(key)) as T[]); setError('') }
    catch (e) { setError(e instanceof Error ? e.message : 'Could not reset') }
  }
  return { items, persist, reset, error }
}

function Header({ title, onAdd, onReset }: { title: string; onAdd: () => void; onReset: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-3xl font-semibold">{title}</h2>
      <div className="flex gap-2">
        <button onClick={onReset} className="btn-outline !px-4 !py-2"><RotateCcw size={14} /> Reset</button>
        <button onClick={onAdd} className="btn-primary !px-4 !py-2"><Plus size={14} /> Add</button>
      </div>
    </div>
  )
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-semibold">{title}</h3>
          <button onClick={onClose} aria-label="Close" className="rounded-full border border-hairline p-1.5"><X size={15} /></button>
        </div>
        {children}
      </div>
    </div>
  )
}

function Testimonials() {
  const { items, persist, reset, error } = useList('testimonials')
  const [edit, setEdit] = useState<Testimonial | null>(null)
  const blank: Testimonial = { id: '', quote: '', name: '', from: '', to: '', company: '' }

  const save = async () => {
    if (!edit || !edit.quote.trim() || !edit.name.trim()) return
    const list = items ?? []
    const exists = list.some((t) => t.id === edit.id)
    await persist(exists ? list.map((t) => (t.id === edit.id ? edit : t)) : [...list, { ...edit, id: uid() }])
    setEdit(null)
  }
  const f = (k: keyof Testimonial) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setEdit({ ...edit!, [k]: e.target.value })

  return (
    <div>
      <Header title="Client testimonials" onAdd={() => setEdit(blank)} onReset={reset} />
      {error && <p role="alert" className="mt-3 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <ul className="mt-4 space-y-3">
        {(items ?? []).map((t) => (
          <li key={t.id} className="flex items-start justify-between gap-4 rounded-xl border border-hairline bg-white p-4">
            <div className="min-w-0">
              <p className="text-sm leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <p className="mt-2 text-xs text-charcoal/65"><strong>{t.name}</strong> &bull; {t.from} → {t.to} &bull; {t.company}</p>
            </div>
            <div className="flex shrink-0 gap-1">
              <button aria-label={`Edit ${t.name}`} onClick={() => setEdit(t)} className="rounded-full p-2 hover:bg-alabaster"><Pencil size={15} /></button>
              <button aria-label={`Delete ${t.name}`} onClick={() => confirm('Delete this testimonial?') && persist((items ?? []).filter((x) => x.id !== t.id))} className="rounded-full p-2 text-charcoal/60 hover:bg-red-50 hover:text-red-600"><Trash2 size={15} /></button>
            </div>
          </li>
        ))}
        {items?.length === 0 && <li className="rounded-xl border border-dashed border-hairline p-6 text-center text-sm text-charcoal/55">No testimonials. The section will be empty on the site.</li>}
      </ul>
      {edit && (
        <Modal title={edit.id ? 'Edit testimonial' : 'Add testimonial'} onClose={() => setEdit(null)}>
          <div className="mt-4 space-y-3">
            <label className="block text-xs font-semibold">Quote<textarea rows={4} value={edit.quote} onChange={f('quote')} className={`${input} mt-1`} /></label>
            <label className="block text-xs font-semibold">Client name<input value={edit.name} onChange={f('name')} className={`${input} mt-1`} /></label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs font-semibold">Previous role<input value={edit.from} onChange={f('from')} className={`${input} mt-1`} /></label>
              <label className="block text-xs font-semibold">New role<input value={edit.to} onChange={f('to')} className={`${input} mt-1`} /></label>
            </div>
            <label className="block text-xs font-semibold">Company / description<input value={edit.company} onChange={f('company')} className={`${input} mt-1`} /></label>
            <button onClick={save} className="btn-primary w-full">Save testimonial</button>
          </div>
        </Modal>
      )}
    </div>
  )
}

function Faqs() {
  const { items, persist, reset, error } = useList('faqs')
  const [edit, setEdit] = useState<Faq | null>(null)

  const save = async () => {
    if (!edit || !edit.q.trim() || !edit.a.trim()) return
    const list = items ?? []
    const exists = list.some((t) => t.id === edit.id)
    await persist(exists ? list.map((t) => (t.id === edit.id ? edit : t)) : [...list, { ...edit, id: uid() }])
    setEdit(null)
  }

  return (
    <div>
      <Header title="FAQ items" onAdd={() => setEdit({ id: '', q: '', a: '' })} onReset={reset} />
      {error && <p role="alert" className="mt-3 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <ul className="mt-4 space-y-3">
        {(items ?? []).map((q) => (
          <li key={q.id} className="flex items-start justify-between gap-4 rounded-xl border border-hairline bg-white p-4">
            <div className="min-w-0">
              <p className="font-serif text-lg font-semibold">{q.q}</p>
              <p className="mt-1 text-sm text-charcoal/75">{q.a}</p>
            </div>
            <div className="flex shrink-0 gap-1">
              <button aria-label={`Edit ${q.q}`} onClick={() => setEdit(q)} className="rounded-full p-2 hover:bg-alabaster"><Pencil size={15} /></button>
              <button aria-label={`Delete ${q.q}`} onClick={() => confirm('Delete this FAQ?') && persist((items ?? []).filter((x) => x.id !== q.id))} className="rounded-full p-2 text-charcoal/60 hover:bg-red-50 hover:text-red-600"><Trash2 size={15} /></button>
            </div>
          </li>
        ))}
      </ul>
      {edit && (
        <Modal title={edit.id ? 'Edit FAQ' : 'Add FAQ'} onClose={() => setEdit(null)}>
          <div className="mt-4 space-y-3">
            <label className="block text-xs font-semibold">Question<input value={edit.q} onChange={(e) => setEdit({ ...edit, q: e.target.value })} className={`${input} mt-1`} /></label>
            <label className="block text-xs font-semibold">Answer<textarea rows={5} value={edit.a} onChange={(e) => setEdit({ ...edit, a: e.target.value })} className={`${input} mt-1`} /></label>
            <button onClick={save} className="btn-primary w-full">Save FAQ</button>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default function ContentTab() {
  return (
    <div className="grid gap-10 xl:grid-cols-2">
      <Testimonials />
      <Faqs />
    </div>
  )
}
