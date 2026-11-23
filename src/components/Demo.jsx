import Counter from './Counter'
import TodoList from './TodoList'
import FetchData from './FetchData'

function Demo() {
  return (
    <section className="px-10 py-16 bg-white">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-3">
          Try <span className="text-orange-500">Planly</span>
        </h2>
        <p className="text-gray-600">Coba komponen interaktifnya di sini.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Counter />
        <TodoList />
        <FetchData />
      </div>
    </section>
  )
}

export default Demo