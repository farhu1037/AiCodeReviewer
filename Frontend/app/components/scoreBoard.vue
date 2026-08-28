<template>
  <div class="w-full p-8 rounded-2xl bg-[#12131C] text-white border border-[#1E202E] shadow-xl font-sans">
    <!-- Top Section: Circular Score Gauge -->
    <div class="flex flex-col items-center justify-center mb-8">
      <div class="relative w-36 h-36 flex items-center justify-center">
        <!-- SVG Ring -->
        <svg class="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
          <!-- Background Track -->
          <path
            class="text-[#252836]"
            stroke-width="3.5"
            stroke="currentColor"
            fill="none"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <!-- Progress Stroke -->
          <path
            class="text-[#10B981] transition-all duration-1000 ease-out"
            stroke-width="3.5"
            :stroke-dasharray="`${result.codeReview.score}, 100`"
            stroke-linecap="round"
            stroke="currentColor"
            fill="none"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
        </svg>

        <!-- Center Score Text -->
        <div class="absolute flex flex-col items-center justify-center text-center">
          <span class="text-3xl font-extrabold tracking-tight text-white">{{ result.codeReview.score }}</span>
          <span class="text-xs text-gray-500 font-medium">/ 100</span>
        </div>
      </div>

      <!-- Label -->
      <span class="mt-4 text-base font-semibold text-gray-300">Overall Score</span>
    </div>

    <!-- Bottom Metrics Row -->
    <div class="grid grid-cols-5 gap-2 text-center pt-2">
      <div class="flex flex-col items-center">
        <span class="text-2xl font-bold">{{ result.codeReview.qualityScore }}</span>
        <span class="text-xs font-medium text-gray-400 mt-1 truncate w-full">Quality</span>
      </div>
      <div class="flex flex-col items-center">
        <span class="text-2xl font-bold">{{ result.codeReview.securityScore }}</span>
        <span class="text-xs font-medium text-gray-400 mt-1 truncate w-full">Security</span>
      </div>
      <div class="flex flex-col items-center">
        <span class="text-2xl font-bold">{{ result.codeReview.performanceScore }}</span>
        <span class="text-xs font-medium text-gray-400 mt-1 truncate w-full">Performance</span>
      </div>
      <div class="flex flex-col items-center">
        <span class="text-2xl font-bold">80</span>
        <span class="text-xs font-medium text-gray-400 mt-1 truncate w-full">Maintainability</span>
      </div>
      <div class="flex flex-col items-center">
        <span class="text-2xl font-bold">85</span>
        <span class="text-xs font-medium text-gray-400 mt-1 truncate w-full">Correctness</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia';
import { useReviewStore } from '~/stores/review.store';

const reviewStore = useReviewStore();
const { result } = storeToRefs(reviewStore);  
</script>