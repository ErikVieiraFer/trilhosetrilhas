import { useEffect, useState } from 'react'
import { Map, Images, TrendingUp } from 'lucide-react'
import AdminLayout from '../../components/admin/AdminLayout'
import { supabase } from '../../lib/supabase'

const Dashboard = () => {
  const [stats, setStats] = useState({
    viagensAtivas: 0,
    fotosGaleria: 0,
    vagasDisponiveis: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    carregarEstatisticas()
  }, [])

  const carregarEstatisticas = async () => {
    try {
      // Contar viagens ativas
      const { count: viagensCount } = await supabase
        .from('viagens')
        .select('*', { count: 'exact', head: true })
        .eq('ativo', true)

      // Contar fotos na galeria
      const { count: fotosCount } = await supabase
        .from('galeria_momentos')
        .select('*', { count: 'exact', head: true })
        .eq('ativo', true)

      // Somar vagas disponíveis
      const { data: viagens } = await supabase
        .from('viagens')
        .select('vagas_disponiveis')
        .eq('ativo', true)

      const totalVagas = viagens?.reduce((acc, v) => acc + (v.vagas_disponiveis || 0), 0) || 0

      setStats({
        viagensAtivas: viagensCount || 0,
        fotosGaleria: fotosCount || 0,
        vagasDisponiveis: totalVagas,
      })
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error)
    } finally {
      setLoading(false)
    }
  }

  const cards = [
    { icon: Map, label: 'Viagens Ativas', value: stats.viagensAtivas, color: 'cyan', colorClass: 'from-cyan-500 to-cyan-600' },
    { icon: Images, label: 'Fotos na Galeria', value: stats.fotosGaleria, color: 'pink', colorClass: 'from-pink-500 to-pink-600' },
    { icon: TrendingUp, label: 'Vagas Disponíveis', value: stats.vagasDisponiveis, color: 'green', colorClass: 'from-green-500 to-green-600' },
  ]

  return (
    <AdminLayout>
      <div>
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-white/60">Bem-vindo ao painel administrativo</p>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white/60">Carregando estatísticas...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cards.map((card, index) => {
              const Icon = card.icon
              return (
                <div
                  key={index}
                  className="glass rounded-3xl p-8 hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.colorClass} flex items-center justify-center shadow-lg`}>
                      <Icon size={28} className="text-white" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">{card.label}</p>
                      <p className="text-3xl font-bold text-white">{card.value}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

export default Dashboard
