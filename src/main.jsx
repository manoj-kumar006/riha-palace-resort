import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AdminLogin from './components/admin/AdminLogin.jsx'
import AdminDashboard from './components/admin/AdminDashboard.jsx'

const path = window.location.pathname.replace(/\/+$/, '') || '/';
let page = <App />;

if (path === '/admin/login') {
  page = <AdminLogin />;
} else if (path === '/admin' || path.startsWith('/admin/')) {
  page = <AdminDashboard />;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {page}
  </StrictMode>,
)
