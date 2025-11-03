import { Award, Target, Users } from 'lucide-react';

const certifications = [
  { icon: Award, text: 'CREF Certificado' },
  { icon: Target, text: '+10 anos de experiência' },
  { icon: Users, text: '+50 alunos transformados' },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-[#0E6B34]/10 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="relative w-full aspect-[4/5] max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-[#0E6B34] to-[#148F49] rounded-3xl -rotate-6 blur-xl opacity-50"></div>
              <div className="relative bg-gradient-to-br from-[#0E6B34] to-[#148F49] rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://i.imgur.com/kdTqvQ6.png"
                  alt="Alexandre França"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://images.pexels.com/photos/1547248/pexels-photo-1547248.jpeg?auto=compress&cs=tinysrgb&w=800';
                  }}
                />
              </div>
            </div>
          </div>

          <div className="space-y-8 order-1 lg:order-2">
            <div className="space-y-4">
              <h2 className="text-4xl sm:text-5xl font-bold text-white">
                Sobre <span className="text-[#0E6B34]">Alexandre França</span>
              </h2>
              <div className="w-20 h-1 bg-[#0E6B34]"></div>
            </div>

            <div className="space-y-6 text-gray-400 leading-relaxed text-lg">
              <p>
                Personal trainer especializado em transformações corporais de alto nível,
                com metodologia própria focada em resultados sustentáveis e duradouros.
              </p>
              <p>
                Com mais de uma década de experiência, desenvolvi uma abordagem única
                que combina ciência do exercício, nutrição estratégica e acompanhamento
                personalizado para garantir que cada cliente alcance seu máximo potencial.
              </p>
              <p>
                Minha missão é ir além da estética: construir corpos fortes, mentes
                disciplinadas e hábitos que transformam vidas.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center space-y-3 p-4 bg-[#0E6B34]/10 rounded-xl border border-[#0E6B34]/30 hover:border-[#0E6B34] transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-[#0E6B34] rounded-lg flex items-center justify-center">
                    <cert.icon className="text-white" size={24} />
                  </div>
                  <p className="text-sm font-semibold text-gray-300">{cert.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
