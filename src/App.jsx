import { Routes, Route, Navigate } from 'react-router-dom'

// Layouts
import PublicLayout from './layouts/PublicLayout'
import AdminLayout from './layouts/AdminLayout'

// Public pages
import Home from './pages/Home'
import Forces from './pages/Forces'
import ForceDetail from './pages/ForceDetail'
import About from './pages/About'
import NotFound from './pages/NotFound'

// Admin pages
import AdminLogin from './pages/AdminLogin'
import AdminOverview from './pages/admin/AdminOverview'
import AdminForcesList from './pages/admin/AdminForcesList'
import AdminForceEdit from './pages/admin/AdminForceEdit'
import AdminHomeSettings from './pages/admin/AdminHomeSettings'

// Guards
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    <Routes>

      {/* ── Public routes (with Navbar + Footer) ── */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/forces" element={<Forces />} />
        <Route path="/forces/:slug" element={<ForceDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* ── Admin routes (with AdminLayout, protected) ── */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminOverview />} />
        <Route path="forces" element={<AdminForcesList />} />
        <Route path="forces/:slug" element={<AdminForceEdit />} />
        <Route path="home-settings" element={<AdminHomeSettings />} />
      </Route>

    </Routes>
  )
}
