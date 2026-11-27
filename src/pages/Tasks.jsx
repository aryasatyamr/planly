import { useState } from 'react'
import { useApp } from '../context/AppContext'
import TaskItem from '../components/TaskItem'
import { bandingDeadline } from '../utils/date'

const formAwal = { judul: '', prioritas: 'sedang', deadline: '', projectId: '' }

function Tasks() {
  const { tasks, projects, addItem } = useApp()
  const [form, setForm] = useState(formAwal)
  const [filter, setFilter] = useState('semua') // 'semua' | 'belum' | 'selesai'

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const tambah = (e) => {
    e.preventDefault()
    if (form.judul.trim() === '') return
    addItem('tasks', {
      judul: form.judul.trim(),
      prioritas: form.prioritas,
      deadline: form.deadline,
      selesai: false,
      projectId: form.projectId ? Number(form.projectId) : null,
      myDay: false,
    })
    setForm(formAwal)
  }

  const tampil = tasks
    .filter((t) => {
      if (filter === 'belum') return !t.selesai
      if (filter === 'selesai') return t.selesai
      return true
    })
    .sort(bandingDeadline)

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-orange-400'

  const filterClass = (nilai) =>
    'px-4 py-1 rounded-full text-sm ' +
    (filter === nilai
      ? 'bg-orange-500 text-white'
      : 'bg-white text-gray-600 border border-gray-200 hover:bg-orange-50')

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Tasks</h2>

      <form
        onSubmit={tambah}
        className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-3 mb-8 max-w-3xl"
      >
        <input
          name="judul"
          value={form.judul}
          onChange={handleChange}
          placeholder="Judul tugas"
          className={inputClass + ' md:col-span-2'}
        />

        <select name="prioritas" value={form.prioritas} onChange={handleChange} className={inputClass}>
          <option value="tinggi">Prioritas tinggi</option>
          <option value="sedang">Prioritas sedang</option>
          <option value="rendah">Prioritas rendah</option>
        </select>

        <input
          name="deadline"
          type="datetime-local"
          value={form.deadline}
          onChange={handleChange}
          className={inputClass}
        />

        <select name="projectId" value={form.projectId} onChange={handleChange} className={inputClass + ' md:col-span-2'}>
          <option value="">Tanpa project</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nama}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="md:col-span-2 bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600"
        >
          Tambah Tugas
        </button>
      </form>

      <div className="flex gap-2 mb-4">
        <button onClick={() => setFilter('semua')} className={filterClass('semua')}>
          Semua
        </button>
        <button onClick={() => setFilter('belum')} className={filterClass('belum')}>
          Belum selesai
        </button>
        <button onClick={() => setFilter('selesai')} className={filterClass('selesai')}>
          Selesai
        </button>
      </div>

      {tampil.length === 0 ? (
        <p className="text-gray-500">Tidak ada tugas.</p>
      ) : (
        <ul className="space-y-3 max-w-3xl">
          {tampil.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </ul>
      )}
    </div>
  )
}

export default Tasks