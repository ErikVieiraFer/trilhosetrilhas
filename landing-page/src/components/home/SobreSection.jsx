import { useState, useEffect } from 'react'
import { Instagram, ArrowRight, Shield, Award, Users, Heart } from 'lucide-react'
import { supabase } from '../../lib/supabase'

const SobreSection = ({ config }) => {
  const [fotosDestaque, setFotosDestaque] = useState([])

  const instagramUrl = config?.instagram || import.meta.env.VITE_INSTAGRAM_URL || 'https://instagram.com/trilhosetrilhases'

  const stats = [
    { number: `+${config?.num_aventureiros || '500'}`, label: 'Aventureiros' },
    { number: `+${config?.num_trilhas || '50'}`, label: 'Trilhas realizadas' },
    { number: config?.num_estados || '4', label: 'Estados' }
  ]

  // Fallback images caso não tenha fotos no banco
  const fallbackImages = [
    'https://images.unsplash.com/photo-1551632811-561732d1e306?w=600',
    'https://images.unsplash.com/photo-1533240332313-0db49b459ad6?w=600',
    'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600'
  ]

  // Carregar fotos da galeria do Supabase
  useEffect(() => {
    const carregarFotosDestaque = async () => {
      try {
        const { data, error } = await supabase
          .from('galeria_momentos')
          .select('*')
          .eq('ativo', true)
          .order('ordem', { ascending: true })
          .limit(3)

        if (error) throw error

        if (data && data.length > 0) {
          setFotosDestaque(data)
        }
      } catch (error) {
        console.error('Erro ao carregar fotos destaque:', error)
      }
    }

    carregarFotosDestaque()
  }, [])

  // Usar fotos do banco ou fallback
  const images = fotosDestaque.length > 0
    ? fotosDestaque.map(f => f.imagem_url)
    : fallbackImages

  const trustBadges = [
    {
      icon: Shield,
      title: 'Segurança Garantida',
      description: 'Guias certificados e equipamentos homologados',
      color: 'cyan'
    },
    {
      icon: Award,
      title: '+5 Anos de Experiência',
      description: 'Milhares de aventureiros satisfeitos',
      color: 'pink'
    },
    {
      icon: Users,
      title: 'Grupos Pequenos',
      description: 'Experiência personalizada e intimista',
      color: 'green'
    },
    {
      icon: Heart,
      title: 'Paixão pela Natureza',
      description: 'Turismo sustentável e consciente',
      color: 'purple'
    }
  ]

  const getIconCircleClass = (color) => {
    const classes = {
      cyan: 'icon-circle-cyan',
      pink: 'icon-circle-pink',
      green: 'icon-circle-green',
      purple: 'icon-circle-purple'
    }
    return classes[color] || classes.cyan
  }

  const getBadgeGlowClass = (color) => {
    const classes = {
      cyan: 'hover-glow-cyan',
      pink: 'hover-glow-pink',
      green: 'hover-glow-green',
      purple: 'hover-glow-purple'
    }
    return classes[color] || classes.cyan
  }

  return (
    <section id="sobre" className="section-spacing bg-blue-900">
      <div className="container-centered">

        {/* Header - TUDO BEM CENTRALIZADO */}
        <div style={{ width: '100%', maxWidth: '80rem', margin: '0 auto', textAlign: 'center', marginBottom: '5rem' }}>
          <p className="text-cyan-400 font-semibold mb-6 text-lg">Sobre Nós</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-8">
            Sua próxima aventura{' '}
            <span className="gradient-text">começa aqui</span>
          </h2>
          <p className="text-xl text-white/70 leading-relaxed" style={{ maxWidth: '48rem', margin: '0 auto', textAlign: 'center', paddingLeft: '1.5rem', paddingRight: '1.5rem', marginBottom: '4rem' }}>
            {config?.sobre_texto || 'Somos uma empresa de turismo de aventura do Espírito Santo, especializada em trilhas, viagens a praias, campings e expedições noturnas.'}
          </p>
        </div>

        {/* Estatísticas - com glass premium */}
        <div className="glass-premium rounded-3xl p-8 md:p-12" style={{ marginBottom: '4rem' }}>
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <p className="text-5xl md:text-6xl font-bold gradient-text mb-3 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </p>
                <p className="text-white/70 text-lg font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Badges de Confiança - com glass premium */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" style={{ gap: '2rem', marginBottom: '4rem' }}>
          {trustBadges.map((badge, index) => {
            const Icon = badge.icon
            return (
              <div
                key={index}
                className={`glass-premium p-8 rounded-3xl text-center hover:scale-105 transition-all duration-300 ${getBadgeGlowClass(badge.color)}`}
              >
                <div className={`icon-circle icon-circle-xl ${getIconCircleClass(badge.color)} mx-auto mb-6`}>
                  <Icon size={28} />
                </div>
                <h3 className="font-bold text-white mb-3 text-lg">{badge.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{badge.description}</p>
              </div>
            )
          })}
        </div>

        {/* Grid de fotos assimétrico - com efeitos premium */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 mb-16">

          {/* Foto grande à esquerda - ocupa mais espaço */}
          {images[0] && (
            <div className="md:col-span-7 relative group overflow-hidden rounded-3xl ring-1 ring-white/10 depth-3 hover:depth-4 transition-all duration-500">
              <div className="aspect-[4/5] md:aspect-[3/4]">
                <img
                  src={images[0]}
                  alt={fotosDestaque[0]?.legenda || 'Aventura nas trilhas'}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-blue-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {fotosDestaque[0]?.legenda && (
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-white font-medium text-lg text-shadow">{fotosDestaque[0].legenda}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Coluna direita com 2 fotos empilhadas */}
          <div className={`${images[0] ? 'md:col-span-5' : 'md:col-span-12'} flex flex-col gap-5 md:gap-8`}>

            {/* Foto superior direita */}
            {images[1] && (
              <div className="relative group overflow-hidden rounded-3xl ring-1 ring-white/10 depth-2 hover:depth-3 transition-all duration-500 flex-1">
                <div className="aspect-[4/3] h-full">
                  <img
                    src={images[1]}
                    alt={fotosDestaque[1]?.legenda || 'Trilha na montanha'}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-blue-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  {fotosDestaque[1]?.legenda && (
                    <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <p className="text-white font-medium text-shadow">{fotosDestaque[1].legenda}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Foto inferior direita */}
            {images[2] && (
              <div className="relative group overflow-hidden rounded-3xl ring-1 ring-white/10 depth-2 hover:depth-3 transition-all duration-500 flex-1">
                <div className="aspect-[4/3] h-full">
                  <img
                    src={images[2]}
                    alt={fotosDestaque[2]?.legenda || 'Camping na natureza'}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-blue-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  {fotosDestaque[2]?.legenda && (
                    <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <p className="text-white font-medium text-shadow">{fotosDestaque[2].legenda}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Link do Instagram - com glow premium */}
        <div className="text-center" style={{ marginTop: '6rem' }}>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow-pink inline-flex items-center gap-5 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white font-bold hover:scale-105 transition-transform duration-300"
            style={{
              fontSize: '1.25rem',
              padding: '1.25rem 3rem',
              boxShadow: '0 0 30px rgba(236, 72, 153, 0.4), 0 0 60px rgba(168, 85, 247, 0.2)'
            }}
          >
            <Instagram size={32} />
            Siga-nos no Instagram
            <ArrowRight size={28} />
          </a>
        </div>
      </div>
    </section>
  )
}

export default SobreSection
