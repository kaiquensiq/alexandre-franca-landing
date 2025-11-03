import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0E6B34]/20 to-black"></div>

      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0E6B34] rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#0E6B34] rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
                Transforme seu corpo{' '}
                <span className="text-[#0E6B34]">e sua mente</span>
              </h2>
              <p className="text-xl sm:text-2xl text-gray-300 leading-relaxed">
                com um acompanhamento 100% personalizado
              </p>
            </div>

            <p className="text-lg text-gray-400 leading-relaxed max-w-xl">
              Consultoria premium com metodologia exclusiva, focada em resultados reais e sustentáveis.
              Conquiste seus objetivos com orientação profissional de alto nível.
            </p>

            <button
              onClick={scrollToContact}
              className="group inline-flex items-center gap-3 bg-[#0E6B34] text-white px-8 py-4 rounded-lg hover:bg-[#148F49] transition-all duration-300 font-semibold text-lg shadow-2xl hover:shadow-[#0E6B34]/50 hover:scale-105"
            >
              Comece agora
              <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={24} />
            </button>
          </div>

          <div className="relative lg:block">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-[#0E6B34] to-[#148F49] rounded-3xl rotate-6 blur-xl opacity-50"></div>
              <div className="relative bg-gradient-to-br from-[#0E6B34] to-[#148F49] rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://i.imgur.com/AXd4ba0.jpeg"
                  alt="Alexandre França"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://images.pexels.com/photos/1229356/pexels-photo-1229356.jpeg?auto=compress&cs=tinysrgb&w=800';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
