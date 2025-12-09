<template>
  <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
    <div v-if="service.imageUrl" class="w-full h-48 overflow-hidden">
      <img 
        :src="service.imageUrl" 
        :alt="service.name"
        class="w-full h-full object-cover"
      />
    </div>
    <div class="p-6">
      <div class="flex justify-between items-start mb-4">
        <div>
          <h3 class="text-xl font-semibold text-gray-900">{{ service.name }}</h3>
          <p v-if="service.category" class="text-sm text-gray-500 mt-1">{{ service.category }}</p>
        </div>
        <div v-if="averageRating > 0" class="flex items-center gap-1">
          <Icon name="mdi:star" class="text-yellow-400 w-5 h-5" />
          <span class="text-gray-700 font-medium">{{ averageRating.toFixed(1) }}</span>
        </div>
      </div>
      <p class="text-gray-600 mb-4 line-clamp-2">{{ service.description }}</p>
      <div class="flex justify-between items-center">
        <span class="text-sm text-gray-500">{{ reviewCount }} review{{ reviewCount !== 1 ? 's' : '' }}</span>
        <NuxtLink
          :to="`/services/${service.id}`"
          class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          View Details
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Service } from '~/types'

interface Props {
  service: Service
}

const props = defineProps<Props>()
const { getReviewsByServiceId, getAverageRating } = useReviews()

const { data: reviews } = await useAsyncData(
  `service-card-reviews-${props.service.id}`,
  async () => {
    return await getReviewsByServiceId(props.service.id)
  }
)

const { data: averageRating } = await useAsyncData(
  `service-card-rating-${props.service.id}`,
  async () => {
    return await getAverageRating(props.service.id)
  }
)

const reviewCount = computed(() => reviews.value?.length || 0)
</script>
