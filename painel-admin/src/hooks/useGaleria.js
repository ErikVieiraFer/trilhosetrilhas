import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import toast from 'react-hot-toast'

export const useGaleria = () => {
  const [fotos, setFotos] = useState([])
  const [loading, setLoading] = useState(true)

  const carregarFotos = async () => {
    try {
      setLoading(true)
      console.log('🔄 Carregando galeria...')

      const { data, error } = await supabase
        .from('galeria_momentos')
        .select('*')
        .order('ordem', { ascending: true })

      if (error) {
        console.error('❌ Erro ao carregar galeria:', error)
        throw error
      }

      console.log('✅ Galeria carregada:', data)
      setFotos(data || [])
    } catch (error) {
      console.error('❌ Erro ao carregar galeria:', error)
      toast.error('Erro ao carregar galeria')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    carregarFotos()
  }, [])

  const adicionarFoto = async (fotoData) => {
    console.log('🔄 Tentando adicionar foto:', fotoData)

    try {
      const { data, error } = await supabase
        .from('galeria_momentos')
        .insert([fotoData])
        .select()

      if (error) {
        console.error('❌ Erro ao adicionar foto:', error)
        throw error
      }

      console.log('✅ Foto adicionada:', data[0])
      toast.success('Foto adicionada com sucesso!')
      await carregarFotos()
      return data[0]
    } catch (error) {
      console.error('❌ Erro ao adicionar foto:', error)
      toast.error(`Erro ao adicionar foto: ${error.message}`)
      throw error
    }
  }

  const atualizarFoto = async (id, fotoData) => {
    console.log('🔄 Tentando atualizar foto:', id, fotoData)

    try {
      const { data, error } = await supabase
        .from('galeria_momentos')
        .update(fotoData)
        .eq('id', id)
        .select()

      if (error) {
        console.error('❌ Erro ao atualizar foto:', error)
        throw error
      }

      console.log('✅ Foto atualizada:', data[0])
      toast.success('Foto atualizada com sucesso!')
      await carregarFotos()
      return data[0]
    } catch (error) {
      console.error('❌ Erro ao atualizar foto:', error)
      toast.error(`Erro ao atualizar: ${error.message}`)
      throw error
    }
  }

  const deletarFoto = async (id) => {
    console.log('🔄 Tentando deletar foto:', id)

    try {
      const { error } = await supabase
        .from('galeria_momentos')
        .delete()
        .eq('id', id)

      if (error) {
        console.error('❌ Erro ao deletar foto:', error)
        throw error
      }

      console.log('✅ Foto deletada')
      toast.success('Foto deletada com sucesso!')
      await carregarFotos()
    } catch (error) {
      console.error('❌ Erro ao deletar foto:', error)
      toast.error(`Erro ao deletar: ${error.message}`)
      throw error
    }
  }

  const uploadImagem = async (file) => {
    console.log('🔄 Fazendo upload:', file.name)

    try {
      const fileExt = file.name.split('.').pop()
      const fileName = `${Math.random()}.${fileExt}`
      const filePath = `${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('galeria')
        .upload(filePath, file)

      if (uploadError) {
        console.error('❌ Erro ao fazer upload:', uploadError)
        throw uploadError
      }

      const { data: { publicUrl } } = supabase.storage
        .from('galeria')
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
    fotos,
    loading,
    carregarFotos,
    adicionarFoto,
    atualizarFoto,
    deletarFoto,
    uploadImagem
  }
}
