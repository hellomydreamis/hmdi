import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { supabase, DEFAULT_CONTENT } from '../lib/supabase'

const ContentContext = createContext(null)

export function ContentProvider({ children }) {
  const [content, setContent] = useState(DEFAULT_CONTENT)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  // Load all content from Supabase on mount
  useEffect(() => {
    loadContent()
  }, [])

  async function loadContent() {
    try {
      const { data, error } = await supabase
        .from('site_content')
        .select('key, value')
      if (error) throw error
      if (data && data.length > 0) {
        const merged = { ...DEFAULT_CONTENT }
        data.forEach(({ key, value }) => { merged[key] = value })
        setContent(merged)
      }
    } catch (err) {
      console.warn('Could not load from Supabase, using defaults:', err.message)
    } finally {
      setLoading(false)
    }
  }

  // Save a single key-value pair
  const saveField = useCallback(async (key, value) => {
    setSaving(true)
    setContent(prev => ({ ...prev, [key]: value }))
    try {
      const { error } = await supabase
        .from('site_content')
        .upsert({ key, value: String(value) }, { onConflict: 'key' })
      if (error) throw error
    } catch (err) {
      console.error('Save failed:', err.message)
    } finally {
      setSaving(false)
    }
  }, [])

  // Save multiple key-value pairs at once
  const saveFields = useCallback(async (updates) => {
    setSaving(true)
    setContent(prev => ({ ...prev, ...updates }))
    try {
      const rows = Object.entries(updates).map(([key, value]) => ({
        key,
        value: String(value)
      }))
      const { error } = await supabase
        .from('site_content')
        .upsert(rows, { onConflict: 'key' })
      if (error) throw error
    } catch (err) {
      console.error('Batch save failed:', err.message)
    } finally {
      setSaving(false)
    }
  }, [])

  // Get a value with fallback
  const get = useCallback((key) => {
    return content[key] ?? DEFAULT_CONTENT[key] ?? ''
  }, [content])

  return (
    <ContentContext.Provider value={{ content, loading, saving, get, saveField, saveFields, reload: loadContent }}>
      {children}
    </ContentContext.Provider>
  )
}

export function useContent() {
  const ctx = useContext(ContentContext)
  if (!ctx) throw new Error('useContent must be used within ContentProvider')
  return ctx
}
