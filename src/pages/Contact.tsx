import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import iiiJpg from '../assets/iii.jpg';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 to-white pb-16">
      {/* Hero Section */}
      <div className="relative h-72 bg-cover bg-center rounded-xl shadow-md mb-12 overflow-hidden"
        style={{ backgroundImage: `url(${iiiJpg})` }}>
        <div className="text-center pt-16">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">Contactez-nous</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Notre équipe d'experts est à votre disposition pour discuter de vos besoins ou projets.
          </p>
        </div>
      </div>


      {/* Coordonnées + Formulaire */}
<div className="container mx-auto px-4">
  <div className="bg-white rounded-2xl shadow-md p-8 flex flex-col lg:flex-row gap-8">
        {/* Coordonnées */}
    <div className="w-full lg:w-1/2 space-y-6">
          <h2 className="text-xl font-semibold text-cyan-600">Nos coordonnées</h2>
          {[
            {
              icon: <MapPin className="w-5 h-5 text-cyan-500" />,
              title: 'Adresse',
              content: <>Route Tunis ,km 0,5 ,Sfax 3002<br />Sfax – Tunisie</>
            },
            {
              icon: <Phone className="w-5 h-5 text-cyan-500" />,
              title: 'Téléphone',
              content: <>+216 70 687 000<br />+216 98 662 158</>
            },
            {
              icon: <Mail className="w-5 h-5 text-cyan-500" />,
              title: 'Email',
              content: <>contact@ahsat.tn<br />support@ahsat.tn</>
            },
            {
              icon: <Clock className="w-5 h-5 text-cyan-500" />,
              title: 'Horaires',
              content: (
                <>
                  Lundi - Vendredi : 8h30 - 17h30<br />
                  <span className="mt-1 block text-sm text-gray-500">Fermé les week-ends et jours fériés</span>
                </>
              )
            }
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              {item.icon}
              <div>
                <h3 className="font-semibold text-gray-800">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Formulaire */}
    <div className="w-full lg:w-1/2">
          <h2 className="text-2xl font-semibold text-cyan-700 mb-6">Envoyez-nous un message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: 'name', label: 'Nom complet *', type: 'text' },
                { name: 'email', label: 'Email *', type: 'email' }
              ].map(({ name, label, type }) => (
                <div key={name}>
                  <label className="text-sm font-medium text-gray-700">{label}</label>
                  <input
                    name={name}
                    type={type}
                    required
                    value={formData[name as keyof typeof formData]}
                    onChange={handleInputChange}
                    className="mt-1 w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Téléphone</label>
                <input
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="mt-1 w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Sujet *</label>
                <select
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="mt-1 w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                >
                  <option value="">Sélectionnez un sujet</option>
                  <option value="info">Demande d'information</option>
                  <option value="quote">Demande de devis</option>
                  <option value="support">Support technique</option>
                  <option value="partnership">Partenariat</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Message *</label>
              <textarea
                name="message"
                required
                rows={6}
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Décrivez votre projet ou votre demande..."
                className="mt-1 w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitted}
              className={`w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-white transition-colors ${
                isSubmitted ? 'bg-green-500' : 'bg-cyan-600 hover:bg-cyan-700'
              }`}
            >
              <Send className="w-5 h-5" />
              {isSubmitted ? 'Message envoyé !' : 'Envoyer le message'}
            </button>
          </form>
          
        </div>
      </div>
            {/* Google Map */}
      <div className="max-w-7xl mx-auto px-4 mb-10">
        <iframe
          title="AHSAT Localisation"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3221.944641385973!2d10.7582414!3d34.7468305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1301d3facc8ca569%3A0x9a1e6c3102621157!2sBureau%20ERITECH!5e0!3m2!1sfr!2stn!4v1692715012345"
          width="100%"
          height="300"
          className="rounded-lg border w-full"
          loading="lazy"
          allowFullScreen
        ></iframe>
      
      </div>
    </div>
    </div>
  );
};

export default Contact;
