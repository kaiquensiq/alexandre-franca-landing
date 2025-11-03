import { Instagram, Mail, Phone } from 'lucide-react';

const socialLinks = [
  {
    icon: Instagram,
    label: 'Instagram',
    href: 'https://instagram.com/alexandrefranca',
  },
  {
    icon: Phone,
    label: 'WhatsApp',
    href: 'https://wa.me/5511999999999',
  },
  {
    icon: Mail,
    label: 'E-mail',
    href: 'mailto:contato@alexandrefranca.com',
  },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-black to-[#0E6B34]/20 border-t border-[#0E6B34]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center space-y-8">
          <h3 className="text-3xl font-bold text-white">
            Alexandre <span className="text-[#0E6B34]">França</span>
          </h3>

          <div className="flex items-center gap-6">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="w-12 h-12 bg-[#0E6B34]/20 border border-[#0E6B34]/30 rounded-full flex items-center justify-center hover:bg-[#0E6B34] hover:border-[#0E6B34] transition-all duration-300 group"
              >
                <link.icon className="text-gray-300 group-hover:text-white transition-colors duration-300" size={20} />
              </a>
            ))}
          </div>

          <div className="text-center space-y-2">
            <p className="text-gray-400">
              Personal Trainer | Consultoria Premium
            </p>
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Alexandre França. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
