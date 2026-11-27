import { useState } from 'react'
import { useApp } from '../context/AppContext'

function Notes() {
  const { notes, addItem, removeItem } = useApp()
  const [judul, setJudul] = useState('')
  const [isi, setIsi] = useState('')

  const tambah = (e) => {
    e.preventDefault()
    if (judul.trim() === '' && isi.trim() === '') return
    addItem('notes', {
      judul: judul.trim() || 'Tanpa judul',
      isi: isi.trim(),
      dibuat: new Date().toLocaleDateString('id-ID'),
    })
    setJudul('')
    setIsi('')
  }

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400'

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Notes</h2>

      <form
        onSubmit={tambah}
        className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 space-y-3 mb-8 max-w-xl"
      >
        <input
          value={judul}
          onChange={(e) => setJudul(e.target.value)}
          placeholder="Judul catatan"
          className={inputClass}
        />
        <textarea
          value={isi}
          onChange={(e) => setIsi(e.target.value)}
          placeholder="Tulis catatan..."
          rows="4"
          className={inputClass}
        />
        <button
          type="submit"
          className="w-full bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600"
        >
          Simpan Catatan
        </button>
      </form>

      {notes.length === 0 ? (
        <p className="text-gray-500">Belum ada catatan.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((n) => (
            <div key={n.id} className="bg-orange-50 p-5 rounded-xl shadow-sm">
              <h3 className="font-bold text-orange-600">{n.judul}</h3>
              <p className="text-xs text-gray-500 mb-2">{n.dibuat}</p>
              <p className="text-gray-700 whitespace-pre-wrap mb-3">{n.isi}</p>
              <button
                onClick={() => removeItem('notes', n.id)}
                className="text-sm text-gray-500 hover:text-red-600"
              >
                Hapus
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Notes