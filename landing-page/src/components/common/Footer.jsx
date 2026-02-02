import { Link } from 'react-router-dom'
import { Instagram, Phone, MapPin, Mail, FileText, HelpCircle, Shield } from 'lucide-react'
import { getWhatsAppLink } from '../../lib/utils'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '5527999999999'
  const instagramUrl = import.meta.env.VITE_INSTAGRAM_URL || 'https://instagram.com/trilhosetrilhases'

  return (
    <footer className="bg-blue-950 border-t border-white/10">
      <div className="container-centered py-24 md:py-28">

        {/* Grid com 4 colunas - gap aumentado */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-20">

          {/* Coluna 1 - Logo e descrição */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <span className="text-2xl font-bold gradient-text">
                Trilhos & Trilhas
              </span>
            </Link>
            <p className="text-white/60 mb-8 leading-relaxed">
              Sua próxima aventura começa aqui. Trilhas, praias, campings e expedições noturnas.
            </p>
            <div className="flex items-center gap-4">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-circle icon-circle-xl glass-subtle hover:bg-gradient-to-r hover:from-purple-500 hover:via-pink-500 hover:to-orange-500 hover-glow-pink transition-all"
                aria-label="Instagram"
              >
                <Instagram size={22} className="text-white" />
              </a>
              <a
                href={getWhatsAppLink(whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-circle icon-circle-xl glass-subtle hover:bg-green-500 hover-glow-green transition-all"
                aria-label="WhatsApp"
              >
                <Phone size={22} className="text-white" />
              </a>
            </div>
          </div>

          {/* Coluna 2 - Links Rápidos */}
          <div>
            <h3 className="text-white font-semibold text-xl mb-10">Navegação</h3>
            <ul className="space-y-6">
              <li>
                <a href="#viagens" className="text-white/60 hover:text-cyan-400 transition-colors flex items-center gap-2">
                  Viagens
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-white/60 hover:text-cyan-400 transition-colors flex items-center gap-2">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#galeria" className="text-white/60 hover:text-cyan-400 transition-colors flex items-center gap-2">
                  Galeria
                </a>
              </li>
              <li>
                <a href="#contato" className="text-white/60 hover:text-cyan-400 transition-colors flex items-center gap-2">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 3 - Informações */}
          <div>
            <h3 className="text-white font-semibold text-xl mb-10">Informações</h3>
            <ul className="space-y-6">
              <li>
                <a
                  href="#faq"
                  className="text-white/60 hover:text-white transition-colors flex items-center gap-3 group"
                >
                  <div className="icon-circle icon-circle-sm icon-circle-cyan group-hover:scale-110 transition-transform">
                    <HelpCircle size={16} className="text-cyan-400" />
                  </div>
                  Perguntas Frequentes
                </a>
              </li>
              <li>
                <a
                  href="#contato"
                  className="text-white/60 hover:text-white transition-colors flex items-center gap-3 group"
                >
                  <div className="icon-circle icon-circle-sm icon-circle-green group-hover:scale-110 transition-transform">
                    <Phone size={16} className="text-green-400" />
                  </div>
                  Entre em Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 4 - Contato */}
          <div>
            <h3 className="text-white font-semibold text-xl mb-10">Fale Conosco</h3>
            <ul className="space-y-6">
              <li>
                <a
                  href={getWhatsAppLink(whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/60 hover:text-white transition-colors group"
                >
                  <div className="icon-circle icon-circle-sm icon-circle-green group-hover:scale-110 transition-transform">
                    <Phone size={16} className="text-green-400" />
                  </div>
                  <span>WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/60 hover:text-white transition-colors group"
                >
                  <div className="icon-circle icon-circle-sm icon-circle-pink group-hover:scale-110 transition-transform">
                    <Instagram size={16} className="text-pink-400" />
                  </div>
                  <span>@trilhosetrilhases</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <div className="icon-circle icon-circle-sm icon-circle-cyan">
                  <MapPin size={16} className="text-cyan-400" />
                </div>
                <span>Espírito Santo, BR</span>
              </li>
            </ul>

            {/* Badges de Estados */}
            <div className="mt-8">
              <p className="text-white/40 text-sm mb-4">Atuamos em:</p>
              <div className="flex flex-wrap gap-3">
                {['ES', 'RJ', 'MG', 'BA'].map((estado) => (
                  <span
                    key={estado}
                    className="glass-subtle px-4 py-2 rounded-full text-white/80 font-semibold text-sm hover:bg-gradient-to-r hover:from-cyan-500 hover:to-pink-500 hover:text-white hover-glow-cyan transition-all cursor-default"
                  >
                    {estado}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar com glass premium */}
        <div className="mt-24 glass-subtle rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/50 text-base text-center md:text-left">
            © {currentYear} <span className="gradient-text font-semibold">Trilhos & Trilhas</span>. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-3 text-white/50 text-base">
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-400 to-pink-400" />
            <span>Turismo de aventura ES, RJ, MG e BA</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
