import { useEffect, useState } from 'react'
import { CheckCircle2, RotateCcw } from 'lucide-react'
import { loadContent, resetContent, saveContent } from '../../lib/store'
import type { MetricItem } from '../../data/defaults'

const input = 'w-full rounded-lg border border-hairline bg-white px-3 py-2.5 text-sm outline-none focus:border-ink'

export default function MetricsTab() {
  const [items, setItems] = useState<MetricItem[] | null>(null)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)

  useEffect(() => { loadContent('metrics').then(setItems) }, [])

  const set = (i: number, patch: Partial<MetricItem>) =>
    setItems((cur) => cur!.map((m, idx) => (idx === i ? { ...m, ...patch } : m)))

  const save = async () => {
    try { await saveContent('metrics', items!); setMsg({ ok: true, text: 'Saved. The homepage now shows these numbers.' }) }
    catch (e) { setMsg({ ok: false, text: e instanceof Error ? e.message : 'Could not save' }) }
  }
  const reset = async () => {
    if (!confirm('Reset the impact numbers to the original sample values?')) return
    await resetContent('metrics'); setItems(await loadContent('metrics')); setMsg({ ok: true, text: 'Reset to defaults.' })
  }

  if (!items) return <p className="text-sm text-charcoal/55">Loading</p>

  return (
    <section>
      <h2 className="text-3xl font-semibold">Homepage impact numbers</h2>
      <p className="mt-1 text-sm text-charcoal/65">Only publish figures you can verify. Prefix and suffix are shown around the number (for example “+$” and “K”).</p>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {items.map((m, i) => (
          <div key={m.id} className="rounded-xl border border-hairline bg-white p-5">
            <p className="font-serif text-4xl font-semibold">{m.prefix}{Number.isFinite(m.value) ? m.value.toLocaleString() : 0}{m.suffix}</p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <label className="text-xs font-semibold">Prefix<input value={m.prefix} onChange={(e) => set(i, { prefix: e.target.value })} className={`${input} mt-1`} /></label>
              <label className="text-xs font-semibold">Value<input type="number" min={0} value={m.value} onChange={(e) => set(i, { value: Number(e.target.value) })} className={`${input} mt-1`} /></label>
              <label className="text-xs font-semibold">Suffix<input value={m.suffix} onChange={(e) => set(i, { suffix: e.target.value })} className={`${input} mt-1`} /></label>
            </div>
            <label className="mt-3 block text-xs font-semibold">Label<input value={m.label} onChange={(e) => set(i, { label: e.target.value })} className={`${input} mt-1`} /></label>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button onClick={save} className="btn-primary">Save changes</button>
        <button onClick={reset} className="btn-outline"><RotateCcw size={14} /> Reset to defaults</button>
        {msg && <p role="status" className={`flex items-center gap-1.5 text-sm ${msg.ok ? 'text-emerald-verify' : 'text-red-600'}`}>{msg.ok && <CheckCircle2 size={15} />}{msg.text}</p>}
      </div>
    </section>
  )
}
