import React from 'react';
import { Award, Target, Heart, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';
import tWebp from '../assets/t.webp';
import mAvif from '../assets/m.avif';
import vJpg from '../assets/v.jpg';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Hero avec image de fond */}
      <section
        className="relative bg-cover bg-center h-[60vh] flex items-center justify-center"
        style={{ backgroundImage: `url(${tWebp})` }} 
      >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">À propos d'AHSAT</h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto">
            Votre partenaire de confiance pour les solutions techniques depuis plus de 15 ans
          </p>
        </div>
      </section>

      {/* Présentation rapide AHSAT */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-semibold text-blue-800 mb-4">Qui sommes-nous ?</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            AHSAT est une société spécialisée dans l'intégration de solutions techniques innovantes en sécurité électronique, domotique, contrôle d'accès et éclairage LED. Nous accompagnons les professionnels dans la mise en œuvre de leurs projets techniques depuis plus de 15 ans.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
<section className="py-20 bg-gray-100">
  <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

    {/* Texte Mission */}
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Notre Mission</h2>
      <div className="flex items-start space-x-4">
        <div className="bg-blue-100 p-3 rounded-full">
          <Target className="w-8 h-8 text-blue-600" />
        </div>
        <p className="text-gray-700 text-lg leading-relaxed">
          Fournir aux professionnels du bâtiment et de la sécurité des solutions techniques innovantes et fiables. 
          Nous nous engageons à accompagner nos clients dans leurs projets les plus ambitieux avec expertise et excellence.
        </p>
      </div>
    </motion.div>

    {/* Image Mission */}
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="w-full h-full"
    >
      <img
        src={mAvif}
        alt="Illustration Mission"
        className="rounded-xl shadow-lg w-full object-cover"
      />
    </motion.div>
  </div>
</section>

{/* Vision avec image à gauche */}
<section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

    {/* Image Vision */}
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="w-full h-full order-2 lg:order-1"
    >
      <img
        src={vJpg}
        alt="Illustration Vision"
        className="rounded-xl shadow-lg w-full object-cover"
      />
    </motion.div>

    {/* Texte Vision */}
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="order-1 lg:order-2"
    >
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Notre Vision</h2>
      <div className="flex items-start space-x-4">
        <div className="bg-yellow-100 p-3 rounded-full">
          <Lightbulb className="w-8 h-8 text-yellow-600" />
        </div>
        <p className="text-gray-700 text-lg leading-relaxed">
          Être le leader des solutions techniques intégrées, en révolutionnant la manière dont les professionnels conçoivent 
          et mettent en œuvre leurs projets de sécurité, domotique et éclairage.
        </p>
      </div>
    </motion.div>

  </div>
</section>


      {/* Chiffres clés */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 text-center grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-5xl font-bold text-blue-800">+15</h3>
            <p className="text-gray-600 mt-2">Années d’expérience</p>
          </div>
          <div>
            <h3 className="text-5xl font-bold text-blue-800">100+</h3>
            <p className="text-gray-600 mt-2">Projets réalisés</p>
          </div>
          <div>
            <h3 className="text-5xl font-bold text-blue-800">50+</h3>
            <p className="text-gray-600 mt-2">Partenaires et clients</p>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos Valeurs</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Les principes qui guident notre approche et nos relations avec nos clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Excellence</h3>
              <p className="text-gray-600">
                Nous nous engageons à fournir des solutions de la plus haute qualité avec un service client exceptionnel.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Confiance</h3>
              <p className="text-gray-600">
                Nous construisons des relations durables basées sur la transparence et la fiabilité.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Innovation</h3>
              <p className="text-gray-600">
                Nous restons à la pointe de la technologie pour proposer des solutions toujours plus performantes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Témoignage */}
      <section className="py-12 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <blockquote className="italic text-gray-700 text-xl">
            "AHSAT est bien plus qu’un fournisseur, c’est un partenaire stratégique qui nous accompagne depuis des années."
          </blockquote>
          <p className="mt-4 text-sm text-gray-500">— Client satisfait</p>
        </div>
      </section>

      {/* Équipe */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Notre Équipe</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Des experts passionnés et expérimentés à votre service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Marc Dubois',
                role: 'CEO & Fondateur',
                desc: '15 ans d’expérience dans les solutions techniques',
                img: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=300'
              },
              {
                name: 'Sophie Martin',
                role: 'CTO & Directrice Technique',
                desc: 'Spécialiste en domotique et automatismes',
                img: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=300'
              },
              {
                name: 'Pierre Durand',
                role: 'Directeur Commercial',
                desc: 'Expert en solutions de sécurité électronique',
                img: 'https://images.pexels.com/photos/3777946/pexels-photo-3777946.jpeg?auto=compress&cs=tinysrgb&w=300'
              }
            ].map((member, idx) => (
              <div key={idx} className="bg-white rounded-lg p-6 text-center shadow-sm">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                <p className="text-blue-600 font-medium">{member.role}</p>
                <p className="text-gray-600 text-sm mt-2">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Prêt à travailler avec nous ?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contactez-nous pour discuter de vos projets et découvrir comment nous pouvons vous aider.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Nous contacter
            </a>
            <a
              href="/products"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Nos solutions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
