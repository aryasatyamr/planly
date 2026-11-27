import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import AppLayout from './components/AppLayout'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import MyDay from './pages/MyDay'
import Tasks from './pages/Tasks'
import Calendar from './pages/Calendar'
import Projects from './pages/Projects'
import Notes from './pages/Notes'
import Settings from './pages/Settings'

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Routes>
          {/* halaman umum */}
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />

          {/* halaman setelah login (pakai sidebar) */}
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/my-day" element={<MyDay />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          {/* alamat lain -> balik ke beranda */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppProvider>
    </BrowserRouter>
  )
}

export default App