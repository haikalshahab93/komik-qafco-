import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { auth, db, isFirebaseConfigured } from '../lib/firebase'
import { makeId, readDemo, readSession, setSession, subscribeDemo, writeDemo } from '../lib/demoStore'

const AuthContext = createContext(null)

const ERROR_MESSAGES = {
  'auth/invalid-email': 'Format email tidak valid.',
  'auth/user-disabled': 'Akun ini dinonaktifkan.',
  'auth/user-not-found': 'Akun tidak ditemukan.',
  'auth/wrong-password': 'Kata sandi salah.',
  'auth/invalid-credential': 'Email atau kata sandi salah.',
  'auth/email-already-in-use': 'Email ini sudah terdaftar.',
  'auth/weak-password': 'Kata sandi minimal 6 karakter.',
  'auth/too-many-requests': 'Terlalu banyak percobaan. Coba lagi beberapa saat.',
  'auth/network-request-failed': 'Jaringan bermasalah. Periksa koneksi Anda.',
  'permission-denied': 'Akses ditolak. Hubungi administrator.',
  'unavailable': 'Layanan sedang tidak tersedia. Coba lagi.',
}

function friendlyError(error) {
  const code = error?.code || ''
  return ERROR_MESSAGES[code] || error?.message || 'Terjadi kesalahan. Coba lagi.'
}

export function AuthProvider({ children }) {
  const demoMode = !isFirebaseConfigured
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadDemoProfile = useCallback(() => {
    const uid = readSession()
    if (!uid) {
      setProfile(null)
      return
    }
    const found = readDemo().users.find((item) => item.uid === uid)
    setProfile(found ? { ...found } : null)
  }, [])

  useEffect(() => {
    if (demoMode) {
      loadDemoProfile()
      setLoading(false)
      return subscribeDemo(loadDemoProfile)
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setProfile(null)
        setLoading(false)
        return
      }
      try {
        const snap = await getDoc(doc(db, 'users', user.uid))
        if (snap.exists()) {
          setProfile({ ...snap.data(), uid: user.uid, email: user.email })
        } else {
          await setDoc(doc(db, 'users', user.uid), {
            name: user.displayName || user.email?.split('@')[0] || 'Anggota',
            email: user.email,
            role: 'member',
            status: 'pending',
            departmentId: null,
            position: '',
            bio: '',
            createdAt: new Date().toISOString(),
          })
          setProfile({
            uid: user.uid,
            name: user.displayName || user.email,
            email: user.email,
            role: 'member',
            status: 'pending',
            departmentId: null,
          })
        }
      } catch (error) {
        console.error('Gagal memuat profil:', error)
        setProfile({ uid: user.uid, email: user.email, name: user.email, role: 'member', status: 'pending' })
      } finally {
        setLoading(false)
      }
    })
    return unsubscribe
  }, [demoMode, loadDemoProfile])

  const signIn = useCallback(
    async (email, password) => {
      if (demoMode) {
        const user = readDemo().users.find(
          (item) => item.email.toLowerCase() === email.trim().toLowerCase(),
        )
        if (!user || user.password !== password) {
          throw new Error('Email atau kata sandi salah.')
        }
        setSession(user.uid)
        setProfile({ ...user })
        return user
      }
      const credential = await signInWithEmailAndPassword(auth, email.trim(), password)
      return credential.user
    },
    [demoMode],
  )

  const signUp = useCallback(
    async ({ name, email, password, departmentId }) => {
      if (demoMode) {
        const exists = readDemo().users.some(
          (item) => item.email.toLowerCase() === email.trim().toLowerCase(),
        )
        if (exists) throw new Error('Email ini sudah terdaftar.')
        if (password.length < 6) throw new Error('Kata sandi minimal 6 karakter.')
        const uid = makeId('u')
        writeDemo((data) => {
          data.users.push({
            uid,
            id: uid,
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password,
            role: 'member',
            status: 'pending',
            departmentId: departmentId || null,
            position: '',
            bio: '',
            createdAt: new Date().toISOString(),
          })
        })
        setSession(uid)
        setProfile({ ...readDemo().users.find((item) => item.uid === uid) })
        return
      }
      const credential = await createUserWithEmailAndPassword(auth, email.trim(), password)
      await setDoc(doc(db, 'users', credential.user.uid), {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        role: 'member',
        status: 'pending',
        departmentId: departmentId || null,
        position: '',
        bio: '',
        createdAt: new Date().toISOString(),
      })
      setProfile({
        uid: credential.user.uid,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        role: 'member',
        status: 'pending',
        departmentId: departmentId || null,
      })
    },
    [demoMode],
  )

  const signOutUser = useCallback(async () => {
    if (demoMode) {
      setSession(null)
      setProfile(null)
      return
    }
    await signOut(auth)
    setProfile(null)
  }, [demoMode])

  const refreshProfile = useCallback(async () => {
    if (demoMode) {
      loadDemoProfile()
      return
    }
    if (!auth?.currentUser) return
    const snap = await getDoc(doc(db, 'users', auth.currentUser.uid))
    if (snap.exists()) setProfile({ ...snap.data(), uid: snap.id })
  }, [demoMode, loadDemoProfile])

  const value = useMemo(
    () => ({
      profile,
      user: profile,
      loading,
      demoMode,
      isAuthenticated: Boolean(profile),
      isActive: profile?.status === 'active',
      isAdmin: profile?.role === 'admin',
      isLeader: profile?.role === 'leader',
      signIn,
      signUp,
      signOut: signOutUser,
      refreshProfile,
      friendlyError,
    }),
    [profile, loading, demoMode, signIn, signUp, signOutUser, refreshProfile],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth harus dipakai di dalam AuthProvider')
  return context
}
