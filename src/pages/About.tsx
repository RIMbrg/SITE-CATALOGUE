import React from 'react';
import { Award, Target, Heart, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';
import tWebp from '../assets/t.webp';
import mAvif from '../assets/m.avif';
import vJpg from '../assets/v.jpg';
import { useState, useEffect, useRef } from 'react';

// Hook typewriter
function useTypewriter(text: string, speed = 50) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i === text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);
  return displayed;
}

// Hook tilt 3D
function useTilt() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleMouseMove = (e: MouseEvent) => {
      const { left, top, width, height } = el.getBoundingClientRect();
      const x = (e.clientX - left) / width;
      const y = (e.clientY - top) / height;
      el.style.transform = `rotateY(${(x - 0.5) * 20}deg) rotateX(${(0.5 - y) * 20}deg) scale(1.04)`;
    };
    const handleMouseLeave = () => {
      el.style.transform = "";
    };
    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);
  return ref;
}

const About: React.FC = () => {
  const typedSlogan = useTypewriter("Votre partenaire de confiance pour les solutions techniques depuis plus de 15 ans", 30);
  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Hero avec image de fond */}
      <section
        className="relative bg-cover bg-center h-[60vh] flex items-center justify-center"
        style={{ backgroundImage: `url(${tWebp})` }} 
      >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            À propos d'AHSAT
          </motion.h1>
          {/* Slogan typewriter */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-xl md:text-2xl max-w-2xl mx-auto"
            style={{ minHeight: 40 }}
          >
            {typedSlogan}
            <span className="animate-pulse">|</span>
          </motion.p>
        </div>
      </section>

      {/* Présentation rapide AHSAT */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-2xl font-semibold text-blue-800 mb-4"
          >
            Qui sommes-nous ?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-700 text-lg leading-relaxed"
          >
            AHSAT est une société spécialisée dans l'intégration de solutions techniques innovantes en sécurité électronique, domotique, contrôle d'accès et éclairage LED. Nous accompagnons les professionnels dans la mise en œuvre de leurs projets techniques depuis plus de 15 ans.
          </motion.p>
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

    {/* Image Mission avec reveal */}
    <motion.div
      initial={{ opacity: 0, x: 50, clipPath: "inset(0 100% 0 0)" }}
      whileInView={{ opacity: 1, x: 0, clipPath: "inset(0 0% 0 0)" }}
      transition={{ duration: 1, ease: "easeInOut" }}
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

    {/* Image Vision avec reveal */}
    <motion.div
      initial={{ opacity: 0, x: -50, clipPath: "inset(0 100% 0 0)" }}
      whileInView={{ opacity: 1, x: 0, clipPath: "inset(0 0% 0 0)" }}
      transition={{ duration: 1, ease: "easeInOut" }}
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


      {/* Chiffres clés en cascade */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 text-center grid grid-cols-1 md:grid-cols-3 gap-12">
          {[{ value: '+15', label: "Années d’expérience" }, { value: '100+', label: "Projets réalisés" }, { value: '50+', label: "Partenaires et clients" }].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-5xl font-bold text-blue-800">{item.value}</h3>
              <p className="text-gray-600 mt-2">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Valeurs en cascade + flottement icônes */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-gray-900 mb-4"
            >
              Nos Valeurs
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-gray-600 max-w-2xl mx-auto"
            >
              Les principes qui guident notre approche et nos relations avec nos clients.
            </motion.p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Award className="w-8 h-8 text-blue-600" />,
                color: "bg-blue-100",
                title: "Excellence",
                desc: "Nous nous engageons à fournir des solutions de la plus haute qualité avec un service client exceptionnel."
              },
              {
                icon: <Heart className="w-8 h-8 text-green-600" />,
                color: "bg-green-100",
                title: "Confiance",
                desc: "Nous construisons des relations durables basées sur la transparence et la fiabilité."
              },
              {
                icon: <Lightbulb className="w-8 h-8 text-yellow-600" />,
                color: "bg-yellow-100",
                title: "Innovation",
                desc: "Nous restons à la pointe de la technologie pour proposer des solutions toujours plus performantes."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <motion.div
                  animate={{ y: [0, -10, 0, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className={`w-16 h-16 ${item.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                >
                  {item.icon}
                </motion.div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">
                  {item.desc}
                </p>
              </motion.div>
            ))}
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

      {/* Équipe en cascade + tilt 3D */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-gray-900 mb-4"
            >
              Notre Équipe
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-gray-600 max-w-2xl mx-auto"
            >
              Des experts passionnés et expérimentés à votre service.
            </motion.p>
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
            ].map((member, idx) => {
              const tiltRef = useTilt();
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.2 }}
                  viewport={{ once: true }}
                  ref={tiltRef}
                  className="bg-white rounded-lg p-6 text-center shadow-sm"
                >
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-blue-600 font-medium">{member.role}</p>
                  <p className="text-gray-600 text-sm mt-2">{member.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call To Action animé */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-3xl font-bold mb-4"
          >
            Prêt à travailler avec nous ?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-xl mb-8 max-w-2xl mx-auto"
          >
            Contactez-nous pour discuter de vos projets et découvrir comment nous pouvons vous aider.
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: [
                  "0 0 0px #fff",
                  "0 0 20px #fff",
                  "0 0 0px #fff"
                ]
              }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Nous contacter
            </motion.a>
            <motion.a
              href="/products"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Nos solutions
            </motion.a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
