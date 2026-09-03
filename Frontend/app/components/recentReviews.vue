<script setup>
const props = defineProps({
    reviews: {
        type: Object,
        required: true
    },
    isLoading: {
        type: Boolean,
        required: true
    }
})

import { ArrowUpRight, CodeXml } from '@lucide/vue';
import { formatDate } from '~/utils/formatDate.ts';
</script>

<template>
  <div class="bg-[#13111C] border border-gray-800/80 rounded-xl mt-4 p-4 w-full sm:p-6 md:flex-1">
    <div class="flex justify-between items-center mb-4">
      <h3 class="font-semibold text-base text-gray-200">Recent Reviews</h3>
      <NuxtLink to="/history" class="text-xs text-violet-400 hover:underline cursor-pointer flex justify-end items-center gap-2">View all <ArrowUpRight color="violet" size="14"/> </NuxtLink>
    </div>
    
    <div class="space-y-3">
      <div 
        v-if="isLoading"
        class="text-center text-gray-500 mt-8"
      >
        <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-violet-500 mx-auto"></div>
        <p class="mt-2 text-gray-400">Loading reviews...</p>
      </div> 
      <div v-else class="space-y-4" :class="reviews?.length === 0 ? 'text-center text-gray-500 mt-8' : ''">
        <div v-if="reviews?.length === 0">
          No reviews yet. Start your first review to see it here.
        </div> 
        <div 
          v-else
          v-for="review in reviews" 
          :key="review.id"
          class="flex items-center justify-between gap-x-2 p-4 rounded-xl border border-gray-800/40 bg-[#161420]/50 hover:bg-[#161420] transition-colors"
        >
          <div class="flex items-center gap-4">
            <div class="w-9 h-9 rounded-lg bg-gray-800/40 flex items-center justify-center text-xs font-mono text-gray-400 border border-white/5">
              <CodeXml color="blue" />
            </div>
            <div>
              <h4 class="text-sm font-medium text-gray-200 truncate max-w-44 sm:max-w-full sm:overflow-visible sm:text-clip sm:whitespace-normal">{{ review.title }}</h4>
              <p class="text-xs text-gray-500 mt-0.5">{{ review.language }} • {{ formatDate(review.createdAt) }}</p>
            </div>
          </div>
          <div :class="['text-base font-bold font-mono']">{{ review.score }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
