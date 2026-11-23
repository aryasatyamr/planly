import { useState } from 'react'

function Counter() {
  const [selesai, setSelesai] = useState(0)

  return (
    <div className="bg-orange-50 p-6 rounded-xl shadow-sm">
      <h3 className="text-xl font-bold mb-3 text-orange-500">
        Tugas Selesai
      </h3>

      <p className="text-4xl font-bold text-gray-800 mb-4">{selesai}</p>

      <div className="flex gap-2">
        <button
          onClick={() => setSelesai(selesai + 1)}
          className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600"
        >
          Tambah
        </button>
        <button
          onClick={() => setSelesai(selesai - 1)}
          className="bg-white text-orange-600 border border-orange-500 px-4 py-2 rounded-lg"
        >
          Kurang
        </button>
      </div>
    </div>
  )
}

export default Counter