import { useState } from 'react'
import { useApp } from '../context/AppContext'
import TaskItem from '../components/TaskItem'
import { bandingDeadline, todayKey } from '../utils/date'

function MyDay() {
  const { tasks, addItem } = useApp()
  const [judul, setJudul] = useState('')

  const hariIni = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  // tugas My Day = ditandai My Day, atau deadline-nya hari ini
  const tugasHariIni = tasks
    .filter((t) => t.myDay || (t.deadline && t.deadline.slice(0, 10) === todayKey()))
    .sort(bandingDeadline)

  const tambah = (e) => {
    e.preventDefault()
    if (judul.trim() === '') return
    addItem('tasks', {
      judul: judul.trim(),
      prioritas: 'sedang',
      deadline: '',
      selesai: false,
      projectId: null,
      myDay: true,
    })
    setJudul('')
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-1">My Day</h2>
      <p className="text-gray-600 mb-6">{hariIni}</p>

      <form onSubmit={tambah} className="flex gap-2 mb-6 max-w-xl">
        <input
          value={judul}
          onChange={(e) => setJudul(e.target.value)}
          placeholder="Apa yang mau kamu kerjakan hari ini?"
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <button
          type="submit"
          className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600"
        >
          Tambah
        </button>
      </form>

      {tugasHariIni.length === 0 ? (
        <p className="text-gray-500">Belum ada rencana untuk hari ini.</p>
      ) : (
        <ul className="space-y-3 max-w-2xl">
          {tugasHariIni.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </ul>
      )}
    </div>
  )
}

export default MyDay