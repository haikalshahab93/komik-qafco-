import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore'
import { db, isFirebaseConfigured } from './firebase'
import { makeId, readDemo, resetDemo, subscribeDemo, writeDemo } from './demoStore'
import { demoDepartments, demoEvents, demoPosts } from './demoData'

export const DEMO_MODE = !isFirebaseConfigured

export const COLLECTIONS = {
  users: 'users',
  departments: 'departments',
  posts: 'posts',
  events: 'events',
}

/** Firestore Timestamp → ISO string, so every screen formats dates the same way. */
export function toISO(value) {
  if (!value) return null
  if (typeof value === 'string') return value
  if (typeof value.toDate === 'function') return value.toDate().toISOString()
  if (value instanceof Date) return value.toISOString()
  return null
}

function normalizePost(id, data) {
  return {
    ...data,
    id,
    createdAt: toISO(data.createdAt),
    updatedAt: toISO(data.updatedAt),
  }
}

export function canViewPost(post, profile) {
  if (!post) return false
  const isStaff = profile?.status === 'active' && (profile.role === 'admin' || profile.role === 'leader')
  if (post.published === false && !(isStaff && post.authorId === profile.uid) && profile?.role !== 'admin') {
    return false
  }
  if (post.audience === 'public') return true
  if (!profile || profile.status !== 'active') return false
  if (profile.role === 'admin') return true
  if (post.audience === 'members') return true
  if (post.audience === 'department') return post.departmentId === profile.departmentId
  return false
}

export function canViewEvent(event, profile) {
  if (!event) return false
  if (event.audience === 'public') return true
  if (!profile || profile.status !== 'active') return false
  if (profile.role === 'admin') return true
  if (event.audience === 'members') return true
  if (event.audience === 'department') return event.departmentId === profile.departmentId
  return false
}

export function canPublish(profile) {
  return Boolean(profile && profile.status === 'active' && (profile.role === 'admin' || profile.role === 'leader'))
}

export function subscribeData(listener) {
  if (!DEMO_MODE) return () => {}
  return subscribeDemo(listener)
}

/* ------------------------------- departments ------------------------------ */

export async function fetchDepartments() {
  if (DEMO_MODE) {
    return [...readDemo().departments].sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
  }
  const snap = await getDocs(collection(db, COLLECTIONS.departments))
  return snap.docs
    .map((item) => ({ id: item.id, ...item.data() }))
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
}

export async function saveDepartment(department, id) {
  if (DEMO_MODE) {
    return writeDemo((data) => {
      if (id) {
        const index = data.departments.findIndex((item) => item.id === id)
        if (index >= 0) data.departments[index] = { ...data.departments[index], ...department, id }
        return id
      }
      const newId = department.slug || makeId('dept')
      data.departments.push({ ...department, id: newId })
      return newId
    })
  }
  if (id) {
    await setDoc(doc(db, COLLECTIONS.departments, id), department, { merge: true })
    return id
  }
  const created = await addDoc(collection(db, COLLECTIONS.departments), department)
  return created.id
}

export async function deleteDepartment(id) {
  if (DEMO_MODE) {
    return writeDemo((data) => {
      data.departments = data.departments.filter((item) => item.id !== id)
    })
  }
  await deleteDoc(doc(db, COLLECTIONS.departments, id))
}

/* ---------------------------------- posts --------------------------------- */

function sortPosts(list) {
  return list.sort((a, b) => {
    if (a.pinned && !b.pinned) return -1
    if (b.pinned && !a.pinned) return 1
    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
  })
}

export async function fetchPosts(profile) {
  if (DEMO_MODE) {
    const posts = readDemo().posts.map((post) => ({ ...post }))
    return sortPosts(posts.filter((post) => canViewPost(post, profile)))
  }

  const col = collection(db, COLLECTIONS.posts)
  const queries = []

  if (!profile || profile.status !== 'active') {
    queries.push(query(col, where('audience', '==', 'public')))
  } else if (profile.role === 'admin') {
    queries.push(query(col))
  } else {
    queries.push(query(col, where('audience', '==', 'public')))
    queries.push(query(col, where('audience', '==', 'members')))
    if (profile.departmentId) {
      queries.push(
        query(
          col,
          where('audience', '==', 'department'),
          where('departmentId', '==', profile.departmentId),
        ),
      )
    }
  }

  const snapshots = await Promise.allSettled(queries.map((item) => getDocs(item)))
  const merged = new Map()
  snapshots.forEach((result) => {
    if (result.status !== 'fulfilled') return
    result.value.docs.forEach((item) => {
      merged.set(item.id, normalizePost(item.id, item.data()))
    })
  })
  return sortPosts([...merged.values()].filter((post) => canViewPost(post, profile)))
}

export async function fetchPostById(id) {
  if (DEMO_MODE) {
    const post = readDemo().posts.find((item) => item.id === id || item.slug === id)
    return post ? { ...post } : null
  }
  const snap = await getDoc(doc(db, COLLECTIONS.posts, id))
  return snap.exists() ? normalizePost(snap.id, snap.data()) : null
}

export async function savePost(payload, id) {
  const clean = {
    slug: payload.slug || makeId('post'),
    title: payload.title.trim(),
    excerpt: payload.excerpt?.trim() || '',
    content: payload.content || '',
    audience: payload.audience || 'public',
    type: payload.type || 'berita',
    departmentId: payload.departmentId || null,
    authorId: payload.authorId,
    authorName: payload.authorName || '',
    authorPosition: payload.authorPosition || '',
    published: Boolean(payload.published),
    pinned: Boolean(payload.pinned),
  }

  if (DEMO_MODE) {
    return writeDemo((data) => {
      if (id) {
        const index = data.posts.findIndex((item) => item.id === id)
        if (index >= 0) {
          data.posts[index] = { ...data.posts[index], ...clean, updatedAt: new Date().toISOString() }
        }
        return id
      }
      const newId = makeId('post')
      data.posts.unshift({
        ...clean,
        id: newId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
      return newId
    })
  }

  if (id) {
    await updateDoc(doc(db, COLLECTIONS.posts, id), { ...clean, updatedAt: serverTimestamp() })
    return id
  }
  const created = await addDoc(collection(db, COLLECTIONS.posts), {
    ...clean,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return created.id
}

export async function deletePost(id) {
  if (DEMO_MODE) {
    return writeDemo((data) => {
      data.posts = data.posts.filter((item) => item.id !== id)
    })
  }
  await deleteDoc(doc(db, COLLECTIONS.posts, id))
}

/* --------------------------------- events --------------------------------- */

function sortEvents(list) {
  return list.sort((a, b) => new Date(a.date || 0) - new Date(b.date || 0))
}

export async function fetchEvents(profile) {
  if (DEMO_MODE) {
    const events = readDemo().events.map((event) => ({ ...event }))
    return sortEvents(events.filter((event) => canViewEvent(event, profile)))
  }

  const col = collection(db, COLLECTIONS.events)
  const queries = []
  if (!profile || profile.status !== 'active') {
    queries.push(query(col, where('audience', '==', 'public')))
  } else if (profile.role === 'admin') {
    queries.push(query(col))
  } else {
    queries.push(query(col, where('audience', '==', 'public')))
    queries.push(query(col, where('audience', '==', 'members')))
    if (profile.departmentId) {
      queries.push(
        query(
          col,
          where('audience', '==', 'department'),
          where('departmentId', '==', profile.departmentId),
        ),
      )
    }
  }

  const snapshots = await Promise.allSettled(queries.map((item) => getDocs(item)))
  const merged = new Map()
  snapshots.forEach((result) => {
    if (result.status !== 'fulfilled') return
    result.value.docs.forEach((item) => merged.set(item.id, { ...item.data(), id: item.id }))
  })
  return sortEvents([...merged.values()].filter((event) => canViewEvent(event, profile)))
}

export async function saveEvent(payload, id) {
  const clean = {
    title: payload.title.trim(),
    description: payload.description?.trim() || '',
    date: payload.date,
    time: payload.time || '',
    location: payload.location?.trim() || '',
    audience: payload.audience || 'public',
    departmentId: payload.departmentId || null,
  }
  if (DEMO_MODE) {
    return writeDemo((data) => {
      if (id) {
        const index = data.events.findIndex((item) => item.id === id)
        if (index >= 0) data.events[index] = { ...data.events[index], ...clean }
        return id
      }
      const newId = makeId('event')
      data.events.push({ ...clean, id: newId, createdAt: new Date().toISOString() })
      return newId
    })
  }
  if (id) {
    await updateDoc(doc(db, COLLECTIONS.events, id), clean)
    return id
  }
  const created = await addDoc(collection(db, COLLECTIONS.events), {
    ...clean,
    createdAt: serverTimestamp(),
  })
  return created.id
}

export async function deleteEvent(id) {
  if (DEMO_MODE) {
    return writeDemo((data) => {
      data.events = data.events.filter((item) => item.id !== id)
    })
  }
  await deleteDoc(doc(db, COLLECTIONS.events, id))
}

/* ---------------------------------- users --------------------------------- */

export async function fetchUsers() {
  if (DEMO_MODE) {
    return [...readDemo().users].map((user) => ({ ...user }))
  }
  const snap = await getDocs(collection(db, COLLECTIONS.users))
  return snap.docs.map((item) => ({ ...item.data(), uid: item.id }))
}

export async function updateUser(uid, patch) {
  if (DEMO_MODE) {
    return writeDemo((data) => {
      const index = data.users.findIndex((item) => item.uid === uid)
      if (index >= 0) data.users[index] = { ...data.users[index], ...patch }
    })
  }
  await updateDoc(doc(db, COLLECTIONS.users, uid), patch)
}

export async function fetchUser(uid) {
  if (DEMO_MODE) {
    const user = readDemo().users.find((item) => item.uid === uid)
    return user ? { ...user } : null
  }
  const snap = await getDoc(doc(db, COLLECTIONS.users, uid))
  return snap.exists() ? { ...snap.data(), uid: snap.id } : null
}

export async function createUserProfile(uid, payload) {
  const clean = {
    name: payload.name,
    email: payload.email,
    role: 'member',
    status: 'pending',
    departmentId: payload.departmentId || null,
    position: '',
    bio: '',
    createdAt: new Date().toISOString(),
  }
  if (DEMO_MODE) return clean
  await setDoc(doc(db, COLLECTIONS.users, uid), { ...clean, createdAt: serverTimestamp() })
  return clean
}

/* ------------------------------- sample data ------------------------------ */

export async function seedSampleContent(profile) {
  if (DEMO_MODE) {
    resetDemo()
    return
  }
  const batch = writeBatch(db)
  demoDepartments.forEach((department) => {
    batch.set(doc(db, COLLECTIONS.departments, department.id), {
      ...department,
      createdAt: serverTimestamp(),
    })
  })
  demoPosts.slice(0, 4).forEach((post) => {
    const { id, ...rest } = post
    batch.set(doc(db, COLLECTIONS.posts, id), {
      ...rest,
      authorId: profile?.uid || post.authorId,
      authorName: profile?.name || post.authorName,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  })
  demoEvents.slice(0, 3).forEach((event) => {
    const { id, ...rest } = event
    batch.set(doc(db, COLLECTIONS.events, id), { ...rest, createdAt: serverTimestamp() })
  })
  await batch.commit()
}

export { resetDemo }
