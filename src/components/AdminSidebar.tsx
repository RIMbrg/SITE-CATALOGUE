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
    <aside className="fixed inset-y-0 flex-wrap items-center justify-between block w-full p-0 my-4 overflow-y-auto antialiased transition-transform duration-200 -translate-x-full bg-slate-900 border-0 shadow-xl dark:shadow-none dark:bg-slate-900 max-w-64 ease-nav-brand z-990 xl:ml-6 rounded-2xl xl:left-0 xl:translate-x-0">
      <div className="h-19">
        <NavLink 
          to="/admin" 
          className="block px-8 py-6 m-0 text-sm whitespace-nowrap text-white"
        >
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="satellite-waves w-10 h-10 flex items-center justify-center">
                <Satellite className="w-6 h-6 text-cyan-400" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent">
                AHSat
              </span>
              <span className="text-xs text-cyan-200 -mt-1">Administration</span>
            </div>
          </div>
        </NavLink>
      </div>

      <hr className="h-px mt-0 bg-transparent bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

      <div className="items-center block w-auto max-h-screen overflow-auto h-sidenav grow basis-full">
        <ul className="flex flex-col pl-0 mb-0">
          {navigation.map((item) => (
            <li key={item.name} className="mt-0.5 w-full">
              <NavLink
                to={item.href}
                className={({ isActive }) => 
                  `py-2.7 text-sm ease-nav-brand my-0 mx-2 flex items-center whitespace-nowrap rounded-lg px-4 font-semibold transition-colors ${
                    isActive 
                      ? 'bg-cyan-700 text-white' 
                      : 'text-cyan-100 hover:bg-slate-800 hover:text-white'
                  }`
                }
              >
                <div className="mr-2 flex h-8 w-8 items-center justify-center rounded-lg bg-center stroke-0 text-center xl:p-2.5">
                  <item.icon className="relative top-0 text-sm leading-normal text-cyan-400" />
                </div>
                <span className="ml-1 duration-300 opacity-100 pointer-events-none ease">
                  {item.name}
                </span>
              </NavLink>
            </li>
          ))}
          
          <li className="mt-0.5 w-full">
            <button
              onClick={handleLogout}
              className="py-2.7 text-sm ease-nav-brand my-0 mx-2 flex items-center whitespace-nowrap rounded-lg px-4 font-semibold transition-colors text-cyan-100 hover:bg-slate-800 hover:text-white w-full text-left"
            >
              <div className="mr-2 flex h-8 w-8 items-center justify-center rounded-lg bg-center stroke-0 text-center xl:p-2.5">
                <LogOut className="relative top-0 text-sm leading-normal text-red-400" />
              </div>
              <span className="ml-1 duration-300 opacity-100 pointer-events-none ease">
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