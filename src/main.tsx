import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@swastik/core/context/AuthContext';
import AdminApp from '@swastik/core/admin/AdminApp';
import '@swastik/core/components/viewer3d/viewer3d.css';

createRoot(document.getElementById('root')!).render(
  <AuthProvider>
    <BrowserRouter basename="/">
      <Routes>
        {/* Standalone Staff Workspace: mount AdminApp at both "/" and "/admin/*" so
            legacy /admin/* deep links (login, layouts, ...) never blank-screen. */}
        <Route path="/*" element={<AdminApp />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>,
);
