import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import toast from 'react-hot-toast'

export const useConfiguracoes = () => {
  const [configuracoes, setConfiguracoes] = useState({})
  const [loading, setLoading] = useState(true)

  const carregarConfiguracoes = async () => {
    try {
      setLoading(true)
      console.log('🔄 Carregando configurações...')

      const { data, error } = await supabase
        .from('configuracoes')
        .select('*')

      if (error) {
        console.error('❌ Erro ao carregar configurações:', error)
        throw error
      }

      // Converter array de {chave, valor} em objeto
      const configObj = {}
      data?.forEach(item => {
        configObj[item.chave] = item.valor
      })

      console.log('✅ Configurações carregadas:', configObj)
      setConfiguracoes(configObj)
    } catch (error) {
      console.error('❌ Erro ao carregar configurações:', error)
      toast.error('Erro ao carregar configurações')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    carregarConfiguracoes()
  }, [])

  const salvarConfiguracao = async (chave, valor) => {
    console.log('🔄 Salvando configuração:', chave, '=', valor)

    try {
      // Verificar se já existe
      const { data: existing } = await supabase
        .from('configuracoes')
        .select('id')
        .eq('chave', chave)
        .single()

      if (existing) {
        // Atualizar
        const { error } = await supabase
          .from('configuracoes')
          .update({ valor })
          .eq('chave', chave)

        if (error) throw error
      } else {
        // Inserir
        const { error } = await supabase
          .from('configuracoes')
          .insert([{ chave, valor }])

        if (error) throw error
      }

      console.log('✅ Configuração salva')
      await carregarConfiguracoes()
    } catch (error) {
      console.error('❌ Erro ao salvar configuração:', error)
      throw error
    }
  }

  const salvarMultiplasConfiguracoes = async (configs) => {
    console.log('🔄 Salvando múltiplas configurações:', configs)

    try {
      for (const [chave, valor] of Object.entries(configs)) {
        await salvarConfiguracao(chave, valor)
      }

      toast.success('Configurações salvas com sucesso!')
      console.log('✅ Todas as configurações salvas')
    } catch (error) {
      console.error('❌ Erro ao salvar configurações:', error)
      toast.error(`Erro ao salvar: ${error.message}`)
      throw error
    }
  }

  return {
    configuracoes,
    loading,
    carregarConfiguracoes,
    salvarConfiguracao,
    salvarMultiplasConfiguracoes
  }
}
