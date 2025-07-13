import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import News from './pages/News';
import Contact from './pages/Contact';
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import ProductsAdmin from './pages/admin/ProductsAdmin';
import NewsAdmin from './pages/admin/NewsAdmin';
import AdminSidebar from './components/AdminSidebar';
import AdminHeader from './components/AdminHeader';
import AdminProtectedRoute from './components/AdminProtectedRoute';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Routes>
          {/* Routes Admin */}
          <Route path="/admin/login" element={<Login />} />
          
          {/* Layout Admin avec Sidebar et Header - Protégé */}
          <Route
            path="/admin/*"
            element={
              <AdminProtectedRoute>
                <div className="m-0 font-sans text-base antialiased font-normal dark:bg-slate-900 leading-default bg-gray-50 text-slate-500">
                  <div className="absolute w-full bg-blue-500 dark:hidden min-h-75"></div>
                  <AdminSidebar />
                  <main className="relative h-full max-h-screen transition-all duration-200 ease-in-out xl:ml-68 rounded-xl">
                    <AdminHeader />
                    <div className="w-full px-6 py-6 mx-auto">
                      <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/products" element={<ProductsAdmin />} />
                        <Route path="/news" element={<NewsAdmin />} />
                      </Routes>
                    </div>
                  </main>
                </div>
              </AdminProtectedRoute>
            }
          />

          {/* Routes Publiques avec Header/Footer */}
          <Route
            path="/*"
            element={
              <>
                <Header />
                <main className="flex-1">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/news" element={<News />} />
                    <Route path="/contact" element={<Contact />} />
                  </Routes>
                </main>
                <Footer />
              </>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;