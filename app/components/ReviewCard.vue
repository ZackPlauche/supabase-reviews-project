<template>
  <div class="bg-white rounded-lg shadow-sm p-5 border border-gray-200">
    <div class="flex justify-between items-start mb-3">
      <div>
        <h4 class="font-semibold text-gray-900">{{ review.author }}</h4>
        <p class="text-sm text-gray-500">{{ formattedDate }}</p>
      </div>
      <div class="flex items-center gap-1">
        <Icon
          v-for="i in 5"
          :key="i"
          :name="i <= review.rating ? 'mdi:star' : 'mdi:star-outline'"
          :class="i <= review.rating ? 'text-yellow-400' : 'text-gray-300'"
          class="w-5 h-5"
        />
      </div>
    </div>
    <p class="text-gray-700 mb-3">{{ review.comment }}</p>
    <div v-if="review.imageUrls && review.imageUrls.length > 0" class="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
      <img 
        v-for="(imageUrl, index) in review.imageUrls"
        :key="index"
        :src="imageUrl" 
        :alt="`Review image ${index + 1} by ${review.author}`"
        class="w-full rounded-md border border-gray-200 cursor-pointer hover:opacity-90 transition-opacity"
        @click="openImageModal(imageUrl)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Review } from '~/types'

interface Props {
  review: Review
}

const props = defineProps<Props>()

const formattedDate = computed(() => {
  const date = new Date(props.review.createdAt)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})

const openImageModal = (imageUrl: string) => {
  // Simple image modal - could be enhanced with a proper modal component
  window.open(imageUrl, '_blank')
}
</script>
