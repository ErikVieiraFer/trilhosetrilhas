import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import toast from 'react-hot-toast'

export const useViagens = () => {
  const [viagens, setViagens] = useState([])
  const [loading, setLoading] = useState(true)

  const carregarViagens = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('viagens')
        .select('*')
        .order('ordem', { ascending: true })

      if (error) {
        console.error('Erro ao carregar viagens:', error)
        throw error
      }

      console.log('✅ Viagens carregadas:', data)
      setViagens(data || [])
    } catch (error) {
      console.error('❌ Erro ao carregar viagens:', error)
      toast.error('Erro ao carregar viagens')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    carregarViagens()
  }, [])

  const criarViagem = async (viagemData) => {
    console.log('🔄 Tentando criar viagem:', viagemData)

    try {
      const { data, error } = await supabase
        .from('viagens')
        .insert([viagemData])
        .select()

      if (error) {
        console.error('❌ Erro do Supabase ao criar:', error)
        throw error
      }

      if (!data || data.length === 0) {
        console.error('❌ Sem dados retornados após INSERT')
        throw new Error('Viagem não foi criada')
      }

      console.log('✅ Viagem criada com sucesso:', data[0])
      toast.success('Viagem criada com sucesso!')
      await carregarViagens()
      return data[0]
    } catch (error) {
      console.error('❌ Erro ao criar viagem:', error)

      // Mensagens específicas de erro
      if (error.message?.includes('permission')) {
        toast.error('Erro: Sem permissão para criar viagens')
      } else if (error.message?.includes('JWT')) {
        toast.error('Erro: Sessão expirada. Faça login novamente')
      } else {
        toast.error(`Erro ao criar viagem: ${error.message}`)
      }

      throw error
    }
  }

  const atualizarViagem = async (id, viagemData) => {
    console.log('🔄 Tentando atualizar viagem:', id, viagemData)

    try {
      const { data, error } = await supabase
        .from('viagens')
        .update(viagemData)
        .eq('id', id)
        .select()

      if (error) {
        console.error('❌ Erro do Supabase ao atualizar:', error)
        throw error
      }

      console.log('✅ Viagem atualizada:', data[0])
      toast.success('Viagem atualizada com sucesso!')
      await carregarViagens()
      return data[0]
    } catch (error) {
      console.error('❌ Erro ao atualizar viagem:', error)
      toast.error(`Erro ao atualizar: ${error.message}`)
      throw error
    }
  }

  const deletarViagem = async (id) => {
    console.log('🔄 Tentando deletar viagem:', id)

    try {
      const { error } = await supabase
        .from('viagens')
        .delete()
        .eq('id', id)

      if (error) {
        console.error('❌ Erro do Supabase ao deletar:', error)
        throw error
      }

      console.log('✅ Viagem deletada')
      toast.success('Viagem deletada com sucesso!')
      await carregarViagens()
    } catch (error) {
      console.error('❌ Erro ao deletar viagem:', error)
      toast.error(`Erro ao deletar: ${error.message}`)
      throw error
    }
  }

  const uploadImagem = async (file, pasta = 'viagens') => {
    console.log('🔄 Fazendo upload:', file.name, 'para bucket:', pasta)

    try {
      const fileExt = file.name.split('.').pop()
      const fileName = `${Math.random()}.${fileExt}`
      const filePath = `${fileName}`

      const { error: uploadError } = await supabase.storage
        .from(pasta)
        .upload(filePath, file)

      if (uploadError) {
        console.error('❌ Erro ao fazer upload:', uploadError)
        throw uploadError
      }

      const { data: { publicUrl } } = supabase.storage
        .from(pasta)
        .getPublicUrl(filePath)

      console.log('✅ Upload concluído:', publicUrl)
      return publicUrl
    } catch (error) {
      console.error('❌ Erro no upload:', error)
      toast.error(`Erro ao fazer upload: ${error.message}`)
      throw error
    }
  }

  return {
    viagens,
    loading,
    carregarViagens,
    criarViagem,
    atualizarViagem,
    deletarViagem,
    uploadImagem
  }
}
