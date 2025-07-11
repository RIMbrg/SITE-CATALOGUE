import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Home as HomeIcon, Lightbulb, ArrowRight, Users, Award, Globe, Satellite, Network, Zap } from 'lucide-react';
import { products } from '../data/products';

const Home: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const featuredProducts = products.filter(product => product.featured);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section with Satellite Waves Animation */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-black text-white overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="satellite-waves absolute top-1/4 left-1/4 w-96 h-96 opacity-20"></div>
          <div className="satellite-waves absolute top-1/2 right-1/4 w-64 h-64 opacity-15" style={{animationDelay: '1s'}}></div>
          <div className="satellite-waves absolute bottom-1/4 left-1/2 w-80 h-80 opacity-10" style={{animationDelay: '2s'}}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            {/* Logo Animation */}
            <div className={`mb-8 transform transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mb-6 satellite-waves">
                <Satellite className="w-12 h-12 text-white" />
              </div>
            </div>

            <h1 className={`text-5xl md:text-7xl font-bold mb-6 transform transition-all duration-1000 delay-300 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-600 bg-clip-text text-transparent">
                AHSat
              </span>
            </h1>
            
            <p className={`text-xl md:text-2xl mb-4 text-cyan-400 font-medium transform transition-all duration-1000 delay-500 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              Leader des solutions techniques en sécurité, domotique, réseau et éclairage
            </p>
            
            <p className={`text-lg md:text-xl mb-8 text-gray-300 max-w-3xl mx-auto leading-relaxed transform transition-all duration-1000 delay-700 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              Solutions techniques avancées : sécurité, domotique, éclairage et connectivité pour l'avenir
            </p>
            
            <div className={`flex flex-col sm:flex-row gap-4 justify-center transform transition-all duration-1000 delay-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <Link
                to="/products"
                className="btn-ahsat-primary inline-flex items-center justify-center space-x-2 text-lg"
              >
                <span>Découvrir nos solutions</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="btn-ahsat-secondary inline-flex items-center justify-center text-lg"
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card-ahsat p-8 text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Sécurité Électronique</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Systèmes de sécurité avancés avec IA, reconnaissance faciale et surveillance intelligente.
              </p>
              <Link to="/products" className="text-cyan-600 hover:text-cyan-700 font-semibold flex items-center justify-center space-x-2 group">
                <span>Lire la suite</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="card-ahsat p-8 text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                <HomeIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Domotique & Automatismes</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Solutions domotiques complètes pour optimiser confort et efficacité.
              </p>
              <Link to="/products" className="text-green-600 hover:text-green-700 font-semibold flex items-center justify-center space-x-2 group">
                <span>Lire la suite</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="card-ahsat p-8 text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                <Lightbulb className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Électricité</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Éclairage LED intelligent et solutions électriques complètes pour tous vos projets.
              </p>
              <Link to="/products" className="text-yellow-600 hover:text-yellow-700 font-semibold flex items-center justify-center space-x-2 group">
                <span>Lire la suite</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="card-ahsat p-8 text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                <Network className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Réseau
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Connectivité haute performance pour tous vos équipements techniques et réseaux.
              </p>
              <Link to="/products" className="text-purple-600 hover:text-purple-700 font-semibold flex items-center justify-center space-x-2 group">
                <span>Lire la suite</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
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
              <div key={product.id} className={`card-ahsat overflow-hidden group transform transition-all duration-500 ${index % 2 === 0 ? 'md:translate-y-8' : ''}`}>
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
            <div className="orbital-ring w-96 h-96"></div>
            <div className="orbital-ring w-64 h-64" style={{animationDuration: '15s', animationDirection: 'reverse'}}></div>
            <div className="orbital-ring w-80 h-80" style={{animationDuration: '20s'}}></div>
          </div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center text-white">
            <div className="group">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-8 h-8" />
              </div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-cyan-100 text-lg">
                Clients Satisfaits
              </div>
            </div>
            <div className="group">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-8 h-8" />
              </div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-cyan-100 text-lg">
                Années d'Expérience
              </div>
            </div>
            <div className="group">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Globe className="w-8 h-8" />
              </div>
              <div className="text-4xl font-bold mb-2">1000+</div>
              <div className="text-cyan-100 text-lg">
                Projets Réalisés
              </div>
            </div>
            <div className="group">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Satellite className="w-8 h-8" />
              </div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-cyan-100 text-lg">
                Connexion Satellite
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-slate-900 to-black text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="satellite-waves absolute top-1/2 left-1/2 w-96 h-96 opacity-10"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <Zap className="w-16 h-16 text-cyan-400 mx-auto mb-6" />
          </div>
          <h2 className="text-4xl font-bold mb-6">
            Prêt pour l'avenir?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Contactez-nous dès aujourd'hui pour découvrir comment nos solutions satellite peuvent transformer vos projets.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-ahsat-primary text-lg">
              Nous contacter
            </Link>
            <Link to="/quote" className="btn-ahsat-secondary text-lg">
              Demander un devis
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;