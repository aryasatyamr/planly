const BULAN_SINGKAT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']

function pad(n) {
  return String(n).padStart(2, '0')
}

// Date -> 'YYYY-MM-DD' (waktu lokal)
export function dateKey(date) {
  return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate())
}

export function todayKey() {
  return dateKey(new Date())
}

// '2026-11-20T23:59' -> '20 Nov 2026, 23:59'
export function formatDeadline(value) {
  if (!value) return 'Tanpa deadline'
  const [tanggal, jam] = value.split('T')
  const [tahun, bulan, hari] = tanggal.split('-')
  const teks = Number(hari) + ' ' + BULAN_SINGKAT[Number(bulan) - 1] + ' ' + tahun
  return jam ? teks + ', ' + jam : teks
}

// tugas belum selesai dan deadline-nya sudah lewat
export function isOverdue(task) {
  return !task.selesai && Boolean(task.deadline) && new Date(task.deadline) < new Date()
}

// dipakai di sort(): deadline paling dekat di atas, tanpa deadline di bawah
export function bandingDeadline(a, b) {
  return (a.deadline || '9999').localeCompare(b.deadline || '9999')
}