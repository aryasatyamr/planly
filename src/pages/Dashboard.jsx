import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import TaskItem from '../components/TaskItem'
import { bandingDeadline } from '../utils/date'

function StatCard({ label, value }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
      <p className="text-3xl font-bold text-orange-500">{value}</p>
      <p className="text-gray-600">{label}</p>
    </div>
  )
}

function Dashboard() {
  const { user, tasks, projects } = useApp()

  const belum = tasks.filter((t) => !t.selesai)
  const selesai = tasks.filter((t) => t.selesai)

  // pengingat: belum selesai dan deadline sudah lewat / dalam 24 jam ke depan
  const batas = new Date(Date.now() + 24 * 60 * 60 * 1000)
  const pengingat = belum
    .filter((t) => t.deadline && new Date(t.deadline) <= batas)
    .sort(bandingDeadline)

  const mendatang = belum
    .filter((t) => t.deadline && new Date(t.deadline) > batas)
    .sort(bandingDeadline)
    .slice(0, 5)

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-1">Halo, {user.name}!</h2>
      <p className="text-gray-600 mb-6">Ini gambaran keseluruhan aktivitas kamu.</p>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <StatCard label="Tugas belum selesai" value={belum.length} />
        <StatCard label="Tugas selesai" value={selesai.length} />
        <StatCard label="Project" value={projects.length} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section>
          <h3 className="text-lg font-bold text-gray-800 mb-3">Pengingat</h3>
          {pengingat.length === 0 ? (
            <p className="text-gray-500">Tidak ada yang mendesak. Aman!</p>
          ) : (
            <ul className="space-y-3">
              {pengingat.map((task) => (
                <TaskItem key={task.id} task={task} showActions={false} />
              ))}
            </ul>
          )}
        </section>

        <section>
          <h3 className="text-lg font-bold text-gray-800 mb-3">Tugas mendatang</h3>
          {mendatang.length === 0 ? (
            <p className="text-gray-500">Belum ada tugas mendatang.</p>
          ) : (
            <ul className="space-y-3">
              {mendatang.map((task) => (
                <TaskItem key={task.id} task={task} showActions={false} />
              ))}
            </ul>
          )}
        </section>
      </div>

      {tasks.length === 0 && (
        <p className="mt-8 text-gray-600">
          Belum ada tugas.{' '}
          <Link to="/tasks" className="text-orange-600">
            Tambah tugas pertama kamu
          </Link>
        </p>
      )}
    </div>
  )
}

export default Dashboard