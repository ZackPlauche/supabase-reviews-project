export const useImageUpload = () => {
  const supabase = useSupabase()
  const config = useRuntimeConfig()

  const uploadImage = async (file: File, folder: string = 'services'): Promise<string> => {
    // Generate unique filename
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`
    const filePath = `${folder}/${fileName}`

    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from('service-images')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      })

    if (error) {
      throw new Error(`Failed to upload image: ${error.message}`)
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from('service-images')
      .getPublicUrl(filePath)

    return urlData.publicUrl
  }

  const deleteImage = async (imageUrl: string) => {
    // Extract file path from URL
    const url = new URL(imageUrl)
    const pathParts = url.pathname.split('/')
    const filePath = pathParts.slice(pathParts.indexOf('service-images') + 1).join('/')

    const { error } = await supabase.storage
      .from('service-images')
      .remove([filePath])

    if (error) {
      console.error('Failed to delete image:', error.message)
      // Don't throw - image deletion failure shouldn't break the app
    }
  }

  return {
    uploadImage,
    deleteImage
  }
}

