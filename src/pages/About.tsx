import React from 'react';
import { Users, Award, Globe, Target, Heart, Lightbulb } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-900 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              À propos d'AHSAT
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Votre partenaire de confiance pour les solutions techniques depuis plus de 15 ans
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center mb-4">
                <Target className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">
                  Notre Mission
                </h2>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                Fournir aux professionnels du bâtiment et de la sécurité des solutions techniques innovantes et fiables. Nous nous engageons à accompagner nos clients dans leurs projets les plus ambitieux avec expertise et excellence.
              </p>
            </div>
            <div>
              <div className="flex items-center mb-4">
                <Lightbulb className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">
                  Notre Vision
                </h2>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                Être le leader des solutions techniques intégrées, en révolutionnant la manière dont les professionnels conçoivent et mettent en œuvre leurs projets de sécurité, domotique et éclairage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company History */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Notre Histoire
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Découvrez l'évolution de notre entreprise depuis sa création.
            </p>
          </div>
          
          <div className="space-y-8">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">2009</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Création de l'entreprise
                </h3>
                <p className="text-gray-600">
                  Lancement d'AHSAT avec une équipe de 3 personnes spécialisées en sécurité électronique.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">2015</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Expansion vers la domotique
                </h3>
                <p className="text-gray-600">
                  Diversification de notre offre avec l'intégration de solutions domotiques avancées.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">2020</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Innovation LED
                </h3>
                <p className="text-gray-600">
                  Développement de notre gamme d'éclairage LED intelligent et économique.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">2024</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Plateforme digitale
                </h3>
                <p className="text-gray-600">
                  Lancement de notre plateforme digitale pour faciliter l'accès à nos solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Nos Valeurs
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Les principes qui guident notre approche et nos relations avec nos clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Excellence
              </h3>
              <p className="text-gray-600">
                Nous nous engageons à fournir des solutions de la plus haute qualité avec un service client exceptionnel.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Confiance
              </h3>
              <p className="text-gray-600">
                Nous construisons des relations durables basées sur la transparence et la fiabilité.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Innovation
              </h3>
              <p className="text-gray-600">
                Nous restons à la pointe de la technologie pour proposer des solutions toujours plus performantes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Notre Équipe
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Des experts passionnés et expérimentés à votre service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <img 
                src="https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="CEO"
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-lg font-semibold text-gray-900">Marc Dubois</h3>
              <p className="text-blue-600 font-medium">CEO & Fondateur</p>
              <p className="text-gray-600 text-sm mt-2">
                15 ans d'expérience dans les solutions techniques
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <img 
                src="https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="CTO"
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-lg font-semibold text-gray-900">Sophie Martin</h3>
              <p className="text-blue-600 font-medium">CTO & Directrice Technique</p>
              <p className="text-gray-600 text-sm mt-2">
                Spécialiste en domotique et automatismes
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <img 
                src="https://images.pexels.com/photos/3777946/pexels-photo-3777946.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="Sales Director"
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-lg font-semibold text-gray-900">Pierre Durand</h3>
              <p className="text-blue-600 font-medium">Directeur Commercial</p>
              <p className="text-gray-600 text-sm mt-2">
                Expert en solutions de sécurité électronique
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Prêt à travailler avec nous ?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contactez-nous pour discuter de vos projets et découvrir comment nous pouvons vous aider.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Nous contacter
            </a>
            <a href="/products" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              Nos solutions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;