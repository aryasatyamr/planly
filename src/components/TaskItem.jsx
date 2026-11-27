import { useApp } from '../context/AppContext'
import { formatDeadline, isOverdue } from '../utils/date'

const warnaPrioritas = {
  tinggi: 'bg-red-100 text-red-700',
  sedang: 'bg-yellow-100 text-yellow-700',
  rendah: 'bg-green-100 text-green-700',
}

function TaskItem({ task, showActions = true }) {
    const { projects, updateItem, removeItem } = useApp()

  const project = projects.find((p) => p.id === task.projectId)

  const info = [formatDeadline(task.deadline)]
  if (project) info.push(project.nama)

  return (
    <li className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
      <div className="flex items-start justify-between gap-3">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={task.selesai}
            onChange={() => updateItem('tasks', task.id, { selesai: !task.selesai })}
            className="mt-1"
          />
          <span>
            <span
              className={
                'block font-semibold ' +
                (task.selesai ? 'line-through text-gray-400' : 'text-gray-800')
              }
            >
              {task.judul}
            </span>
            <span className="block text-sm text-gray-500">{info.join(' · ')}</span>
            {isOverdue(task) && (
              <span className="block text-sm text-red-600">Lewat deadline</span>
            )}
          </span>
        </label>

        <span className={'text-xs px-2 py-1 rounded-full ' + warnaPrioritas[task.prioritas]}>
          {task.prioritas}
        </span>
      </div>

      {showActions && (
        <div className="mt-3 flex gap-4 text-sm">
          <button
            onClick={() => updateItem('tasks', task.id, { myDay: !task.myDay })}
            className="text-orange-600 hover:text-orange-800"
          >
            {task.myDay ? 'Keluarkan dari My Day' : 'Tambah ke My Day'}
          </button>
          <button
            onClick={() => removeItem('tasks', task.id)}
            className="text-gray-500 hover:text-red-600"
          >
            Hapus
          </button>
        </div>
      )}
    </li>
  )
}

export default TaskItem