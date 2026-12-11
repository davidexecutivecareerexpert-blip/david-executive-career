import { useEffect, useState } from 'react'
import { loadContent, onDataChange, readLocalContent, type ContentKey, type ContentMap } from './store'

/** Content for the public site. Starts from local data (no flash), then syncs from the data source. */
export function useContent<K extends ContentKey>(key: K): ContentMap[K] {
  const [value, setValue] = useState<ContentMap[K]>(() => readLocalContent(key))
  useEffect(() => {
    let alive = true
    const refresh = () => { loadContent(key).then((v) => alive && setValue(v)) }
    refresh()
    const off = onDataChange(refresh)
    return () => { alive = false; off() }
  }, [key])
  return value
}
