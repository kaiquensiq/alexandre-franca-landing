import { Dumbbell, Apple, HeadphonesIcon } from 'lucide-react';

const services = [
  {
    icon: Dumbbell,
    title: 'Treinos Personalizados',
    description: 'Programas de treinamento desenvolvidos especificamente para você, adaptados aos seus objetivos, limitações e rotina.',
  },
  {
    icon: Apple,
    title: 'Orientação Nutricional',
    description: 'Plano alimentar estratégico e sustentável, alinhado com suas metas e preferências, sem dietas restritivas.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Acompanhamento Exclusivo',
    description: 'Suporte direto e constante, ajustes em tempo real e mentoria personalizada para garantir seus resultados.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-black to-[#0E6B34]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Consultoria <span className="text-[#0E6B34]">Premium</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Uma experiência completa e personalizada para transformar sua vida
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-[#0E6B34]/20 to-transparent backdrop-blur-sm border border-[#0E6B34]/30 rounded-2xl p-8 hover:border-[#0E6B34] transition-all duration-300 hover:shadow-2xl hover:shadow-[#0E6B34]/20 hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#0E6B34]/0 to-[#0E6B34]/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative space-y-4">
                <div className="w-16 h-16 bg-[#0E6B34] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <service.icon className="text-white" size={32} />
                </div>

                <h3 className="text-2xl font-bold text-white">{service.title}</h3>

                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
