import { useState } from 'react'
import { Upload, X } from 'lucide-react'

const ImageUpload = ({
  label,
  value,
  onChange,
  multiple = false,
  accept = "image/*"
}) => {
  const [previews, setPreviews] = useState(
    multiple ? (value || []) : (value ? [value] : [])
  )

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || [])

    if (files.length === 0) return

    // Criar previews
    const newPreviews = files.map(file => ({
      file,
      url: URL.createObjectURL(file)
    }))

    if (multiple) {
      setPreviews([...previews, ...newPreviews])
      onChange([...previews, ...newPreviews])
    } else {
      setPreviews(newPreviews)
      onChange(newPreviews[0])
    }
  }

  const removeImage = (index) => {
    const newPreviews = previews.filter((_, i) => i !== index)
    setPreviews(newPreviews)

    if (multiple) {
      onChange(newPreviews)
    } else {
      onChange(null)
    }
  }

  return (
    <div>
      {label && (
        <label className="block text-white text-sm font-medium mb-3">
          {label}
        </label>
      )}

      <div className="space-y-4">
        {/* Upload Button */}
        <label className="glass rounded-2xl p-6 border-2 border-dashed border-white/20 hover:border-cyan-500/50 transition-all cursor-pointer block">
          <input
            type="file"
            accept={accept}
            multiple={multiple}
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="flex flex-col items-center gap-3 text-white/60">
            <Upload size={32} />
            <p className="text-sm">
              {multiple ? 'Clique para adicionar imagens' : 'Clique para adicionar imagem'}
            </p>
            <p className="text-xs text-white/40">PNG, JPG, WEBP até 5MB</p>
          </div>
        </label>

        {/* Previews */}
        {previews.length > 0 && (
          <div className={`grid ${multiple ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-1'} gap-4`}>
            {previews.map((preview, index) => (
              <div key={index} className="relative group">
                <div className="glass rounded-2xl overflow-hidden aspect-video">
                  <img
                    src={preview.url || preview}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-2 right-2 p-2 rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ImageUpload
