import type { Service } from '~/types'

export const useServices = () => {
  const supabase = useSupabase()

  const createService = async (serviceData: Omit<Service, 'id' | 'createdAt' | 'updatedAt'>) => {
    const { data, error } = await supabase
      .from('services')
      .insert({
        name: serviceData.name,
        description: serviceData.description,
        category: serviceData.category || null,
        image_url: serviceData.imageUrl || null
      })
      .select()
      .single()

    if (error) {
      throw new Error(`Failed to create service: ${error.message}`)
    }

    return {
      id: data.id,
      name: data.name,
      description: data.description,
      category: data.category,
      imageUrl: data.image_url || undefined,
      createdAt: data.created_at,
      updatedAt: data.updated_at
    } as Service
  }

  const getService = async (id: string) => {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        return null // Not found
      }
      throw new Error(`Failed to fetch service: ${error.message}`)
    }

    return {
      id: data.id,
      name: data.name,
      description: data.description,
      category: data.category,
      imageUrl: data.image_url || undefined,
      createdAt: data.created_at,
      updatedAt: data.updated_at
    } as Service
  }

  const getAllServices = async () => {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      throw new Error(`Failed to fetch services: ${error.message}`)
    }

    return (data || []).map(service => ({
      id: service.id,
      name: service.name,
      description: service.description,
      category: service.category,
      imageUrl: service.image_url || undefined,
      createdAt: service.created_at,
      updatedAt: service.updated_at
    })) as Service[]
  }

  const updateService = async (id: string, updates: Partial<Service>) => {
    const updateData: any = {}
    
    if (updates.name) updateData.name = updates.name
    if (updates.description) updateData.description = updates.description
    if (updates.category !== undefined) updateData.category = updates.category
    if (updates.imageUrl !== undefined) updateData.image_url = updates.imageUrl || null
    
    updateData.updated_at = new Date().toISOString()

    const { data, error } = await supabase
      .from('services')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      throw new Error(`Failed to update service: ${error.message}`)
    }

    return {
      id: data.id,
      name: data.name,
      description: data.description,
      category: data.category,
      imageUrl: data.image_url || undefined,
      createdAt: data.created_at,
      updatedAt: data.updated_at
    } as Service
  }

  const deleteService = async (id: string) => {
    const { error } = await supabase
      .from('services')
      .delete()
      .eq('id', id)

    if (error) {
      throw new Error(`Failed to delete service: ${error.message}`)
    }

    return true
  }

  return {
    createService,
    getService,
    getAllServices,
    updateService,
    deleteService
  }
}
