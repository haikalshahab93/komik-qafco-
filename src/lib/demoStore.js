import { demoDepartments, demoEvents, demoPosts, demoUsers } from './demoData'

/**
 * Small localStorage-backed store used when Firebase is not configured yet.
 * It mimics the Firestore queries so every screen works in demo mode.
 */
const DATA_KEY = 'qafco.demo.data.v1'
const SESSION_KEY = 'qafco.demo.session.v1'

let cache = null
const listeners = new Set()

function seed() {
  return {
    departments: structuredClone(demoDepartments),
    users: structuredClone(demoUsers),
    posts: structuredClone(demoPosts),
    events: structuredClone(demoEvents),
    version: 1,
  }
}

export function readDemo() {
  if (cache) return cache
  try {
    const raw = localStorage.getItem(DATA_KEY)
    cache = raw ? JSON.parse(raw) : seed()
  } catch {
    cache = seed()
  }
  return cache
}

export function subscribeDemo(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function emit() {
  listeners.forEach((listener) => listener())
}

export function writeDemo(mutator) {
  const next = structuredClone(readDemo())
  const result = mutator(next)
  cache = next
  try {
    localStorage.setItem(DATA_KEY, JSON.stringify(next))
  } catch {
    /* storage can be full or blocked; app keeps working in memory */
  }
  emit()
  return result
}

export function resetDemo() {
  cache = seed()
  localStorage.removeItem(DATA_KEY)
  emit()
}

export function readSession() {
  try {
    return localStorage.getItem(SESSION_KEY)
  } catch {
    return null
  }
}

export function setSession(uid) {
  if (uid) localStorage.setItem(SESSION_KEY, uid)
  else localStorage.removeItem(SESSION_KEY)
  emit()
}

export function makeId(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`
}
