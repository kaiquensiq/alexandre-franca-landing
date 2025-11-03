import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Carla Mendes',
    result: 'Perdi 15kg em 4 meses',
    text: 'A metodologia do Alexandre mudou completamente minha relação com exercícios e alimentação. Resultados incríveis e sustentáveis!',
    image: 'https://images.pexels.com/photos/3768146/pexels-photo-3768146.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    name: 'Roberto Silva',
    result: 'Ganhei 8kg de massa muscular',
    text: 'Acompanhamento profissional de altíssimo nível. O suporte constante fez toda diferença na minha transformação.',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    name: 'Juliana Costa',
    result: 'Conquistei o shape dos sonhos',
    text: 'Mais do que um personal, o Alexandre é um mentor. Consegui ir além dos meus limites e alcançar resultados que nunca imaginei.',
    image: 'https://images.pexels.com/photos/3768722/pexels-photo-3768722.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
];

export default function Results() {
  return (
    <section id="results" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Resultados <span className="text-[#0E6B34]">Reais</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Veja o que nossos clientes alcançaram com dedicação e orientação profissional
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-[#0E6B34]/10 to-transparent backdrop-blur-sm border border-[#0E6B34]/30 rounded-2xl overflow-hidden hover:border-[#0E6B34] transition-all duration-300 hover:shadow-2xl hover:shadow-[#0E6B34]/20"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className="fill-[#0E6B34] text-[#0E6B34]" />
                  ))}
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">{testimonial.name}</h3>
                  <p className="text-[#0E6B34] font-semibold">{testimonial.result}</p>
                </div>

                <p className="text-gray-400 leading-relaxed">
                  "{testimonial.text}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
