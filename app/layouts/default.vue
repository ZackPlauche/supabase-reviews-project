<template>
  <div class="min-h-screen bg-gray-50">
    <nav class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <NuxtLink to="/" class="flex items-center gap-2 text-xl font-bold text-gray-900">
            <Icon name="mdi:star-circle" class="w-8 h-8 text-blue-600" />
            <span>Service Reviews</span>
          </NuxtLink>
          <div class="flex items-center gap-4">
            <NuxtLink
              to="/"
              class="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              Services
            </NuxtLink>
            <NuxtLink
              to="/services/create"
              class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium"
            >
              Create Service
            </NuxtLink>
          </div>
        </div>
      </div>
    </nav>
    <main>
      <slot />
    </main>
  </div>
</template>


