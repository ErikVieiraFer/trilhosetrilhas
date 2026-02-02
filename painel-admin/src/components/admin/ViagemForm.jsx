import { useState, useEffect } from 'react'
import { X, Plus, Trash2, Save } from 'lucide-react'
import { useViagens } from '../../hooks/useViagens'
import ImageUpload from './ImageUpload'

const ViagemForm = ({ viagem, onClose }) => {
  const { criarViagem, atualizarViagem, uploadImagem } = useViagens()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    titulo: '',
    slug: '',
    descricao: '',
    descricao_curta: '',
    imagem_principal: null,
    galeria: [],
    preco: '',
    preco_parcelado: '',
    data_viagem: '',
    duracao: '',
    dificuldade: 'Moderada',
    vagas_total: '',
    vagas_disponiveis: '',
    local_saida: '',
    destino: '',
    estado: 'ES',
    inclusos: [],
    nao_inclusos: [],
    o_que_levar: [],
    ativo: true,
    destaque: false,
    ordem: 0,
  })

  const [novoItem, setNovoItem] = useState({
    inclusos: '',
    nao_inclusos: '',
    o_que_levar: ''
  })

  useEffect(() => {
    if (viagem) {
      setFormData({
        ...viagem,
        imagem_principal: viagem.imagem_principal || null,
        galeria: viagem.galeria || [],
        inclusos: viagem.inclusos || [],
        nao_inclusos: viagem.nao_inclusos || [],
        o_que_levar: viagem.o_que_levar || [],
      })
    }
  }, [viagem])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))

    // Auto-gerar slug do título
    if (name === 'titulo') {
      const slug = value
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
      setFormData(prev => ({ ...prev, slug }))
    }
  }

  const adicionarItem = (campo) => {
    if (novoItem[campo].trim()) {
      setFormData(prev => ({
        ...prev,
        [campo]: [...prev[campo], novoItem[campo].trim()]
      }))
      setNovoItem(prev => ({ ...prev, [campo]: '' }))
    }
  }

  const removerItem = (campo, index) => {
    setFormData(prev => ({
      ...prev,
      [campo]: prev[campo].filter((_, i) => i !== index)
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Upload imagem principal
      let imagemPrincipalUrl = formData.imagem_principal
      if (formData.imagem_principal?.file) {
        imagemPrincipalUrl = await uploadImagem(formData.imagem_principal.file, 'viagens')
      }

      // Upload galeria
      let galeriaUrls = []
      for (const img of formData.galeria) {
        if (img.file) {
          const url = await uploadImagem(img.file, 'viagens')
          galeriaUrls.push(url)
        } else if (typeof img === 'string') {
          galeriaUrls.push(img)
        } else if (img.url) {
          galeriaUrls.push(img.url)
        }
      }

      const dadosViagem = {
        ...formData,
        imagem_principal: imagemPrincipalUrl,
        galeria: galeriaUrls,
        preco: parseFloat(formData.preco) || 0,
        vagas_total: parseInt(formData.vagas_total) || 0,
        vagas_disponiveis: parseInt(formData.vagas_disponiveis) || 0,
        ordem: parseInt(formData.ordem) || 0,
      }

      if (viagem) {
        await atualizarViagem(viagem.id, dadosViagem)
      } else {
        await criarViagem(dadosViagem)
      }

      onClose()
    } catch (error) {
      console.error('Erro ao salvar viagem:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-start justify-center overflow-y-auto p-4">
      <div className="glass rounded-3xl max-w-4xl w-full my-8">

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="text-2xl font-bold text-white">
            {viagem ? 'Editar Viagem' : 'Nova Viagem'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 text-white/60 hover:text-white hover:bg-white/20 transition-all"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-8">

          {/* Informações Básicas */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Informações Básicas</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-white text-sm font-medium mb-2">Título *</label>
                <input
                  type="text"
                  name="titulo"
                  value={formData.titulo}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                  placeholder="Ex: Pico da Bandeira"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-white text-sm font-medium mb-2">Slug (URL)</label>
                <input
                  type="text"
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                  placeholder="pico-da-bandeira"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-white text-sm font-medium mb-2">Descrição Completa *</label>
                <textarea
                  name="descricao"
                  value={formData.descricao}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none resize-none"
                  placeholder="Descrição detalhada da viagem..."
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-white text-sm font-medium mb-2">Descrição Curta</label>
                <input
                  type="text"
                  name="descricao_curta"
                  value={formData.descricao_curta}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                  placeholder="Resumo em uma linha"
                />
              </div>
            </div>
          </div>

          {/* Imagens */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Imagens</h3>
            <div className="space-y-4">
              <ImageUpload
                label="Imagem Principal *"
                value={formData.imagem_principal}
                onChange={(img) => setFormData(prev => ({ ...prev, imagem_principal: img }))}
              />
              <ImageUpload
                label="Galeria de Fotos"
                value={formData.galeria}
                onChange={(imgs) => setFormData(prev => ({ ...prev, galeria: imgs }))}
                multiple
              />
            </div>
          </div>

          {/* Valores e Datas */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Valores e Datas</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white text-sm font-medium mb-2">Preço (R$) *</label>
                <input
                  type="number"
                  name="preco"
                  value={formData.preco}
                  onChange={handleChange}
                  required
                  step="0.01"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                  placeholder="450.00"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">Preço Parcelado</label>
                <input
                  type="text"
                  name="preco_parcelado"
                  value={formData.preco_parcelado}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                  placeholder="ou 12x de R$ 37,50"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">Data da Viagem *</label>
                <input
                  type="date"
                  name="data_viagem"
                  value={formData.data_viagem}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-cyan-500/50 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">Duração *</label>
                <input
                  type="text"
                  name="duracao"
                  value={formData.duracao}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                  placeholder="2 dias e 1 noite"
                />
              </div>
            </div>
          </div>

          {/* Detalhes */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Detalhes da Viagem</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white text-sm font-medium mb-2">Dificuldade *</label>
                <select
                  name="dificuldade"
                  value={formData.dificuldade}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-cyan-500/50 focus:outline-none"
                >
                  <option value="Fácil">Fácil</option>
                  <option value="Moderada">Moderada</option>
                  <option value="Difícil">Difícil</option>
                  <option value="Muito Difícil">Muito Difícil</option>
                </select>
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">Estado *</label>
                <select
                  name="estado"
                  value={formData.estado}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-cyan-500/50 focus:outline-none"
                >
                  <option value="ES">Espírito Santo</option>
                  <option value="RJ">Rio de Janeiro</option>
                  <option value="MG">Minas Gerais</option>
                  <option value="BA">Bahia</option>
                </select>
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">Vagas Totais *</label>
                <input
                  type="number"
                  name="vagas_total"
                  value={formData.vagas_total}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                  placeholder="20"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">Vagas Disponíveis *</label>
                <input
                  type="number"
                  name="vagas_disponiveis"
                  value={formData.vagas_disponiveis}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                  placeholder="15"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">Local de Saída *</label>
                <input
                  type="text"
                  name="local_saida"
                  value={formData.local_saida}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                  placeholder="Shopping Vitória"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">Destino *</label>
                <input
                  type="text"
                  name="destino"
                  value={formData.destino}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                  placeholder="Parque Nacional do Caparaó"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">Ordem de Exibição</label>
                <input
                  type="number"
                  name="ordem"
                  value={formData.ordem}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                  placeholder="0"
                />
              </div>
            </div>
          </div>

          {/* Arrays - O que está incluso */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">O que está incluso</h3>
            <div className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={novoItem.inclusos}
                  onChange={(e) => setNovoItem(prev => ({ ...prev, inclusos: e.target.value }))}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), adicionarItem('inclusos'))}
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                  placeholder="Ex: Transporte ida e volta"
                />
                <button
                  type="button"
                  onClick={() => adicionarItem('inclusos')}
                  className="px-4 py-3 btn-gradient rounded-xl text-white"
                >
                  <Plus size={20} />
                </button>
              </div>
              <div className="space-y-2">
                {formData.inclusos.map((item, index) => (
                  <div key={index} className="flex items-center gap-2 p-3 bg-white/5 rounded-xl">
                    <span className="flex-1 text-white">{item}</span>
                    <button
                      type="button"
                      onClick={() => removerItem('inclusos', index)}
                      className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Arrays - O que NÃO está incluso */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">O que NÃO está incluso</h3>
            <div className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={novoItem.nao_inclusos}
                  onChange={(e) => setNovoItem(prev => ({ ...prev, nao_inclusos: e.target.value }))}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), adicionarItem('nao_inclusos'))}
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                  placeholder="Ex: Alimentação"
                />
                <button
                  type="button"
                  onClick={() => adicionarItem('nao_inclusos')}
                  className="px-4 py-3 btn-gradient rounded-xl text-white"
                >
                  <Plus size={20} />
                </button>
              </div>
              <div className="space-y-2">
                {formData.nao_inclusos.map((item, index) => (
                  <div key={index} className="flex items-center gap-2 p-3 bg-white/5 rounded-xl">
                    <span className="flex-1 text-white">{item}</span>
                    <button
                      type="button"
                      onClick={() => removerItem('nao_inclusos', index)}
                      className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Arrays - O que levar */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">O que levar</h3>
            <div className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={novoItem.o_que_levar}
                  onChange={(e) => setNovoItem(prev => ({ ...prev, o_que_levar: e.target.value }))}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), adicionarItem('o_que_levar'))}
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                  placeholder="Ex: Mochila de ataque"
                />
                <button
                  type="button"
                  onClick={() => adicionarItem('o_que_levar')}
                  className="px-4 py-3 btn-gradient rounded-xl text-white"
                >
                  <Plus size={20} />
                </button>
              </div>
              <div className="space-y-2">
                {formData.o_que_levar.map((item, index) => (
                  <div key={index} className="flex items-center gap-2 p-3 bg-white/5 rounded-xl">
                    <span className="flex-1 text-white">{item}</span>
                    <button
                      type="button"
                      onClick={() => removerItem('o_que_levar', index)}
                      className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Toggles */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Status</h3>
            <div className="flex gap-6">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="ativo"
                  checked={formData.ativo}
                  onChange={handleChange}
                  className="w-5 h-5 rounded bg-white/10 border-white/20 text-cyan-500 focus:ring-cyan-500"
                />
                <span className="text-white">Ativo (visível no site)</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="destaque"
                  checked={formData.destaque}
                  onChange={handleChange}
                  className="w-5 h-5 rounded bg-white/10 border-white/20 text-yellow-500 focus:ring-yellow-500"
                />
                <span className="text-white">Destaque</span>
              </label>
            </div>
          </div>

          {/* Botões */}
          <div className="flex gap-4 pt-6 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 px-6 py-3 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all disabled:opacity-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 rounded-xl btn-gradient text-white font-semibold flex items-center justify-center gap-2 hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Save size={20} />
                  {viagem ? 'Salvar Alterações' : 'Criar Viagem'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ViagemForm
