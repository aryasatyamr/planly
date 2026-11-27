import { useState } from 'react'
import { useApp } from '../context/AppContext'
import TaskItem from '../components/TaskItem'
import { bandingDeadline, dateKey, todayKey } from '../utils/date'

const NAMA_BULAN = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]
const NAMA_HARI = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']

function Calendar() {
  const { tasks } = useApp()

  const sekarang = new Date()
  const [bulan, setBulan] = useState(new Date(sekarang.getFullYear(), sekarang.getMonth(), 1))
  const [dipilih, setDipilih] = useState(todayKey())

  const tahun = bulan.getFullYear()
  const idx = bulan.getMonth()
  const jumlahHari = new Date(tahun, idx + 1, 0).getDate()
  const offset = (new Date(tahun, idx, 1).getDay() + 6) % 7 // minggu dimulai Senin

  // isi kalender: sel kosong dulu, lalu tanggal 1..jumlahHari
  const sel = []
  for (let i = 0; i < offset; i++) sel.push(null)
  for (let d = 1; d <= jumlahHari; d++) sel.push(d)

  const tugasPadaTanggal = (key) =>
    tasks.filter((t) => t.deadline && t.deadline.slice(0, 10) === key)

  const gantiBulan = (selisih) => setBulan(new Date(tahun, idx + selisih, 1))

  // rencana 7 hari ke depan
  const batas = dateKey(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
  const rencana = tasks
    .filter((t) => {
      if (t.selesai || !t.deadline) return false
      const key = t.deadline.slice(0, 10)
      return key >= todayKey() && key <= batas
    })
    .sort(bandingDeadline)

  const tugasDipilih = tugasPadaTanggal(dipilih).sort(bandingDeadline)

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Calendar</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => gantiBulan(-1)}
              className="px-3 py-1 rounded-lg text-gray-600 hover:bg-orange-50"
            >
              &larr;
            </button>
            <h3 className="font-bold text-gray-800">
              {NAMA_BULAN[idx]} {tahun}
            </h3>
            <button
              onClick={() => gantiBulan(1)}
              className="px-3 py-1 rounded-lg text-gray-600 hover:bg-orange-50"
            >
              &rarr;
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-sm">
            {NAMA_HARI.map((h) => (
              <div key={h} className="py-1 font-semibold text-gray-500">
                {h}
              </div>
            ))}

            {sel.map((hari, i) => {
              if (hari === null) return <div key={'kosong-' + i} />
              const key = dateKey(new Date(tahun, idx, hari))
              const jumlah = tugasPadaTanggal(key).length
              const aktif = key === dipilih
              const hariIni = key === todayKey()
              return (
                <button
                  key={key}
                  onClick={() => setDipilih(key)}
                  className={
                    'py-2 rounded-lg border ' +
                    (aktif
                      ? 'bg-orange-500 text-white border-orange-500'
                      : hariIni
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-gray-700 hover:bg-orange-50')
                  }
                >
                  <span className="block">{hari}</span>
                  <span className="block text-xs">{jumlah > 0 ? jumlah + ' tugas' : ' '}</span>
                </button>
              )
            })}
          </div>
        </section>

        <div className="space-y-8">
          <section>
            <h3 className="text-lg font-bold text-gray-800 mb-3">Tugas tanggal {dipilih}</h3>
            {tugasDipilih.length === 0 ? (
              <p className="text-gray-500">Tidak ada tugas di tanggal ini.</p>
            ) : (
              <ul className="space-y-3">
                {tugasDipilih.map((task) => (
                  <TaskItem key={task.id} task={task} showActions={false} />
                ))}
              </ul>
            )}
          </section>

          <section>
            <h3 className="text-lg font-bold text-gray-800 mb-3">Rencana 7 hari ke depan</h3>
            {rencana.length === 0 ? (
              <p className="text-gray-500">Belum ada rencana.</p>
            ) : (
              <ul className="space-y-3">
                {rencana.map((task) => (
                  <TaskItem key={task.id} task={task} showActions={false} />
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

export default Calendar