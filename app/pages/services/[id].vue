<template>
  <div v-if="pending" class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="text-center py-16">
      <Icon name="mdi:loading" class="w-12 h-12 text-blue-600 mx-auto animate-spin" />
      <p class="text-gray-600 mt-4">Loading service...</p>
    </div>
  </div>

  <div v-else-if="service" class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="mb-8">
      <NuxtLink
        to="/"
        class="text-blue-600 hover:text-blue-700 flex items-center gap-2 mb-4"
      >
        <Icon name="mdi:arrow-left" class="w-5 h-5" />
        Back to Services
      </NuxtLink>
      
      <div class="bg-white rounded-lg shadow-md overflow-hidden mb-6">
        <div v-if="service.imageUrl" class="w-full h-64 overflow-hidden">
          <img 
            :src="service.imageUrl" 
            :alt="service.name"
            class="w-full h-full object-cover"
          />
        </div>
        <div class="p-6">
          <div class="flex justify-between items-start mb-4">
            <div>
              <h1 class="text-3xl font-bold text-gray-900">{{ service.name }}</h1>
              <p v-if="service.category" class="text-gray-500 mt-2">{{ service.category }}</p>
            </div>
            <div class="flex items-center gap-4">
              <div v-if="averageRating > 0" class="flex items-center gap-2">
                <div class="flex items-center gap-1">
                  <Icon name="mdi:star" class="text-yellow-400 w-6 h-6" />
                  <span class="text-gray-700 font-semibold text-xl">{{ averageRating.toFixed(1) }}</span>
                </div>
                <span class="text-gray-500">({{ reviews.length }} review{{ reviews.length !== 1 ? 's' : '' }})</span>
              </div>
              <NuxtLink
                :to="`/services/${service.id}/edit`"
                class="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors font-medium flex items-center gap-2"
              >
                <Icon name="mdi:pencil" class="w-4 h-4" />
                Edit
              </NuxtLink>
            </div>
          </div>
          <p class="text-gray-700 text-lg">{{ service.description }}</p>
        </div>
      </div>
    </div>

    <div class="space-y-6">
      <ReviewForm :service-id="service.id" @submit="handleReviewSubmit" :loading="reviewLoading" />

      <div v-if="reviewError" class="p-4 bg-red-50 border border-red-200 rounded-md">
        <p class="text-red-600">{{ reviewError }}</p>
      </div>

      <div>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">
          Reviews ({{ reviews.length }})
        </h2>
        
        <div v-if="reviewsPending" class="text-center py-8">
          <Icon name="mdi:loading" class="w-8 h-8 text-blue-600 mx-auto animate-spin" />
        </div>

        <div v-else-if="reviews.length === 0" class="bg-white rounded-lg shadow-sm p-8 text-center border border-gray-200">
          <Icon name="mdi:comment-outline" class="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p class="text-gray-600">No reviews yet. Be the first to review this service!</p>
        </div>

        <div v-else class="space-y-4">
          <ReviewCard
            v-for="review in reviews"
            :key="review.id"
            :review="review"
          />
        </div>
      </div>
    </div>
  </div>

  <div v-else class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
const { getService } = useServices()
const { getReviewsByServiceId, getAverageRating, createReview } = useReviews()

const serviceId = computed(() => route.params.id as string)

const { data: service, pending, refresh: refreshService } = await useAsyncData(
  `service-${serviceId.value}`,
  async () => {
    return await getService(serviceId.value)
  }
)

const { data: reviews, pending: reviewsPending, refresh: refreshReviews } = await useAsyncData(
  `reviews-${serviceId.value}`,
  async () => {
    if (!service.value) return []
    return await getReviewsByServiceId(serviceId.value)
  },
  {
    watch: [service]
  }
)

const { data: averageRating } = await useAsyncData(
  `rating-${serviceId.value}`,
  async () => {
    if (!service.value) return 0
    return await getAverageRating(serviceId.value)
  },
  {
    watch: [reviews]
  }
)

const reviewLoading = ref(false)
const reviewError = ref<string | null>(null)

const { uploadImage } = useImageUpload()

const handleReviewSubmit = async (reviewData: { serviceId: string; author: string; rating: number; comment: string; imageFiles?: File[] }) => {
  reviewLoading.value = true
  reviewError.value = null
  
  try {
    let imageUrls: string[] = []
    
    // Upload images if any were provided
    if (reviewData.imageFiles && reviewData.imageFiles.length > 0) {
      imageUrls = await Promise.all(
        reviewData.imageFiles.map(file => uploadImage(file, 'reviews'))
      )
    }
    
    await createReview({
      serviceId: reviewData.serviceId,
      author: reviewData.author,
      rating: reviewData.rating,
      comment: reviewData.comment,
      imageUrls: imageUrls.length > 0 ? imageUrls : undefined
    })
    
    await refreshReviews()
    await refreshService()
  } catch (err) {
    reviewError.value = err instanceof Error ? err.message : 'Failed to create review'
  } finally {
    reviewLoading.value = false
  }
}
</script>
