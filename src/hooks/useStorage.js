import { useState, useCallback } from 'react'

const STORAGE_KEY = 'playneer-data'
const HISTORY_KEY = 'playneer-history'
const HISTORY_MAX = 20

export function useStorage() {
  const [lastSaved, setLastSaved] = useState(() => {
    try {
      const d = JSON.parse(localStorage.getItem(STORAGE_KEY))
      return d?.lastSaved || null
    } catch { return null }
  })

  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [] }
    catch { return [] }
  })

  const saveData = useCallback((data) => {
    const payload = { ...data, lastSaved: new Date().toISOString() }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    const newHistory = [{ savedAt: payload.lastSaved, data: payload }, ...history]
    if (newHistory.length > HISTORY_MAX) newHistory.splice(HISTORY_MAX)
    localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory))
    setHistory(newHistory)
    setLastSaved(payload.lastSaved)
    return payload.lastSaved
  }, [history])

  const loadData = useCallback(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) }
    catch { return null }
  }, [])

  const deleteHistoryEntry = useCallback((index) => {
    const updated = [...history]
    updated.splice(index, 1)
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated))
    setHistory(updated)
  }, [history])

  const clearHistory = useCallback(() => {
    localStorage.removeItem(HISTORY_KEY)
    localStorage.removeItem(STORAGE_KEY)
    setHistory([])
    setLastSaved(null)
  }, [])

  return { saveData, loadData, lastSaved, history, deleteHistoryEntry, clearHistory }
}
