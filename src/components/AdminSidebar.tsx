import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { logoutAdmin } from '../utils/auth';
import { 
  LayoutDashboard, 
  Package, 
  Newspaper, 
  LogOut,
  Satellite
} from 'lucide-react';

const AdminSidebar: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login', { replace: true });
  };

  const navigation = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Produits', href: '/admin/products', icon: Package },
    { name: 'Actualités', href: '/admin/news', icon: Newspaper },
  ];

  return (
    <aside className="fixed top-0 left-0 h-screen w-72 max-w-80 bg-gradient-to-br from-slate-900 via-cyan-900 to-slate-800 shadow-2xl rounded-3xl flex flex-col z-50 transition-all duration-300">
      <div className="h-24 flex items-center justify-center border-b border-cyan-700/30 mb-2">
        <NavLink 
          to="/admin" 
          className="block px-8 py-6 m-0 text-lg whitespace-nowrap text-white"
        >
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="satellite-waves w-14 h-14 flex items-center justify-center bg-cyan-800/20 rounded-full shadow-lg">
                <Satellite className="w-8 h-8 text-cyan-400" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-extrabold bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent tracking-wide">
                AHSat
              </span>
              <span className="text-sm text-cyan-200 -mt-1">Administration</span>
            </div>
          </div>
        </NavLink>
      </div>

      <hr className="h-px my-2 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent border-0" />

      <div className="flex-1 overflow-y-auto py-4 px-2">
        <ul className="flex flex-col gap-2">
          {navigation.map((item) => (
            <li key={item.name} className="w-full">
              <NavLink
                to={item.href}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-5 py-3 rounded-xl font-semibold text-base transition-all duration-200 shadow-sm group ${
                    isActive
                      ? 'bg-cyan-700/90 text-white scale-105 shadow-cyan-500/20'
                      : 'text-cyan-100 hover:bg-cyan-800/70 hover:text-white hover:scale-105'
                  }`
                }
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-900/30 group-hover:bg-cyan-800/40 transition-all">
                  <item.icon className="w-6 h-6 text-cyan-300" />
                </div>
                <span className="ml-1 duration-300 opacity-100 pointer-events-none ease text-lg">
                  {item.name}
                </span>
              </NavLink>
            </li>
          ))}
          
          <li className="w-full mt-2">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-5 py-3 rounded-xl font-semibold text-base transition-all duration-200 text-cyan-100 hover:bg-red-600/80 hover:text-white hover:scale-105 w-full text-left shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-900/20">
                <LogOut className="w-6 h-6 text-red-400" />
              </div>
              <span className="ml-1 duration-300 opacity-100 pointer-events-none ease text-lg">
                Déconnexion
              </span>
            </button>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default AdminSidebar; 