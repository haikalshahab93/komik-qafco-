import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useAuth } from './AuthContext.jsx'
import { fetchDepartments, fetchEvents, fetchPosts, subscribeData } from '../lib/api.js'

const DataContext = createContext(null)

export function DataProvider({ children }) {
  const { profile, loading: authLoading } = useAuth()
  const [departments, setDepartments] = useState([])
  const [posts, setPosts] = useState([])
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    try {
      setError('')
      const [departmentList, postList, eventList] = await Promise.all([
        fetchDepartments(),
        fetchPosts(profile),
        fetchEvents(profile),
      ])
      setDepartments(departmentList)
      setPosts(postList)
      setEvents(eventList)
    } catch (loadError) {
      console.error(loadError)
      setError(loadError?.message || 'Data gagal dimuat.')
    } finally {
      setLoading(false)
    }
  }, [profile])

  useEffect(() => {
    if (authLoading) return
    setLoading(true)
    load()
  }, [authLoading, load])

  useEffect(() => subscribeData(() => load()), [load])

  const value = useMemo(
    () => ({
      departments,
      posts,
      events,
      loading,
      error,
      refresh: load,
      departmentById: (id) => departments.find((item) => item.id === id) || null,
      departmentBySlug: (slug) => departments.find((item) => item.slug === slug) || null,
      memberCount: 0,
    }),
    [departments, posts, events, loading, error, load],
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const context = useContext(DataContext)
  if (!context) throw new Error('useData harus dipakai di dalam DataProvider')
  return context
}
