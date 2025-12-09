<template>
  <form @submit.prevent="handleSubmit" class="space-y-6 bg-white p-6 rounded-lg shadow-md">
    <h3 class="text-xl font-semibold text-gray-900 mb-4">Write a Review</h3>

    <div>
      <label for="author" class="block text-sm font-medium text-gray-700 mb-2">
        Your Name *
      </label>
      <input
        id="author"
        v-model="form.author"
        type="text"
        required
        class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        placeholder="Enter your name"
      />
    </div>

    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Rating *
      </label>
      <div class="flex gap-2">
        <button
          v-for="i in 5"
          :key="i"
          type="button"
          @click="form.rating = i"
          :class="i <= form.rating ? 'text-yellow-400' : 'text-gray-300'"
          class="hover:scale-110 transition-transform"
        >
          <Icon name="mdi:star" class="w-8 h-8" />
        </button>
      </div>
    </div>

    <div>
      <label for="comment" class="block text-sm font-medium text-gray-700 mb-2">
        Your Review *
      </label>
      <textarea
        id="comment"
        v-model="form.comment"
        required
        rows="4"
        class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        placeholder="Share your experience..."
      />
    </div>

    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Add Photos (Optional)
      </label>
      <div v-if="imagePreviews.length > 0" class="mb-4 grid grid-cols-2 md:grid-cols-3 gap-4">
        <div v-for="(preview, index) in imagePreviews" :key="index" class="relative">
          <img :src="preview" alt="Preview" class="w-full h-32 object-cover rounded-md border border-gray-300" />
          <button
            type="button"
            @click="removeImage(index)"
            class="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
          >
            <Icon name="mdi:close" class="w-4 h-4" />
          </button>
        </div>
      </div>
      <div class="flex items-center justify-center w-full">
        <label
          for="review-images"
          class="flex flex-col items-center justify-center w-full h-24 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors"
        >
          <div class="flex flex-col items-center justify-center pt-3 pb-4">
            <Icon name="mdi:camera-multiple" class="w-8 h-8 mb-2 text-gray-400" />
            <p class="text-xs text-gray-500">Click to upload photos (multiple allowed)</p>
          </div>
          <input
            id="review-images"
            type="file"
            accept="image/*"
            multiple
            @change="handleImageChange"
            class="hidden"
          />
        </label>
      </div>
      <p class="mt-2 text-xs text-gray-500">You can upload multiple images</p>
    </div>

    <button
      type="submit"
      :disabled="loading"
      class="w-full px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <span v-if="loading">Submitting...</span>
      <span v-else>Submit Review</span>
    </button>
  </form>
</template>

<script setup lang="ts">
interface Props {
  serviceId: string
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  submit: [review: { serviceId: string; author: string; rating: number; comment: string; imageFiles?: File[] }]
}>()

const form = reactive({
  author: '',
  rating: 0,
  comment: '',
  imageFiles: [] as File[]
})

const imagePreviews = ref<string[]>([])

const handleImageChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const files = target.files
  
  if (files && files.length > 0) {
    Array.from(files).forEach(file => {
      form.imageFiles.push(file)
      // Create preview
      const reader = new FileReader()
      reader.onload = (e) => {
        imagePreviews.value.push(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    })
  }
}

const removeImage = (index: number) => {
  form.imageFiles.splice(index, 1)
  imagePreviews.value.splice(index, 1)
}

const handleSubmit = () => {
  if (form.rating === 0) {
    alert('Please select a rating')
    return
  }
  
  if (props.loading) return
  
  emit('submit', {
    serviceId: props.serviceId,
    author: form.author,
    rating: form.rating,
    comment: form.comment,
    imageFiles: form.imageFiles.length > 0 ? form.imageFiles : undefined
  })

  // Reset form
  form.author = ''
  form.rating = 0
  form.comment = ''
  form.imageFiles = []
  imagePreviews.value = []
}
</script>
