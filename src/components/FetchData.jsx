import { useState, useEffect } from 'react'

function FetchData() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
      .then((res) => {
        if (!res.ok) throw new Error('Gagal mengambil data')
        return res.json()
      })
      .then((data) => {
        setTasks(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return (
    <div className="bg-orange-50 p-6 rounded-xl shadow-sm">
      <h3 className="text-xl font-bold mb-3 text-orange-500">Tugas Dummy</h3>

      {loading && <p className="text-gray-600">Memuat tugas...</p>}
      {error && <p className="text-red-600">{error}</p>}

      <ul>
        {tasks.map((task) => (
          <li key={task.id} className="py-1 text-gray-700">
            <span>{task.title}</span>{' '}
            <span className="text-sm text-orange-600">
              ({task.completed ? 'Selesai' : 'Belum selesai'})
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FetchData