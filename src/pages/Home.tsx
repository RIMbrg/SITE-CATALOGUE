import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Home as HomeIcon, Lightbulb, ArrowRight, Users, Award, Globe, Satellite, Network, Zap } from 'lucide-react';
import { products } from '../data/products';
import img1 from '../assets/1.png';
import img2 from '../assets/2.jpg';
import img3 from '../assets/3.png';
import imgsh from '../assets/sh.jpg';

const Home: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const featuredProducts = products.filter(product => product.featured);
const heroImages = [img1, img2, img3, imgsh];
const [currentImage, setCurrentImage] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentImage((prev) => (prev + 1) % heroImages.length);
  }, 5000); 
  return () => clearInterval(interval);
}, []);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section with Satellite Waves Animation */}
     <section className="relative text-white overflow-hidden min-h-screen">
  {/* Image slideshow background */}
  <div
    className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
    style={{ backgroundImage: `url(${heroImages[currentImage]})` }}
  >
    <div className="absolute inset-0 bg-black/60"></div>
  </div>

  {/* Texte / Logo au-dessus */}
  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
    <div className="text-center">
      <div className={`mb-8 transform transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mb-6">
          <Satellite className="w-12 h-12 text-white" />
        </div>
      </div>

 <h1
  className={`text-5xl md:text-7xl font-bold mb-6 transform transition-all duration-1000 delay-300 ${
    isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
  }`}
>
  <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-600 bg-clip-text text-transparent">
    AHSat
  </span>
</h1>


<p
  className={`text-xl md:text-2xl mb-4 text-cyan-400 font-medium transform transition-all duration-1000 delay-500 ${
    isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-5 scale-95'
  }`}
>
  Leader des solutions techniques en sécurité, domotique, réseau et éclairage
</p>


<p
  className={`text-lg md:text-xl mb-8 text-gray-300 max-w-3xl mx-auto leading-relaxed transform transition-all duration-1000 delay-700 ${
    isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-5 scale-95'
  }`}
>
  Solutions techniques avancées : sécurité, domotique, éclairage et connectivité pour l'avenir
</p>




<div
  className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-[1100ms] transform ${
    isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'
  }`}
>
<Link
  to="/products"
  className="btn-ahsat-primary inline-flex items-center justify-center space-x-2 text-lg hover:animate-pulse hover:shadow-cyan-500/50"
>
          <span>Découvrir nos solutions</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
<Link
  to="/contact"
  className="btn-ahsat-secondary inline-flex items-center justify-center text-lg hover:scale-105 transition-transform duration-300"
>
          Nous contacter
        </Link>
      </div>
    </div>
  </div>
</section>


      {/* Features Section with Grid Connections */}

  <section className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 grid-connections opacity-30"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Nos Domaines d'Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez nos solutions techniques innovantes pour répondre à tous vos besoins professionnels.
            </p>
          </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
     
      {/* Sécurité Électronique */}
      

      <Link
        to="/products"
        className="relative h-64 bg-cover bg-center group rounded-xl overflow-hidden shadow-lg"
        style={{ backgroundImage: `url('src/assets/t.webp')` }}
      >
        <div className="absolute inset-0 bg-blue-800/60 group-hover:bg-blue-800/80 transition duration-500" />
        <div className="relative h-full flex items-center justify-center">
          <h3 className="text-white text-xl font-bold text-center px-4">
            SÉCURITÉ ÉLECTRONIQUE
          </h3>
        </div>
      </Link>

      {/* Domotique */}
      <Link
        to="/products"
        className="relative h-64 bg-cover bg-center group rounded-xl overflow-hidden shadow-lg"
        style={{ backgroundImage: `url('src/assets/4.jpg')` }}
      >
        <div className="absolute inset-0 bg-green-600/60 group-hover:bg-green-600/80 transition duration-500" />
        <div className="relative h-full flex items-center justify-center">
          <h3 className="text-white text-xl font-bold text-center px-4">
            DOMOTIQUE ET AUTOMATISMES
          </h3>
        </div>
      </Link>

      {/* Électricité */}
      <Link
        to="/products"
        className="relative h-64 bg-cover bg-center group rounded-xl overflow-hidden shadow-lg"
        style={{ backgroundImage: `url('src/assets/(.jpg')` }}
      >
        <div className="absolute inset-0 bg-orange-600/60 group-hover:bg-orange-600/80 transition duration-500" />
        <div className="relative h-full flex items-center justify-center">
          <h3 className="text-white text-xl font-bold text-center px-4">
            ÉLECTRICITÉ
          </h3>
        </div>
      </Link>

      {/* Réseau */}
      <Link
        to="/products"
        className="relative h-64 bg-cover bg-center group rounded-xl overflow-hidden shadow-lg"
        style={{ backgroundImage: `url('src/assets/5.jpg')` }}
      >
        <div className="absolute inset-0 bg-purple-700/60 group-hover:bg-purple-700/80 transition duration-500" />
        <div className="relative h-full flex items-center justify-center">
          <h3 className="text-white text-xl font-bold text-center px-4">
            RÉSEAU
          </h3>
        </div>
      </Link>
    </div>
  </div>
</section>


      {/* Featured Products with Enhanced Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Solutions Phares
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez notre sélection de solutions innovantes, choisies pour leur qualité et leur performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {featuredProducts.map((product, index) => (
<div key={product.id} className="card-ahsat overflow-hidden group transform transition-all duration-500">
                <div className="relative overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Recommandé
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">{product.name}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                      {product.price}
                    </span>
                    <Link 
                      to={`/products`}
                      className="btn-ahsat-primary"
                    >
                      Voir détails
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/products"
              className="btn-ahsat-secondary inline-flex items-center space-x-2 text-lg"
            >
              <span>Voir toutes nos solutions</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section with Orbital Animation */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 via-blue-600 to-cyan-700 relative overflow-hidden">
  <div className="absolute inset-0">
    <div className="orbital-animation w-full h-full">
      <div className="orbital-ring w-96 h-96 animate-orbit"></div>
      <div className="orbital-ring w-64 h-64 animate-orbitReverse"></div>
      <div className="orbital-ring w-80 h-80 animate-orbit" style={{ animationDuration: '25s' }}></div>
    </div>
  </div>

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center text-white">
      {[
        { icon: <Users className="w-8 h-8" />, value: "500+", label: "Clients Satisfaits" },
        { icon: <Award className="w-8 h-8" />, value: "15+", label: "Années d'Expérience" },
        { icon: <Globe className="w-8 h-8" />, value: "1000+", label: "Projets Réalisés" },
        { icon: <Satellite className="w-8 h-8" />, value: "24/7", label: "Connexion Satellite" },
      ].map((item, i) => (
        <div className="group animate-fadeInUp delay-200" key={i}>
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
            {item.icon}
          </div>
          <div className="text-4xl font-bold mb-2">{item.value}</div>
          <div className="text-cyan-100 text-lg">{item.label}</div>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* CTA Section */}
    <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-black text-white relative overflow-hidden">
  {/* Subtle wave / radial effect */}
  <div className="absolute inset-0">
    <div className="satellite-waves absolute top-1/2 left-1/2 w-96 h-96 opacity-10 animate-pulse" />
  </div>

  <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    {/* Icon in animated badge */}
    <div className="mb-8">
      <div className="w-20 h-20 rounded-full mx-auto bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center animate-glow shadow-lg shadow-cyan-500/30">
        <Zap className="w-10 h-10 text-white" />
      </div>
    </div>

    {/* Title with gradient text */}
    <h2 className="text-4xl md:text-5xl font-extrabold tracking-wide bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-600 bg-clip-text text-transparent mb-6">
      Prêt pour l'avenir ?
    </h2>

    <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
      Contactez-nous dès aujourd'hui pour découvrir comment nos solutions satellite peuvent transformer vos projets professionnels.
    </p>

    {/* CTA Buttons */}
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <Link
        to="/contact"
        className="btn-ahsat-primary text-lg hover:shadow-[0_0_20px_rgba(0,191,255,0.5)] transition duration-300"
      >
        Nous contacter
      </Link>
      <Link
        to="/quote"
        className="btn-ahsat-secondary text-lg hover:scale-105 transition-transform duration-300"
      >
        Demander un devis
      </Link>
    </div>
  </div>
</section>

    </div>
  );
};

export default Home;