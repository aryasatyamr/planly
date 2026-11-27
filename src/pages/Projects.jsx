import { useState } from 'react'
import { useApp } from '../context/AppContext'

function Projects() {
  const { projects, tasks, addItem, removeItem } = useApp()
  const [nama, setNama] = useState('')
  const [deskripsi, setDeskripsi] = useState('')

  const tambah = (e) => {
    e.preventDefault()
    if (nama.trim() === '') return
    addItem('projects', { nama: nama.trim(), deskripsi: deskripsi.trim() })
    setNama('')
    setDeskripsi('')
  }

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400'

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Projects</h2>

      <form
        onSubmit={tambah}
        className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 space-y-3 mb-8 max-w-xl"
      >
        <input
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Nama project"
          className={inputClass}
        />
        <input
          value={deskripsi}
          onChange={(e) => setDeskripsi(e.target.value)}
          placeholder="Deskripsi singkat (opsional)"
          className={inputClass}
        />
        <button
          type="submit"
          className="w-full bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600"
        >
          Tambah Project
        </button>
      </form>

      {projects.length === 0 ? (
        <p className="text-gray-500">Belum ada project.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p) => {
            const terhubung = tasks.filter((t) => t.projectId === p.id)
            const selesai = terhubung.filter((t) => t.selesai).length
            return (
              <div key={p.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-orange-500">{p.nama}</h3>
                {p.deskripsi && <p className="text-gray-600 mb-2">{p.deskripsi}</p>}
                <p className="text-sm text-gray-500 mb-2">
                  {selesai} dari {terhubung.length} tugas selesai
                </p>
                <ul className="text-sm text-gray-700 mb-3">
                  {terhubung.map((t) => (
                    <li key={t.id} className={t.selesai ? 'line-through text-gray-400' : ''}>
                      - {t.judul}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => removeItem('projects', p.id)}
                  className="text-sm text-gray-500 hover:text-red-600"
                >
                  Hapus project
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Projects