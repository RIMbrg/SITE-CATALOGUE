import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { logoutAdmin } from '../utils/auth';

const AdminNav: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin', { replace: true });
  };

  return (
    <nav className="bg-cyan-900 text-white px-4 py-3 flex items-center gap-6 shadow-md">
      <NavLink to="/admin/dashboard" className={({ isActive }) => isActive ? 'font-bold underline' : ''}>
        Dashboard
      </NavLink>
      <NavLink to="/admin/products" className={({ isActive }) => isActive ? 'font-bold underline' : ''}>
        Produits
      </NavLink>
      <NavLink to="/admin/news" className={({ isActive }) => isActive ? 'font-bold underline' : ''}>
        Actualités
      </NavLink>
      <button onClick={handleLogout} className="ml-auto bg-cyan-700 hover:bg-cyan-600 px-4 py-1 rounded text-white font-semibold transition">
        Déconnexion
      </button>
    </nav>
  );
};

export default AdminNav; 