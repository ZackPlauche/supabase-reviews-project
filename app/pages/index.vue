<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="flex justify-between items-center mb-8">
      <div>
        <h1 class="text-3xl font-bold text-gray-900">Services</h1>
        <p class="text-gray-600 mt-2">Browse and review services</p>
      </div>
      <NuxtLink
        to="/services/create"
        class="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
      >
        <Icon name="mdi:plus" class="w-5 h-5" />
        Create Service
      </NuxtLink>
    </div>

    <div v-if="pending" class="text-center py-16">
      <Icon name="mdi:loading" class="w-12 h-12 text-blue-600 mx-auto animate-spin" />
      <p class="text-gray-600 mt-4">Loading services...</p>
    </div>

    <div v-else-if="error" class="text-center py-16">
      <Icon name="mdi:alert-circle" class="w-12 h-12 text-red-500 mx-auto mb-4" />
      <p class="text-red-600">{{ error.message }}</p>
    </div>

    <div v-else-if="services.length === 0" class="text-center py-16">
      <Icon name="mdi:briefcase-outline" class="w-16 h-16 text-gray-400 mx-auto mb-4" />
      <h2 class="text-xl font-semibold text-gray-700 mb-2">No services yet</h2>
      <p class="text-gray-500 mb-6">Get started by creating your first service!</p>
      <NuxtLink
        to="/services/create"
        class="inline-block px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium"
      >
        Create Service
      </NuxtLink>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <ServiceCard
        v-for="service in services"
        :key="service.id"
        :service="service"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const { getAllServices } = useServices()

const { data: services, pending, error, refresh } = await useAsyncData('services', async () => {
  return await getAllServices()
})
</script>
