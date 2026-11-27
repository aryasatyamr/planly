import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function Auth() {
  const { user, login, register } = useApp()
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')

  // sudah login -> langsung ke dashboard
  if (user) return <Navigate to="/dashboard" replace />

  const isLogin = mode === 'login'

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const switchMode = (next) => {
    setMode(next)
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const email = form.email.trim().toLowerCase()

    if (!email || !form.password || (!isLogin && !form.name.trim())) {
      setError('Semua kolom wajib diisi')
      return
    }
    if (!isLogin && form.password.length < 4) {
      setError('Password minimal 4 karakter')
      return
    }

    const result = isLogin
      ? login(email, form.password)
      : register(form.name.trim(), email, form.password)

    if (!result.ok) setError(result.message)
    // kalau berhasil, user terisi dan halaman otomatis pindah ke dashboard
  }

  const tabClass = (aktif) =>
    'flex-1 py-2 rounded-lg font-semibold ' +
    (aktif ? 'bg-orange-500 text-white' : 'text-gray-600 hover:bg-orange-50')

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400'

  return (
    <div className="min-h-screen bg-orange-50 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-2xl shadow-sm w-full max-w-md">
        <h1 className="text-2xl font-bold text-orange-600 mb-1">Planly</h1>
        <p className="text-gray-600 mb-6">
          {isLogin ? 'Masuk ke akun kamu' : 'Buat akun baru'}
        </p>

        <div className="flex gap-2 mb-6">
          <button type="button" onClick={() => switchMode('login')} className={tabClass(isLogin)}>
            Login
          </button>
          <button
            type="button"
            onClick={() => switchMode('register')}
            className={tabClass(!isLogin)}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {!isLogin && (
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Nama"
              className={inputClass}
            />
          )}
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className={inputClass}
          />
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className={inputClass}
          />

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600"
          >
            {isLogin ? 'Login' : 'Daftar'}
          </button>
        </form>

        <p className="text-xs text-gray-500 mt-4">
          Akun disimpan di browser ini saja (simulasi, tanpa server).
        </p>
        <Link to="/" className="inline-block mt-3 text-sm text-orange-600 no-underline">
          &larr; Kembali ke beranda
        </Link>
      </div>
    </div>
  )
}

export default Auth