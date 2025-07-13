import React from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, User, Search } from 'lucide-react';

const AdminHeader: React.FC = () => {
  const location = useLocation();

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/admin':
      case '/admin/dashboard':
        return 'Dashboard';
      case '/admin/products':
        return 'Gestion des Produits';
      case '/admin/news':
        return 'Gestion des Actualités';
      default:
        return 'Administration';
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Logique de recherche à implémenter
  };

  const handleNotificationClick = () => {
    // Logique des notifications à implémenter
  };

  const handleProfileClick = () => {
    // Logique du profil à implémenter
  };

  return (
    <nav className="relative flex flex-wrap items-center justify-between px-0 py-2 mx-6 transition-all ease-in shadow-none duration-250 rounded-2xl lg:flex-nowrap lg:justify-start">
      <div className="flex items-center justify-between w-full px-4 py-1 mx-auto flex-wrap-inherit">
        <nav>
          {/* breadcrumb */}
          <ol className="flex flex-wrap pt-1 mr-12 bg-transparent rounded-lg sm:mr-16">
            <li className="text-sm leading-normal">
              <span className="text-white opacity-50">Pages</span>
            </li>
            <li className="text-sm pl-2 capitalize leading-normal text-white before:float-left before:pr-2 before:text-white before:content-['/']" aria-current="page">
              {getPageTitle()}
            </li>
          </ol>
          <h6 className="mb-0 font-bold text-white capitalize">{getPageTitle()}</h6>
        </nav>

        <div className="flex items-center mt-2 grow sm:mt-0 sm:mr-6 md:mr-0 lg:flex lg:basis-auto">
          <div className="flex items-center md:ml-auto md:pr-4">
            <form onSubmit={handleSearch} className="relative flex flex-wrap items-stretch w-full transition-all rounded-lg ease">
              <span className="text-sm ease leading-5.6 absolute z-50 -ml-px flex h-full items-center whitespace-nowrap rounded-lg rounded-tr-none rounded-br-none border border-r-0 border-transparent bg-transparent py-2 px-2.5 text-center font-normal text-slate-500 transition-all">
                <Search className="w-4 h-4" />
              </span>
              <input 
                type="text" 
                className="pl-9 text-sm focus:shadow-primary-outline ease w-1/100 leading-5.6 relative -ml-px block min-w-0 flex-auto rounded-lg border border-solid border-gray-300 dark:bg-slate-850 dark:text-white bg-white bg-clip-padding py-2 pr-3 text-gray-700 transition-all placeholder:text-gray-500 focus:border-blue-500 focus:outline-none focus:transition-shadow" 
                placeholder="Type here..." 
              />
            </form>
          </div>
          <ul className="flex flex-row justify-end pl-0 mb-0 list-none md-max:w-full">
            <li className="flex items-center">
              <button 
                onClick={handleProfileClick}
                className="block px-0 py-2 text-sm font-semibold text-white transition-all ease-nav-brand"
              >
                <User className="w-4 h-4 sm:mr-1" />
                <span className="hidden sm:inline">Sign In</span>
              </button>
            </li>
            <li className="flex items-center pl-4 xl:hidden">
              <button className="block p-0 text-sm text-white transition-all ease-nav-brand">
                <div className="w-4.5 overflow-hidden">
                  <div className="ease mb-0.75 relative block h-0.5 rounded-sm bg-white transition-all"></div>
                  <div className="ease mb-0.75 relative block h-0.5 rounded-sm bg-white transition-all"></div>
                  <div className="ease relative block h-0.5 rounded-sm bg-white transition-all"></div>
                </div>
              </button>
            </li>
            <li className="flex items-center px-4">
              <button className="p-0 text-sm text-white transition-all ease-nav-brand">
                <div className="cursor-pointer w-4 h-4">
                  <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                </div>
              </button>
            </li>

            {/* notifications */}
            <li className="relative flex items-center pr-2">
              <button 
                onClick={handleNotificationClick}
                className="block p-0 text-sm text-white transition-all ease-nav-brand"
              >
                <Bell className="w-4 h-4 cursor-pointer" />
              </button>

              {/* Dropdown notifications - masqué par défaut */}
              <div className="text-sm transform-dropdown before:font-awesome before:leading-default before:duration-350 before:ease lg:shadow-3xl duration-250 min-w-44 before:sm:right-8 before:text-5.5 pointer-events-none absolute right-0 top-0 z-50 origin-top list-none rounded-lg border-0 border-solid border-transparent dark:shadow-dark-xl dark:bg-slate-850 bg-white bg-clip-padding px-2 py-4 text-left text-slate-500 opacity-0 transition-all before:absolute before:right-2 before:left-auto before:top-0 before:z-50 before:inline-block before:font-normal before:text-white before:antialiased before:transition-all before:content-['\f0d8'] sm:-mr-6 lg:absolute lg:right-0 lg:left-auto lg:mt-2 lg:block lg:cursor-pointer">
                <div className="relative mb-2">
                  <div className="dark:hover:bg-slate-900 ease py-1.2 clear-both block w-full whitespace-nowrap rounded-lg bg-transparent px-4 duration-300 hover:bg-gray-200 hover:text-slate-700 lg:transition-colors">
                    <div className="flex py-1">
                      <div className="my-auto">
                        <div className="inline-flex items-center justify-center mr-4 text-sm text-white bg-gradient-to-tl from-blue-500 to-violet-500 h-9 w-9 max-w-none rounded-xl"></div>
                      </div>
                      <div className="flex flex-col justify-center">
                        <h6 className="mb-1 text-sm font-normal leading-normal dark:text-white"><span className="font-semibold">Nouveau produit</span> ajouté</h6>
                        <p className="mb-0 text-xs leading-tight text-slate-400 dark:text-white/80">
                          <span className="mr-1">Maintenant</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default AdminHeader; 