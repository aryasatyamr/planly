import { Link, NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const menu = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/my-day', label: 'My Day' },
  { to: '/projects', label: 'Projects' },
  { to: '/tasks', label: 'Tasks' },
  { to: '/calendar', label: 'Calendar' },
  { to: '/notes', label: 'Notes' },
  { to: '/settings', label: 'Settings' },
]

function AppLayout() {
  const { user, logout } = useApp()
  const navigate = useNavigate()

  // belum login -> kembali ke halaman login/register
  if (!user) return <Navigate to="/auth" replace />

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-50 text-gray-800">
      <aside className="md:w-56 bg-white border-b md:border-b-0 md:border-r border-gray-100 p-4">
        <Link
          to="/"
          className="block text-2xl font-bold text-orange-600 mb-4 no-underline"
        >
          Planly
        </Link>

        <nav className="flex md:flex-col gap-1 overflow-x-auto">
          {menu.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                'px-3 py-2 rounded-lg whitespace-nowrap no-underline ' +
                (isActive ? 'bg-orange-500 text-white' : 'text-gray-600 hover:bg-orange-50')
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="mt-4 text-sm text-gray-500 hover:text-orange-600"
        >
          Logout
        </button>
      </aside>

      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  )
}

export default AppLayout