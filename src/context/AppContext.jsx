import { createContext, useContext, useEffect, useState } from 'react'

const AppContext = createContext(null)

const USERS_KEY = 'planly_users'
const SESSION_KEY = 'planly_session'
const dataKey = (email) => 'planly_data_' + email
const emptyData = { tasks: [], projects: [], notes: [] }

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch (e) {
    return fallback
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    // abaikan kalau localStorage tidak tersedia
  }
}

export function AppProvider({ children }) {
  // user yang sedang login: { name, email } atau null
  const [user, setUser] = useState(() => read(SESSION_KEY, null))

  // semua data milik user itu: tasks, projects, goals, notes
  const [data, setData] = useState(() => {
    const session = read(SESSION_KEY, null)
    return session ? read(dataKey(session.email), emptyData) : emptyData
  })

  // simpan data ke localStorage setiap kali berubah
  useEffect(() => {
    if (user) write(dataKey(user.email), data)
  }, [user, data])

  // ---------- AUTH (simulasi, tanpa server) ----------
  const register = (name, email, password) => {
    const users = read(USERS_KEY, [])
    if (users.some((u) => u.email === email)) {
      return { ok: false, message: 'Email sudah terdaftar' }
    }
    write(USERS_KEY, [...users, { name, email, password }])
    const session = { name, email }
    write(SESSION_KEY, session)
    setUser(session)
    setData(emptyData)
    return { ok: true }
  }

  const login = (email, password) => {
    const users = read(USERS_KEY, [])
    const found = users.find((u) => u.email === email && u.password === password)
    if (!found) return { ok: false, message: 'Email atau password salah' }
    const session = { name: found.name, email: found.email }
    write(SESSION_KEY, session)
    setUser(session)
    setData(read(dataKey(found.email), emptyData))
    return { ok: true }
  }

  const logout = () => {
    try {
      localStorage.removeItem(SESSION_KEY)
    } catch (e) {
      // abaikan
    }
    setUser(null)
    setData(emptyData)
  }

  const updateName = (name) => {
    const users = read(USERS_KEY, [])
    write(
      USERS_KEY,
      users.map((u) => (u.email === user.email ? { ...u, name } : u))
    )
    const session = { ...user, name }
    write(SESSION_KEY, session)
    setUser(session)
  }

  const resetData = () => setData(emptyData)

  // ---------- DATA (dipakai semua halaman) ----------
  // key = 'tasks' | 'projects' | 'goals' | 'notes'
  const addItem = (key, item) =>
    setData((d) => ({ ...d, [key]: [...d[key], { ...item, id: Date.now() }] }))

  const updateItem = (key, id, changes) =>
    setData((d) => ({
      ...d,
      [key]: d[key].map((it) => (it.id === id ? { ...it, ...changes } : it)),
    }))

  const removeItem = (key, id) =>
    setData((d) => {
      const next = { ...d, [key]: d[key].filter((it) => it.id !== id) }
      // kalau project / goal dihapus, lepaskan dari tugas yang terhubung
      if (key === 'projects') {
        next.tasks = d.tasks.map((t) => (t.projectId === id ? { ...t, projectId: null } : t))
      }
      return next
    })

  const value = {
    user,
    tasks: data.tasks,
    projects: data.projects,
    notes: data.notes,
    register,
    login,
    logout,
    updateName,
    resetData,
    addItem,
    updateItem,
    removeItem,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  return useContext(AppContext)
}