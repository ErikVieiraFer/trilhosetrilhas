import { useState } from 'react'
import { Plus, Edit, Trash2, Eye, EyeOff, Star } from 'lucide-react'
import AdminLayout from '../../components/admin/AdminLayout'
import { useViagens } from '../../hooks/useViagens'
import ViagemForm from '../../components/admin/ViagemForm'

const Viagens = () => {
  const { viagens, loading, deletarViagem, atualizarViagem } = useViagens()
  const [modalAberto, setModalAberto] = useState(false)
  const [viagemEditando, setViagemEditando] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)

  const handleNovaViagem = () => {
    setViagemEditando(null)
    setModalAberto(true)
  }

  const handleEditarViagem = (viagem) => {
    setViagemEditando(viagem)
    setModalAberto(true)
  }

  const handleDeletarViagem = async (id) => {
    if (confirmDelete === id) {
      await deletarViagem(id)
      setConfirmDelete(null)
    } else {
      setConfirmDelete(id)
      setTimeout(() => setConfirmDelete(null), 3000)
    }
  }

  const toggleAtivo = async (viagem) => {
    await atualizarViagem(viagem.id, { ativo: !viagem.ativo })
  }

  const toggleDestaque = async (viagem) => {
    await atualizarViagem(viagem.id, { destaque: !viagem.destaque })
  }

  const getDifficultyColor = (dificuldade) => {
    const colors = {
      'Fácil': 'bg-green-500/20 text-green-400 border-green-500/30',
      'Moderada': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      'Difícil': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      'Muito Difícil': 'bg-red-500/20 text-red-400 border-red-500/30'
    }
    return colors[dificuldade] || colors['Moderada']
  }

  return (
    <AdminLayout>
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Viagens</h1>
            <p className="text-white/60">Gerenciar viagens do site</p>
          </div>
          <button
            onClick={handleNovaViagem}
            className="btn-gradient px-6 py-3 rounded-xl text-white font-semibold flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <Plus size={20} />
            Nova Viagem
          </button>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white/60">Carregando viagens...</p>
          </div>
        ) : viagens.length === 0 ? (
          <div className="glass rounded-3xl p-12 text-center">
            <p className="text-white/60 text-lg mb-4">Nenhuma viagem cadastrada</p>
            <button
              onClick={handleNovaViagem}
              className="btn-gradient px-6 py-3 rounded-xl text-white font-semibold inline-flex items-center gap-2"
            >
              <Plus size={20} />
              Criar Primeira Viagem
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {viagens.map((viagem) => (
              <div key={viagem.id} className="glass rounded-3xl overflow-hidden hover:bg-white/10 transition-all">
                {/* Imagem */}
                <div className="aspect-video bg-blue-900/50 relative">
                  {viagem.imagem_principal ? (
                    <img
                      src={viagem.imagem_principal}
                      alt={viagem.titulo}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/40">
                      Sem imagem
                    </div>
                  )}

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getDifficultyColor(viagem.dificuldade)}`}>
                      {viagem.dificuldade}
                    </span>
                    {viagem.destaque && (
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 flex items-center gap-1">
                        <Star size={12} fill="currentColor" />
                        Destaque
                      </span>
                    )}
                  </div>

                  {/* Status */}
                  <div className="absolute top-3 right-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      viagem.ativo
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                        : 'bg-red-500/20 text-red-400 border border-red-500/30'
                    }`}>
                      {viagem.ativo ? 'Ativo' : 'Inativo'}
                    </span>
                  </div>
                </div>

                {/* Conteúdo */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{viagem.titulo}</h3>
                  <p className="text-white/60 text-sm mb-4 line-clamp-2">
                    {viagem.descricao_curta || viagem.descricao}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-white/50 mb-6">
                    <span>R$ {viagem.preco?.toFixed(2)}</span>
                    <span>•</span>
                    <span>{viagem.duracao}</span>
                    <span>•</span>
                    <span>{viagem.vagas_disponiveis}/{viagem.vagas_total} vagas</span>
                  </div>

                  {/* Ações */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => toggleAtivo(viagem)}
                      className="px-4 py-2 rounded-xl bg-white/10 text-white/70 hover:text-white hover:bg-white/20 transition-all flex items-center justify-center gap-2"
                      title={viagem.ativo ? 'Desativar' : 'Ativar'}
                    >
                      {viagem.ativo ? <EyeOff size={16} /> : <Eye size={16} />}
                      {viagem.ativo ? 'Desativar' : 'Ativar'}
                    </button>

                    <button
                      onClick={() => toggleDestaque(viagem)}
                      className={`px-4 py-2 rounded-xl transition-all flex items-center justify-center gap-2 ${
                        viagem.destaque
                          ? 'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30'
                          : 'bg-white/10 text-white/70 hover:text-white hover:bg-white/20'
                      }`}
                      title={viagem.destaque ? 'Remover destaque' : 'Destacar'}
                    >
                      <Star size={16} fill={viagem.destaque ? 'currentColor' : 'none'} />
                      {viagem.destaque ? 'Destacado' : 'Destacar'}
                    </button>

                    <button
                      onClick={() => handleEditarViagem(viagem)}
                      className="px-4 py-2 rounded-xl bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-all flex items-center justify-center gap-2"
                    >
                      <Edit size={16} />
                      Editar
                    </button>

                    <button
                      onClick={() => handleDeletarViagem(viagem.id)}
                      className={`px-4 py-2 rounded-xl transition-all flex items-center justify-center gap-2 ${
                        confirmDelete === viagem.id
                          ? 'bg-red-500 text-white'
                          : 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                      }`}
                    >
                      <Trash2 size={16} />
                      {confirmDelete === viagem.id ? 'Confirmar?' : 'Deletar'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal Formulário */}
        {modalAberto && (
          <ViagemForm
            viagem={viagemEditando}
            onClose={() => {
              setModalAberto(false)
              setViagemEditando(null)
            }}
          />
        )}
      </div>
    </AdminLayout>
  )
}

export default Viagens
