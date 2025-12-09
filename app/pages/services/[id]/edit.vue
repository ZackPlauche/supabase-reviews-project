<template>
  <div v-if="pending" class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="text-center py-16">
      <Icon name="mdi:loading" class="w-12 h-12 text-blue-600 mx-auto animate-spin" />
      <p class="text-gray-600 mt-4">Loading service...</p>
    </div>
  </div>

  <div v-else-if="service" class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="mb-8">
      <NuxtLink
        :to="`/services/${service.id}`"
        class="text-blue-600 hover:text-blue-700 flex items-center gap-2 mb-4"
      >
        <Icon name="mdi:arrow-left" class="w-5 h-5" />
        Back to Service
      </NuxtLink>
      <h1 class="text-3xl font-bold text-gray-900">Edit Service</h1>
      <p class="text-gray-600 mt-2">Update service information</p>
    </div>

    <div class="bg-white rounded-lg shadow-md p-6">
      <ServiceForm :service="service" @submit="handleSubmit" @cancel="handleCancel" :loading="loading" />
    </div>

    <div v-if="error" class="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
      <p class="text-red-600">{{ error }}</p>
    </div>
  </div>

  <div v-else class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="text-center py-16">
      <Icon name="mdi:alert-circle-outline" class="w-16 h-16 text-gray-400 mx-auto mb-4" />
      <h2 class="text-xl font-semibold text-gray-700 mb-2">Service not found</h2>
      <NuxtLink
        to="/"
        class="inline-block mt-4 text-blue-600 hover:text-blue-700"
      >
        Go back to services
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const { getService, updateService } = useServices()
const { uploadImage, deleteImage } = useImageUpload()

const serviceId = computed(() => route.params.id as string)

const { data: service, pending } = await useAsyncData(
  `service-edit-${serviceId.value}`,
  async () => {
    return await getService(serviceId.value)
  }
)

const loading = ref(false)
const error = ref<string | null>(null)

const handleSubmit = async (serviceData: { name: string; description: string; category?: string; imageFile?: File; imageUrl?: string }) => {
  loading.value = true
  error.value = null
  
  try {
    let imageUrl = serviceData.imageUrl
    
    // Upload new image if provided
    if (serviceData.imageFile) {
      // Delete old image if it exists
      if (service?.value?.imageUrl) {
        await deleteImage(service.value.imageUrl)
      }
      imageUrl = await uploadImage(serviceData.imageFile)
    }
    
    await updateService(serviceId.value, {
      name: serviceData.name,
      description: serviceData.description,
      category: serviceData.category,
      imageUrl
    })
    
    router.push(`/services/${serviceId.value}`)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Failed to update service'
  } finally {
    loading.value = false
  }
}

const handleCancel = () => {
  router.push(`/services/${serviceId.value}`)
}
</script>

