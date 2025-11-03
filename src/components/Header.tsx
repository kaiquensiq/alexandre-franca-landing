import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-[#0E6B34]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Alexandre <span className="text-[#0E6B34]">França</span>
            </h1>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-300 hover:text-white transition-colors duration-200"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-gray-300 hover:text-white transition-colors duration-200"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection('results')}
              className="text-gray-300 hover:text-white transition-colors duration-200"
            >
              Resultados
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-gray-300 hover:text-white transition-colors duration-200"
            >
              Contato
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-[#0E6B34] text-white px-6 py-2.5 rounded-lg hover:bg-[#148F49] transition-all duration-200 font-medium shadow-lg hover:shadow-[#0E6B34]/50"
            >
              Agende sua consultoria
            </button>
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-[#0E6B34]/30">
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left text-gray-300 hover:text-white transition-colors duration-200 py-2"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="block w-full text-left text-gray-300 hover:text-white transition-colors duration-200 py-2"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection('results')}
              className="block w-full text-left text-gray-300 hover:text-white transition-colors duration-200 py-2"
            >
              Resultados
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left text-gray-300 hover:text-white transition-colors duration-200 py-2"
            >
              Contato
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full bg-[#0E6B34] text-white px-6 py-2.5 rounded-lg hover:bg-[#148F49] transition-all duration-200 font-medium"
            >
              Agende sua consultoria
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
