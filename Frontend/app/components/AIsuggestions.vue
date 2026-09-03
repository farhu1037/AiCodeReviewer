<template>
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full max-w-4xl text-gray-200 font-sans">
    
    <!-- Strengths Card -->
    <div class="p-4 rounded-2xl bg-[#12131C] border border-[#1E202E] shadow-xl flex flex-col gap-4">
      <!-- Title Header -->
      <div class="flex items-center gap-2">
        <CircleCheck :size="20" color="lightgreen" />
        <h3 class="text-lg font-bold text-[#10B981]">Strengths</h3>
      </div>

      <!-- List -->
      <ul class="space-y-3 pl-1">
        <li v-for="(item, index) in review.strengths" :key="index" class="flex items-start gap-3">
          <span class="w-1.5 h-1.5 rounded-full bg-[#10B981] mt-2 shrink-0"></span>
          <span class="text-gray-300 leading-snug">{{ item }}</span>
        </li>
      </ul>
    </div>

    <!-- Recommendations Card -->
    <div class="p-4 rounded-2xl bg-[#12131C] border border-[#1E202E] shadow-xl flex flex-col gap-4">
      <!-- Title Header -->
      <div class="flex items-center gap-2">
        <Lightbulb :size="20" color="orange" />
        <h3 class="text-lg font-bold text-[#F59E0B]">Recommendations</h3>
      </div>

      <!-- List -->
      <ul class="space-y-3 pl-1">
        <li v-for="(item, index) in review.recommendations" :key="index" class="flex items-start gap-3">
          <span class="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-2 shrink-0"></span>
          <span class="text-gray-300 leading-snug">{{ item }}</span>
        </li>
      </ul>
    </div>

  </div>
</template>

<script setup>
defineProps({
  review: {
    type: Object,
    required: true
  }
}) 

import { CircleCheck, Lightbulb } from '@lucide/vue';

</script>