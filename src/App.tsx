import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Language } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Quote from './pages/Quote';
import About from './pages/About';
import Blog from './pages/Blog';
import ClientSpace from './pages/ClientSpace';
import Contact from './pages/Contact';

function App() {
  const [language, setLanguage] = useState<Language>('fr');

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header language={language} onLanguageChange={handleLanguageChange} />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home language={language} />} />
            <Route path="/catalog" element={<Catalog language={language} />} />
            <Route path="/quote" element={<Quote language={language} />} />
            <Route path="/about" element={<About language={language} />} />
            <Route path="/blog" element={<Blog language={language} />} />
            <Route path="/client-space" element={<ClientSpace language={language} />} />
            <Route path="/contact" element={<Contact language={language} />} />
          </Routes>
        </main>

        <Footer language={language} />
      </div>
    </Router>
  );
}

export default App;