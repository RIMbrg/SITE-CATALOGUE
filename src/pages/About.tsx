import React from 'react';
import { Users, Award, Globe, Target, Heart, Lightbulb } from 'lucide-react';
import { Language } from '../types';

interface AboutProps {
  language: Language;
}

const About: React.FC<AboutProps> = ({ language }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-900 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {language === 'fr' ? 'À propos de TechSecure Pro' : 'حول TechSecure Pro'}
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              {language === 'fr' 
                ? 'Votre partenaire de confiance pour les solutions techniques depuis plus de 15 ans'
                : 'شريكك الموثوق للحلول التقنية لأكثر من 15 عامًا'}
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
                  {language === 'fr' ? 'Notre Mission' : 'مهمتنا'}
                </h2>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                {language === 'fr' 
                  ? 'Fournir aux professionnels du bâtiment et de la sécurité des solutions techniques innovantes et fiables. Nous nous engageons à accompagner nos clients dans leurs projets les plus ambitieux avec expertise et excellence.'
                  : 'تزويد المهنيين في مجال البناء والأمان بحلول تقنية مبتكرة وموثوقة. نحن ملتزمون بمرافقة عملائنا في مشاريعهم الأكثر طموحًا بالخبرة والتميز.'}
              </p>
            </div>
            <div>
              <div className="flex items-center mb-4">
                <Lightbulb className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">
                  {language === 'fr' ? 'Notre Vision' : 'رؤيتنا'}
                </h2>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                {language === 'fr' 
                  ? 'Être le leader européen des solutions techniques intégrées, en révolutionnant la manière dont les professionnels conçoivent et mettent en œuvre leurs projets de sécurité, domotique et éclairage.'
                  : 'أن نكون الرائدين الأوروبيين في الحلول التقنية المتكاملة، من خلال إحداث ثورة في الطريقة التي يصمم بها المهنيون وينفذون مشاريع الأمان والأتمتة المنزلية والإضاءة.'}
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
              {language === 'fr' ? 'Notre Histoire' : 'تاريخنا'}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {language === 'fr' 
                ? 'Découvrez l\'évolution de notre entreprise depuis sa création.'
                : 'اكتشف تطور شركتنا منذ إنشائها.'}
            </p>
          </div>
          
          <div className="space-y-8">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">2009</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {language === 'fr' ? 'Création de l\'entreprise' : 'تأسيس الشركة'}
                </h3>
                <p className="text-gray-600">
                  {language === 'fr' 
                    ? 'Lancement de TechSecure Pro avec une équipe de 3 personnes spécialisées en sécurité électronique.'
                    : 'إطلاق TechSecure Pro مع فريق من 3 أشخاص متخصصين في الأمان الإلكتروني.'}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">2015</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {language === 'fr' ? 'Expansion vers la domotique' : 'التوسع نحو الأتمتة المنزلية'}
                </h3>
                <p className="text-gray-600">
                  {language === 'fr' 
                    ? 'Diversification de notre offre avec l\'intégration de solutions domotiques avancées.'
                    : 'تنويع عروضنا مع دمج حلول الأتمتة المنزلية المتقدمة.'}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">2020</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {language === 'fr' ? 'Innovation LED' : 'ابتكار LED'}
                </h3>
                <p className="text-gray-600">
                  {language === 'fr' 
                    ? 'Développement de notre gamme d\'éclairage LED intelligent et économique.'
                    : 'تطوير مجموعتنا من إضاءة LED الذكية والاقتصادية.'}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">2024</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {language === 'fr' ? 'Plateforme digitale' : 'المنصة الرقمية'}
                </h3>
                <p className="text-gray-600">
                  {language === 'fr' 
                    ? 'Lancement de notre plateforme digitale pour faciliter l\'accès à nos solutions.'
                    : 'إطلاق منصتنا الرقمية لتسهيل الوصول إلى حلولنا.'}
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
              {language === 'fr' ? 'Nos Valeurs' : 'قيمنا'}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {language === 'fr' 
                ? 'Les principes qui guident notre approche et nos relations avec nos clients.'
                : 'المبادئ التي توجه نهجنا وعلاقاتنا مع عملائنا.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {language === 'fr' ? 'Excellence' : 'التميز'}
              </h3>
              <p className="text-gray-600">
                {language === 'fr' 
                  ? 'Nous nous engageons à fournir des solutions de la plus haute qualité avec un service client exceptionnel.'
                  : 'نحن ملتزمون بتقديم حلول عالية الجودة مع خدمة عملاء استثنائية.'}
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {language === 'fr' ? 'Confiance' : 'الثقة'}
              </h3>
              <p className="text-gray-600">
                {language === 'fr' 
                  ? 'Nous construisons des relations durables basées sur la transparence et la fiabilité.'
                  : 'نبني علاقات طويلة الأمد تقوم على الشفافية والموثوقية.'}
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {language === 'fr' ? 'Innovation' : 'الابتكار'}
              </h3>
              <p className="text-gray-600">
                {language === 'fr' 
                  ? 'Nous restons à la pointe de la technologie pour proposer des solutions toujours plus performantes.'
                  : 'نبقى في المقدمة التكنولوجية لتقديم حلول أكثر فعالية.'}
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
              {language === 'fr' ? 'Notre Équipe' : 'فريقنا'}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {language === 'fr' 
                ? 'Des experts passionnés et expérimentés à votre service.'
                : 'خبراء متحمسون وذوو خبرة في خدمتكم.'}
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
                {language === 'fr' 
                  ? '15 ans d\'expérience dans les solutions techniques'
                  : '15 عامًا من الخبرة في الحلول التقنية'}
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <img 
                src="https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="CTO"
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-lg font-semibold text-gray-900">Sarah Martin</h3>
              <p className="text-blue-600 font-medium">CTO</p>
              <p className="text-gray-600 text-sm mt-2">
                {language === 'fr' 
                  ? 'Experte en innovation technologique'
                  : 'خبيرة في الابتكار التكنولوجي'}
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <img 
                src="https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="Sales Director"
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-lg font-semibold text-gray-900">Ahmed Benali</h3>
              <p className="text-blue-600 font-medium">
                {language === 'fr' ? 'Directeur Commercial' : 'مدير المبيعات'}
              </p>
              <p className="text-gray-600 text-sm mt-2">
                {language === 'fr' 
                  ? 'Spécialiste des relations clients'
                  : 'متخصص في علاقات العملاء'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {language === 'fr' ? 'Prêt à collaborer?' : 'مستعد للتعاون؟'}
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            {language === 'fr' 
              ? 'Contactez-nous dès aujourd\'hui pour discuter de vos projets et découvrir comment nous pouvons vous accompagner.'
              : 'اتصل بنا اليوم لمناقشة مشاريعك واكتشاف كيف يمكننا مساعدتك.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              {language === 'fr' ? 'Nous contacter' : 'اتصل بنا'}
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              {language === 'fr' ? 'Demander un devis' : 'طلب عرض سعر'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;