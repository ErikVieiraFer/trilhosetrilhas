import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { supabase } from '../lib/supabase'
import ViagemDetails from '../components/home/ViagemDetails'
import Header from '../components/common/Header'
import Footer from '../components/common/Footer'

const ViagemPage = () => {
  const { slug } = useParams()
  const [viagem, setViagem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchViagem = async () => {
      try {
        setLoading(true)
        console.log('🔄 [LP] Buscando viagem pelo slug:', slug)

        const { data, error } = await supabase
          .from('viagens')
          .select('*')
          .eq('slug', slug)
          .eq('ativo', true)
          .single()

        if (error) {
          console.error('❌ [LP] Erro ao buscar viagem:', error)
          throw error
        }

        console.log('✅ [LP] Viagem encontrada:', data)
        setViagem(data)
      } catch (err) {
        console.error('❌ [LP] Erro:', err)
        setError('Viagem não encontrada')
      } finally {
        setLoading(false)
      }
    }

    if (slug) {
      fetchViagem()
    }
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-950 to-blue-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white/60">Carregando viagem...</p>
        </div>
      </div>
    )
  }

  if (error || !viagem) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-950 to-blue-900">
        <Header />
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
          <h1 className="text-4xl font-bold text-white mb-4">Viagem não encontrada</h1>
          <p className="text-white/60 mb-8">A viagem que você procura não existe ou foi removida.</p>
          <Link
            to="/"
            className="btn-gradient px-8 py-4 rounded-full text-white font-bold flex items-center gap-2"
          >
            <ArrowLeft size={20} />
            Voltar para Home
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-950 to-blue-900">
      <Header />

      {/* Hero da viagem */}
      <div className="relative h-[50vh] md:h-[60vh]">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <img
          src={viagem.imagem_principal}
          alt={viagem.titulo}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="text-center px-4">
            <span className="inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-sm font-medium mb-4">
              {viagem.destino} - {viagem.estado}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-2xl">
              {viagem.titulo}
            </h1>
          </div>
        </div>

        {/* Botão voltar */}
        <Link
          to="/"
          className="absolute top-24 left-6 z-30 flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-colors"
        >
          <ArrowLeft size={18} />
          Voltar
        </Link>
      </div>

      {/* Detalhes usando o componente existente */}
      <ViagemDetails
        viagens={[viagem]}
        activeIndex={0}
        onIndexChange={() => {}}
      />

      <Footer />
    </div>
  )
}

export default ViagemPage
