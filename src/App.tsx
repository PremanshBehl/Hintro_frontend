import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { DashboardHome } from './pages/DashboardHome';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<DashboardHome />} />
          {/* Fallback for other sidebar links */}
          <Route path="history" element={<div className="p-8 text-center text-surface-500">Call History Full Page (Coming Soon)</div>} />
          <Route path="settings" element={<div className="p-8 text-center text-surface-500">Settings Page (Coming Soon)</div>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
