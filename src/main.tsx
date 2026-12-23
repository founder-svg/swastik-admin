import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '@swastik/core/context/AuthContext';
import AdminApp from '@swastik/core/admin/AdminApp';
import '@swastik/core/components/viewer3d/viewer3d.css';

createRoot(document.getElementById('root')!).render(
  <AuthProvider>
    <BrowserRouter basename="/">
      <AdminApp />
    </BrowserRouter>
  </AuthProvider>,
);
