import { useState } from 'react'

function TodoList() {
  const [tasks, setTasks] = useState([])
  const [judul, setJudul] = useState('')
  const [prioritas, setPrioritas] = useState('sedang')
  const [deadline, setDeadline] = useState('')

  const tambahTask = () => {
    if (judul.trim() === '') return
    const taskBaru = {
      id: Date.now(),
      judul: judul,
      prioritas: prioritas,
      deadline: deadline,
      selesai: false,
    }
    setTasks([...tasks, taskBaru])
    setJudul('')
    setDeadline('')
  }

  const toggleSelesai = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, selesai: !task.selesai } : task
      )
    )
  }

  const hapusTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  return (
    <div className="bg-orange-50 p-6 rounded-xl shadow-sm">
      <h3 className="text-xl font-bold mb-3 text-orange-500">Daftar Tugas</h3>

      <div className="space-y-2 mb-4">
        <input
          value={judul}
          onChange={(e) => setJudul(e.target.value)}
          placeholder="Judul tugas..."
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
        />
        <select
          value={prioritas}
          onChange={(e) => setPrioritas(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-white"
        >
          <option value="tinggi">Prioritas tinggi</option>
          <option value="sedang">Prioritas sedang</option>
          <option value="rendah">Prioritas rendah</option>
        </select>
        <input
          type="datetime-local"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
        />
        <button
          onClick={tambahTask}
          className="w-full bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600"
        >
          Tambah Tugas
        </button>
      </div>

      <ul className="space-y-2">
        {tasks.map((task) => (
          <li key={task.id} className="bg-white p-3 rounded-lg text-gray-700">
            <div className="flex justify-between items-center">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={task.selesai}
                  onChange={() => toggleSelesai(task.id)}
                  className="mr-2"
                />
                <span className={task.selesai ? 'line-through text-gray-400' : ''}>
                  {task.judul}
                </span>
              </label>
              <button
                onClick={() => hapusTask(task.id)}
                className="text-orange-600 hover:text-orange-800"
              >
                Hapus
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              Prioritas {task.prioritas}
              {task.deadline && ` · Deadline ${task.deadline.replace('T', ' ')}`}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TodoList