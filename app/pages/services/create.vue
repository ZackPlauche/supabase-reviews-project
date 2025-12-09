<template>
  <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="mb-8">
      <NuxtLink
        to="/"
        class="text-blue-600 hover:text-blue-700 flex items-center gap-2 mb-4"
      >
        <Icon name="mdi:arrow-left" class="w-5 h-5" />
        Back to Services
      </NuxtLink>
      <h1 class="text-3xl font-bold text-gray-900">Create New Service</h1>
      <p class="text-gray-600 mt-2">Add a new service that users can review</p>
    </div>

    <div class="bg-white rounded-lg shadow-md p-6">
      <ServiceForm @submit="handleSubmit" :loading="loading" />
    </div>

    <div v-if="error" class="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
      <p class="text-red-600">{{ error }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
const { createService } = useServices()
const { uploadImage } = useImageUpload()
const router = useRouter()

const loading = ref(false)
const error = ref<string | null>(null)

const handleSubmit = async (serviceData: { name: string; description: string; category?: string; imageFile?: File; imageUrl?: string }) => {
  loading.value = true
  error.value = null
  
  try {
    let imageUrl = serviceData.imageUrl
    
    // Upload image if a new file was selected
    if (serviceData.imageFile) {
      imageUrl = await uploadImage(serviceData.imageFile)
    }
    
    const newService = await createService({
      name: serviceData.name,
      description: serviceData.description,
      category: serviceData.category,
      imageUrl
    })
    
    router.push(`/services/${newService.id}`)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Failed to create service'
  } finally {
    loading.value = false
  }
}
</script>
