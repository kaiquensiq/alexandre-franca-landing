import { Send } from 'lucide-react';
import { FormEvent, useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    objective: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const objectiveLabels: Record<string, string> = {
    emagrecimento: 'Emagrecimento',
    hipertrofia: 'Ganho de massa muscular',
    performance: 'Performance atlética',
    saude: 'Saúde e bem-estar',
    outro: 'Outro',
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const phone = '5575982315656';

    const messageLines = [
      '*Agendamento de Consultoria*',
      `Nome: ${formData.name}`,
      `E-mail: ${formData.email}`,
      `Objetivo: ${objectiveLabels[formData.objective] ?? formData.objective}`,
      formData.message ? `Mensagem: ${formData.message}` : undefined,
    ].filter(Boolean).join('\n');

    const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(messageLines)}`;

    window.open(waUrl, '_blank');

    setSubmitStatus('success');
    setIsSubmitting(false);
    setFormData({ name: '', email: '', objective: '', message: '' });

    setTimeout(() => setSubmitStatus('idle'), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-24 bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Agende sua <span className="text-[#014421]">Consultoria</span>
          </h2>
          <p className="text-xl text-gray-400">
            Dê o primeiro passo rumo à sua transformação
          </p>
        </div>

        <div className="bg-gradient-to-br from-[#014421]/10 to-transparent backdrop-blur-sm border border-[#014421]/30 rounded-2xl p-8 sm:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-2">
                Nome completo
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-black/50 border border-[#014421]/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#014421] focus:ring-2 focus:ring-[#014421]/20 transition-all duration-200"
                placeholder="Seu nome"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                E-mail
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-black/50 border border-[#014421]/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#014421] focus:ring-2 focus:ring-[#014421]/20 transition-all duration-200"
                placeholder="seu@email.com"
              />
            </div>

            <div>
              <label htmlFor="objective" className="block text-sm font-semibold text-gray-300 mb-2">
                Objetivo
              </label>
              <select
                id="objective"
                name="objective"
                value={formData.objective}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-black/50 border border-[#014421]/30 rounded-lg text-white focus:outline-none focus:border-[#014421] focus:ring-2 focus:ring-[#014421]/20 transition-all duration-200"
              >
                <option value="">Selecione seu objetivo</option>
                <option value="emagrecimento">Emagrecimento</option>
                <option value="hipertrofia">Ganho de massa muscular</option>
                <option value="performance">Performance atlética</option>
                <option value="saude">Saúde e bem-estar</option>
                <option value="outro">Outro</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-2">
                Mensagem
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 bg-black/50 border border-[#014421]/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#014421] focus:ring-2 focus:ring-[#014421]/20 transition-all duration-200 resize-none"
                placeholder="Conte um pouco sobre você e suas expectativas..."
              />
            </div>

            {submitStatus === 'success' && (
              <div className="bg-[#014421]/20 border border-[#014421] rounded-lg p-4 text-center">
                <p className="text-white font-semibold">
                  Mensagem enviada com sucesso! Entraremos em contato em breve.
                </p>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="bg-red-900/20 border border-red-500 rounded-lg p-4 text-center">
                <p className="text-white font-semibold">
                  Erro ao enviar mensagem. Por favor, tente novamente.
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#0E6B34] text-white px-8 py-4 rounded-lg hover:bg-[#148F49] transition-all duration-300 font-semibold text-lg shadow-2xl hover:shadow-[#0E6B34]/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group"
            >
              {isSubmitting ? (
                'Enviando...'
              ) : (
                <>
                  Agendar minha consultoria
                  <Send className="group-hover:translate-x-1 transition-transform duration-300" size={20} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
