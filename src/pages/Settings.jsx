import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function Settings() {
  const { user, updateName, resetData, logout } = useApp()
  const navigate = useNavigate()
  const [nama, setNama] = useState(user.name)
  const [pesan, setPesan] = useState('')

  const simpanNama = (e) => {
    e.preventDefault()
    if (nama.trim() === '') return
    updateName(nama.trim())
    setPesan('Nama berhasil disimpan')
  }

  const hapusSemua = () => {
    if (window.confirm('Hapus semua tugas, project, dan catatan?')) {
      resetData()
      setPesan('Semua data sudah dihapus')
    }
  }

  const keluar = () => {
    logout()
    navigate('/')
  }

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400'

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Settings</h2>

      <div className="space-y-6 max-w-xl">
        <section className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-1">Akun</h3>
          <p className="text-gray-600 mb-3">Email: {user.email}</p>
          <form onSubmit={simpanNama} className="space-y-3">
            <input value={nama} onChange={(e) => setNama(e.target.value)} className={inputClass} />
            <button
              type="submit"
              className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600"
            >
              Simpan nama
            </button>
          </form>
        </section>

        <section className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-1">Data</h3>
          <p className="text-gray-600 mb-3">
            Menghapus semua tugas, project, goals, dan catatan milik akun ini.
          </p>
          <button
            onClick={hapusSemua}
            className="border border-red-500 text-red-600 px-4 py-2 rounded-lg hover:bg-red-50"
          >
            Hapus semua data
          </button>
        </section>

        <section className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-3">Keluar</h3>
          <button
            onClick={keluar}
            className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900"
          >
            Logout
          </button>
        </section>

        {pesan && <p className="text-orange-600">{pesan}</p>}
      </div>
    </div>
  )
}

export default Settings