import { useState, useEffect } from 'react'
import { Save, Mail, Phone, Instagram, Users, Map, Globe } from 'lucide-react'
import AdminLayout from '../../components/admin/AdminLayout'
import { useConfiguracoes } from '../../hooks/useConfiguracoes'

const Configuracoes = () => {
  const { configuracoes, loading, salvarMultiplasConfiguracoes } = useConfiguracoes()
  const [salvando, setSalvando] = useState(false)
  const [formData, setFormData] = useState({
    whatsapp: '',
    email: '',
    instagram: '',
    sobre_texto: '',
    num_aventureiros: '',
    num_trilhas: '',
    num_estados: '',
  })

  useEffect(() => {
    if (configuracoes) {
      setFormData({
        whatsapp: configuracoes.whatsapp || '',
        email: configuracoes.email || '',
        instagram: configuracoes.instagram || '',
        sobre_texto: configuracoes.sobre_texto || '',
        num_aventureiros: configuracoes.num_aventureiros || '',
        num_trilhas: configuracoes.num_trilhas || '',
        num_estados: configuracoes.num_estados || '',
      })
    }
  }, [configuracoes])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSalvando(true)
    try {
      await salvarMultiplasConfiguracoes(formData)
    } catch (error) {
      console.error('Erro ao salvar:', error)
    } finally {
      setSalvando(false)
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="text-center py-20">
          <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white/60">Carregando configurações...</p>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div>
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white mb-2">Configurações</h1>
          <p className="text-white/60">Configurações gerais do site</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Card: Informações de Contato */}
          <div className="glass rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center">
                <Phone size={20} className="text-white" />
              </div>
              Informações de Contato
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white text-sm font-medium mb-3 flex items-center gap-2">
                  <Phone size={16} />
                  WhatsApp
                </label>
                <input
                  type="text"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  placeholder="5527999999999"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                />
                <p className="text-white/40 text-xs mt-2">Formato: 5527999999999 (sem espaços)</p>
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-3 flex items-center gap-2">
                  <Mail size={16} />
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="contato@trilhosetrilhas.com.br"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-white text-sm font-medium mb-3 flex items-center gap-2">
                  <Instagram size={16} />
                  Instagram
                </label>
                <input
                  type="text"
                  name="instagram"
                  value={formData.instagram}
                  onChange={handleChange}
                  placeholder="https://instagram.com/trilhosetrilhases"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Card: Sobre Nós */}
          <div className="glass rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center">
                <Users size={20} className="text-white" />
              </div>
              Sobre Nós
            </h2>

            <div>
              <label className="block text-white text-sm font-medium mb-3">
                Texto da Seção "Sobre Nós"
              </label>
              <textarea
                name="sobre_texto"
                value={formData.sobre_texto}
                onChange={handleChange}
                rows={6}
                placeholder="Somos uma empresa especializada em turismo de aventura..."
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none resize-none"
              />
            </div>
          </div>

          {/* Card: Estatísticas */}
          <div className="glass rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                <Globe size={20} className="text-white" />
              </div>
              Estatísticas da Seção "Sobre"
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-white text-sm font-medium mb-3 flex items-center gap-2">
                  <Users size={16} />
                  Número de Aventureiros
                </label>
                <input
                  type="number"
                  name="num_aventureiros"
                  value={formData.num_aventureiros}
                  onChange={handleChange}
                  placeholder="2000"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-3 flex items-center gap-2">
                  <Map size={16} />
                  Trilhas Realizadas
                </label>
                <input
                  type="number"
                  name="num_trilhas"
                  value={formData.num_trilhas}
                  onChange={handleChange}
                  placeholder="150"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-3 flex items-center gap-2">
                  <Globe size={16} />
                  Estados Visitados
                </label>
                <input
                  type="number"
                  name="num_estados"
                  value={formData.num_estados}
                  onChange={handleChange}
                  placeholder="4"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Botão Salvar */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={salvando}
              className="px-8 py-4 rounded-xl btn-gradient text-white font-semibold flex items-center gap-3 hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100"
            >
              {salvando ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Salvando...
                </>
              ) : (
                <>
                  <Save size={20} />
                  Salvar Configurações
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  )
}

export default Configuracoes
