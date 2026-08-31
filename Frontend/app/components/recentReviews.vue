<script setup>
const props = defineProps({
    reviews: {
        type: Object,
        required: true
    }
})

import { ArrowUpRight, CodeXml } from '@lucide/vue';
</script>

<template>
  <div class="bg-[#13111C] border border-gray-800/80 rounded-xl p-6 flex-1">
    <div class="flex justify-between items-center mb-6">
      <h3 class="font-semibold text-base text-gray-200">Recent Reviews</h3>
      <NuxtLink to="/history" class="text-xs text-violet-400 hover:underline cursor-pointer flex justify-end items-center gap-2">View all <ArrowUpRight color="violet" size="14"/> </NuxtLink>
    </div>
    
    <div class="space-y-3">
      <div 
        v-for="review in reviews.reviews" 
        :key="review.id"
        class="flex items-center justify-between p-4 rounded-xl border border-gray-800/40 bg-[#161420]/50 hover:bg-[#161420] transition-colors"
      >
        <div class="flex items-center gap-4">
          <div class="w-9 h-9 rounded-lg bg-gray-800/40 flex items-center justify-center text-xs font-mono text-gray-400 border border-white/5">
            <CodeXml color="blue" />
          </div>
          <div>
            <h4 class="text-sm font-medium text-gray-200">{{ review.title }}</h4>
            <p class="text-xs text-gray-500 mt-0.5">{{ review.language }} • {{ review.createdAt }}</p>
          </div>
        </div>
        <div :class="['text-base font-bold font-mono']">{{ review.score }}</div>
      </div>
    </div>
  </div>
</template>
