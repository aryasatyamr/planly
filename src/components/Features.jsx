const features = [
    {
      title: 'Task',
      description: 'Mencatat dan mengelola daftar tugas yang perlu dikerjakan.',
    },
    {
      title: 'Deadline',
      description: 'Menentukan batas waktu agar tugas selesai tepat waktu.',
    },
    {
      title: 'Priority',
      description: 'Mengatur tingkat kepentingan setiap tugas.',
    },
    {
      title: 'Status',
      description: 'Memantau perkembangan tugas hingga selesai.',
    },
  ]
  
  function Features() {
    return (
      <section id="features" className="px-10 py-16 bg-orange-50">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Our <span className="text-orange-500">Features</span>
          </h2>
          <p className="text-gray-600">
            Fitur sederhana untuk membantu mengelola tugas.
          </p>
        </div>
  
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div key={feature.title} className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-xl font-bold mb-3 text-orange-500">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    )
  }
  
  export default Features