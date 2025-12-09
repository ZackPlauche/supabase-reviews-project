<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <div>
      <label for="image" class="block text-sm font-medium text-gray-700 mb-2">
        Service Image
      </label>
      <div v-if="imagePreview" class="mb-4">
        <img :src="imagePreview" alt="Preview" class="w-full h-48 object-cover rounded-md border border-gray-300" />
        <button
          type="button"
          @click="removeImage"
          class="mt-2 text-sm text-red-600 hover:text-red-700"
        >
          Remove image
        </button>
      </div>
      <div class="flex items-center justify-center w-full">
        <label
          for="image"
          class="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors"
        >
          <div class="flex flex-col items-center justify-center pt-5 pb-6">
            <Icon name="mdi:cloud-upload" class="w-10 h-10 mb-3 text-gray-400" />
            <p class="mb-2 text-sm text-gray-500">
              <span class="font-semibold">Click to upload</span> or drag and drop
            </p>
            <p class="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
          </div>
          <input
            id="image"
            type="file"
            accept="image/*"
            @change="handleImageChange"
            class="hidden"
          />
        </label>
      </div>
      <p class="mt-2 text-sm text-gray-500">Upload an image for this service (optional)</p>
    </div>

    <div>
      <label for="name" class="block text-sm font-medium text-gray-700 mb-2">
        Service Name *
      </label>
      <input
        id="name"
        v-model="form.name"
        type="text"
        required
        class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        placeholder="Enter service name"
      />
    </div>

    <div>
      <label for="category" class="block text-sm font-medium text-gray-700 mb-2">
        Category
      </label>
      <input
        id="category"
        v-model="form.category"
        type="text"
        class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        placeholder="e.g., Technology, Healthcare, Education"
      />
    </div>

    <div>
      <label for="description" class="block text-sm font-medium text-gray-700 mb-2">
        Description *
      </label>
      <textarea
        id="description"
        v-model="form.description"
        required
        rows="4"
        class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        placeholder="Describe the service..."
      />
    </div>

    <div class="flex gap-4">
      <button
        type="submit"
        :disabled="loading"
        class="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span v-if="loading">Creating...</span>
        <span v-else>{{ isEditing ? 'Update Service' : 'Create Service' }}</span>
      </button>
      <button
        v-if="isEditing"
        type="button"
        @click="$emit('cancel')"
        class="px-6 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors font-medium"
      >
        Cancel
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import type { Service } from '~/types'

interface Props {
  service?: Service
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  submit: [service: Omit<Service, 'id' | 'createdAt' | 'updatedAt'> & { imageFile?: File }]
  cancel: []
}>()

const isEditing = computed(() => !!props.service)

const form = reactive({
  name: props.service?.name || '',
  description: props.service?.description || '',
  category: props.service?.category || '',
  imageFile: null as File | null
})

const imagePreview = ref<string | null>(props.service?.imageUrl || null)

const handleImageChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  
  if (file) {
    form.imageFile = file
    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      imagePreview.value = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}

const removeImage = () => {
  form.imageFile = null
  imagePreview.value = props.service?.imageUrl || null
}

const handleSubmit = () => {
  emit('submit', {
    name: form.name,
    description: form.description,
    category: form.category || undefined,
    imageUrl: props.service?.imageUrl,
    imageFile: form.imageFile || undefined
  })
}
</script>
