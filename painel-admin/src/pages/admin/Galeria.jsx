import { useState } from 'react'
import { Plus, Trash2, Eye, EyeOff, Edit2, Save, X } from 'lucide-react'
import AdminLayout from '../../components/admin/AdminLayout'
import { useGaleria } from '../../hooks/useGaleria'

const Galeria = () => {
  const { fotos, loading, adicionarFoto, atualizarFoto, deletarFoto, uploadImagem } = useGaleria()
  const [uploading, setUploading] = useState(false)
  const [novasFotos, setNovasFotos] = useState([])
  const [editando, setEditando] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || [])
    const previews = files.map((file, index) => ({
      file,
      url: URL.createObjectURL(file),
      legenda: '',
      ordem: fotos.length + novasFotos.length + index,
      ativo: true
    }))
    setNovasFotos([...novasFotos, ...previews])
  }

  const removerNovaFoto = (index) => {
    setNovasFotos(novasFotos.filter((_, i) => i !== index))
  }

  const atualizarLegendaNova = (index, legenda) => {
    const updated = [...novasFotos]
    updated[index].legenda = legenda
    setNovasFotos(updated)
  }

  const handleUpload = async () => {
    if (novasFotos.length === 0) return

    setUploading(true)
    try {
      for (const foto of novasFotos) {
        const imageUrl = await uploadImagem(foto.file)
        await adicionarFoto({
          imagem_url: imageUrl,
          legenda: foto.legenda || 'Momento inesquecível',
          ordem: foto.ordem,
          ativo: foto.ativo
        })
      }
      setNovasFotos([])
    } catch (error) {
      console.error('Erro ao fazer upload:', error)
    } finally {
      setUploading(false)
    }
  }

  const toggleAtivo = async (foto) => {
    await atualizarFoto(foto.id, { ativo: !foto.ativo })
  }

  const handleDeletarFoto = async (id) => {
    if (confirmDelete === id) {
      await deletarFoto(id)
      setConfirmDelete(null)
    } else {
      setConfirmDelete(id)
      setTimeout(() => setConfirmDelete(null), 3000)
    }
  }

  const iniciarEdicao = (foto) => {
    setEditando({
      id: foto.id,
      legenda: foto.legenda,
      ordem: foto.ordem
    })
  }

  const salvarEdicao = async () => {
    if (!editando) return
    await atualizarFoto(editando.id, {
      legenda: editando.legenda,
      ordem: parseInt(editando.ordem)
    })
    setEditando(null)
  }

  const cancelarEdicao = () => {
    setEditando(null)
  }

  return (
    <AdminLayout>
      <div>
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white mb-2">Galeria</h1>
          <p className="text-white/60">Gerenciar fotos da seção "Momentos Inesquecíveis"</p>
        </div>

        {/* Upload Section */}
        <div className="glass rounded-3xl p-8 mb-8">
          <h2 className="text-xl font-bold text-white mb-6">Adicionar Novas Fotos</h2>

          <label className="glass rounded-2xl p-6 border-2 border-dashed border-white/20 hover:border-cyan-500/50 transition-all cursor-pointer block mb-6">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="hidden"
              disabled={uploading}
            />
            <div className="flex flex-col items-center gap-3 text-white/60">
              <Plus size={32} />
              <p className="text-sm">Clique para adicionar imagens</p>
              <p className="text-xs text-white/40">PNG, JPG, WEBP até 5MB</p>
            </div>
          </label>

          {/* Previews das novas fotos */}
          {novasFotos.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">
                Fotos selecionadas ({novasFotos.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {novasFotos.map((foto, index) => (
                  <div key={index} className="glass rounded-2xl overflow-hidden">
                    <div className="aspect-video relative">
                      <img
                        src={foto.url}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() => removerNovaFoto(index)}
                        className="absolute top-2 right-2 p-2 rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <div className="p-4">
                      <input
                        type="text"
                        value={foto.legenda}
                        onChange={(e) => atualizarLegendaNova(index, e.target.value)}
                        placeholder="Legenda da foto"
                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none text-sm"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={handleUpload}
                disabled={uploading}
                className="w-full btn-gradient py-4 rounded-xl text-white font-semibold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform disabled:opacity-50"
              >
                {uploading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Fazendo upload...
                  </>
                ) : (
                  <>
                    <Save size={20} />
                    Salvar {novasFotos.length} foto{novasFotos.length !== 1 ? 's' : ''}
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Galeria Atual */}
        <div className="glass rounded-3xl p-8">
          <h2 className="text-xl font-bold text-white mb-6">
            Fotos Cadastradas ({fotos.length})
          </h2>

          {loading ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-white/60">Carregando galeria...</p>
            </div>
          ) : fotos.length === 0 ? (
            <div className="text-center py-12 text-white/60">
              <p className="text-lg mb-2">Nenhuma foto na galeria</p>
              <p className="text-sm">Adicione fotos usando o formulário acima</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {fotos.map((foto) => (
                <div key={foto.id} className="glass rounded-2xl overflow-hidden hover:bg-white/10 transition-all">
                  {/* Imagem */}
                  <div className="aspect-video relative">
                    <img
                      src={foto.imagem_url}
                      alt={foto.legenda}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        foto.ativo
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                          : 'bg-red-500/20 text-red-400 border border-red-500/30'
                      }`}>
                        {foto.ativo ? 'Ativo' : 'Inativo'}
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4 space-y-3">
                    {editando?.id === foto.id ? (
                      <>
                        <input
                          type="text"
                          value={editando.legenda}
                          onChange={(e) => setEditando({ ...editando, legenda: e.target.value })}
                          className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none text-sm"
                          placeholder="Legenda"
                        />
                        <input
                          type="number"
                          value={editando.ordem}
                          onChange={(e) => setEditando({ ...editando, ordem: e.target.value })}
                          className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none text-sm"
                          placeholder="Ordem"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={salvarEdicao}
                            className="px-3 py-2 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-all flex items-center justify-center gap-2 text-sm"
                          >
                            <Save size={14} />
                            Salvar
                          </button>
                          <button
                            onClick={cancelarEdicao}
                            className="px-3 py-2 rounded-lg bg-white/10 text-white/70 hover:bg-white/20 transition-all flex items-center justify-center gap-2 text-sm"
                          >
                            <X size={14} />
                            Cancelar
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <p className="text-white text-sm line-clamp-2">{foto.legenda}</p>
                        <p className="text-white/40 text-xs">Ordem: {foto.ordem}</p>

                        <div className="grid grid-cols-3 gap-2">
                          <button
                            onClick={() => toggleAtivo(foto)}
                            className="px-3 py-2 rounded-lg bg-white/10 text-white/70 hover:text-white hover:bg-white/20 transition-all flex items-center justify-center gap-1 text-xs"
                            title={foto.ativo ? 'Desativar' : 'Ativar'}
                          >
                            {foto.ativo ? <EyeOff size={14} /> : <Eye size={14} />}
                          </button>

                          <button
                            onClick={() => iniciarEdicao(foto)}
                            className="px-3 py-2 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-all flex items-center justify-center gap-1 text-xs"
                          >
                            <Edit2 size={14} />
                          </button>

                          <button
                            onClick={() => handleDeletarFoto(foto.id)}
                            className={`px-3 py-2 rounded-lg transition-all flex items-center justify-center gap-1 text-xs ${
                              confirmDelete === foto.id
                                ? 'bg-red-500 text-white'
                                : 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                            }`}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

export default Galeria
